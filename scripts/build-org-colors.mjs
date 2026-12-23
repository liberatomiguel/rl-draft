#!/usr/bin/env node
/**
 * One colour per organization, read from its logo: src/generated/org-colors.json
 * ({ "<orgId>": "#rrggbb" }). The career dresses a club's screens in it
 * (`lib/orgColor.ts`). A logo with no hue of its own (black, white, grey) is
 * left out and falls back to neutral. Re-run after adding or replacing a logo.
 *
 *   node scripts/build-org-colors.mjs
 */
import { readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import sharp from "sharp";

const DIR = join(process.cwd(), "public", "orgs");
const OUT = join(process.cwd(), "src", "generated", "org-colors.json");
/** Logos drawn in two tones or more: a flat silhouette would lose what is inside them. */
const OUT_INK = join(process.cwd(), "src", "generated", "org-ink.json");
/** Logos whose file carries a purer colour than the club prints. */
const PINNED = { "team-vitality": "#fae100", "gentle-mates": "#edb0e5", "gentle-mates-alpine": "#edb0e5" };
const SIZE = 48;
const FAR = 130;
const BINS = 24;

function hsl(r, g, b) {
  const max = Math.max(r, g, b) / 255;
  const min = Math.min(r, g, b) / 255;
  const l = (max + min) / 2;
  const d = max - min;
  if (d === 0) return [0, 0, l];
  const s = d / (1 - Math.abs(2 * l - 1));
  const [R, G, B] = [r / 255, g / 255, b / 255];
  const h = max === R ? ((G - B) / d + 6) % 6 : max === G ? (B - R) / d + 2 : (R - G) / d + 4;
  return [h * 60, s, l];
}

const out = {};
const ink = [];
const files = readdirSync(DIR).filter((f) => f.endsWith(".png") && !f.includes("@")).sort();
await Promise.all(
  files.map(async (file) => {
    const { data } = await sharp(join(DIR, file))
      .resize(SIZE, SIZE, { fit: "inside" })
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });
    const bins = Array.from({ length: BINS }, () => ({ w: 0, r: 0, g: 0, b: 0 }));
    let opaque = 0;
    let black = 0;
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] < 160) continue;
      opaque += 1;
      if (Math.max(data[i], data[i + 1], data[i + 2]) < 60) black += 1;
      const [h, s, l] = hsl(data[i], data[i + 1], data[i + 2]);
      if (s < 0.28 || l < 0.12 || l > 0.93) continue;
      // A vivid pixel says more about the brand than a muddy one.
      const w = s * (1 - Math.abs(l - 0.5));
      const bin = bins[Math.floor((h / 360) * BINS) % BINS];
      bin.w += w;
      bin.r += data[i] * w;
      bin.g += data[i + 1] * w;
      bin.b += data[i + 2] * w;
    }
    const top = bins.reduce((a, b) => (b.w > a.w ? b : a));
    // Under 4 % of the mark: a stray accent, not the club's colour.
    if (top.w < opaque * 0.04) {
      if (black > opaque * 0.3) ink.push(file.slice(0, -4));
      return;
    }
    const hex = [top.r, top.g, top.b].map((v) => Math.round(v / top.w).toString(16).padStart(2, "0")).join("");
    out[file.slice(0, -4)] = `#${hex}`;
    // How much of the mark is far from its main colour (black eyes, white letters, a second colour).
    const main = [top.r, top.g, top.b].map((v) => v / top.w);
    let far = 0;
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] < 160) continue;
      if (Math.hypot(data[i] - main[0], data[i + 1] - main[1], data[i + 2] - main[2]) > FAR) far += 1;
    }
    if (far > opaque * 0.18) ink.push(file.slice(0, -4));
  }),
);
Object.assign(out, PINNED);
const sorted = Object.fromEntries(Object.entries(out).sort(([a], [b]) => (a < b ? -1 : 1)));
writeFileSync(OUT, `${JSON.stringify(sorted, null, 0).replaceAll('","', '",\n"')}\n`);
writeFileSync(OUT_INK, `${JSON.stringify(ink.sort())}\n`);
console.log(`org-colors: ${Object.keys(sorted).length} of ${files.length} logos have a colour`);
