/**
 * Post-export fix-ups and checks for the static export in out/ (runs as
 * `postbuild`, i.e. after every `npm run build`).
 *
 *   node scripts/postexport.mjs
 *
 * Exits non-zero when a step fails, so a broken export never reaches
 * `wrangler deploy` (npm run deploy = build && deploy).
 *
 * Steps run in order; each is a small named function `(ctx) => void` that
 * throws to fail the build. To add a step, write the function and append it
 * to STEPS. `ctx.files` is the out/ file list (POSIX paths relative to out/)
 * and is refreshed after every step that changes files (`mutates: true`).
 *
 * The env is loaded ONCE in main(), the way `next build` loads it (shell
 * first, then .env.production.local, .env.local, .env.production, .env — a file
 * never overrides a variable the shell already set), so every step sees the
 * same NEXT_PUBLIC_* values that were inlined into out/.
 *
 * Measurement builds against local mock services: set
 * ROCKET_DRAFT_ALLOW_LOCAL_ENDPOINTS=1 IN THE SHELL (env files are ignored for
 * it) to let http/loopback analytics + Supabase endpoints through the
 * "check service endpoints" step. Such an out/ must never be deployed.
 */

import { existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { readdir, readFile, rename, rm, rmdir, stat, writeFile } from "node:fs/promises";
import { dirname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = fileURLToPath(new URL("..", import.meta.url));
const OUT = join(ROOT, "out");
const MANIFEST_PATH = join(ROOT, "src", "generated", "asset-manifest.json");

/** Build-time URLs inlined into the client bundle; must be https + public. */
const ENDPOINT_VARS = ["NEXT_PUBLIC_POSTHOG_HOST", "NEXT_PUBLIC_SUPABASE_URL"];
/** Shell-only opt-out for local measurement builds (see the header). */
const ALLOW_LOCAL_ENDPOINTS = "ROCKET_DRAFT_ALLOW_LOCAL_ENDPOINTS";

/** Cloudflare Workers Static Assets limits (Free plan). */
const MAX_FILE_BYTES = 25 * 1024 * 1024; // 25 MiB per asset
const MAX_FILES = 20_000; // assets per Worker version

const REQUIRED_FILES = ["index.html", "404.html", "_headers", "opengraph-image.png"];

/**
 * Top-level out/ entries of the /career route group: the `career/` folder and
 * `career.html` / `career.txt` (plus any other `career.<ext>` sibling).
 */
const CAREER_ENTRY = /^career(\.[a-z]+)?$/;

/**
 * The Road to Worlds landing pages (v2.0, WEB-01): content pages OUTSIDE the
 * /career route group that describe the mode (/rocket-league-manager and its
 * PT twin). They are 404 boundaries when the flag is off, so they go with the
 * career files. Paths relative to out/, without extension — keep in sync with
 * CAREER_ONLY_PAGES in src/content/pageRoutes.ts.
 */
const CAREER_LANDING = [
  "rocket-league-manager",
  "pt/manager-rocket-league",
  "road-to-worlds-guide",
  "pt/guia-road-to-worlds",
  "rocket-league-manager-transfer-market",
  "pt/manager-rocket-league-mercado",
  "rocket-league-manager-finances",
  "pt/manager-rocket-league-financas",
  "rocket-league-manager-training",
  "pt/manager-rocket-league-treino",
  // v2.2 (#318): the French twin of the landing (FR_ROUTES in pageRoutes.ts).
  "fr/mode-carriere-rocket-league",
  // v2.4.10 (#454): its Spanish and German twins (LANDING_ROUTES in pageRoutes.ts).
  "es/modo-carrera-rocket-league",
  "de/rocket-league-karrieremodus",
];

/**
 * v2.4 (#452): the pages about the Player Career. They go with /player when that
 * flag is off, and with the career files when the career is. Keep in sync with
 * PLAYER_ONLY_PAGES and FR_ROUTES in src/content/pageRoutes.ts.
 */
const PLAYER_LANDING = [
  "rocket-league-player-career",
  "pt/carreira-de-jogador-rocket-league",
  "fr/carriere-joueur-rocket-league",
  "rocket-league-player-career-guide",
  "pt/guia-carreira-de-jogador",
];

/**
 * v2.2 (DESIGN-DECISIONS #318): the French pages (FR_ROUTES in
 * src/content/pageRoutes.ts, FR_PATHS in src/lib/locale.ts). Only the two career
 * landings have one; it must export lang="fr" and the French chrome.
 */
const FR_PAGES = new Set(["/fr/mode-carriere-rocket-league", "/fr/carriere-joueur-rocket-league"]);

/** v2.4.10 (#454): landings in a language the game has not: their own `lang`, English chrome. */
const LANDING_LANG = { "/es/modo-carrera-rocket-league": "es", "/de/rocket-league-karrieremodus": "de" };

/** The production origin (src/config/site.ts SITE.url): canonicals and the sitemap use it. */
const SITE_URL = "https://rocketdraft.app";

/**
 * Pages that carry `noindex` in a PRODUCTION build on purpose: the 404
 * boundary, per-device pages, the career app (its layout never indexes) and
 * /duel (v2.1: the friend-duel landing, empty without the link in its hash)
 * and /profile (v2.2.10, #321: per-device, an empty shell without a save).
 * v2.2.13 (#323): RLCS team and player pages with a single historical roster
 * or season (`isIndexedTeam` / `isIndexedPlayer` in src/lib/database.ts); the
 * sitemap check below still refuses any of them in the sitemap.
 * Any other page with noindex fails the build (checkIndexability).
 */
const NOINDEX_BY_DESIGN = /^\/(404|_not-found|settings|missions|duel|league|profile|garage|player|career(\/.*)?|rlcs\/(teams|players)\/[^/]+)$/;

/** Top-level out/ entries of the routes the playtest build cuts (/quiz, /missions, /garage). */
const PLAYTEST_CUT_ENTRY = /^(quiz|missions|garage)(\.[a-z]+)?$/;

// ---------------------------------------------------------------------------
// helpers
// ---------------------------------------------------------------------------

const toPosix = (p) => p.split(sep).join("/");

/** All files under `dir`, as POSIX paths relative to `base`. */
async function listFiles(dir, base = dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await listFiles(p, base)));
    else out.push(toPosix(relative(base, p)));
  }
  return out;
}

/** Directories under `dir` whose name matches `test` (not descending into matches). */
async function findDirs(dir, test, found = []) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (!e.isDirectory()) continue;
    const p = join(dir, e.name);
    if (test(e.name)) found.push(p);
    else await findDirs(p, test, found);
  }
  return found;
}

async function removeEmptyTree(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    if (e.isDirectory()) await removeEmptyTree(join(dir, e.name));
  }
  await rmdir(dir); // throws if anything is left behind — on purpose
}

const mb = (n) => `${(n / 1024 / 1024).toFixed(2)} MB`;
const kb = (n) => `${(n / 1024).toFixed(1)} KB`;

/**
 * Load .env* files exactly like `next build` (@next/env, production mode,
 * never overriding the shell). Called once, before any step. Captures the
 * shell-only opt-out BEFORE the files are loaded, and remembers where each
 * variable came from so the build log can say e.g. "from .env.local".
 */
async function loadBuildEnv() {
  const shellEnv = { ...process.env };
  const allowLocalEndpoints = shellEnv[ALLOW_LOCAL_ENDPOINTS] === "1";
  let loaded = [];
  try {
    const { default: nextEnv } = await import("@next/env");
    ({ loadedEnvFiles: loaded } = nextEnv.loadEnvConfig(ROOT, false, { info: () => {}, error: console.error }));
  } catch (err) {
    console.warn(`postexport: could not load .env files via @next/env (${err.message}); using the shell env only`);
  }
  const files = loaded.map((f) => f.path);
  console.log(`postexport: env files loaded: ${files.length ? files.join(", ") : "none (shell env only)"}`);
  if (!allowLocalEndpoints && shellEnv[ALLOW_LOCAL_ENDPOINTS] !== undefined) {
    console.warn(`postexport: ${ALLOW_LOCAL_ENDPOINTS}=${JSON.stringify(shellEnv[ALLOW_LOCAL_ENDPOINTS])} in the shell — IGNORED (only the exact value "1" opts out)`);
  } else if (!allowLocalEndpoints && process.env[ALLOW_LOCAL_ENDPOINTS] !== undefined) {
    console.warn(`postexport: ${ALLOW_LOCAL_ENDPOINTS} found in an env file — IGNORED (it only counts when set in the shell)`);
  }
  /** "shell", the env file that supplied `name`, or null when unset. */
  const sourceOf = (name) => {
    if (shellEnv[name] !== undefined) return "shell";
    return loaded.find((f) => f.env && f.env[name] !== undefined)?.path ?? null;
  };
  return { files, allowLocalEndpoints, sourceOf };
}

/** localhost, *.localhost, 127.0.0.0/8, 0.0.0.0, ::1, ::, IPv4-mapped loopback.
 *  `hostname` comes from WHATWG URL, which already normalises forms like
 *  127.1, 2130706433 or [::ffff:127.0.0.1]. */
function isLocalHost(hostname) {
  const h = hostname.toLowerCase().replace(/^\[|\]$/g, "").replace(/\.$/, "");
  return (
    h === "localhost" ||
    h.endsWith(".localhost") ||
    /^127(\.\d{1,3}){3}$/.test(h) ||
    h === "0.0.0.0" ||
    h === "::1" ||
    h === "::" ||
    /^::ffff:(127\.|7f[0-9a-f]{2}:)/.test(h)
  );
}

/** Same rule as scripts/build-images.mjs assertWidths(). */
const validWidths = (w) =>
  Array.isArray(w) && w.length > 0 && w.every((x, i) => Number.isInteger(x) && x > 0 && (i === 0 || x > w[i - 1]));

/** A site URL path → the out/-relative file the static host serves for it
 *  (each segment percent-decoded, e.g. "%40" → "@"). */
const urlToOutFile = (url) => url.split("/").filter(Boolean).map(decodeURIComponent).join("/");

// ---------------------------------------------------------------------------
// steps
// ---------------------------------------------------------------------------

/**
 * ENDPOINT GUARD. NEXT_PUBLIC_POSTHOG_HOST and NEXT_PUBLIC_SUPABASE_URL are
 * inlined into the client bundle at build time, so whatever the build saw is
 * what production calls. Fail when either is set to something that is not an
 * https URL on a public host (http://, localhost, 127.x, ::1 …) — e.g. a
 * leftover measurement env pointing at local mock servers. Opt-out for local
 * measurement builds: ROCKET_DRAFT_ALLOW_LOCAL_ENDPOINTS=1 in the shell.
 *
 * Also logs (never fails on) whether accounts (Supabase) and analytics
 * (PostHog) are ENABLED in this build and where the values came from — so a
 * local `npm run deploy` that silently picked up .env.local is visible. The
 * enabled rules mirror src/lib/supabase.ts (`accountsEnabled`) and
 * src/components/PostHogProvider.tsx (key set) — KEEP IN SYNC.
 */
async function checkServiceEndpoints(ctx) {
  const { sourceOf, allowLocalEndpoints } = ctx.env;
  const analytics = Boolean(process.env.NEXT_PUBLIC_POSTHOG_KEY);
  const accounts = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

  const problems = [];
  for (const name of ENDPOINT_VARS) {
    const value = process.env[name];
    if (value === undefined) continue; // unset → PostHog's EU default host / accounts off
    if (value === "") {
      // PostHogProvider reads the host with `??`, so an empty string is NOT
      // replaced by the default — events would go to the site's own origin.
      if (name === "NEXT_PUBLIC_POSTHOG_HOST" && analytics) {
        problems.push(`${name} is set but empty (from ${sourceOf(name)})`);
      }
      continue;
    }
    let url;
    try {
      url = new URL(value);
    } catch {
      problems.push(`${name} is not a valid URL (from ${sourceOf(name)})`);
      continue;
    }
    const why = [];
    if (url.protocol !== "https:") why.push("not https");
    if (isLocalHost(url.hostname)) why.push("loopback/localhost host");
    if (why.length) problems.push(`${name}=${url.origin} — ${why.join(", ")} (from ${sourceOf(name)})`);
  }

  if (problems.length && !allowLocalEndpoints) {
    throw new Error(
      `non-production service endpoint(s) would be baked into this build:\n    ${problems.join("\n    ")}\n` +
        "  Fix the variable (shell / Workers Builds dashboard / .env*.local). For a LOCAL measurement build " +
        `that will never be deployed, set ${ALLOW_LOCAL_ENDPOINTS}=1 in the shell.`,
    );
  }
  if (problems.length) {
    const bar = "!".repeat(78);
    console.warn(`  ${bar}`);
    console.warn(`  ${ALLOW_LOCAL_ENDPOINTS}=1 — LOCAL / NON-HTTPS ENDPOINTS ARE BAKED INTO out/:`);
    for (const p of problems) console.warn(`    ${p}`);
    console.warn("  This out/ is for local measurement ONLY. Do NOT deploy it — rebuild without the opt-out first.");
    console.warn(`  ${bar}`);
  } else if (allowLocalEndpoints) {
    console.log(`  ${ALLOW_LOCAL_ENDPOINTS}=1 is set, but every endpoint is https and public — the opt-out changed nothing`);
  } else {
    console.log("  service endpoints: https + public host (or unset)");
  }

  const where = (name) => {
    const v = process.env[name];
    let origin = v;
    try {
      origin = new URL(v).origin;
    } catch {
      // keep the raw value (already reported above when it matters)
    }
    return `${origin} (from ${sourceOf(name)})`;
  };
  const accountsLine = accounts
    ? `ENABLED → ${where("NEXT_PUBLIC_SUPABASE_URL")}; anon key from ${sourceOf("NEXT_PUBLIC_SUPABASE_ANON_KEY")}`
    : "DISABLED (needs both NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY)";
  const analyticsLine = analytics
    ? `ENABLED → ${
        process.env.NEXT_PUBLIC_POSTHOG_HOST === undefined
          ? "PostHogProvider's default host (NEXT_PUBLIC_POSTHOG_HOST unset)"
          : where("NEXT_PUBLIC_POSTHOG_HOST")
      }; key from ${sourceOf("NEXT_PUBLIC_POSTHOG_KEY")}`
    : "DISABLED (NEXT_PUBLIC_POSTHOG_KEY not set)";
  console.log(`  accounts  (Supabase): ${accountsLine}`);
  console.log(`  analytics (PostHog):  ${analyticsLine}`);
  ctx.summary.push(
    `accounts ${accounts ? "ENABLED" : "DISABLED"}`,
    `analytics ${analytics ? "ENABLED" : "DISABLED"}`,
  );
  if (problems.length) ctx.summary.push("LOCAL ENDPOINTS — DO NOT DEPLOY");
}

/**
 * WINDOWS FIX. Next's export copies each route's prefetch segments to
 * `<route>/__next.<segment path with "/" → ".">.txt`, but it derives the
 * segment path with path.relative() — backslashes on Windows — and only
 * replaces "/" (next/dist/export/index.js collectSegmentPathsImpl;
 * shared/lib/segment-cache/segment-value-encoding.js
 * convertSegmentPathToStaticExportFilename). On Windows the files land in a
 * folder instead:
 *     play/__next.play/__PAGE__.txt         (should be play/__next.play.__PAGE__.txt)
 *     career/new/__next.career/new.txt      (should be career/new/__next.career.new.txt)
 * and every prefetch of them 404s. Flatten every "__next.*" DIRECTORY back to
 * the dotted file name the client requests. Linux/macOS builds never produce
 * such directories, so there this step finds nothing and is a no-op.
 */
async function flattenWindowsSegmentDirs() {
  const dirs = await findDirs(OUT, (name) => name.startsWith("__next."));
  let moved = 0;
  for (const dir of dirs) {
    const parent = dirname(dir);
    const prefix = dir.slice(parent.length + 1); // "__next.<segment>"
    for (const rel of await listFiles(dir)) {
      const target = join(parent, `${prefix}.${rel.split("/").join(".")}`);
      const source = join(dir, ...rel.split("/"));
      if (existsSync(target)) {
        const [a, b] = await Promise.all([readFile(source), readFile(target)]);
        if (!a.equals(b)) {
          throw new Error(`segment flatten collision with different content: ${toPosix(relative(OUT, target))}`);
        }
        await rm(source);
      } else {
        await rename(source, target);
      }
      moved++;
    }
    await removeEmptyTree(dir);
  }
  console.log(
    dirs.length
      ? `  flattened ${moved} segment file(s) from ${dirs.length} "__next.*" folder(s)`
      : `  no "__next.*" folders — nothing to do (always the case on Linux/macOS builds)`,
  );
}

async function stripPlaytestCuts(ctx) {
  // PLAYTEST GATE. Mirrors `FEATURES.playtest` (NEXT_PUBLIC_PLAYTEST === "1"),
  // KEEP IN SYNC: /quiz and /missions call notFound() on that build, so delete
  // their 200-status 404 boundaries and let the host serve the real 404.
  const playtest = process.env.NEXT_PUBLIC_PLAYTEST === "1";
  ctx.summary.push(`playtest ${playtest ? "ON" : "OFF"}`);
  if (!playtest) return;
  const home = await readFile(join(ctx.out, "index.html"), "utf8");
  if (home.includes('href="/quiz') || home.includes('href="/missions')) {
    throw new Error("NEXT_PUBLIC_PLAYTEST=1 but out/index.html links to /quiz or /missions — the build saw a different flag");
  }
  const entries = (await readdir(ctx.out, { withFileTypes: true })).filter((e) => PLAYTEST_CUT_ENTRY.test(e.name));
  for (const e of entries) await rm(join(ctx.out, e.name), { recursive: true, force: true });
  console.log(`  playtest ON — removed ${entries.map((e) => e.name).join(", ") || "nothing"}`);
}

/**
 * CAREER GATE. Road to Worlds shipped with v2.0.0: it is ON unless the build
 * sets NEXT_PUBLIC_CAREER_MODE=0 — `FEATURES.careerMode` in
 * src/config/balance.ts is
 *     NEXT_PUBLIC_CAREER_MODE !== "0"
 * (KEEP THE TWO IN SYNC). With the flag off the career
 * layout calls notFound(), but a static export still writes out/career.html,
 * out/career.txt and out/career/** — 404 boundaries the host would serve with
 * HTTP 200. Delete them so the host serves the real 404 page instead.
 *
 * The env was loaded by main() the way `next build` reads it
 * (.env.production.local, .env.local, .env.production, .env — never
 * overriding the shell), so a flag set in an env file can't make this script
 * disagree with the build. As a second guard the home page is checked: a
 * flag-off build must not link to /career, and the sitemap must never list it.
 */
async function stripCareerWhenDisabled(ctx) {
  const careerOn = process.env.NEXT_PUBLIC_CAREER_MODE !== "0";
  ctx.summary.push(`career ${careerOn ? "ON" : "OFF"}`);
  const home = await readFile(join(ctx.out, "index.html"), "utf8");
  const homeLinksCareer = home.includes('href="/career');
  const sitemap = join(ctx.out, "sitemap.xml");
  if (existsSync(sitemap) && (await readFile(sitemap, "utf8")).includes("/career")) {
    throw new Error("sitemap.xml lists /career — the alpha career mode must never be in the sitemap");
  }

  if (careerOn) {
    if (!homeLinksCareer) {
      console.warn("  WARNING: career mode is ON but the home page has no /career link — was the build made with NEXT_PUBLIC_CAREER_MODE=0?");
    }
    console.log("  career mode ON (default since v2.0.0) — /career kept (pages carry noindex)");
    return;
  }
  if (homeLinksCareer) {
    throw new Error(
      "career mode is OFF for this script but out/index.html links to /career — the build saw a different " +
        "NEXT_PUBLIC_CAREER_MODE (or NODE_ENV) than this step; refusing to delete pages the site links to",
    );
  }
  const entries = (await readdir(ctx.out, { withFileTypes: true })).filter((e) => CAREER_ENTRY.test(e.name));
  const removed = [];
  for (const e of entries) {
    const p = join(ctx.out, e.name);
    const count = e.isDirectory() ? (await listFiles(p)).length : 1;
    await rm(p, { recursive: true, force: true });
    removed.push(e.isDirectory() ? `${e.name}/ (${count} files)` : e.name);
  }
  // The landing pages that describe the mode (404 boundaries with the flag off).
  for (const page of [...CAREER_LANDING, ...PLAYER_LANDING]) {
    const dir = join(ctx.out, dirname(page));
    const base = page.split("/").pop();
    if (!existsSync(dir)) continue;
    for (const e of await readdir(dir, { withFileTypes: true })) {
      if (e.name !== base && !e.name.startsWith(`${base}.`)) continue;
      await rm(join(dir, e.name), { recursive: true, force: true });
      removed.push(`${dirname(page) === "." ? "" : `${dirname(page)}/`}${e.name}`);
    }
  }
  console.log(
    removed.length
      ? `  career mode OFF — removed ${removed.join(", ")} (host now serves 404.html for /career*)`
      : "  career mode OFF — no career files in out/, nothing to remove",
  );
}

/**
 * PLAYER CAREER GATE (DESIGN-DECISIONS #409). /player ships in every build but
 * the playtest since v2.4.0: with the flag off its layout calls notFound(), and the files
 * the export still writes are deleted so the host serves the real 404. Mirrors
 * `FEATURES.playerCareer` in src/config/balance.ts (KEEP THE TWO IN SYNC).
 */
async function stripPlayerWhenDisabled(ctx) {
  const v = process.env.NEXT_PUBLIC_PLAYER_CAREER;
  const on = v === "1" || (v !== "0" && process.env.NEXT_PUBLIC_PLAYTEST !== "1");
  ctx.summary.push(`player career ${on ? "ON" : "OFF"}`);
  if (on) return;
  for (const page of ["index.html", "career.html", "rocket-league-manager.html"]) {
    const file = join(ctx.out, page);
    if (existsSync(file) && (await readFile(file, "utf8")).includes('href="/player'))
      throw new Error(`the player career is OFF for this script but out/${page} links to /player: the build saw another NEXT_PUBLIC_PLAYER_CAREER`);
  }
  for (const e of await readdir(ctx.out, { withFileTypes: true }))
    if (/^player(\.[a-z]+)?$/.test(e.name)) await rm(join(ctx.out, e.name), { recursive: true, force: true });
  // v2.4 (#452): and the pages that describe the mode.
  for (const page of PLAYER_LANDING) {
    for (const suffix of ["", ".html", ".txt"]) await rm(join(ctx.out, page + suffix), { recursive: true, force: true });
  }
}

/**
 * Every exported route folder must contain the page segment the client
 * prefetches: `<route>/__next.<route with "/" → ".">.__PAGE__.txt`
 * (e.g. career/new/__next.career.new.__PAGE__.txt). Catches a regression of
 * the Windows bug above or a change in Next's naming scheme.
 */
async function checkSegmentNames(ctx) {
  const files = new Set(ctx.files);
  const routeDirs = ctx.files
    .filter((f) => f.endsWith("/__next._tree.txt"))
    .map((f) => f.slice(0, -"/__next._tree.txt".length));
  // A dynamic segment (v2.0: /rlcs/[season], /rlcs/teams/[team],
  // /rlcs/players/[player]) is named after its PARAMETER, not its value:
  // rlcs/2026/__next.rlcs.$d$season.__PAGE__.txt. Accept that form when every
  // other part still matches the route.
  const hasDynamicForm = (route) => {
    const parts = route.split("/");
    const prefix = `${route}/__next.`;
    const suffix = ".__PAGE__.txt";
    for (const f of ctx.files) {
      if (!f.startsWith(prefix) || !f.endsWith(suffix)) continue;
      const got = f.slice(prefix.length, -suffix.length).split(".");
      if (got.length === parts.length && got.every((g, i) => g === parts[i] || g.startsWith("$d$"))) return true;
    }
    return false;
  };
  const missing = routeDirs
    .map((route) => `${route}/__next.${route.split("/").join(".")}.__PAGE__.txt`)
    .filter((expected) => !files.has(expected))
    .filter((expected) => !hasDynamicForm(expected.slice(0, expected.lastIndexOf("/"))));
  if (!files.has("__next.__PAGE__.txt")) missing.push("__next.__PAGE__.txt");
  if (missing.length) {
    throw new Error(`missing prefetch segment file(s):\n    ${missing.join("\n    ")}`);
  }
  console.log(`  ${routeDirs.length + 1} route(s) have their __PAGE__ prefetch segment`);
}

/**
 * PAGE LANGUAGE (rc.32, DRAFT-11; DESIGN-DECISIONS #148). The exported HTML of
 * every page under /pt must carry lang="pt-BR" and the PT chrome, every other
 * page lang="en" and the EN chrome (src/lib/locale.ts decides it from the URL;
 * keep the "pt-BR" tag in sync with its HTML_LANG). v2.2 (#318): the French
 * pages (FR_PAGES above) carry lang="fr" and the French chrome. The chrome check is
 * structural, so no copy is duplicated here: the language toggle has the
 * page's language pressed, and the header and footer text is the same on every
 * page of one language and differs between the two.
 */
async function checkPageLanguages(ctx) {
  const strip = (html) =>
    html
      .replace(/<script[\s\S]*?<\/script>/g, "")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  const chrome = { en: new Map(), pt: new Map(), fr: new Map() }; // header+footer text → pages
  const HTML_LANG = { en: "en", pt: "pt-BR", fr: "fr" };
  const problems = [];
  for (const file of ctx.files.filter((f) => f.endsWith(".html"))) {
    const route = `/${file.replace(/\.html$/, "")}`.replace(/^\/index$/, "/");
    const want = route === "/pt" || route.startsWith("/pt/") ? "pt" : FR_PAGES.has(route) ? "fr" : "en";
    const html = await readFile(join(OUT, file), "utf8");
    const lang = html.match(/<html\b[^>]*\blang="([^"]*)"/)?.[1] ?? "(none)";
    if (lang !== (LANDING_LANG[route] ?? HTML_LANG[want])) problems.push(`${file}: <html lang="${lang}">`);
    const header = html.match(/<header\b[\s\S]*?<\/header>/)?.[0] ?? "";
    const footer = html.match(/<footer\b[\s\S]*?<\/footer>/)?.[0] ?? "";
    const pressed = [...header.matchAll(/aria-pressed="true"[^>]*>([^<]*)</g)].map((m) => m[1].trim());
    if (pressed.join() !== want) problems.push(`${file}: language toggle pressed = "${pressed.join() || "none"}"`);
    // Without the language codes: the toggle and the phone button show the
    // page's own code, so English chrome on a French page would still differ
    // from the English pages by "fr" alone (v2.2, #318).
    const text = `${strip(header)} ¦ ${strip(footer)}`.replace(/\b(?:en|fr|pt)\b/gi, "").replace(/\s+/g, " ");
    chrome[want].set(text, [...(chrome[want].get(text) ?? []), file]);
  }
  for (const want of ["en", "pt", "fr"]) {
    if (chrome[want].size > 1) {
      const variants = [...chrome[want].values()].map((files) => files.slice(0, 3).join(", "));
      problems.push(`${want.toUpperCase()} pages disagree on the header/footer text: ${variants.join(" | ")}`);
    }
  }
  const [en] = chrome.en.keys();
  if (en !== undefined && chrome.pt.has(en)) problems.push("the PT pages show the EN header/footer");
  if (en !== undefined && chrome.fr.has(en)) problems.push("the FR pages show the EN header/footer");
  const [pt] = chrome.pt.keys();
  if (pt !== undefined && chrome.fr.has(pt)) problems.push("the FR pages show the PT header/footer");
  // Each French landing goes with its English twin: where that is exported, it must be too.
  for (const [en, fr] of [
    ["rocket-league-manager", "fr/mode-carriere-rocket-league"],
    ["rocket-league-player-career", "fr/carriere-joueur-rocket-league"],
  ]) {
    if (ctx.files.includes(`${en}.html`) && !ctx.files.includes(`${fr}.html`)) problems.push(`/${fr}: not exported`);
  }
  if (problems.length) throw new Error(`page language:\n    ${problems.join("\n    ")}`);
  const count = (want) => [...chrome[want].values()].reduce((n, files) => n + files.length, 0);
  console.log(
    `  ${count("pt")} PT page(s) lang="pt-BR" with PT chrome · ${count("fr")} FR page(s) lang="fr" with FR chrome · ${count("en")} EN page(s) lang="en"`,
  );
}

/**
 * INDEXABILITY (v2.0, WEB-01). The one switch is NEXT_PUBLIC_NOINDEX=1 (the
 * staging and playtest builds): the root layout then emits a noindex meta on
 * every page and robots.txt disallows everything. A page that sets its own
 * `robots` REPLACES the layout's, so until v2.0 eight pages said
 * "index, follow" on staging too; nothing checked it. Now:
 *  - NOINDEX build: every page carries noindex and robots.txt is Disallow: /.
 *  - production build: robots.txt allows crawling and names the sitemap; only
 *    the pages in NOINDEX_BY_DESIGN carry noindex; every indexable page has
 *    exactly one canonical, pointing at itself; every sitemap URL is an
 *    exported, indexable page.
 */
async function checkIndexability(ctx) {
  const noindexBuild = process.env.NEXT_PUBLIC_NOINDEX === "1";
  ctx.summary.push(noindexBuild ? "NOINDEX build" : "indexable");
  const problems = [];
  const robotsTxt = existsSync(join(OUT, "robots.txt")) ? await readFile(join(OUT, "robots.txt"), "utf8") : "";
  const disallowAll = /^Disallow:\s*\/\s*$/m.test(robotsTxt);
  const indexable = new Set();
  let noindexPages = 0;
  for (const file of ctx.files.filter((f) => f.endsWith(".html"))) {
    const route = `/${file.replace(/\.html$/, "")}`.replace(/^\/index$/, "/");
    const head = (await readFile(join(OUT, file), "utf8")).split("</head>")[0];
    const robots = [...head.matchAll(/<meta\s+name="robots"\s+content="([^"]*)"/g)].map((m) => m[1]);
    const noindex = robots.some((r) => /noindex/i.test(r));
    if (noindex) noindexPages++;
    if (noindexBuild) {
      if (!noindex) problems.push(`${file}: no noindex in a NOINDEX build (robots: "${robots.join(" | ") || "none"}")`);
      continue;
    }
    if (noindex) {
      if (!NOINDEX_BY_DESIGN.test(route)) problems.push(`${file}: noindex in a production build`);
      continue;
    }
    indexable.add(route);
    const canonicals = [...head.matchAll(/<link\s+rel="canonical"\s+href="([^"]*)"/g)].map((m) => m[1]);
    const want = route === "/" ? SITE_URL : `${SITE_URL}${route}`;
    if (canonicals.length !== 1 || canonicals[0] !== want) {
      problems.push(`${file}: canonical ${canonicals.length ? canonicals.join(" | ") : "missing"} (want ${want})`);
    }
  }
  if (noindexBuild) {
    if (!disallowAll) problems.push("robots.txt does not disallow everything in a NOINDEX build");
  } else {
    if (disallowAll) problems.push("robots.txt disallows everything in a production build");
    if (!robotsTxt.includes(`Sitemap: ${SITE_URL}/sitemap.xml`)) problems.push("robots.txt does not name the sitemap");
    const sitemapFile = join(OUT, "sitemap.xml");
    const xml = existsSync(sitemapFile) ? await readFile(sitemapFile, "utf8") : "";
    const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    if (!urls.length) problems.push("sitemap.xml lists no URL");
    for (const url of urls) {
      const route = url === SITE_URL ? "/" : url.replace(SITE_URL, "");
      if (!url.startsWith(SITE_URL) || !indexable.has(route)) problems.push(`sitemap.xml lists ${url}, which is not an exported, indexable page`);
    }
    const alternates = [...xml.matchAll(/hreflang="[^"]*"\s+href="([^"]+)"/g)].map((m) => m[1]);
    for (const url of new Set(alternates)) {
      const route = url === SITE_URL ? "/" : url.replace(SITE_URL, "");
      if (!indexable.has(route)) problems.push(`sitemap.xml hreflang points at ${url}, which is not an exported, indexable page`);
    }
    console.log(`  ${indexable.size} indexable page(s) with a self canonical · ${urls.length} sitemap URL(s) · ${noindexPages} noindex by design`);
  }
  if (problems.length) throw new Error(`indexability:\n    ${problems.join("\n    ")}`);
  if (noindexBuild) console.log(`  NOINDEX build: all ${noindexPages} page(s) carry noindex · robots.txt Disallow: /`);
}

/**
 * PAGE DATES (v2.4.10, DESIGN-DECISIONS #454). The sitemap gave every URL the same
 * `lastmod`, bumped by hand. The ledger (src/generated/page-dates.json, read by
 * src/lib/pageDates.ts) holds a hash of each page's own text, its links to other
 * pages left out, and the day it last changed. A page whose text moved gets today;
 * the sitemap and the articles' `dateModified` in out/ are corrected to match, so
 * one build is enough. Only the production build writes the ledger: commit it with
 * the change. An entry with no hash (the first seed) keeps its date.
 */
const PAGE_DATES = join(ROOT, "src", "generated", "page-dates.json");
async function datePages() {
  const off = (v) => v === "0";
  if (process.env.NEXT_PUBLIC_NOINDEX === "1" || process.env.NEXT_PUBLIC_PLAYTEST === "1" || off(process.env.NEXT_PUBLIC_CAREER_MODE) || off(process.env.NEXT_PUBLIC_PLAYER_CAREER)) {
    console.log("  not the production build: dates left as they are");
    return;
  }
  const ledger = existsSync(PAGE_DATES) ? JSON.parse(await readFile(PAGE_DATES, "utf8")) : {};
  const today = new Date().toISOString().slice(0, 10);
  const sitemapFile = join(OUT, "sitemap.xml");
  let xml = await readFile(sitemapFile, "utf8");
  const next = {};
  const moved = [];
  for (const [, url] of xml.matchAll(/<loc>([^<]+)<\/loc>/g)) {
    const route = url === SITE_URL ? "/" : url.replace(SITE_URL, "");
    const file = join(OUT, route === "/" ? "index.html" : `${route.slice(1)}.html`);
    const html = await readFile(file, "utf8");
    const main = html.match(/<main\b[\s\S]*?<\/main>/)?.[0] ?? "";
    const text = main.replace(/<(script|nav)\b[\s\S]*?<\/\1>/g, "").replace(/<!--[\s\S]*?-->/g, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    const hash = createHash("sha256").update(text).digest("hex").slice(0, 12);
    const held = ledger[route];
    const same = held && (!held.hash || held.hash === hash);
    if (!same) moved.push(route);
    next[route] = { date: same ? held.date : today, hash };
    // Same length as the date it replaces, so the page's inline payload keeps its lengths.
    const dated = html.replace(/(\\?"dateModified\\?":\\?")\d{4}-\d{2}-\d{2}/g, `$1${next[route].date}`);
    if (dated !== html) await writeFile(file, dated);
  }
  xml = xml.replace(/(<loc>([^<]+)<\/loc>[\s\S]*?<lastmod>)[^<]*/g, (_, head, url) => `${head}${next[url === SITE_URL ? "/" : url.replace(SITE_URL, "")].date}`);
  await writeFile(sitemapFile, xml);
  const body = Object.keys(next).sort().map((k) => `  ${JSON.stringify(k)}: ${JSON.stringify(next[k])}`);
  await writeFile(PAGE_DATES, `{\n${body.join(",\n")}\n}\n`);
  console.log(`  ${body.length} page(s), ${new Set(Object.values(next).map((p) => p.date)).size} different date(s)`);
  if (moved.length) console.log(`  ${moved.length} changed since the ledger (${moved.slice(0, 5).join(", ")}${moved.length > 5 ? ", …" : ""}): commit src/generated/page-dates.json`);
}

/**
 * NEXT POLYFILLS (v2.0, WEB-02). next.config.ts aliases Next's
 * `polyfill-module` (ES2019–ES2022 polyfills no supported browser needs) to
 * src/lib/nextPolyfills.js. The alias matches Next's own request string, so a
 * Next upgrade can silently undo it: this says which one shipped. A warning,
 * not a failure — the stock polyfills are only dead weight. The `noModule`
 * bundle (core-js, for browsers without ES modules) is not counted: a modern
 * browser never downloads it.
 */
async function reportNextPolyfills(ctx) {
  const stock = [];
  for (const file of ctx.files.filter((f) => f.startsWith("_next/static/chunks/") && f.endsWith(".js"))) {
    const js = await readFile(join(OUT, file), "utf8");
    if (js.includes("String.prototype.trimLeft") && !js.includes("Bad Promise constructor")) stock.push(file);
  }
  console.log(
    stock.length
      ? `  WARNING: Next's stock polyfill-module ships in ${stock.join(", ")} — the next.config.ts alias no longer matches`
      : "  Next's polyfill-module is replaced by src/lib/nextPolyfills.js (URL.canParse only)",
  );
}

async function checkRequiredFiles(ctx) {
  const files = new Set(ctx.files);
  const missing = REQUIRED_FILES.filter((f) => !files.has(f));
  if (missing.length) throw new Error(`missing required file(s): ${missing.join(", ")}`);
  console.log(`  required files present: ${REQUIRED_FILES.join(", ")}`);
}

/**
 * GENERATED IMAGES. src/lib/assets.ts only ever builds URLs for assets in
 * src/generated/asset-manifest.json, choosing a width from the manifest's
 * `widths`. Rebuild every URL it can return — each org key × widths.orgs,
 * each special × widths.specials, each rank, each flag, the flag sprite — with
 * the SAME formats as orgLogoSrc / specialPhotoSrc / rankSrc / flagSrc /
 * flagSprite (KEEP IN SYNC),
 * and fail if the file the static host would serve is missing from out/. A
 * miss here would otherwise ship as a 404 cached `immutable` for a year
 * (public/_headers applies to error responses too).
 */
async function checkGeneratedImages(ctx) {
  const manifest = JSON.parse(await readFile(MANIFEST_PATH, "utf8"));
  const widths = manifest.widths ?? {};
  for (const kind of ["orgs", "specials", "badges", "banners"]) {
    if (!validWidths(widths[kind])) {
      throw new Error(
        `asset-manifest.json widths.${kind} must be non-empty, ascending, unique positive integers ` +
          `(got ${JSON.stringify(widths[kind])}) — re-run npm run build:images`,
      );
    }
  }
  const seg = encodeURIComponent; // = assets.ts `seg`
  const urls = [];
  for (const [key, hash] of Object.entries(manifest.orgs ?? {})) {
    for (const w of widths.orgs) urls.push(`/img/orgs/${seg(key)}.${hash}.${w}.webp`);
  }
  for (const [id, hash] of Object.entries(manifest.specials ?? {})) {
    for (const w of widths.specials) urls.push(`/img/specials/${seg(id)}.${hash}.${w}.webp`);
  }
  for (const [key, hash] of Object.entries(manifest.ranks ?? {})) {
    const slash = key.indexOf("/");
    const variant = key.slice(0, slash);
    const rankId = key.slice(slash + 1);
    urls.push(`/img/ranks/${variant}/${seg(rankId)}.${hash}.webp`);
  }
  for (const [art, hash] of Object.entries(manifest.badges ?? {})) {
    for (const w of widths.badges) urls.push(`/img/badges/${seg(art)}.${hash}.${w}.webp`);
  }
  for (const [art, hash] of Object.entries(manifest.banners ?? {})) {
    for (const w of widths.banners) urls.push(`/img/banners/${seg(art)}.${hash}.${w}.webp`);
  }
  for (const [art, hash] of Object.entries(manifest.badgeGlows ?? {})) {
    urls.push(`/img/badges/${seg(art)}.${hash}.glow.webp`);
  }
  // rc.36 (UX-03): a news partner's logo (assets.ts partnerLogoSrc).
  for (const [id, hash] of Object.entries(manifest.partners ?? {})) {
    urls.push(`/img/partners/${seg(id)}.${hash}.webp`);
  }
  for (const cc of manifest.flags ?? []) urls.push(`/flags/${cc}.png`);
  if (manifest.flagSprite) urls.push(`/img/flags/flags.${manifest.flagSprite.hash}.png`);

  const files = new Set(ctx.files);
  const missing = urls.filter((u) => !files.has(urlToOutFile(u)));
  if (missing.length) {
    const shown = missing.slice(0, 20);
    throw new Error(
      `${missing.length} of ${urls.length} image URL(s) that src/lib/assets.ts can request are missing from out/ ` +
        `(stale asset-manifest.json or public/img/? re-run npm run build:images, then rebuild):\n    ` +
        shown.join("\n    ") +
        (missing.length > shown.length ? `\n    … and ${missing.length - shown.length} more` : ""),
    );
  }
  const n = (o) => Object.keys(o ?? {}).length;
  console.log(
    `  all ${urls.length} manifest image URL(s) exist in out/: ${n(manifest.orgs)} orgs × [${widths.orgs}], ` +
      `${n(manifest.specials)} specials × [${widths.specials}], ${n(manifest.ranks)} ranks, ` +
      `${n(manifest.badges)} badges × [${widths.badges}], ${(manifest.flags ?? []).length} flags` +
      (manifest.flagSprite ? " + their sprite" : ""),
  );
}

async function checkHostLimits(ctx) {
  if (ctx.files.length >= MAX_FILES) {
    throw new Error(`${ctx.files.length} files — Cloudflare allows < ${MAX_FILES} assets`);
  }
  const tooBig = ctx.sizes.filter(([, size]) => size > MAX_FILE_BYTES);
  if (tooBig.length) {
    throw new Error(
      `file(s) over the 25 MiB asset limit: ${tooBig.map(([f, s]) => `${f} (${mb(s)})`).join(", ")}`,
    );
  }
  console.log(`  ${ctx.files.length} files (< ${MAX_FILES}), none over 25 MiB`);
}

async function report(ctx) {
  const total = ctx.sizes.reduce((sum, [, size]) => sum + size, 0);
  console.log(`  out/: ${ctx.files.length} files, ${mb(total)}`);
  console.log("  largest files:");
  for (const [file, size] of [...ctx.sizes].sort((a, b) => b[1] - a[1]).slice(0, 10)) {
    console.log(`    ${kb(size).padStart(10)}  ${file}`);
  }
}

/** Ordered pipeline. `mutates: true` → the file list is re-read afterwards. */
const STEPS = [
  { name: "check service endpoints", run: checkServiceEndpoints },
  { name: "flatten Windows segment folders", run: flattenWindowsSegmentDirs, mutates: true },
  { name: "strip /career when career mode is off", run: stripCareerWhenDisabled, mutates: true },
  { name: "strip /player when the player career is off", run: stripPlayerWhenDisabled, mutates: true },
  { name: "strip cut routes on the playtest build", run: stripPlaytestCuts, mutates: true },
  { name: "check prefetch segment names", run: checkSegmentNames },
  { name: "check page languages", run: checkPageLanguages },
  { name: "check indexability", run: checkIndexability },
  { name: "date the pages", run: datePages },
  { name: "report Next polyfills", run: reportNextPolyfills },
  { name: "check required files", run: checkRequiredFiles },
  { name: "check generated images", run: checkGeneratedImages },
  { name: "check Cloudflare limits", run: checkHostLimits },
  { name: "report", run: report },
];

// ---------------------------------------------------------------------------

async function scan() {
  const files = await listFiles(OUT);
  const sizes = await Promise.all(files.map(async (f) => [f, (await stat(join(OUT, f))).size]));
  return { files, sizes };
}

async function main() {
  if (!existsSync(OUT)) {
    console.error("postexport: out/ not found — is `output: \"export\"` set in next.config.ts?");
    process.exit(1);
  }
  const env = await loadBuildEnv();
  /** `summary`: short status parts steps push for the final OK line. */
  const ctx = { root: ROOT, out: OUT, env, summary: [], ...(await scan()) };
  for (const step of STEPS) {
    console.log(`postexport: ${step.name}`);
    try {
      await step.run(ctx);
    } catch (err) {
      console.error(`postexport: FAILED at "${step.name}": ${err.message}`);
      process.exit(1);
    }
    if (step.mutates) Object.assign(ctx, await scan());
  }
  console.log(`postexport: OK — ${ctx.summary.join(" · ")}`);
}

await main();
