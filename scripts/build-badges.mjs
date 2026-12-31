#!/usr/bin/env node
/**
 * rc.4 — exports the badge art from Miguel's design file
 * (`data-sources/badges/badges-gema-moldura.html`, the "Gema & Moldura"
 * generator) into one static SVG per badge: `public/badges/<art>.svg`.
 *
 * The HTML carries a self-contained generator (`badgeSVG(spec)`, the `SERIES`
 * catalog and `rankBadge(rank, season)`); everything after it is page wiring
 * that touches the DOM. We evaluate ONLY the generator part, in an empty
 * `node:vm` context (no require, no process, no fs), and write every badge of
 * every series as `<key>.svg` (the approved catalog). Season rank badges
 * (`rankBadge(rank, season)`) are handed out at a season's turnover and get
 * exported here when that season's set is added to the catalog (rc.6: none yet).
 * Then it checks that every badge art key in `src/data/cosmetics.ts` exists.
 *
 * When Miguel sends a new design file: replace the HTML, run
 * `npm run build:badges`, commit `public/badges/`.
 */
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import vm from "node:vm";

const SRC = "data-sources/badges/badges-gema-moldura.html";
const OUT = "public/badges";
/** Design-file keys whose catalog id (and file name) differs: the Staff badge is
 *  drawn as "5050" in the file; its id has been `50-50-staff` since rc.38. */
const KEY_ALIAS = { "5050": "50-50-staff" };
/** Season rank badges to export: [rank key in the file, season key] (none yet). */
const SEASON_RANK_BADGES = [];
/** Seasons whose first-place badge is exported. The file draws that badge once,
 *  with the pre-season ribbon baked in (`REFERENCE_SVGS`); `seasonChampion`
 *  swaps the ribbon for the season's own. */
const SEASON_CHAMPIONS = ["s1"];

const html = readFileSync(SRC, "utf8");
const open = html.lastIndexOf("<script>");
if (open < 0) throw new Error(`${SRC}: no <script> block`);
const script = html.slice(open + "<script>".length, html.indexOf("</script>", open));
// The generator ends where the page wiring begins (the first DOM write).
const domStart = script.search(/^document\./m);
const generator = domStart > 0 ? script.slice(0, domStart) : script;

const sandbox = vm.createContext({});
vm.runInContext(`${generator}\n;globalThis.__out = { SERIES, SEASONS, badgeSVG, rankBadge };`, sandbox, { timeout: 10_000 });
const { SERIES, SEASONS, badgeSVG, rankBadge } = sandbox.__out;

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });

const written = [];
const write = (key, spec) => {
  if (!/^[a-z0-9-]+$/.test(key)) throw new Error(`unsafe badge key: ${key}`);
  const svg = String(badgeSVG({ ...spec, id: key, size: 256 }));
  if (!svg.startsWith("<svg")) throw new Error(`${key}: generator did not return an SVG`);
  writeFileSync(join(OUT, `${key}.svg`), `${svg}\n`);
  written.push([key, spec.name ?? key, svg.length]);
};
for (const serie of SERIES) for (const b of serie.badges) write(KEY_ALIAS[b.key] ?? b.key, b);
for (const [rank, season] of SEASON_RANK_BADGES) {
  const b = rankBadge(rank, season);
  write(b.key, b);
}

/** The ribbon layer of a badge drawn by the generator: its letters, its edge
 *  colour and the stops of its two gradients (front band, folded tails). */
function ribbonOf(svg, key) {
  const from = svg.indexOf('data-camada="temporada"');
  const layer = svg.slice(from, svg.indexOf('data-camada="brilhos"', from));
  const band = layer.match(/url\(#([^")]+-sea)\)" stroke="(#[0-9a-f]{6})"/);
  const tail = layer.match(/url\(#([^")]+-g\d+)\)" stroke="#/);
  const letters = layer.match(/<g transform="translate\(128 ([\d.]+)\) skewX[\s\S]*?<\/g>/);
  if (from < 0 || !band || !tail || !letters) throw new Error(`${key}: season ribbon not found in the art`);
  const stops = (id) => svg.match(new RegExp(`<linearGradient id="${id}"[^>]*>([\\s\\S]*?)</linearGradient>`))[1];
  return { layer, edge: band[2], band: stops(band[1]), tail: stops(tail[1]), letters: letters[0], y: Number(letters[1]) };
}

/** First place of a season: the approved pre-season drawing with the ribbon of
 *  `season`, taken from that season's runner-up badge (same ribbon shape). */
function seasonChampion(season) {
  const specs = SERIES.flatMap((s) => s.badges);
  const key = `season-champion-${season}`;
  const base = specs.find((b) => b.key === "season-champion-ps");
  const runnerUp = specs.find((b) => b.key === "season-runner-up-ps");
  const art = String(badgeSVG({ ...base, id: "season-champion-ps", size: 256 }));
  const own = ribbonOf(art, key);
  const next = ribbonOf(String(badgeSVG({ ...runnerUp, season: { ...SEASONS[season], style: "ribbon" }, id: "ribbon", size: 256 })), key);
  const layer = own.layer
    .replaceAll(own.edge, next.edge)
    .replace(own.letters, `<g transform="translate(0 ${(own.y - next.y).toFixed(2)})">${next.letters}</g>`);
  return art
    .replace(own.layer, layer)
    .replace(own.band, next.band)
    .replace(own.tail, next.tail)
    .replaceAll("season-champion-ps", key);
}
for (const season of SEASON_CHAMPIONS) {
  const key = `season-champion-${season}`;
  const svg = seasonChampion(season);
  writeFileSync(join(OUT, `${key}.svg`), `${svg}\n`);
  written.push([key, `Season Champion (${SEASONS[season].name})`, svg.length]);
}

// Every art key the catalog references must exist.
const catalog = readFileSync("src/data/cosmetics.ts", "utf8");
// rc.51: a badge's id IS its art key. (The old check also collected every
// `art: "..."` literal, which since rc.21 are the BANNER arts, so this script
// threw after writing the files and never refreshed the README.)
const ids = new Set([...catalog.matchAll(/badge\("([a-z0-9-]+)"/g)].map((m) => m[1]));
const files = new Set(readdirSync(OUT).map((f) => f.replace(/\.svg$/, "")));
const missing = [...ids].filter((k) => !files.has(k));
if (missing.length) throw new Error(`badge art missing for: ${missing.join(", ")}`);

writeFileSync(
  join(OUT, "README.md"),
  [
    "# Badge art (generated)",
    "",
    "GENERATED by `npm run build:badges` from `data-sources/badges/badges-gema-moldura.html` — do not hand-edit.",
    "Replace the design file and re-run the script to update the art.",
    "",
    "| File | Name |",
    "|---|---|",
    ...written.map(([key, name]) => `| \`${key}.svg\` | ${name} |`),
    "",
  ].join("\n"),
);

const kb = written.reduce((n, [, , len]) => n + len, 0) / 1024;
console.log(`wrote ${written.length} badges to ${OUT}/ (${kb.toFixed(0)} KB raw)`);
