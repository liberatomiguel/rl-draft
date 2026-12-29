#!/usr/bin/env node
/**
 * v2.2.7 (DESIGN-DECISIONS #376) — the career landing's match viewer captures,
 * from the game itself: public/landing/career-viewer-<id>.webp (1600 × 900, the stage's 16:9)
 * and career-viewer-<id>-900.webp, the files `careerShotSrc` serves.
 *
 *   npm run build                         # a production export: the match viewer is on
 *   npx wrangler dev --port 8790          # or any static server of out/
 *   node scripts/capture-viewer-shots.mjs [http://127.0.0.1:8790] [--debug]
 *
 * It drives a headless Chrome with the GPU on (the viewer is WebGL) over the
 * DevTools protocol in a throwaway profile: takes over Team Vitality from the
 * landing's own link, walks to the first official series, watches it in
 * Highlights and shoots the stage in play, the goal banner, the replay and the
 * end-of-game card. 1280 × 800 at 2x, the stage cut out and scaled to 1600 × 900. With --debug it
 * also writes every capture as a PNG next to the WebP files' folder under
 * the OS temp directory and prints the path. Look at the captures before
 * committing them.
 */
import { execFileSync, spawn } from "node:child_process";
import { existsSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import sharp from "sharp";

const BASE = (process.argv.slice(2).find((a) => !a.startsWith("--")) ?? "http://127.0.0.1:8790").replace(/\/$/, "");
const DEBUG = process.argv.includes("--debug");
const PORT = 9333 + Math.floor(Math.random() * 500);
const OUT = join(process.cwd(), "public", "landing");
const CHROME = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  process.env.LOCALAPPDATA && join(process.env.LOCALAPPDATA, "Google/Chrome/Application/chrome.exe"),
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
].find((p) => p && existsSync(p));
if (!CHROME) {
  console.error("capture-viewer-shots: no Chrome/Edge found — set CHROME_PATH");
  process.exit(1);
}

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const started = Date.now();
const log = (...a) => console.log(`[${((Date.now() - started) / 1000).toFixed(0)}s]`, ...a);
const profile = mkdtempSync(join(tmpdir(), "rd-viewer-shots-"));
const chrome = spawn(
  CHROME,
  [
    "--headless=new",
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${profile}`,
    "--hide-scrollbars",
    "--no-first-run",
    "--no-default-browser-check",
    "--lang=en-US",
    "--mute-audio",
    // The WebGL viewer needs a real GPU context in headless mode.
    "--ignore-gpu-blocklist",
    "--enable-gpu",
    ...(process.platform === "win32" ? ["--use-angle=d3d11"] : []),
    "about:blank",
  ],
  { stdio: "ignore" },
);
const killChrome = () => {
  try {
    if (process.platform === "win32") execFileSync("taskkill", ["/pid", String(chrome.pid), "/T", "/F"], { stdio: "ignore" });
    else chrome.kill("SIGKILL");
  } catch {
    /* already gone */
  }
};

// ---- A minimal DevTools client ----
let ws;
let seq = 0;
const pending = new Map();
async function connect() {
  for (let i = 0; i < 60; i++) {
    try {
      const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
      const page = list.find((t) => t.type === "page");
      if (page) {
        ws = new WebSocket(page.webSocketDebuggerUrl);
        await new Promise((r, j) => {
          ws.onopen = r;
          ws.onerror = j;
        });
        ws.onmessage = (ev) => {
          const msg = JSON.parse(ev.data);
          if (msg.id && pending.has(msg.id)) {
            const { res, rej } = pending.get(msg.id);
            pending.delete(msg.id);
            if (msg.error) rej(new Error(JSON.stringify(msg.error)));
            else res(msg.result);
          }
        };
        await send("Page.enable");
        await send("Runtime.enable");
        await send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 800, deviceScaleFactor: 2, mobile: false });
        return;
      }
    } catch {
      // Chrome is still starting.
    }
    await wait(250);
  }
  throw new Error("Chrome did not open its DevTools port");
}
function send(method, params = {}) {
  return new Promise((res, rej) => {
    const id = ++seq;
    pending.set(id, { res, rej });
    ws.send(JSON.stringify({ id, method, params }));
  });
}
/** Runs `js` as the body of an async function in the page and returns its value. */
async function run(js) {
  const r = await send("Runtime.evaluate", { expression: `(async () => { ${js} })()`, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? "evaluation failed");
  return r.result.value;
}
async function go(path) {
  await send("Page.navigate", { url: `${BASE}${path}` });
  await wait(1200);
  for (let i = 0; i < 100; i++) {
    if ((await run(`return document.readyState`)) === "complete") break;
    await wait(150);
  }
  await wait(1500);
}
/** Polls `js` (a function body) until it returns something truthy. */
async function waitFor(js, what, ms = 60000, every = 250) {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    const v = await run(js);
    if (v) return v;
    await wait(every);
  }
  throw new Error(`timed out waiting for ${what}`);
}
const clickJs = (scope, re) => `
  const el = [...document.querySelectorAll(${JSON.stringify(scope)})].find((b) =>
    b.offsetParent !== null && !b.disabled && ${re}.test(b.textContent.trim().replace(/\\s+/g, " ")));
  if (!el) return false;
  el.click();
  return true;`;
const click = (scope, re, what = String(re)) => waitFor(clickJs(scope, re), what);

const shots = new Map();
const debugDir = DEBUG ? mkdtempSync(join(tmpdir(), "rd-viewer-debug-")) : null;
let debugN = 0;
/** A capture of the viewport, or of the clip rectangle (CSS pixels) when given. */
async function capture(clip) {
  const r = await send("Page.captureScreenshot", { format: "png", ...(clip ? { clip: { ...clip, scale: 1 } } : {}) });
  return Buffer.from(r.data, "base64");
}
async function debugShot(name) {
  if (!debugDir) return;
  writeFileSync(join(debugDir, `${String(++debugN).padStart(2, "0")}-${name}.png`), await capture());
}
/** The stage (the 16:9 frame: the picture and its broadcast HUD) in page CSS pixels, scrolled into view. */
async function stageClip() {
  return run(`
    if (!document.getElementById("shot-css")) {
      // The site header and the career bar are sticky: they would cover the stage's scoreboard.
      const s = document.createElement("style");
      s.id = "shot-css";
      s.textContent = ".app-header, .sticky { position: static !important; } nextjs-portal { display: none !important; }";
      document.head.appendChild(s);
    }
    const c = document.querySelector("main canvas");
    if (!c) return null;
    const frame = c.closest('[class*="aspect-video"]') ?? c.parentElement;
    frame.scrollIntoView({ block: "start" });
    await new Promise((r) => setTimeout(r, 200));
    const b = frame.getBoundingClientRect();
    return { x: b.x + scrollX, y: b.y + scrollY, width: b.width, height: b.height };`);
}
async function shootStage(id) {
  const clip = await stageClip();
  if (!clip) throw new Error(`no stage for ${id}`);
  shots.set(id, await capture(clip));
  log(`captured ${id}`);
}

try {
  await connect();
  await go("/match-viewer/manifest.json");
  await run(`localStorage.clear(); localStorage.setItem("rocket-draft:settings:v1", JSON.stringify({ state: { lang: "en" }, version: 0 })); return true;`);

  log("take over Team Vitality");
  await go("/career/new?start=takeover&org=team-vitality");
  await debugShot("pick");
  await click("main button", /^Next$/, "Next");
  await debugShot("file");
  await click("main button", /^Take over$/, "Take over");
  await wait(4000);

  log("walk to the first official series");
  const DIALOG_OK = /^(Next|Continue|Done|Got it|OK|Close|Skip|Start my career|Start the season|Go to (the )?HQ|Let's go)$/i;
  const stepJs = (doClick) => `
    const txt = (b) => b.textContent.trim().replace(/\\s+/g, " ");
    const vis = (b) => b.offsetParent !== null && !b.disabled;
    const dialog = [...document.querySelectorAll("[role=dialog] button")].filter(vis);
    const main = [...document.querySelectorAll("main button, main a")].filter(vis);
    if (!dialog.length && location.pathname.startsWith("/career/event") && main.some((b) => /^Play it out$/i.test(txt(b)))) return "LOBBY";
    const pick = dialog.find((b) => ${DIALOG_OK}.test(txt(b)))
      ?? (dialog.length ? null : main.find((b) => /^Start the season$/i.test(txt(b))))
      ?? (dialog.length ? null : main.find((b) => /^(Play · |Skip to |Advance: )/i.test(txt(b))))
      ?? (dialog.length ? null : main.find((b) => /^Continue$/i.test(txt(b))));
    if (!pick) return "wait " + location.pathname + " " + dialog.map(txt).join("|");
    ${doClick ? "pick.click();" : ""}
    return txt(pick).slice(0, 60) + " @" + location.pathname;`;
  let state = "";
  const by = Date.now() + 300000;
  let waits = 0;
  while (Date.now() < by) {
    state = await run(stepJs(false));
    if (state === "LOBBY") break;
    if (state.startsWith("wait")) {
      if (++waits % 10 === 0) {
        log(state);
        await debugShot("stuck");
      }
      await wait(700);
      continue;
    }
    log(state);
    await run(stepJs(true));
    const landBy = Date.now() + 45000;
    while (Date.now() < landBy && (await run(stepJs(false))) === state) await wait(500);
    await wait(500);
  }
  if (state !== "LOBBY") throw new Error(`never reached a series lobby (last: ${state})`);

  // Watch it in Highlights, every game played out.
  await run(`
    const career = JSON.parse(localStorage.getItem("rocket-draft:career:v1"));
    const save = career.state.slots[career.state.activeSlot];
    save.prefs = { ...save.prefs, matchView: "highlights", matchdayMode: "custom", matchdayStopAt: "every", playbackDefault: "full" };
    localStorage.setItem("rocket-draft:career:v1", JSON.stringify(career));
    return true;`);
  await go("/career/event");
  await debugShot("lobby");
  await click("main button", /^Play it out$/i, "Play it out");
  await wait(2500);
  await debugShot("plan");
  await click("main button", /^Play the series$/i, "the plan's Play the series");
  log("watching game 1");
  await waitFor(`return !!document.querySelector(".mv-hud") && !/Setting up the arena/i.test(document.querySelector("main")?.innerText ?? "")`, "the viewer", 90000, 500);
  await debugShot("viewer-start");

  // In play: a few moments after the first frames, before the first goal (the best one is kept by hand).
  for (const n of [1, 2, 3, 4]) {
    await wait(2500);
    await shootStage(`viewer-play${n}`);
  }
  await debugShot("viewer-play");

  // The goal banner, then the replay.
  await waitFor(`const g = document.querySelector(".mv-goal"); return !!g && g.classList.contains("on")`, "a goal", 240000, 150);
  await wait(400);
  await shootStage("viewer-goal");
  await debugShot("viewer-goal");
  await waitFor(`const r = document.querySelector(".mv-replay"); return !!r && !r.hidden`, "the replay", 60000, 150);
  await wait(1200);
  await shootStage("viewer-replay1");
  await wait(1300);
  await shootStage("viewer-replay2");
  await debugShot("viewer-replay");

  // The end of game 1: the card with the box score.
  await waitFor(`return /End of game 1/i.test(document.querySelector("main")?.innerText ?? "")`, "the end of game 1", 400000, 1000);
  await wait(1500);
  await shootStage("viewer-end");
  await debugShot("viewer-end");

  for (const [id, png] of shots) {
    for (const [width, suffix] of [
      [1600, ""],
      [900, "-900"],
      [640, "-640"],
    ]) {
      const out = join(OUT, `career-${id}${suffix}.webp`);
      const info = await sharp(png)
        .resize(width, Math.round((width * 9) / 16), { kernel: "lanczos3", fit: "cover" })
        .webp({ quality: 80, effort: 6, smartSubsample: true })
        .toFile(out);
      log(`${out}: ${Math.round(info.size / 1024)} KB`);
    }
  }
  if (debugDir) log(`debug captures in ${debugDir}`);
} catch (err) {
  console.error(`capture-viewer-shots: ${err.message}`);
  if (debugDir) console.error(`debug captures in ${debugDir}`);
  process.exitCode = 1;
} finally {
  ws?.close();
  killChrome();
  await wait(1500);
  try {
    rmSync(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 400 });
  } catch {
    // Chrome still holds a file of its profile: the OS temp folder clears it later.
  }
}
