#!/usr/bin/env node
/**
 * v2.4 (DESIGN-DECISIONS #452): the Player Career landing's captures, from the
 * game itself: public/landing/career-player-<id>.webp (1600 × 1000) and -900.webp,
 * the files `careerShotSrc("player-<id>")` serves.
 *
 *   PLAYER_SHOTS=<folder> npx vitest run src/store/playerShots.probe.test.ts   # one career, saved at the moments below
 *   npm run build && npm run preview:static                                    # or any static server of out/
 *   node scripts/capture-player-shots.mjs <folder> [http://127.0.0.1:8787] [id ...]
 *
 *   node scripts/capture-player-shots.mjs <folder> _ match:<n>                 # the match frame you chose
 *
 * Playwright, a throwaway profile per shot, English, 1280 × 800 at 2x. Needs a
 * browser with WebGL for the home and the match (software rendering is enough).
 * Look at the captures before committing them, then re-run scripts/build-og-career.mjs.
 */
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import sharp from "sharp";

const { chromium } = createRequire(import.meta.url)("playwright");
const [folder, base = "http://127.0.0.1:8787", ...only] = process.argv.slice(2);
if (!folder) {
  console.error("capture-player-shots: name the folder the probe wrote");
  process.exit(1);
}
const OUT = join(process.cwd(), "public", "landing");
const KEY = "rocket-draft:player:v1";

/** id → the save it opens, the address inside /player, and how long the picture takes to settle. */
const SHOTS = {
  home: { save: "pro", hash: "", wait: 3000 },
  ranked: { save: "pro", hash: "#compete/ranked", wait: 2500 },
  training: { save: "pro", hash: "#player/training", wait: 2500 },
  offer: { save: "offer", hash: "#team/offers", wait: 2500 },
  match: { save: "match", hash: "", wait: 3000, play: true },
  legacy: { save: "retired", hash: "", wait: 3000 },
};

const pick = only.find((id) => id.startsWith("match:"));
if (pick) {
  await write("match", readFileSync(join(resolve(folder), `match-${pick.slice(6)}.png`)));
  process.exit(0);
}

const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"] });
await Promise.all(
  Object.entries(SHOTS)
    .filter(([id]) => !only.length || only.includes(id))
    .map(async ([id, shot]) => {
      const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2, locale: "en-US" });
      const save = readFileSync(join(resolve(folder), `${shot.save}.json`), "utf8");
      await context.addInitScript(([key, value]) => localStorage.getItem(key) ?? localStorage.setItem(key, value), [KEY, save]);
      const page = await context.newPage();
      await page.goto(`${base}/player${shot.hash}`);
      await page.waitForTimeout(shot.wait);
      // The news and the results that open over the page: the shot is the page itself.
      for (let n = 0; n < 8 && (await page.locator('[role="dialog"]').count()); n++) {
        await page.keyboard.press("Escape");
        await page.waitForTimeout(500);
      }
      const on = page.getByRole("button", { name: "Carry on", exact: true });
      if (await on.count()) {
        await on.first().click();
        await page.waitForTimeout(1200);
      }
      if (shot.play) await playMatch(page);
      else await write(id, await page.screenshot({ timeout: 90_000 }));
      await context.close();
    }),
);
await browser.close();

/** The match is the stage alone, wider (`PLAYER_STAGE_SHOT_SIZE`), without the boost gauge and the controls under it; a page is 16:10. */
async function write(id, png) {
  const ratio = id === "match" ? 730 / 1600 : 0.625;
  for (const [width, suffix] of [[1600, ""], [900, "-900"], [640, "-640"]])
    await sharp(png).resize(width, Math.round(width * ratio), { position: "top" }).webp({ quality: 82 }).toFile(join(OUT, `career-player-${id}${suffix}.webp`));
  console.log(`  career-player-${id}`);
}

/** The first game of the event on the stage: fourteen moments, as match-<n>.png in the probe's folder. The frames
 *  depend on the machine, so a person picks one (`match:<n>`). */
async function playMatch(page) {
  await page.getByRole("button", { name: "Start the series" }).last().click();
  await page.locator("canvas").last().waitFor({ timeout: 40_000 });
  await page.waitForTimeout(5000);
  for (let n = 0; n < 14; n++) {
    await page.waitForTimeout(1500);
    const clip = await page.evaluate(async () => {
      const stage = [...document.querySelectorAll("canvas")].sort((a, b) => b.clientWidth - a.clientWidth)[0];
      window.scrollTo({ top: stage.getBoundingClientRect().top + scrollY - 100, behavior: "instant" });
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      const { x, y, width, height } = stage.getBoundingClientRect();
      return { x, y, width, height };
    });
    await page.screenshot({ path: join(resolve(folder), `match-${n}.png`), clip, timeout: 60_000 });
  }
}
