# Data Guide

## Assistant coach bases (card review, November 2026)

A team source block can include `assistant coach: Name overall` alongside
`coach:`. The generator emits the assistant's historical coach card with the
usual `<person>-coach-<lineup>` ID, while the lineup's draft coach remains the
person on `coach:`. This supports STL's 2021–22 special without replacing
head coach Kairos. Substitute-based curated specials can reference a real
sub card; validation checks its `personId` against the special's `playerId`.

## ⚙️ The dataset pipeline (v0.4+)

The JSONs in `src/data/` are **GENERATED** — the source of truth is
**`data-sources/teams.md`** (the curated archive: 438 lineups across
2016-2026 since the v2.0 base export, including 32 FIFAe national teams).
To update the dataset:

1. Edit `data-sources/teams.md` (same team-block format, see the file).
2. Run `npm run build:data`.
3. Run `npm run validate:data` (schema + referential integrity).

The generator (`scripts/build-dataset.mjs`) handles: person identity
de-duplication across nickname variants ("jstn"/"JSTN"/"jstn."), the
known ZeN(OCE) ≠ zen(FR) collision, curated nationalities (every one of
the 594 players has one at rc.31; a player without one simply gets no
same-country chemistry), org buff profiles **per organization identity**
(`data-sources/org-buffs.json`; generated lineup values must agree with the
profile, never a season override or historical maximum), derived coach bonuses (level from overall,
type from a stable hash), derived `historicalStrength` (avg overall:
≥91 elite · ≥87 strong · ≥82 solid · else underdog) and the special-cards
catalogue (with base-card season hints + rarity mapping:
legendary→legendary · worlds_mvp→mythic · major_mvp→epic · mythic→mythic ·
moment→rare). Special effects use the v3 model: `attribute_boost` on the
card's stats, `team_attribute_boost` for coach specials.

Hand-edits to the generated JSONs are fine for quick experiments but will
be OVERWRITTEN by the next `build:data` — put permanent changes in
`data-sources/teams.md` or in the generator's curated maps.

Everything is validated at **build/CI time** (zod schema + duplicate ids +
referential integrity + rank check, in `src/data/validate.ts`): by
`npm run validate:data`, by `npm test`, and automatically by the `prebuild`
hook of `npm run build`. A broken reference fails loudly with a message
pointing at the exact id (prefixed `[data]`), and an invalid dataset fails the
build. The browser does **not** run zod. `src/data/index.ts` serves typed casts
of the JSON, so data that skipped validation would only fail at runtime, in
odd ways. Always run `validate:data` after editing a JSON, and always deploy
through `npm run build` (never a bare `next build`). A JSON key that the schema
doesn't declare now fails `integrity.test.ts` instead of being silently
dropped. Declare it in `schemas.ts` (and the type) or remove it.

> **Accuracy disclaimer:** the dataset is a best-effort manual curation
> built for testing the game loop, not a historical record. Some
> coach/substitute assignments and country/overall values are approximations
> — fixing them is a JSON edit. Lineups without a known coach either have
> none (older eras) or use a generic "Coaching Staff" card.

---

## Files at a glance

| File | Entity | Counts at rc.36.11 (per era and region: `DATA-AUDIT-rc32.md`, generated) |
| --- | --- | --- |
| `seasons.json` | RLCS + FIFAe seasons (labels) | 18 |
| `players.json` | Real player identities | 629 |
| `playerCards.json` | Player versions per lineup/season | 1452 |
| `orgs.json` | Organizations + buffs | 251 |
| `coaches.json` | Coach cards | 317 |
| `subs.json` | Substitute cards | 149 |
| `lineups.json` | Historical rosters (the draft pool) | 484 (32 national) |
| `specialCards.json` | Collectible special versions (hand-maintained) | 111 (+ 133 national cards derived at load) |
| `achievements.json` | Achievement definitions (hand-maintained) | 92 |
| `challenges.json` | Challenges (hand-maintained) | 27 |
| `cardIdAliases.json` | Retired card ids → live cards | 6 |

RLCS 2027 adds 98 reviewed lineups (26 worldwide, 72 region-only). Source
identities, source links and selection are pinned in
`data-sources/rlcs-2027-audit.json`; rebuild roster data from `teams.md`.
The post-Kick-Off review is in `docs/balance/2026-12-15-kickoff-update.md`.
`tournament_mvp` identifies awards at events such as the Club Kick-Off,
without labeling them as Majors; it uses the existing rarity and effect rules.
The 27 hand-authored challenges keep `constraint.maxSeasonId: "rlcs-2026"`:
their fixed seeds were calibrated against that historical pool. This ceiling
uses season order, preserves worldwide/region weighting, and applies on every
draw, including after pool exhaustion. New challenge editions may opt into a
later ceiling after their difficulty is measured.

---

## players.json — identity, never strength

```json
{ "id": "kaydop", "nickname": "Kaydop", "country": "FR", "region": "EU" }
```

- `country`: ISO 3166-1 alpha-2 (`BR`, `FR`, `US`…). Used for chemistry and
  the country chip. Add display names in `src/lib/util.ts` if missing.
- `birthday` (optional, v2.0): `YYYY-MM-DD` from the base export
  (PandaScore), via the generator's `BIRTHDAY` map keyed by the FINAL person
  id. Road to Worlds uses its year as the player's real age
  (`deriveBirthYear`); players without one keep the inferred debut age.
- `region`: `NA | EU | SAM | MENA | OCE | APAC | SSA`.
- One entry per person. **Strength lives on cards, not here** (base doc §9).

## playerCards.json — one card per player per lineup

> **Renamed cards (rc.25):** a card id is `<person>-<lineup>`, so a data fix that
> moves a player to another lineup renames the card. Add the old → new pair to
> `src/data/cardIdAliases.json`: the old id stays a lookup key for the corrected
> card, so saves, runs in progress and cloud rows keep resolving (first used for
> D01, the swapped Chiefs / Tainted Minds S6 trios). `integrity.test.ts` checks
> that every old id is retired and points at the same player's live card.

```json
{
  "id": "kaydop-vitality-s7",
  "playerId": "kaydop",
  "orgId": "team-vitality",
  "lineupId": "vitality-s7",
  "seasonId": "rlcs-s7",
  "overall": 92,
  "manualAdjustment": 0,
  "stats": { "offense": 92, "defense": 91, "mechanics": 93,
             "consistency": 91, "experience": 90, "clutch": 92 }
}
```

- `overall` (60-99): the calculated base. The game uses
  `overall + manualAdjustment`, but **`manualAdjustment` is always `0`** —
  the generator hardcodes it (`manualAdjustment: 0` in `build-dataset.mjs`'s
  card builder), so any hand-set value
  is wiped on the next `build:data`. It's a reserved hook for a future curator
  layer (base doc §17); today it does nothing. **To change a player's strength,
  edit the overall in `teams.md`** (or use `scripts/apply-overall-review.mjs`)
  and rebuild.
- `stats` is **optional** (per key too). Missing stats fall back to the card
  overall in the engine — the simulation is fully playable with overall only.
- Rarity is derived, never stored: ≤79 silver · 80-89 gold · 90+ blue.
- `imageUrl` optional; placeholder art (initials hex) renders when empty.
- Convention for `id`: `<playerId>-<org>-<season>`.

## lineups.json — the draft pool AND the opponent pool

```json
{
  "id": "vitality-s7",
  "name": "Renault Vitality",
  "seasonId": "rlcs-s7",
  "orgId": "team-vitality",
  "region": "EU",
  "playerCardIds": ["fairy-peak-vitality-s7", "kaydop-vitality-s7", "alpha54-vitality-s7"],
  "coachId": "...optional...",
  "subId": "...optional...",
  "historicalStrength": "elite"
}
```

- Exactly 3 `playerCardIds`, and each card's `lineupId` must point back at
  this lineup (validated).
- `coachId` / `subId` optional — the draft offer simply shows fewer cards.
- `historicalStrength`: `elite | strong | solid | underdog`. **Only** used to
  weight opponent generation by difficulty. It never affects the draft pool.
  Derived from average overall (≥91 elite · ≥87 strong · ≥82 solid · else
  underdog), **but** a block flagged `legacy` in `teams.md` is floored at
  **"strong"** (a naturally-elite lineup keeps elite) — a regional landmark whose
  raw overalls are below the cut still headlines its region's legacy gauntlet.
- `samOnly` (optional; the name is historical): a **region-only** roster, any
  region since v2.0 — below the international bar. Excluded from
  `draftableLineups` (the worldwide draw and opponent field); shown only in its
  region's Region-only mode. Set by the `sam-only` (or `region-only`) flag in
  `teams.md`. The mode exists in `REGION_LOCK.regions` (NA, EU, SAM, MENA, OCE);
  in APAC and SSA (too few rosters for a 16-team regional event) flagged rosters
  — national teams included — stay DORMANT until the region opens: never in the
  general draft, not in the national album (`isObtainable` in `@/data`, rc.25).
- `rareSpawn` (optional): an easter-egg lineup injected at
  `DRAFT.easterEggChance` instead of the normal draw. Set by the `rare` flag.
- `national` (optional, v2.0): a FIFAe national team (any lineup of a season
  with `national: true` in the generator's `SEASONS`). Never in the normal
  draw, the opponent field, dailies, challenges, the quiz or the career; a
  classic/quick draft injects one at `DRAFT.nationalTeamChance`, and EVERY card
  on it shows as its national special (see specialCards below).
- Flags live on the team block's `flag:` line in `teams.md`, comma-separated;
  spellings are `sam-only` / `region-only`, `rare`, `legacy` (unknown flags are
  ignored).
- **Second roster of an org in one season (v2.0 "recorte"):** add
  `· recorte: <name>` to the team line (`Solary · RLCS X · 2020-21 · recorte:
  fall`). The name joins the lineup and card ids (`solary-x-fall`), so it never
  collides with the first roster; blocks without it keep their ids.
- `name` is the display name of that era (e.g. "Renault Vitality" vs
  "Team Vitality").

## orgs.json

```json
{ "id": "team-bds", "name": "Team BDS", "region": "EU",
  "buffType": "consistency", "buffLevel": "+++",
  "logoEras": [{ "key": "classic", "untilOrder": 9 }] }
```

- `buffType`: `offense | defense | mechanics | consistency | experience | clutch`
- `buffLevel`: `~ | + | ++ | +++` → internally 0/1/2/3. No negative buffs in
  the MVP (base doc §21). The reviewed catalog uses all four levels. Edit
  `data-sources/org-buffs.json` and synchronize the `org:` symbols in `teams.md`;
  the generator rejects missing profiles and mismatches. Sponsor/regional IDs
  can share a profile via the catalog's `aliases`, without merging their game IDs.
- **Identity rules (v0.5)**: era spellings/sponsor names unify into ONE org
  id (`ORG_ALIAS` in the generator — "Renault Vitality" → `team-vitality`);
  regional game IDs can stay separate (`REGION_SPLIT_ORGS`, e.g. `pioneers-oce`
  and `pioneers-ssa`). When those IDs represent the same organization, their
  buff profiles are linked through `org-buffs.json`. Lineups keep the era display name. Guarded by tests.
  A name the slug cannot carry, or a homonym whose existing id must not move,
  gets an explicit id in `ORG_ID_OVERRIDE` (`"name|REGION"` or `"name"` → id:
  `nokar-esport-eu`, `dreamstation-sam`, `eon-esports`; rosters v2). A new name
  for an org that keeps its ids goes in `ORG_ALIAS` (BIG → `nto`).
- **`logoEras` (v0.5.1)**: cards/lineups whose season `order` ≤ `untilOrder`
  use `public/orgs/<orgId>@<key>.png` (falls back to the default logo).
  Curate in `ORG_LOGO_ERAS` in `scripts/build-dataset.mjs`; exact Liquipedia
  files can be pulled via the `"orgFiles"` block of
  `data-sources/asset-overrides.json`. Seasons carry `order` (1 = RLCS S1)
  for this resolution.

## coaches.json

```json
{ "id": "mew-bds-2122", "personId": "mew", "name": "Mew",
  "country": "FR", "region": "EU",
  "orgId": "team-bds", "lineupId": "bds-2122", "seasonId": "rlcs-2021-22",
  "overall": 89, "bonusType": "consistency", "bonusLevel": "++" }
```

- `personId` powers the "person can only be drafted once per run" rule —
  the same coach in two seasons shares one `personId`.
- `generic: true` marks anonymous "Coaching Staff" placeholder cards (used
  where the real coach is unknown; replace freely as data improves).
  **Currently unused** — the dataset has 0 generic coach cards.

## subs.json

Same shape as coaches minus bonus fields, plus optional `stats`.

## specialCards.json — collectibles

> **National-team cards are NOT in this file (v2.0).** Every card of a
> national lineup is a special of rarity `national` DERIVED at load time in
> `src/data/index.ts` (id `nt-<base card id>`, the roster's overall +
> `SPECIALS.national.overallDelta`, a +`SPECIALS.national.teamBoost` team buff),
> so a roster edit in `teams.md` carries over by itself. The file schema rejects
> a hand-written `national` card. Derived cards join `specialCards` /
> `specialCardById` but never a person's roll pool. `build:data` also writes
> their ids to `src/data/nationalSpecialIds.json` (generated, never hand-edit)
> for the light catalog `src/data/catalog.ts`, which the root layout reads
> instead of the dataset (DESIGN-DECISIONS #142); `validate:data` fails when it
> is stale.

> **HAND-MAINTAINED (since v1.1.1).** Unlike the other data files, this one is
> NOT generated. Edit it directly, then run `npm run validate:data`.
> `npm run build:data` no longer overwrites it — it only re-checks that every
> `baseCardId` resolves. The old `SPECIALS` catalogue in the generator is
> reference-only. Each card must point `playerId` + `baseCardId` at ids that
> exist in `players.json` / `playerCards.json` (or `coaches.json` for coach
> specials); the loader fails loudly with the offending id if not.

```json
{
  "id": "sp-jstn-this-is-rocket-league",
  "playerId": "jstn",
  "baseCardId": "jstn-nrg-s6",
  "title": "This Is Rocket League",
  "cardType": "moment",
  "rarity": "mythic",
  "overall": 96,
  "stats": { "...": "optional" },
  "effect": { "type": "attribute_boost", "attributes": ["experience", "clutch"],
              "value": 5, "description": "+5 experience and clutch." },
  "flavor": "Season 6 Grand Final. Zero seconds on the clock…"
}
```

- **The special is owned by `playerId`** (v0.5): ANY card of that player can
  roll it in a draft offer (v1.4: each rarity rolls at its own ABSOLUTE rate
  `balance.ts → SPECIALS.rarityChance`, rarest-first — so a lone-legendary
  player no longer over-appears). `baseCardId` anchors the
  special's own historical moment — the org/season it displays AND the
  lineup/org used for chemistry when drafted.
- `cardType`: `moment | major_mvp | worlds_mvp | season_mvp | mythic | legend | coach`
  (`season_mvp` added v1.1.1 — a season-MVP award kept distinct from `worlds_mvp`
  so a league/season MVP isn't mislabelled as a world title).
- `kind` (optional, v1.4): `player | coach`. Defaults to `player` when omitted.
  A `coach` special is owned by a coach `personId` and resolves its `baseCardId`
  against `coaches.json` (routed through `coachSpecialsByPersonId`), so it draws
  in the coach slot with a `team_attribute_boost` effect; player specials take
  the default player path.
- `rarity`: `rare | epic | mythic | legendary | creator | wings | community`
  (visual + collection grouping). `creator`/`wings` are secret easter-egg
  rarities (liberatoRL's Creator card; the Wings E-Sports cards) and `community`
  (emerald/teal) is the content-creator tier — all three added/finalised in v1.4,
  see DESIGN-DECISIONS #90.
- `effect` — the v3 flat-boost model used by all 93 cards:
  - player specials: `{ type: "attribute_boost", attributes: [StatKey, …],
    value, description }` — adds `value` to each listed stat (`StatKey` =
    `offense | defense | mechanics | consistency | experience | clutch`).
  - coach specials: `{ type: "team_attribute_boost", attributes: [StatKey, …],
    value, description }` — same, applied across the team.
  - `overallBonus` (optional, v1.3.3) — a flat bonus to the team's FINAL overall,
    independent of the attribute boost. Used by the Creator card (+7). Stacks
    across the roster; capped 0–7 by the schema.
  - The older situational types (`clutch_boost`, `swiss_consistency`,
    `playoff_experience`, `upset_boost`, `defense_stability`, `high_roll`) are
    still accepted by the schema/engine for back-compat, but **no current card
    uses them**.
- Unlock rule (base doc §12): drafted + run completed (win not required).

## achievements.json

```json
{ "id": "swiss-merchant", "title": "Swiss Merchant",
  "description": "Go 3-0 in the Swiss stage.", "xp": 50,
  "category": "rare", "group": "performance" }
```

- `category`: `common | rare | epic | legend` (visual tier).
- `group` (**required**, v1.4): the section bucket on the achievements screen —
  `milestone | mode | performance | chemistry | roster | collection |
  progression`. Distinct from `category` (which is only the visual rarity tier).
- `xp`: follows the tier (common 100, rare 250, epic 600, legend 1500; a test
  enforces it).
- `secret` (optional): until earned, the grid shows "???" and a hint-free line
  instead of the name and description.
- `title` / `description` are the ENGLISH text; the Portuguese text is keyed by
  id in `copy.pt.ts` (`ACH_UI.items`; a test fails if one is missing or stale).

The check logic lives in `src/engine/achievements.ts` (team, series and run
feats) and `src/engine/counterAchievements.ts` (profile counters, the Season
systems, challenges) — adding a new achievement = one JSON entry + its PT
entry + one rule with the same id + a test that builds the triggering state.
**Never change the meaning or threshold of an id players already hold** (retire
it and add a new id), and when an id is retired remove it from
`src/store/__fixtures__/preseason-held-ids.json` in the same change
(DESIGN-DECISIONS, E1 section). Road to Worlds achievements are a separate
catalogue: `src/data/career/achievements.ts`.

---

## Recipes

**Add a lineup** (the most common edit):
1. Add 3 entries to `playerCards.json` (create `players.json` identities if
   new people).
2. Add the org to `orgs.json` if new.
3. Optionally add a coach/sub card.
4. Add the lineup to `lineups.json` referencing those ids.
5. `npm run validate:data`.

**Make a player stronger/weaker:** edit the overall in `data-sources/teams.md`
(or use `scripts/apply-overall-review.mjs`) and rebuild. Do **not** hand-edit
`manualAdjustment` — the generator hardcodes it to `0` (`build-dataset.mjs:463`),
so the value is wiped on the next `build:data`.

**Apply a community overall / line review (the GWR CSV workflow):** the reviewer
hands back a CSV in the `data-sources/overall-review-*.csv` format — one row per
player/sub/coach, with **`OVR sugerido`** = the new overall and **`Legacy`** in
the "Sugestão de line/time" column to flag a legacy-gauntlet roster. Apply it
safely with the bundled tool (UTF-8 safe; never bulk-edit `teams.md` via
PowerShell `-replace`):
1. **Dry-run** — `node scripts/apply-overall-review.mjs <review.csv>` reports
   every overall change, every legacy flag, free-text notes, and any `OVR atual`
   that disagrees with `teams.md` (**drift**). Writes nothing.
2. **Resolve drift** if reported (the CSV's "current" is stale, or the JSON was
   hand-edited and `teams.md` never rebuilt) — the tool refuses to write while
   drift exists; `--force` overrides.
3. **Apply** — `node scripts/apply-overall-review.mjs <review.csv> --apply`
   edits `teams.md` (overalls in place; `legacy` appended to the `flag:` line,
   which floors that lineup's `historicalStrength` at "strong").
4. `npm run build:data && npm run validate:data && npm test`.
5. **Free-text notes** (e.g. "missing X as sub (NN)") are *not* auto-applied —
   make those line edits in `teams.md` by hand (a `player N:` / `sub:` / `coach:`
   line is `<Nick> <overall>`), then rebuild.

**Produce a fresh review table for the next pass:**
`node scripts/apply-overall-review.mjs --export data-sources/overall-review-<ver>.csv`
dumps the current dataset in the exact same column model (new overalls as
`OVR atual`, `OVR sugerido` blank, `Legacy` marks preserved). The export format
*is* the apply-input format, so it round-trips (export → apply = zero changes).

**Add a special card:** new entry in `specialCards.json` (hand-maintained)
pointing at an existing base card, then `npm run validate:data`. It immediately
becomes draftable + collectible. The `playerId` must match a player exactly —
watch for nickname-spelling drift (`exotiik`, not `exotiiik`); the validator
prints the bad id if a ref doesn't resolve.

**Add a national team (v2.0):** put the block under the `## FIFAe YYYY` section
of `teams.md` (team line `Brasil · FIFAe 2024`, the base's Portuguese names).
The generator maps the name to its `national-<iso>` id through `ORG_ALIAS` and
the English display name through `NATIONAL_TEAM_NAMES` (a new country needs
both, or `build:data` stops with a clear error), and drop the flag as
`public/orgs/national-<iso>.png`. The Portuguese display name lives in
`NATIONAL_TEAM_NAMES_PT` (`copy.pt.ts`). Its cards become national specials
automatically. A new FIFAe edition needs a `SEASONS` entry with
`national: true` and the RLCS `order` of the same year.

**Two different people with the same nickname (v2.0):** add a `PERSON_ID`
entry in the generator — `"nick|orgId"` (or `"nick|REGION"`) → person id
(`"misty|national-my": "misty-my"`). The org key is checked first.

**Add multiple logos for one org (logo eras):** an org that rebranded can show
a different logo per era. Edit the `ORG_LOGO_ERAS` map in
`scripts/build-dataset.mjs` (it has a full step-by-step comment + a season-key
cheat sheet + a worked NRG example), then `npm run build:data` and drop the
PNGs named per the regenerated `public/orgs/README.md`. Rules of thumb:
- One entry per OLD logo, **oldest first**; `until` = the last season that old
  logo was used (a season key like `S8`, `"2022-23"`). `key` is any short label
  you choose; it becomes the filename suffix.
- The **current/newest** logo needs no entry — it's the default `<orgId>.png`.
  So N logos = (N−1) entries + the default file.
- Missing images fall back gracefully (era → default → monogram). Resolved at
  render time by `src/components/ui/TeamLogo.tsx` from the card's season order;
  in production, `src/lib/assets.ts` skips any era/default logo the build-time
  manifest doesn't list, so a missing file costs no request.

## Images (drop-in, no code changes)

| Asset | Path | Fallback |
| --- | --- | --- |
| Org logos | `public/orgs/<orgId>.png` | monogram placeholder |
| Rank art (menu set) | `public/ranks/menu/<rankId>.png` | CSS emblem |
| Rank art (profile set) | `public/ranks/profile/<rankId>.png` | CSS emblem |
| Special card photos | `public/cards/specials/<specialId>.png` | stylized art |

Each folder has a README listing the exact expected filenames. Base player
cards intentionally have NO player photo — the org logo is the centerpiece;
only special cards carry photos. Region flags live in `public/flags/<cc>.png`;
region codes with no flag (NA, EU, SSA, OCE…) render as a text chip.

**What ships (static build).** The PNGs above are the *sources*. On every
`npm run build`, the `prebuild` step (`scripts/build-images.mjs`, also
`npm run build:images`) turns them into content-hashed WebP files under
`public/img/**` (git-ignored):
- org logos at 96 / 264 px;
- special photos at 256 / 512 px;
- rank emblems in a 224 px box.

It also regenerates the committed `src/generated/asset-manifest.json`.
Production pages request only the WebP files, and only for assets listed in
the manifest. Everything else renders the fallback from the table above with
no request. In practice:
- **Dev** (`npm run dev`) shows a dropped PNG immediately, using the raw file.
- **Production** shows it only after the next `npm run build`. Commit the
  updated `asset-manifest.json` together with the PNG.
- Replacing a PNG changes its hash, so the new URL bypasses the year-long
  immutable cache automatically. There's no need to rename files.
- Keep sources reasonably sized (`npm run optimize:images -- --check` flags
  oversized photos). The WebP step resizes, but the raw PNGs are still deployed.

## Future: Liquipedia API (MVP 4)

The only contract the app depends on is the exports of `src/data/index.ts`
(typed arrays + lookup maps). The integration plan:

1. A build-time script fetches Liquipedia data and **generates these same
   JSON files** (keeping `manualAdjustment` overrides in a separate file that
   merges on top).
2. Zod schemas stay as the safety net for generated data (at build/CI time via
   `src/data/validate.ts` — never shipped to the browser).
3. Nothing in `engine/`, `store/` or the UI changes.


## Career history references (v2.2.9)

`data-sources/career-history.json` selects a `cardId` for each ambiguous
`playerId/seasonId` group and a `lineupId` for each ambiguous
`orgId/seasonId` group, with a reason. This is the annual career reference,
not the maximum overall or the last record in the source file. Single-record
groups resolve uniquely. National teams are excluded. Every duplicate group
must have an explicit valid decision; stale decisions fail the build.

`build:data` emits `src/data/careerHistory.json` (`playerCardIds`, `lineupIds`)
before any consumer reads it. The runtime exposes `careerPlayerCards` and
`careerLineups` through `@/data`. The career uses the reviewed player overall
and a single historical destination; it retains all draft cards for their
original historical cuts and potential calculations. The preseason updates
the historical coach and protects the desired trio while filling its seats.

After adding a second card/roster for a season, update the review and run
`build:data` / `validate:data`. The coverage and reversed-input tests ensure
the result cannot silently change when the dataset is reordered. Ratings
remain authored in `teams.md`, not in the review file or generated JSON.
