/**
 * Builds the room into `public/room`: the engine (one hashed file), the shop's pictures and `manifest.json`.
 * `npm run build:room` does all of it; `npm run build:room -- --engine` only the engine; `-- --art=dog,home` only those pictures;
 * `-- --packs` the smooth solids (`pack.mjs`) and the engine. Any build but `--engine` makes the solids again.
 */

import { createHash } from "node:crypto";
import { createRequire } from "node:module";
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import sharp from "sharp";
import { pack } from "./pack.mjs";
import { serve } from "./serve.mjs";

// Playwright is the machine's own (it is not a dependency of the game).
const { chromium } = createRequire(import.meta.url)("playwright");

const VERSION = "1.0.0";
const PORT = 4177;
const here = fileURLToPath(new URL(".", import.meta.url));
const out = fileURLToPath(new URL("../../public/room/", import.meta.url));
const hash = (b) => createHash("sha256").update(b).digest("hex").slice(0, 8);

const levels = (id, from, to) => Array.from({ length: to - from + 1 }, (_, i) => [`${id}-${from + i}`, id, from + i]);
const ART = [
  ...levels("controller", 0, 5), ...levels("monitor", 0, 5), ...levels("pc", 0, 5), ...levels("net", 0, 3), ...levels("screen2", 1, 2), ...levels("chair", 0, 4), ...levels("studio", 1, 3), ...levels("center", 1, 3), ...levels("home", 0, 5),
  ...["poster", "lights", "sofa", "dog", "arcade", "gym", "car", "trophies", "sports", "spa", "jet", "yacht"].map((k) => [k, k]),
  ...["agent", "mechCoach", "analyst", "creator", "performance", "channel", "brand", "arena", "academy", "circuit", "family", "beach"].map((k) => [k, k]),
  ...["voltway", "driftcola", "keystroke", "halcyon", "loopwear", "orbitel", "peakfuel", "northseat"].map((k) => [k, k]),
  ...["others", "regionals", "majors", "worlds"].map((k, i) => [`cup-${k}`, "cup", i]),
];

const args = process.argv.slice(2);
const only = args.find((a) => a.startsWith("--art="))?.slice(6).split(",");
const engineOnly = args.includes("--engine");
const packsOnly = args.includes("--packs");
await mkdir(out, { recursive: true });
const old = JSON.parse(await readFile(`${out}manifest.json`, "utf8").catch(() => '{"art":{}}'));
const bundle = (entry, options) => build({ entryPoints: [`${here}src/${entry}`], bundle: true, format: "esm", target: "es2022", logLevel: "error", ...options });

const art = { ...old.art };
const packs = { ...old.packs };
let engine;
/** The engine knows the packs by name, so it comes after them. */
const makeEngine = async () => {
  const js = (await bundle("index.js", { minify: true, write: false, legalComments: "none", define: { ROOM_PACKS: JSON.stringify(packs) } })).outputFiles[0].contents;
  engine = `engine.${hash(js)}.js`;
  await writeFile(out + engine, js);
  return js.length;
};

if (!engineOnly) {
  await bundle("lab.js", { outfile: fileURLToPath(new URL("../../node_modules/.cache/room/lab.js", import.meta.url)) });
  const server = await serve(PORT);
  const browser = await chromium.launch({ args: ["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist"] });
  const page = await browser.newPage();
  await page.goto(`http://localhost:${PORT}/labs/room/blank.html`);
  const list = await page.evaluate(async (screen) => (await import("/node_modules/.cache/room/lab.js")).solids(screen), `/public/room/${old.screen}`);
  await page.close();
  for (const k in packs) delete packs[k];
  for (const [name, { file, tris, was }] of Object.entries(await pack(list))) {
    packs[name] = `solids-${name}.${hash(file)}.bin`;
    await writeFile(out + packs[name], file);
    console.log(`solids ${name}: ${Math.round(file.length / 1024)} KB, ${was} triangles to ${tris}`);
  }
  const queue = packsOnly ? [] : ART.filter(([key, id]) => !only || only.includes(key) || only.includes(id));
  let done = 0;
  const total = queue.length;
  const work = async () => {
    const page = await browser.newPage();
    await page.goto(`http://localhost:${PORT}/labs/room/blank.html`);
    while (queue.length) {
      const [key, id, level] = queue.shift();
      const home = id === "home";
      const [w, h] = home ? [760, 500] : id === "cup" ? [256, 256] : [384, 384];
      const url = await page.evaluate(
        async ({ id, level, w, h, home, screen }) => {
          const lab = await import("/node_modules/.cache/room/lab.js");
          if (!home) return lab.still(id, level, { w, h, samples: 72, state: { screen } });
          // A home as it is on the day he moves in, with the things of that time of his life.
          const m = (k) => Math.min(k, level);
          const gear = { controller: m(5), monitor: m(5), pc: m(5), net: m(3), screen2: level > 2 ? 1 : 0, chair: m(4), studio: 0, center: 0, home: level };
          return lab.scene({ gear, screen, chapter: level + 2 }, { w, h, samples: 60, scale: 2 });
        },
        { id, level, w, h, home, screen: `/public/room/${old.screen}` },
      );
      const png = Buffer.from(url.split(",")[1], "base64");
      const webp = await sharp(png).resize(w, h).webp({ quality: home ? 84 : 86, alphaQuality: 92, effort: 6, smartSubsample: true }).toBuffer();
      art[key] = `${key}.${hash(webp)}.webp`;
      await writeFile(out + art[key], webp);
      console.log(`${++done}/${total} ${key} ${Math.round(webp.length / 1024)} KB`);
    }
  };
  try {
    await Promise.all([1, 2, 3, 4].map(work));
  } finally {
    await browser.close();
    server.close();
  }
}

const bytes = await makeEngine();
const sorted = Object.fromEntries(ART.filter(([k]) => art[k]).map(([k]) => [k, art[k]]));
await writeFile(`${out}manifest.json`, `${JSON.stringify({ version: VERSION, engine, screen: old.screen, packs, art: sorted }, null, 2)}\n`);
// Whatever the manifest does not name is from an older build.
const keep = new Set(["manifest.json", engine, old.screen, ...Object.values(packs), ...Object.values(sorted)]);
for (const f of await readdir(out)) if (!keep.has(f) && /^(engine|[\w-]+)\.\w{8}\.(js|webp|bin)$/.test(f)) await rm(out + f);
console.log(`engine ${Math.round(bytes / 1024)} KB, ${Object.keys(sorted).length} pictures`);
