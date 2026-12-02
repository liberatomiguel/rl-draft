# Club era — engine spec (stage A)

Decisions: `docs/ROAD-TO-WORLDS-DECISIONS.md` R268–R276. Design and the official facts:
`docs/club-era/PROPOSTA.md` (PT-BR; §1 is the rulebook summary, read it whole). This file is
the engine brief. Stage A is **engine + flow only**; screens are stage B. Stage A must leave
every existing screen working (no crash, sane text) with the flag on, but designs nothing.

## 0. Hard constraints

- **Flag.** Everything behind a new `FEATURES.clubEra` in `src/config/balance.ts`:
  `STAGING_BUILD || process.env.NEXT_PUBLIC_CLUB_ERA === "1"` (NOT `RELEASE_BUILD`). Flag
  off = bit-identical behaviour to `main` for every save, every season, including 2027+.
- **Classic seasons are untouched.** With the flag ON, a founded career's seasons 0–5
  (Season X … 2026) must be bit-identical to flag OFF: same save hash at the start and end
  of every season. Write that test first (the R173 measurement used the same method: hash
  the save at each season boundary, 2 founded careers × 6 seasons).
- **Event-id grammar is frozen.** New ids are additive only:
  `{s}:club:kopen:{region}`, `{s}:club:london`, `{s}:club:lopen:{region}`,
  `{s}:club:league:{region}:r{n}`, `{s}:club:chal:{region}:r{n}`,
  `{s}:club:chalpo:{region}`, `{s}:club:finale`. Seed streams derive from these.
- **Persistence.** Persist keys/versions are frozen (`src/store/persistContract.test.ts`).
  New save fields are optional and additive; repairs additive; old saves must load.
- **Game logic only in `src/engine`** (pure, seeded RNG). Every tunable in `balance.ts`.
  New player-facing strings: `copy.career.en.ts` AND `copy.career.pt.ts` (same keys).
  French is optional (EN fallback). Broadcast tone.
- `balance.ts` exports are fingerprinted: bump `BALANCE_VERSION` once (61) and update the
  hash in `balanceVersion.test.ts`.
- Do not touch: `data-sources/`, `src/data/*.json` (generated), persist CONTRACT, Pro career.

## 1. Calendar model per season (R269, R274)

- `save.clubEraFrom?: number` — the first seasonIndex that uses the club model. Model of
  season s = `FEATURES.clubEra && clubEraFrom !== undefined && s >= clubEraFrom ? "club" : "classic"`.
  - New founded career (flag on): `clubEraFrom = 6` at creation.
  - New takeover at era 6 (flag on): `clubEraFrom = 6`.
  - Old save without the field (flag on): at the rollover INTO a season s ≥ 6, set
    `clubEraFrom = s` (a save already inside 2027 finishes it classic — R274).
- Keep 32 weeks / `DAYS_PER_SEASON`. The week template becomes model-dependent. Choose the
  least invasive API (e.g. a `SeasonCalendar` object per model exposing today's functions,
  with the classic one backing the existing exports so classic-only callers stay as they
  are). Every caller that can meet a club season must use the season's model.
- Dates: club 2027 day 1 = **Monday 2026-10-12**; later club seasons +364 days. Classic
  dates unchanged (a classic 2027 still starts 2027-01-04).

### Club week template (dates for 2027; tunables in `balance.ts`, e.g. `CAREER_CLUB_CALENDAR`)

| Week | Content |
|---|---|
| W1–W3 | Off-season, transfer window open. W1 day 1 Worlds recap news; W1 day 3 the announcement (stage B shows it; stage A only emits the news/inbox items with real text). W3: partners/invites revealed |
| W4 | Kick-Off Opens weekend 1 for MENA, NA, SAM (real: open double elim + Swiss) |
| W5 | Weekend 2 for MENA/NA/SAM (GSL + hybrid) and EU weekend 1 |
| W6 | EU weekend 2 → four Open champions |
| W7–W8 | Prep (window closed) |
| W9 | **London** Wed–Sun (5 days) |
| W10–W12 | Winter break, transfer window open |
| W13–W14 | Club League Opens, 7 regions (two weekends) |
| W15–W25 | Club League + Challenger League, one round a week (EU/NA 11 rounds; other regions end at W21). A transfer window around the middle (R273) |
| W26–W27 | Challenger playoffs (top 4, Bo7) per region |
| W28–W30 | Open weeks (unofficial cups, training) |
| W31 | Window |
| W32 | **Club Finale** |

Pick the matchday inside a week so a series never overlaps another official event of the
same team (suggestion: league/challenger round on the weekend, since the weekend has no
other official event in those weeks). Unofficial cups (t2/t3, Rocket Street) keep using
free weeks.

## 2. The circuit (rulebook facts in PROPOSTA §1)

| Event | Field | Format (engine) | Result |
|---|---|---|---|
| Kick-Off Open (NA, EU, SAM, MENA) | every non-partner org of the region + local amateur sides | Abstract open phase: the user plays 2–3 Bo5 series vs local amateur sides (R23 pattern) to reach the top 32; the AI's top 32 by rating/seed. Then 2 Swiss of 16 (Bo5, 3W/3L) → GSL 2×8 (Bo5, 2W/2L, top 4 each) → 8-team hybrid (Bo7; existing `hybrid8`) | 1 champion → London |
| London | 20 partners + 4 Open champions | New: 24-team double elimination, R1/R2 pairing exactly as rulebook 2.2.3 (seeds 1–8 enter in R2). R1–R2 Bo5; later rounds Bo5, semis/finals Bo7 (tunable); no grand-final reset | Winner's region +1 Finale slot |
| League Open (7 regions) | non-league orgs + locals | Same as the Kick-Off Open | Fills the region's remaining league seats; next best fill the Challenger League (R270) |
| Club League | EU/NA 12, others 8 | New: single round robin, Bo5, one round a week. Table: match record → game diff → goal diff → initial seed (rulebook) | Top 4/4/2/2/1/1/1 (+1 for London's region) → Finale |
| Challenger League (game invention, R270) | EU/NA 12, others 8: best non-qualified teams from the League Open | Same as the league, same weeks; then top-4 single elim Bo7 | Champion: a direct league seat next season (taken from that region's Open seats) |
| Club Finale | 16 | Swiss 16 Bo5 → `hybrid8` Bo7 (existing layout: stage swiss + bracket hybrid8) | Season champion |

- **Partners (clubs).** 2027: the real 20 (PROPOSTA §1 lists them by region; map names to
  world org refs, log any that do not exist in the 2027 world). R271: a founded club inside
  its region's invite quota (EU 7, NA 5, SAM 2, MENA 2, OCE 2, APAC 1, SSA 1 by 2026
  season ranking) replaces the weakest real invitee of its region. 2028+: R272.
- **London seeds 2027:** use the real BLAST bracket (PROPOSTA §1): R2 waiting teams and R1
  pairs map onto rulebook 2.2.3; derive each team's seed from its match slot. 2028+: seed by
  previous Club Finale placement, then league placement, then rating (simplified region-slot
  rule; document it).
- **Season Points are not awarded in club seasons.** League tables live in the competition
  state (new optional fields). **Club Points** ledger for partners (rulebook Attachment C),
  and at season end the Club Points leaderboard prize goes to the org (Attachment D).
- **Prize money.** Rulebook proportions (Attachment D), converted through the game's money
  index; calibrate the season total so a club season's income for a mid/top org is within
  ±20 % of what a classic 2026 season pays today (measure and report; do not retune other
  economy numbers).
- **Unofficial cups / Rocket Street / endless cups / Legends:** keep working in free weeks.

## 3. Flow (store)

- **Takeover (R276):** with the flag on, a takeover starts at the club model's W1 day 1
  (2026-10-12) with the 2027 world. Day 1 inbox: the real Worlds 2026 recap (Team Falcons
  4–0 Spacestation; semis Spacestation 4–2 FUT, Falcons 4–2 Karmine Corp; Fort Worth, 15–20
  Sep). Day 3: the announcement news item. The board mandate arrives after the announcement
  (today it arrives on day 1 — R262; move it). Mandate goals need club-era equivalents
  (§4).
- **Founded rollover 2026 → 2027:** into the club model, same announcement on W1.
- **Story end (R275):** `CAREER_ERA.storyEndSeasonIndex = 6` replaces the
  `CAREER_SEASONS.length - 1` check in `careerFlow.ts` (~line 4650) — but only with the flag
  on (flag off keeps the 2026 end). Worlds title ≤ 2026 OR Club Finale 2027 opens the credits
  fork; legacy grade counts a Club Finale title like a Worlds title.
- **Endless (2028+):** the club model repeats every season.

## 4. Systems that read Season Points / Major / Worlds

Inventory them (grep `"major"`, `"worlds"`, `"regional"`, `seasonPoints`, `majorFieldFor`,
`worldsFieldFor`, `CAREER_SLOTS`) and give each a club-era branch that is sane and not
broken. Minimum equivalents (stage B can refine the UX):

| Classic | Club era |
|---|---|
| Qualify for a Major | Reach London / league top half |
| Qualify for Worlds | Qualify for the Club Finale |
| Win a Major | Win London / win the league |
| Win Worlds | Win the Club Finale |
| Season Points table / widget | League table (or Challenger table) |
| Regional placement goals | League placement goals |

Covers season goals, board mandates, sponsor objectives, season grade/review, legacy grade,
achievements (career ones must not fire wrongly or become unreachable), fan feed /
media days / beats triggers, stats/honors (Club Finale titles recorded), analytics events.
List anything you leave for stage B in your report.

## 5. Tests and checks (done = all green)

1. Bit-exact classic test (§0), flag on vs off, founded careers through 2026.
2. Unit tests: club template, dates, new formats (DE24 pairing per 2.2.3, round robin
   schedule + tiebreak, Open pipeline, Challenger promotion, Finale slots incl. the London
   extra slot), partners/invites (R271/R272).
3. Soft-lock probe with the flag on (`P1_SOFT=1` on `src/store/careerSoftlock.probe.test.ts`; also
   `careerEventFormats.probe.test.ts`): founded careers through 2029 and takeovers (NA, EU, SAM,
   OCE) through 2029, Normal and Hard. No throw, no stuck day.
4. An old save already in 2027 (classic) crosses into 2028 as club (R274).
5. `tsc` clean, lint clean, full suite green (rerun timeouts with
   `--testTimeout=30000 --hookTimeout=60000`; run the probe alone).
6. Report: the club-season income measurement (§2), the system inventory (§4) with what
   is done vs left for stage B, and decisions you had to make (propose R-numbers R277+).

## 6. Working notes

- Worktree under `.claude/worktrees/` resolves `node_modules` by walking up to the main
  checkout: run `node ../../../node_modules/vitest/vitest.mjs run <file>` and
  `node ../../../node_modules/typescript/bin/tsc --noEmit -p .`. Never create a junction;
  never `git worktree remove`.
- One heavy job at a time (Miguel's PC): no parallel suites/probes; no dev server.
- Use the Edit tool for file edits (PowerShell `-replace` corrupts UTF-8).
- Commit on your branch at milestones (`club-era: …`), never push, never touch `main`.
- Update `docs/club-era/` with an `ENGINE-REPORT.md`; do not edit STATUS/CHANGELOG (the
  integrator does).
