#!/usr/bin/env node
/**
 * v2.1.2 (DESIGN-DECISIONS #313) — the career landing's captures, from the
 * game itself: public/landing/career-<id>.webp (1600 × 1000) and
 * career-<id>-900.webp, the files `careerShotSrc` serves.
 *
 *   npm run build                     # a production export: the 2.1 career flags are on
 *   npm run preview:static            # or any static server of out/ (wrangler dev, port 8787)
 *   node scripts/capture-career-shots.mjs [http://127.0.0.1:8787]
 *
 * It drives a headless Chrome (CHROME_PATH, or the usual install paths) over
 * the DevTools protocol in a throwaway profile: takes over Team Vitality from
 * the landing's own link, reads the board's mandate, starts the season, shoots
 * HQ and the tabs, plays into the first event for the match center, and draws a
 * founded club's crest in the wizard. 1280 × 800 at 2x, scaled to 1600 × 1000.
 * The flow follows the English labels of the buttons: when a label changes,
 * the step that clicks it fails with its name. Look at the captures before
 * committing them, then re-run scripts/build-og-career.mjs (the share image
 * uses the HQ capture).
 */
import { spawn } from "node:child_process";
import { existsSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import sharp from "sharp";

const BASE = (process.argv[2] ?? "http://127.0.0.1:8787").replace(/\/$/, "");
const PORT = 9333 + Math.floor(Math.random() * 500);
const OUT = join(process.cwd(), "public", "landing");
const CHROME = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
].find((p) => p && existsSync(p));
if (!CHROME) {
  console.error("capture-career-shots: no Chrome/Edge found — set CHROME_PATH");
  process.exit(1);
}

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const profile = mkdtempSync(join(tmpdir(), "rd-shots-"));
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
    "about:blank",
  ],
  { stdio: "ignore" },
);

// ---- A minimal DevTools client ----
let ws;
let seq = 0;
const pending = new Map();
const events = [];
function send(method, params = {}) {
  return new Promise((res, rej) => {
    const id = ++seq;
    pending.set(id, { res, rej });
    ws.send(JSON.stringify({ id, method, params }));
  });
}
async function connect() {
  for (let i = 0; i < 40; i++) {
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
          } else if (msg.method) events.push(msg.method);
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
async function evaluate(expr) {
  const r = await send("Runtime.evaluate", { expression: `(async () => (${expr}))()`, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? "evaluation failed");
  return r.result.value;
}
async function go(path, settle = 3500) {
  events.length = 0;
  await send("Page.navigate", { url: `${BASE}${path}` });
  for (let i = 0; i < 60 && !events.includes("Page.loadEventFired"); i++) await wait(250);
  await wait(settle);
}
/** Clicks the first button or link whose text matches; fails with the label when there is none. */
async function click(label, { within = "", settle = 1500 } = {}) {
  const re = label instanceof RegExp ? label : new RegExp(`^${label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, "i");
  const ok = await evaluate(`(() => {
    const re = new RegExp(${JSON.stringify(re.source)}, ${JSON.stringify(re.flags)});
    const el = [...document.querySelectorAll(${JSON.stringify(`${within} button, ${within} a`.trim())})].find((b) => re.test(b.innerText.trim()));
    if (!el) return false;
    el.click();
    return true;
  })()`);
  if (!ok) throw new Error(`no control labelled ${re}`);
  await wait(settle);
}
const dialogText = () => evaluate(`(document.querySelector('[role=dialog]')?.innerText ?? "")`);

const shots = new Map();
async function shoot(id) {
  await evaluate("(window.scrollTo(0, 0), document.fonts.ready.then(() => true))");
  await wait(500);
  const r = await send("Page.captureScreenshot", { format: "png" });
  shots.set(id, Buffer.from(r.data, "base64"));
  console.log(`  captured ${id}`);
}

try {
  await connect();

  // The takeover pick, opened on Team Vitality by the landing's own link.
  await go("/career/new?start=takeover&org=team-vitality");
  await shoot("takeover");
  await click("Next");
  await click("Take over", { settle: 5000 });
  await click("Go to HQ", { settle: 4000 });
  await shoot("board"); // the board's mandate, over HQ
  await click("Start the season", { settle: 2500 });
  // The tour and the beta notice, when they open.
  if (/skip/i.test(await dialogText())) await click("Skip", { within: "[role=dialog]" });
  if (/start my career/i.test(await dialogText())) await click("Start my career", { within: "[role=dialog]" });
  await shoot("hq");
  for (const [id, path] of [
    ["calendar", "/career/calendar"],
    ["market", "/career/market"],
    ["finances", "/career/finances"],
  ]) {
    await go(path);
    await shoot(id);
  }

  // Into the first event: skip ahead until the day's button opens it, then play it out.
  await go("/career");
  for (let i = 0; i < 8; i++) {
    const next = await evaluate(
      `[...document.querySelectorAll("button, a")].map((b) => b.innerText.trim()).find((t) => /^(Advance: |Skip to |Play · )/i.test(t)) ?? ""`,
    );
    if (!next) throw new Error("no way to the first event from HQ");
    await click(next, { settle: 6000 });
    if ((await evaluate("location.pathname")) === "/career/event") break;
  }
  await click("Play it out", { settle: 5000 });
  await click("Pause", { settle: 800 });
  await shoot("matchday");

  // A founded club's crest step.
  await go("/career/new?start=found");
  await evaluate(`(() => {
    const set = (el, v) => {
      Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set.call(el, v);
      el.dispatchEvent(new Event("input", { bubbles: true }));
    };
    const inputs = [...document.querySelectorAll("main input")];
    set(inputs[0], "Jaguar Esports");
    set(inputs[2], "Sam Okoye");
    return true;
  })()`);
  await click("Next");
  await evaluate(`([...document.querySelectorAll("main button")].find((b) => /jaguar/i.test(b.getAttribute("aria-label") ?? ""))?.click(), true)`);
  await wait(800);
  await shoot("found");

  for (const [id, png] of shots) {
    for (const [width, suffix] of [
      [1600, ""],
      [900, "-900"],
      [640, "-640"],
    ]) {
      const out = join(OUT, `career-${id}${suffix}.webp`);
      const info = await sharp(png)
        .resize(width, Math.round((width * 10) / 16), { kernel: "lanczos3" })
        .webp({ quality: 80, effort: 6, smartSubsample: true })
        .toFile(out);
      console.log(`  ${out}: ${Math.round(info.size / 1024)} KB`);
    }
  }
} finally {
  ws?.close();
  chrome.kill();
  await wait(500);
  rmSync(profile, { recursive: true, force: true });
}
