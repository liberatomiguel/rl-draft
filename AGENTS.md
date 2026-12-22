<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Rocket Draft — project conventions

Fan-made Rocket League esports history draft game (Miguel's project; he
communicates in PT-BR, the product UI is in English). Next.js 16 + React 19 +
Tailwind v4 + Zustand + Zod + Vitest. Hosted as a **pure static export on
Cloudflare Workers Static Assets** (runbook: `docs/DEPLOY-CLOUDFLARE.md`).

## Context budget (read this first; a fresh chat should cost tens of k tokens, not millions)

**Orientation path, in order, and nothing more:**
1. This file (you already have it).
2. `docs/STATUS.md` (~500 words: what is live, flags, what is open).
3. Only for career work: `docs/ROAD-TO-WORLDS-STATUS.md` (~700 words; it has a
   system → engine/flow/screen map so you can jump straight to the right file).
4. Only for the online league or its Worker: `docs/FRIENDS-LEAGUE.md`.
5. Planning what comes next: `docs/BACKLOG.md`. Any other doc: `docs/README.md`
   (the index) says what it is for.

**Never read whole, grep for the entry you need** (sizes in words):
`docs/CHANGELOG.md` (13k, 2.2 on), `docs/CHANGELOG-ARCHIVE.md` (113k),
`docs/ROAD-TO-WORLDS-DECISIONS.md` (67k), `docs/DESIGN-DECISIONS.md` (54k),
`data-sources/teams.md` (15k), `docs/ROAD-TO-WORLDS-DESIGN.md` (9k),
`docs/GAME-DESIGN.md` (5k),
`docs/ARCHITECTURE.md`, `data-sources/*-audit.md`, `src/data/*.json`
(hundreds of records: query with grep or a Node one-liner).

**Rules that keep the budget:**
- Read a source file only when you are about to change it or its direct
  caller; read a range (`offset`/`limit`, `sed -n`), not the file, when it is
  over ~300 lines. `src/content/copy*.ts` and `src/config/balance.ts` are big:
  grep the key, then read around it.
- Filter command output: `npm test 2>&1 | tail -20`, `npm run lint 2>&1 |
  grep -E "error|warning" | head`, `npm run typecheck 2>&1 | head -40`. Never
  dump a full test run, build log or `git diff` of generated files
  (`src/generated/*`, `src/data/*.json`, `out/`).
- Run the targeted test file while iterating; the full suite (about 4,100
  tests, 4 to 5 minutes) only before a commit. `npm run build` only when something ships or the export is
  in question.
- Do not re-explore: the status docs already tell you where things are. Trust
  them, and when they are stale, fix them rather than re-deriving.
- Do not spawn broad "explore the repo" sub-agents.

**Road to Worlds (career) is a separate workstream.** Its decisions go in
`ROAD-TO-WORLDS-DECISIONS.md`, never in `DESIGN-DECISIONS.md`.

**STATUS docs stay current-state only.** When a version ships, move its
narrative to CHANGELOG.md and trim STATUS. Keep both under ~700 words. Handoffs,
probes and reviews are working files: once their version ships, their open items
go to `docs/BACKLOG.md` and the file is deleted (git keeps it).

## Hard rules

- **UI work starts at `DESIGN.md`** (repo root, ~900 words): the direction
  (minimal and premium, the draft card as the reference object), the palette,
  the type and weight rules, the material, and a "never" list. Read it before
  changing any screen; record a deviation in
  `docs/DESIGN-DECISIONS.md`. Industry is licensed and lives in `src/app/fonts/`; the
  trial copies in `public/fonts-trial/` are git-ignored: never commit or deploy them.

- **Game logic only in `src/engine`** (pure TS, no React, deterministic via
  the seeded RNG in `src/lib/rng.ts`). UI calls engine through `src/store`.
- **Every tunable number** goes in `src/config/balance.ts` — never inline
  magic numbers for gameplay values.
- **Every player-facing string** goes in `src/content/copy.en.ts` AND its PT
  translation in `copy.pt.ts` (both keyed identically); `copy.ts` is only the
  runtime access layer (`useCopy`/`getCopy`). Broadcast tone: clean esports-desk
  language, no forced memes. **Career strings** go in `copy.career.en.ts` /
  `copy.career.pt.ts` and are read via `useCareerCopy()` / `getCareerCopy()`
  (`src/content/careerCopy.ts`). Import those only from `src/app/career/**` and
  `src/components/career/**`. `useCopy()` has no `CAREER` group.
- **French is optional, English is its fallback** (v2.2, DESIGN-DECISIONS
  #314–#317). New strings still go in `copy*.en.ts` AND `copy*.pt.ts`. French
  lives in `src/content/fr/` as fragments (`DeepPartial<Copy>` /
  `DeepPartial<CareerCopy>`) that each own whole top-level groups; anything
  they lack reads in English. Catch up in screen groups, never single keys,
  with `FR_REPORT=1` on `src/content/i18n.fr.test.ts` (missing and stale
  keys), then `FR_BASELINE=1`. Read `src/content/fr/GLOSSARY.md` first
  ("vous", no em dash, normal spaces before `: ; ! ? %`). Never put French in
  the EN or PT files, never import `copy.fr` / `copy.career.fr` statically
  (they are lazy chunks). Two language types: `UiLocale` (en | pt | fr, what
  the player reads) and `PageLocale` (en | pt | fr for the one French page,
  URLs, content pages, shared links).
- **Hosting = pure static export** (`output: "export"` → `out/`), served by an
  assets-only Worker (`wrangler.jsonc`). **No server code and no Worker script**:
  no `main`, no `run_worker_first`, no OpenNext/`@opennextjs/cloudflare`, no
  Pages Functions, no middleware/proxy, no Server Actions, no ISR, and no route
  handlers that read the request. Any of these puts every visit on the
  100k/day Worker cap. **The one Worker script** is the Friends League's
  rooms (`workers/league-rooms`, its own `wrangler.jsonc` and host
  rooms.rocketdraft.app, DESIGN-DECISIONS #379): never move it into the site's
  Worker, never route the site through it. **Never** add `headers`/`redirects`/`rewrites` to
  `next.config.ts`. Headers go in `public/_headers`; redirects go in Cloudflare
  zone rules. Metadata routes need `export const dynamic = "force-static"`.
- **Links: always `AppLink`** (`@/components/ui/AppLink`, intent-only
  prefetch), never `next/link`. ESLint enforces this.
- **Asset URLs come from `src/lib/assets.ts`** (`orgLogoSrc`, `specialPhotoSrc`,
  `rankSrc`, `flagSrc`). Never hand-build `/orgs/<id>.png`-style URLs. The
  helpers return `null` for missing art, so the fallback renders without a 404.
  The one exception is GameCard's special photo. It passes the raw
  `/cards/specials/<id>.png` to `next/image`, gated by `hasSpecialPhoto`, and
  `src/lib/imageLoader.ts` maps it to WebP.
- **The shared path never static-imports `@/data` or the run store** (root
  layout, home, content pages): use `@/data/catalog`, `@/data/counts`,
  `@/lib/dailyPlan`, `@/engine/quizState`, `@/store/lazyRunStore`.
  `src/data/sharedPath.test.ts` fails the build otherwise (DESIGN-DECISIONS #142).
- **Player saves = `localStorage` on `https://rocketdraft.app` only.** The
  persist keys/versions are frozen by `src/store/persistContract.test.ts`.
  Change its `CONTRACT` only on purpose, with a DESIGN-DECISIONS entry and an
  additive `migrate`. Never serve the game from another host. Since v2.0.26 a
  signed-in player's career slots also have a COPY in the account (table
  `career_saves`, `store/careerCloudStore.ts`, DESIGN-DECISIONS #165–#169):
  localStorage stays the copy the game plays from, and a local save is replaced
  only by a fast-forward or by the player's own choice in the notice.
- **`FEATURES.careerMode`** (balance.ts) is ON in every build since v2.0.0
  (career shipped, BETA tag). `NEXT_PUBLIC_CAREER_MODE=0` is the kill switch.
  `scripts/postexport.mjs` mirrors the expression, so keep them in sync.
- **The data JSONs are GENERATED** (since v0.4). Source of truth is
  `data-sources/teams.md` (rosters/ratings) and `data-sources/org-buffs.json`
  (reviewed identity buff profiles), and `data-sources/career-history.json`
  (explicit annual player/roster choices; duplicate groups require review). Keep the authored `org:` symbols aligned
  with the canonical profile; never restore per-roster buff levels or the
  historical-maximum rule. To change data: edit the sources, run `npm run build:data`,
  then `npm run validate:data`. Do NOT hand-edit `src/data/*.json` **except**
  `achievements.json` AND `specialCards.json` — both are HAND-MAINTAINED.
  `specialCards.json` was decoupled from the generator in v1.1.1 (the
  `build-dataset.mjs` comments say v1.1.0 — they predate the decouple; Miguel
  curates the special cards by hand, about 280 entries); `build:data` only *reads* it
  to re-validate base-card refs and never overwrites it. The legacy `SPECIALS`
  catalogue in `scripts/build-dataset.mjs` is reference-only now. To add/edit a
  special card: edit `src/data/specialCards.json`, then `npm run validate:data`.
  Field reference + generator mappings: `docs/DATA-GUIDE.md`.
- After engine/balance changes run `npm test` — the suite asserts the design
  anchors from `docs/GAME-DESIGN.md` §25 (overall must stay dominant) and is
  dataset-agnostic (no hardcoded ids).
- Update `docs/CHANGELOG.md` (Added/Changed/Balance/Fixed) with every
  meaningful change; bugfixes always get a root-cause line.
- Design deviations from `docs/GAME-DESIGN.md` must be recorded in
  `docs/DESIGN-DECISIONS.md`.
- Commit per milestone with a `vX.Y.Z` message (Miguel wants version history).

## Pitfalls learned the hard way (do not repeat)

- **Never bulk-edit files via PowerShell `-replace`** — PS 5.1 mis-decodes
  UTF-8 and corrupts `·`/`→`/accents (mojibake). Use the Edit tool; if it
  happens, `git checkout -- <file>` and redo.
- **Always stop preview/dev servers you start.** Orphaned `node.exe` +
  Next 16's `.next/dev/lock` block Miguel's own `npm run dev`
  ("connection refused"). Cleanup: kill node processes, delete `.next`.
  `npm run start` / `npm run preview:static` is now `wrangler dev` serving
  `out/` (port 8787). It's a server too, so stop it. `next start` does not work
  with the export.
- On Windows, Next's export writes the prefetch segments as `__next.*` *folders*
  (backslash paths), and every prefetch 404s. `scripts/postexport.mjs`
  (postbuild) flattens them automatically and fails the build if the names
  drift. Keep that step.
- `public/_headers`: every matching rule applies and duplicate values get
  comma-joined. So `Cache-Control` goes only in path-specific rules, never under
  `/*`.
- A local `npm run build`/`deploy` reads `.env.local`, which holds the Supabase
  keys. A local deploy would switch accounts on in production.
- The `lite-fx` fallbacks in `globals.css` ("Lite effects") match the exact
  bg/blur utility classes of the sticky bars, overlays and Modal. If you change
  those classes, update the selectors.
- `position: fixed` breaks inside animated ancestors (transform containing
  block) — modals/toasts render via portal on `<body>`; keep `rise-in`
  fill-mode `backwards`.
- Plain `conic-gradient` does not repeat its segment — use
  `repeating-conic-gradient` for ray effects.
- Miguel may edit `data-sources/` or drop images into `public/` in parallel —
  don't overwrite his files without checking `git status` first.

## Asset drop-in conventions (no code changes needed)

`public/orgs/<orgId>.png` (era variant: `<orgId>@<era>.png`) ·
`public/ranks/menu/<rankId>.png` · `public/ranks/profile/<rankId>.png` ·
`public/cards/specials/<specialId>.png` · `public/flags/<cc>.png` (lowercase ISO
code). Every folder except flags has a generated README that lists the exact
filenames. Styled fallbacks render while files are missing.

**Badges are the exception (rc.4):** `public/badges/<art>.svg` is GENERATED by
`npm run build:badges` from Miguel's design file in `data-sources/badges/`
(do not drop or edit SVGs by hand; replace the HTML and re-run). The catalog
lives in `src/data/cosmetics.ts`; `cosmetics.test.ts` fails if an art file is
missing. Production serves them as WebP made by `build:images` (rc.9: the SVGs
carry blur filters that are too heavy to rasterise in the browser) plus a
pre-blurred gold silhouette per badge (`*.glow.webp`, the legendary glow), so
after `build:badges` also run `npm run build:images` and commit the manifest.
Badge effects must animate only transform / opacity (DESIGN-DECISIONS #128–#129).

**Banners (rc.21) work the same way:** `public/banners/<art>.svg` is GENERATED
by `npm run build:banners` from `data-sources/banners/banners-rocket-draft.html`
(replace the HTML, re-run, then `npm run build:images`, commit both). The SVGs
carry heavy filters: production only ever serves the WebP (DESIGN-DECISIONS
#132); effects on top are CSS, transform / opacity only. Motion comes in two
pipelines (`src/generated/banner-motion.json` says which): the 13 banners listed
in `PLANE_SPLIT` (`build-banners.mjs`) use a still `<art>.base` plus moving
planes; every other animated banner (rc.51) uses FRAMES: `<art>.base`, `.f1` and
`.f2` are three moments of the design file's own animation, baked with their
filters and cross-faded, plus `.drift` planes for shapes that travel. A new
banner gets frames automatically. Design keys that differ from catalog ids are
aliased in the build script (`KEY_ALIAS`: the Staff badge is `5050` in the file).

The source PNGs stay the source of truth, so drop them in the same folders as
before.
- **Dev** shows the raw PNG immediately.
- **Production** uses hashed WebP that the build generates
  (`prebuild` → `build:images` → `public/img/**`, which is git-ignored).
- After adding or replacing art, run **`npm run build:images`** and **commit
  `src/generated/asset-manifest.json`**. The manifest decides which art exists
  in production. A PNG dropped after a build only appears in production after
  the next build.
- Never hand-edit the manifest or `public/img/`.
