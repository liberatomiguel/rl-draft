#!/usr/bin/env node
/**
 * Records the looping preview clips of the career's match-view choice cards
 * (Results / Highlights / Full match) from the real game, plus a poster each:
 *
 *   public/career/match-view/off.mp4         Results: the match center plays game 1
 *                                            (clock, score, goal lines), loops on 5:00
 *   public/career/match-view/highlights.mp4  Highlights: a goal's build-up, the GOAL
 *                                            banner, then the REPLAY
 *   public/career/match-view/full.mp4        Full match: 3-2-1, kickoff and open play
 *   public/career/match-view/<view>.jpg      posters (480x270)
 *
 * Clips are H.264 (yuv420p, +faststart, no audio), 480x270, 30 fps, ~4.8 s.
 *
 * How it works: it launches its own headless Chrome (GPU on, so the WebGL viewer
 * renders) with a throwaway profile and drives the dev server over the DevTools
 * protocol. It starts a fresh career (takes over MIBR in SAM), advances to the
 * first Regional Series lobby, keeps that save, then plays the first series once
 * per match view. Each run is screencast with the page clock slowed down
 * (performance.now, requestAnimationFrame, timers and CSS animations at --slow ×
 * real time), because headless Chrome only delivers a few frames a second of the
 * WebGL viewer. The frames are put back on the game's own timeline and resampled
 * to 30 fps with ffmpeg. Each clip's window comes from the page itself (the clock
 * reading 5:00, the 3-2-1 countdown, the goal banner), so it follows the game
 * when timings change.
 *
 * Prerequisites:
 *   - the dev server running with the staging flags on (career mode and the match
 *     viewer enabled), default http://localhost:3230;
 *   - ffmpeg on PATH;
 *   - Chrome or Edge installed (or CHROME_PATH=<path to the executable>).
 *
 * Run (from the repo root):
 *   node scripts/record-match-view-clips.mjs
 *   options: --base=http://localhost:3230  --lang=en (en | pt | fr: the UI language
 *            in the clips; en is the tested one)  --out=public/career/match-view
 *            --only=off,highlights,full  --seed=3658915987 (the career world)
 *            --slow=0.2  --crf=24  --port=9351
 *            --keep (keep the raw frames, printed at the end)
 *
 * It takes about 4 minutes. It writes nothing but the files above.
 */
import { spawn, execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const arg = (name, fallback) => {
  const hit = process.argv.find((a) => a.startsWith(`--${name}=`));
  return hit ? hit.slice(name.length + 3) : fallback;
};
const BASE = arg("base", "http://localhost:3230").replace(/\/$/, "");
const LANG = arg("lang", "en");
const OUT = resolve(ROOT, arg("out", "public/career/match-view"));
const ONLY = arg("only", "off,highlights,full").split(",");
const SLOW = Number(arg("slow", "0.2"));
const CRF = arg("crf", "24");
const PORT = Number(arg("port", "9351"));
const KEEP = process.argv.includes("--keep");
// The career's world seed. 3658915987 gives MIBR - BS+COMPETITION: a 0-3 game 1 that
// fits a 4.7 s loop and a goal early in the highlights reel.
const SEED = Number(arg("seed", "3658915987")) >>> 0;

const W = 1600;
const H = 900;
const CLIP_W = 480;
const CLIP_H = 270;
const FPS = 30;
const POSTER_MAX_BYTES = 30 * 1024;

const PREFS = {
  off: { matchView: "off", matchdayMode: "quick" },
  highlights: { matchView: "highlights", matchdayMode: "custom", matchdayStopAt: "every", playbackDefault: "full" },
  full: { matchView: "full", matchdayMode: "custom", matchdayStopAt: "every", playbackDefault: "full" },
};
// Button labels in the three UI languages (the setup itself always runs in English).
const PLAY_IT_OUT = /^(Play it out|Jogar a s[ée]rie|Suivre en direct)$/i;
const PLAY_SERIES = /^(Play the series|Jogar a s[ée]rie|Jouer la s[ée]rie)$/i;
const LOADING = /(Setting up the arena|Preparando a arena|Pr[ée]paration de l.ar[èe]ne)/i;

const started = Date.now();
const elapsed = () => `${((Date.now() - started) / 1000).toFixed(0)}s`;
const log = (...a) => console.log(`[${elapsed()}]`, ...a);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const fail = (msg) => {
  throw new Error(msg);
};

// ---------------------------------------------------------------- Chrome + CDP
const CANDIDATES = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
  process.env.LOCALAPPDATA && join(process.env.LOCALAPPDATA, "Google/Chrome/Application/chrome.exe"),
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
].filter(Boolean);
const chromePath = CANDIDATES.find((p) => existsSync(p));
if (!chromePath) {
  console.error("record-match-view-clips: no Chrome/Edge found, set CHROME_PATH");
  process.exit(1);
}
try {
  execFileSync("ffmpeg", ["-version"], { stdio: "ignore" });
} catch {
  console.error("record-match-view-clips: ffmpeg is not on PATH");
  process.exit(1);
}
try {
  await fetch(`${BASE}/match-viewer/manifest.json`);
} catch {
  console.error(`record-match-view-clips: nothing answers at ${BASE} (start the dev server first)`);
  process.exit(1);
}

const work = mkdtempSync(join(tmpdir(), "rd-clips-"));
const profileDir = join(work, "profile");
const chrome = spawn(
  chromePath,
  [
    "--headless=new",
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${profileDir}`,
    `--window-size=${W},${H}`,
    "--no-first-run",
    "--no-default-browser-check",
    "--lang=en-US",
    "--mute-audio",
    // The WebGL viewer needs a real GPU context in headless mode.
    "--ignore-gpu-blocklist",
    "--enable-gpu",
    ...(process.platform === "win32" ? ["--use-angle=d3d11"] : []),
    ...(process.env.CHROME_NO_SANDBOX ? ["--no-sandbox"] : []),
    "about:blank",
  ],
  { stdio: "ignore" },
);
let chromeGone = false;
const killChrome = () => {
  if (chromeGone) return;
  chromeGone = true;
  try {
    if (process.platform === "win32") execFileSync("taskkill", ["/pid", String(chrome.pid), "/T", "/F"], { stdio: "ignore" });
    else chrome.kill("SIGKILL");
  } catch {
    /* already gone */
  }
};
process.on("exit", killChrome);

let target;
for (let i = 0; i < 75 && !target; i++) {
  try {
    const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
    target = list.find((t) => t.type === "page");
  } catch {
    await sleep(200);
  }
}
if (!target) fail(`Chrome did not open its DevTools port ${PORT}`);
const ws = new WebSocket(target.webSocketDebuggerUrl);
await new Promise((r) => ws.addEventListener("open", r, { once: true }));
let seq = 0;
const pending = new Map();
const listeners = new Map();
ws.addEventListener("message", (ev) => {
  const m = JSON.parse(ev.data);
  if (m.id && pending.has(m.id)) {
    pending.get(m.id)(m);
    pending.delete(m.id);
  } else if (m.method) listeners.get(m.method)?.(m.params);
});
const send = (method, params = {}) =>
  new Promise((res) => {
    const id = ++seq;
    pending.set(id, res);
    ws.send(JSON.stringify({ id, method, params }));
  });
/** Runs `js` as the body of an async function in the page and returns its value. */
const run = async (js) => {
  const r = await send("Runtime.evaluate", { expression: `(async()=>{${js}})()`, awaitPromise: true, returnByValue: true });
  if (r.result?.exceptionDetails) fail(`page script: ${r.result.exceptionDetails.exception?.description ?? r.result.exceptionDetails.text}`);
  return r.result?.result?.value;
};
const go = async (path) => {
  await send("Page.navigate", { url: BASE + path });
  await sleep(1200);
  for (let i = 0; i < 100; i++) {
    if ((await run(`return document.readyState`)) === "complete") return;
    await sleep(150);
  }
};
/** Polls `js` (a function body returning a truthy value when done) until it is truthy. */
const waitFor = async (js, what, ms = 30000, every = 250) => {
  const end = Date.now() + ms;
  while (Date.now() < end) {
    const v = await run(js);
    if (v) return v;
    await sleep(every);
  }
  fail(`timed out waiting for ${what}`);
};
/** Clicks the first visible, enabled element in `scope` whose text matches `re`. */
const clickJs = (scope, re) => `
  const el = [...document.querySelectorAll(${JSON.stringify(scope)})].find((b) =>
    b.offsetParent !== null && !b.disabled && ${re}.test(b.textContent.trim().replace(/\\s+/g, " ")));
  if (!el) return false;
  el.click();
  return true;`;
const click = (scope, re, what = String(re)) => waitFor(clickJs(scope, re), what, 60000, 300);

await send("Page.enable");
await send("Animation.enable");
await send("Emulation.setDeviceMetricsOverride", { width: W, height: H, deviceScaleFactor: 1, mobile: false });
// A pt-BR browser, like the one the seed was picked on (the manager's nationality
// and the default region come from it). The UI language is set apart (--lang).
const { result: version } = await send("Browser.getVersion");
await send("Network.setUserAgentOverride", { userAgent: version.userAgent, acceptLanguage: "pt-BR,pt;q=0.9,en;q=0.8" });

// ---------------------------------------------------------------- the career
/** Writes localStorage on the app's origin before the app boots (a static file of the same origin). */
const seedStorage = async (entries) => {
  await go("/match-viewer/manifest.json");
  await run(`localStorage.clear(); const d = ${JSON.stringify(entries)}; for (const [k, v] of Object.entries(d)) localStorage.setItem(k, v); return true;`);
};
const settings = (lang) => JSON.stringify({ state: { lang }, version: 0 });

log(`new career: take over MIBR (SAM), world seed ${SEED}`);
await seedStorage({ "rocket-draft:settings:v1": settings("en") });
await go("/career/new");
// The takeover screen draws its world seed on mount (rng.ts randomSeed: Date.now() ^
// Math.random()). Pin both for that moment so every run plays the same series.
await run(`window.__realNow = Date.now; window.__realRandom = Math.random; Date.now = () => ${SEED}; Math.random = () => 0; return true;`);
await click("main button", /^Take over an org/i, "the Take over an organization card");
await waitFor(`return !!document.querySelector("main [role=tab]")`, "the region tabs");
await run(`Date.now = window.__realNow; Math.random = window.__realRandom; return true;`);
await click("main [role=tab]", /^SAM$/, "the SAM tab");
await click("main [role=radio]", /^MIBR/, "the MIBR row");
await click("main button", /^Next$/, "Next");
await click("main button", /^Take over$/, "Take over");
await click("button", /^Start the season$/, "Start the season");

log("advance to the first Regional Series");
// Tour chapters and notices are walked with Next/Continue, never Skip: a skip
// stamps every tour as seen, which also keeps the beta notice from closing.
const DIALOG_OK = /^(Next|Continue|Done|Got it|OK|Close|Start my career|Go to (the )?HQ|Let's go)$/i;
/** The next button on the way to the lobby ("LOBBY" once there); clicks it when asked. */
const stepJs = (doClick) => `
  const txt = (b) => b.textContent.trim().replace(/\\s+/g, " ");
  const vis = (b) => b.offsetParent !== null && !b.disabled;
  const dialog = [...document.querySelectorAll("[role=dialog] button")].filter(vis);
  const main = [...document.querySelectorAll("main button")].filter(vis);
  if (!dialog.length && location.pathname.startsWith("/career/event") && main.some((b) => ${PLAY_IT_OUT}.test(txt(b)))) return "LOBBY";
  const pick = dialog.find((b) => ${DIALOG_OK}.test(txt(b)))
    ?? (dialog.length ? null : main.find((b) => /^Skip to .*Regional Series/i.test(txt(b))))
    ?? (dialog.length ? null : main.find((b) => /^Continue$/i.test(txt(b))))
    ?? (dialog.length ? null : main.find((b) => /^Play \\u00b7 .*Regional Series/i.test(txt(b))));
  if (!pick) return "wait " + location.pathname + " " + dialog.map(txt).join("|");
  ${doClick ? "pick.click();" : ""}
  return txt(pick).slice(0, 48) + " @" + location.pathname;`;
let lobby = false;
let state = "";
const lobbyBy = Date.now() + 240000;
while (!lobby && Date.now() < lobbyBy) {
  state = await run(stepJs(false));
  if (state === "LOBBY") lobby = true;
  else if (state.startsWith("wait")) await sleep(700);
  else {
    await run(stepJs(true));
    // The dev server may compile the next route for a while: wait for the click
    // to land (the same button still showing) before clicking anything again.
    const landBy = Date.now() + 45000;
    while (Date.now() < landBy && (await run(stepJs(false))) === state) await sleep(500);
    await sleep(400);
  }
}
if (!lobby) fail(`never reached the Regional Series lobby (last: ${state})`);
const snapshot = await run(`return Object.fromEntries(Object.keys(localStorage).map((k) => [k, localStorage.getItem(k)]))`);
log("at the lobby, save kept");

// ---------------------------------------------------------------- recording
/** Logs (wall-clock seconds) each change of the clock, countdown, goal banner and replay tag. */
const EVENT_LOGGER = `
  if (window.__mvLog) return true;
  window.__mvLog = [];
  let last = "";
  const read = () => {
    const timer = document.querySelector("main [role=timer] [aria-hidden]") ?? document.querySelector("main [role=timer]");
    const count = document.querySelector(".mv-count");
    const goal = document.querySelector(".mv-goal");
    const replay = document.querySelector(".mv-replay");
    const canvas = document.querySelector("main canvas[data-engine]");
    const box = canvas?.getBoundingClientRect();
    return {
      canvas: box && box.width ? [box.x, box.y, box.width, box.height].map(Math.round).join(",") : null,
      clock: timer ? timer.textContent.trim() : null,
      count: count && !count.hidden ? count.textContent.trim() : null,
      goal: !!goal && goal.classList.contains("on"),
      replay: !!replay && !replay.hidden,
    };
  };
  const tick = () => {
    const s = read();
    const key = JSON.stringify(s);
    if (key !== last) { last = key; window.__mvLog.push({ t: Date.now() / 1000, ...s }); }
  };
  new MutationObserver(tick).observe(document.body, { subtree: true, childList: true, attributes: true, characterData: true });
  tick();
  return true;`;

/** Slows the page clock to k × real time (k = 1 restores it). */
const setClock = async (k) => {
  await run(`
    if (!window.__dil) {
      const realNow = performance.now.bind(performance);
      const st = { k: 1, base: realNow(), vbase: realNow(), realNow };
      st.vnow = () => st.vbase + (st.realNow() - st.base) * st.k;
      window.__dil = st;
      performance.now = st.vnow;
      const raf = window.requestAnimationFrame.bind(window);
      window.requestAnimationFrame = (cb) => raf(() => cb(st.vnow()));
      const sto = window.setTimeout.bind(window);
      const sti = window.setInterval.bind(window);
      window.setTimeout = (fn, d, ...a) => sto(fn, (Number(d) || 0) / st.k, ...a);
      window.setInterval = (fn, d, ...a) => sti(fn, (Number(d) || 0) / st.k, ...a);
    }
    const st = window.__dil;
    st.vbase = st.vnow(); st.base = st.realNow(); st.k = ${k};
    return true;`);
  await send("Animation.setPlaybackRate", { playbackRate: k });
};

/** Screencasts into dir until `done(events)` says stop; returns frames [{t, file}] and the event log. */
const record = async (dir, k, done, maxRealMs) => {
  mkdirSync(dir, { recursive: true });
  const frames = [];
  let lastKept = -Infinity;
  listeners.set("Page.screencastFrame", (p) => {
    send("Page.screencastFrameAck", { sessionId: p.sessionId });
    const t = p.metadata.timestamp;
    if ((t - lastKept) * k < 1 / 45) return; // plenty for a 30 fps clip, spares the disk
    lastKept = t;
    const file = join(dir, `f${String(frames.length).padStart(5, "0")}.jpg`);
    writeFileSync(file, Buffer.from(p.data, "base64"));
    frames.push({ t, file });
  });
  await run(`if (!document.getElementById("rec-css")) { const s = document.createElement("style"); s.id = "rec-css"; s.textContent = "nextjs-portal{display:none!important}"; document.head.appendChild(s); } return true;`);
  await send("Page.startScreencast", { format: "jpeg", quality: 85, maxWidth: W, maxHeight: H, everyNthFrame: 1 });
  const end = Date.now() + maxRealMs;
  let events = [];
  while (Date.now() < end) {
    await sleep(250);
    events = await run(`return window.__mvLog`);
    if (done(events)) break;
  }
  await send("Page.stopScreencast");
  await sleep(300);
  listeners.delete("Page.screencastFrame");
  writeFileSync(join(dir, "events.json"), JSON.stringify(events ?? [], null, 1));
  return { frames, events };
};

/** Encodes frames (game time = (t - t0) × k) from `start` for `len` game seconds, cropped, at 30 fps. */
const encode = (frames, k, crop, start, len, file) => {
  frames.sort((a, b) => a.t - b.t);
  const t0 = frames[0].t;
  const g = frames.map((f) => (f.t - t0) * k);
  const lines = [];
  let j = 0;
  let n = 0;
  for (let t = start; t < start + len - 1e-6; t += 1 / FPS) {
    while (j + 1 < frames.length && g[j + 1] <= t) j++;
    lines.push(`file '${frames[j].file.replace(/\\/g, "/")}'`, `duration ${(1 / FPS).toFixed(6)}`);
    n++;
  }
  lines.push(lines.at(-2));
  const list = join(dirname(frames[0].file), "list.txt");
  writeFileSync(list, lines.join("\n"));
  // JPEG frames are full range: convert to limited-range yuv420p, the one every player expects.
  const vf = `crop=${crop.w}:${crop.h}:${crop.x}:${crop.y},scale=${CLIP_W}:${CLIP_H}:flags=lanczos:out_range=tv,fps=${FPS},format=yuv420p`;
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", list, "-vf", vf, "-an",
    "-c:v", "libx264", "-profile:v", "main", "-level", "3.1", "-preset", "slow", "-crf", CRF, "-color_range", "tv", "-movflags", "+faststart", file]);
  return n;
};

/** Writes the source frame nearest game time `at` as a 480x270 poster under the size budget. */
const poster = (frames, k, crop, at, file) => {
  const t0 = frames[0].t;
  const f = frames.reduce((best, x) => (Math.abs((x.t - t0) * k - at) < Math.abs((best.t - t0) * k - at) ? x : best));
  const vf = `crop=${crop.w}:${crop.h}:${crop.x}:${crop.y},scale=${CLIP_W}:${CLIP_H}:flags=lanczos`;
  for (const q of [5, 6, 7, 8, 10, 12]) {
    execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", f.file, "-vf", vf, "-q:v", String(q), file]);
    if (statSync(file).size <= POSTER_MAX_BYTES) return;
  }
};

/** Puts the lobby save back with this match view and opens the lobby. */
const openLobby = async (view) => {
  const entries = { ...snapshot };
  const career = JSON.parse(entries["rocket-draft:career:v1"]);
  const save = career.state.slots[career.state.activeSlot];
  save.prefs = { ...save.prefs, ...PREFS[view] };
  entries["rocket-draft:career:v1"] = JSON.stringify(career);
  entries["rocket-draft:settings:v1"] = settings(LANG);
  await seedStorage(entries);
  await go("/career/event");
  await waitFor(clickJs("main button", PLAY_IT_OUT).replace("el.click();", ""), "the lobby's play button");
  await run(EVENT_LOGGER);
};

/** The canvas of the viewer, centred, as a 16:9 crop. */
const viewerCrop = async () => {
  const r = await run(`
    const c = document.querySelector("main canvas[data-engine]") ?? document.querySelector("main canvas");
    c.scrollIntoView({ block: "center" });
    await new Promise((res) => setTimeout(res, 300));
    const b = c.getBoundingClientRect();
    const r = (el) => { if (!el) return null; const q = el.getBoundingClientRect(); return [q.x, q.y, q.width, q.height].map(Math.round).join(","); };
    return { x: b.x, y: b.y, w: b.width, h: b.height,
      debug: "canvas " + r(c) + " hud " + r(document.querySelector(".mv-hud")) + " board " + r(document.querySelector(".mv-board")) + " goal " + r(document.querySelector(".mv-goal")) + " vp " + innerWidth + "x" + innerHeight };`);
  log(`viewer: ${r.debug}`);
  const w = Math.floor(Math.min(r.w, (r.h * 16) / 9) / 2) * 2;
  const h = Math.floor((w * 9) / 16 / 2) * 2;
  return { w, h, x: Math.round(r.x + (r.w - w) / 2), y: Math.round(r.y + (r.h - h) / 2) };
};

const VIEWER_READY = `
  const hud = document.querySelector(".mv-hud");
  return !!hud && !!document.querySelector("main canvas") && !${LOADING}.test(document.querySelector("main")?.innerText ?? "");`;

const g = (t, t0, k) => (t - t0) * k;
const results = [];
mkdirSync(OUT, { recursive: true });

for (const view of ONLY) {
  // The full-match viewer is the heaviest to paint headless: slow it twice as much.
  const kv = view === "full" ? SLOW / 2 : SLOW;
  if (!PREFS[view]) fail(`unknown view ${view}`);
  log(`${view}: play the series`);
  await openLobby(view);
  const dir = join(work, view);
  let rec;
  let crop;
  let start;
  let len;
  let posterAt;
  let note = "";

  if (view === "off") {
    // Results: no viewer. The match center runs game 1 in a few seconds; the clip
    // starts on game 1's 5:00 and ends on game 2's 5:00, so it loops cleanly. The
    // clock is slowed here too: headless Chrome may paint only ~5 frames a second.
    const k = kv;
    const firstChangeAfter = (ev, i) => ev.findIndex((e, j) => j > i && e.clock && e.clock !== "5:00");
    const marks = (ev) => {
      const a = ev.findIndex((e) => e.clock === "5:00");
      const b = a < 0 ? -1 : firstChangeAfter(ev, a);
      const c = b < 0 ? -1 : ev.findIndex((e, j) => j > b && e.clock === "5:00");
      const d = c < 0 ? -1 : firstChangeAfter(ev, c);
      return { a, c, d };
    };
    await setClock(k);
    const clickPlay = run(`await new Promise((r) => setTimeout(r, 300)); ${clickJs("main button", PLAY_IT_OUT)}`);
    rec = await record(dir, k, (ev) => ev && marks(ev).d >= 0 && Date.now() / 1000 > ev[marks(ev).d].t + 0.4 / k, 200000);
    await clickPlay;
    await setClock(1);
    const ev = rec.events;
    const { a, c, d } = marks(ev);
    if (d < 0) fail("off: the match center never reached game 2");
    const t0 = Math.min(...rec.frames.map((f) => f.t));
    // +0.2 s: the score digits fade in after the clock. The 5:00 hold is split
    // across the loop point (end of the clip, then its start).
    start = g(ev[a].t, t0, k) + 0.2;
    len = Math.min(g(ev[c].t, t0, k) + 0.25, g(ev[d].t, t0, k) - 0.04) - start;
    if (len > 5.2) note = ` (game 1 runs ${len.toFixed(1)} s: try another --seed)`;
    const zero = ev.find((e) => e.clock === "0:00");
    posterAt = zero ? g(zero.t, t0, k) + 0.5 : start + 3.5;
    const card = await run(`
      const p = document.querySelector("main [role=timer]")?.closest(".panel-strong");
      if (!p) return null;
      const b = p.getBoundingClientRect();
      return { x: b.x, y: b.y, w: b.width };`);
    if (!card) fail("off: no match center card");
    const w = Math.round(card.w + 2) & ~1;
    crop = { w, h: Math.round((w * 9) / 16) & ~1, x: Math.round(card.x - 1), y: Math.round(card.y - 15) };
  } else {
    await click("main button", PLAY_IT_OUT, "the lobby's play button");
    await sleep(1500);
    await click("main button", PLAY_SERIES, "the plan's play button");
    await waitFor(VIEWER_READY, "the viewer", 60000, 100);
    crop = await viewerCrop();
    // Slow the clock before the countdown's "3" is over: the clip starts on "2".
    await setClock(kv);
    const realPerGame = 1 / kv;
    if (view === "full") {
      // Full match: from the countdown's "2", through kickoff, into open play.
      const two = (ev) => ev?.find((e) => e.count === "2");
      rec = await record(dir, kv, (ev) => two(ev) && Date.now() / 1000 > two(ev).t + 5.4 * realPerGame, 240000);
      const at = two(rec.events);
      if (!at) fail("full: no countdown seen");
      const t0 = Math.min(...rec.frames.map((f) => f.t));
      start = g(at.t, t0, kv) + 0.25; // the frame lands a little after the DOM change
      len = 4.8;
      posterAt = start + 3.3;
    } else {
      // Highlights: 1.3 s of build-up, the goal and its banner, then the REPLAY.
      const goal = (ev) => ev?.find((e) => e.goal);
      rec = await record(dir, kv, (ev) => goal(ev) && Date.now() / 1000 > goal(ev).t + 3.8 * realPerGame, 240000);
      const at = goal(rec.events);
      if (!at) fail("highlights: no goal within the recording");
      const t0 = Math.min(...rec.frames.map((f) => f.t));
      start = Math.max(0, g(at.t, t0, kv) - 1.32);
      len = 4.85;
      posterAt = g(at.t, t0, kv) + 0.2;
      const replay = rec.events.find((e) => e.replay && e.t > at.t);
      if (!replay || g(replay.t, t0, kv) > start + len) note = " (no REPLAY tag inside the window)";
    }
    await setClock(1);
    // The page can still move the viewer after it is ready (a header appears above
    // it): crop where the canvas was when the clip starts.
    const t0 = Math.min(...rec.frames.map((f) => f.t));
    const wallStart = t0 + start / kv;
    const placed = rec.events.filter((e) => e.canvas && e.t <= wallStart).at(-1) ?? rec.events.find((e) => e.canvas);
    if (placed) {
      const [x, y, w0, h0] = placed.canvas.split(",").map(Number);
      const w = Math.floor(Math.min(w0, (h0 * 16) / 9) / 2) * 2;
      const h = Math.floor((w * 9) / 16 / 2) * 2;
      crop = { w, h, x: Math.round(x + (w0 - w) / 2), y: Math.round(y + (h0 - h) / 2) };
    }
    const moves = new Set(rec.events.filter((e) => e.canvas && e.t > wallStart && e.t < wallStart + len / kv).map((e) => e.canvas));
    if (moves.size > 1 || (moves.size === 1 && !moves.has(placed?.canvas))) note += " (the viewer moved during the clip)";
    log(`${view}: crop ${crop.w}x${crop.h} at ${crop.x},${crop.y}`);
  }

  const file = join(OUT, `${view}.mp4`);
  const n = encode(rec.frames, kv, crop, start, len, file);
  poster(rec.frames, kv, crop, posterAt, join(OUT, `${view}.jpg`));
  const kb = (p) => `${(statSync(p).size / 1024).toFixed(0)} KB`;
  results.push(`${view}.mp4 ${kb(file)}, ${(n / FPS).toFixed(2)} s; ${view}.jpg ${kb(join(OUT, `${view}.jpg`))}${note}`);
  log(`${view}: ${rec.frames.length} frames kept, clip ${start.toFixed(2)}–${(start + len).toFixed(2)} s game time${note}`);
}

// ---------------------------------------------------------------- done
// Browser.close may never answer (the socket goes first): fire it, then make sure.
send("Browser.close").catch(() => {});
await sleep(1000);
killChrome();
ws.close();
let cleaned = false;
for (let i = 0; i < 60 && !cleaned; i++) {
  try {
    rmSync(KEEP ? profileDir : work, { recursive: true, force: true });
    cleaned = true;
  } catch {
    await sleep(500); // Chrome's last processes still hold the profile
  }
}
if (!cleaned) console.log(`Could not remove ${KEEP ? profileDir : work}: delete it by hand.`);
console.log(`\nWrote to ${OUT} in ${elapsed()}:\n  ${results.join("\n  ")}`);
if (KEEP) console.log(`Raw frames kept in ${work}`);
process.exit(0);
