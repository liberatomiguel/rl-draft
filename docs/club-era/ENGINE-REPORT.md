# Club era — engine report (stage A)

Branch `club-era/engine` (worktree `.claude/worktrees/club-era`), cut from main v2.2.15.
Brief: `docs/club-era/SPEC-ENGINE.md`. Decisions R268–R276 in `docs/ROAD-TO-WORLDS-DECISIONS.md`;
the decisions taken while building are proposed below as R277–R295 (not yet written into the
decisions file: Miguel approves them first).

Everything is behind `FEATURES.clubEra` (`src/config/balance.ts:5906`,
`STAGING_BUILD || NEXT_PUBLIC_CLUB_ERA === "1"`). `BALANCE_VERSION` is 61 and the fingerprint
hash is updated (`src/config/balanceVersion.test.ts`).

## 1. What is done, per spec section

### §0 Hard constraints

- **Flag off is identical to main.** Every club path is gated by the season's model
  (`seasonModelFor`, `src/engine/career/calendar.ts:60`), which is "classic" whenever the flag
  is off or the save has no `clubEraFrom`. Club ids, `def.club` and `competition.club` never
  exist in a classic season.
- **Classic seasons with the flag on are bit-identical.** `src/store/clubEra.classic.test.ts`
  hashes the save at every season start and end, flag on vs off. Only `clubEraFrom` is
  excluded everywhere, and `end` at the 2026 end mark (R275 moves the story end to 2027).
- **Event ids are additive.** `{s}:club:kopen:{r}:sw{1|2}` (the Open's two Swiss groups,
  R279) adds a suffix to the brief's grammar. Everything else is as briefed
  (`clubEventIdFor`, `calendar.ts:584`).
- **Persistence.** New optional fields only: `CareerSave.clubEraFrom`, `competition.club`,
  `competition.clubPrev` (`src/engine/career/types.ts`). Persist keys and versions are untouched.
- **Data and Pro career.** `data-sources/`, `src/data/*.json`, the persist CONTRACT and the
  Pro career are untouched (`engine/career/pro/lifecycleBot.ts` still uses the classic calendar).

### §1 Calendar model (R269, R274)

- `SeasonModel` = classic | club. `seasonModelFor(clubEraFrom, s)` is at `calendar.ts:60`.
  `createCareerSave` sets `clubEraFrom: 6` with the flag on (`careerFlow.ts:5233`). A save
  without `clubEraFrom` gets it at the rollover into a season ≥ 6, and never in the middle
  of a season (`careerFlow.ts:5004`, R274).
- The club template is built by `buildClubSchedule` (`calendar.ts:293`):
  - W1–3: off-season
  - W4–6: clubOpen
  - W7–8: open
  - W9: London
  - W10–12: window
  - W13–14: clubOpen
  - W15–25: league (window open in W20–21)
  - W26: clubPlayoffs
  - W27–30: open
  - W31: window
  - W32: finale
- Dates: W1 of 2027 starts on 12/10/2026; each later club season starts 364 days on
  (`seasonStartEpoch`).
- Model-aware helpers take an optional `model` and default to classic: `weekAt`,
  `splitOfWeek`, the window helpers, `splitStartWeeks`, `splitBoundaryWeeks`,
  `officialEventDefsForWeek`, `qualifierDefsForWeek`, `unofficialOfferFor` and
  `rocketStreetCupWeeksFor`.
- `processDayArrival` runs on the season's model (`careerFlow.ts:1251`): split starts and
  boundaries, windows, the commit, the cups and the weekend resolution.

### §2 The circuit

The engine module is `src/engine/career/clubEra.ts`. It is pure, and the store passes it the
world.

- **Partners.** Handled by `initClubSeason` (`clubEra.ts:100`).
  - 2027 uses the real 20.
  - On a takeover, the taken org's seat becomes "user".
  - A missing org's seat goes to the region's strongest non-partner.
  - R271: a founded club inside its region's quota takes the weakest real invitee's seat.
  - R272: last season's four Kick-Off champions replace the four lowest on Club Points.
  - The Challenger champion is promoted to `promoted`.
- **Opens.**
  - `openEntrantsFor` (`clubEra.ts:223`): the 32 strongest free orgs, with local sides
    filling a short region.
  - `snakeGroups` (`clubEra.ts:253`) splits them into two Swiss groups of 16.
  - `runOpenGate` (`clubEra.ts:268`) runs the user's open phase: Bo5 series against local
    sides, out after 2 losses.
  - The finals take the two groups' qualifiers, interleaved (`clubFieldRefsFor`,
    `clubEra.ts:452`).
- **London.**
  - `londonSlotsFor` (`clubEra.ts:308`) uses the real 2027 BLAST bracket. From 2028 the
    seeds are standard (R283).
  - The bracket is the new `double24` (`src/engine/playoffs.ts`): 13 rounds, pairing as in
    rulebook 2.2.3, Bo5 with Bo7 from the upper semis, no reset.
- **League and Challenger League.**
  - `leagueSeatsFor` (`clubEra.ts:350`) seats the teams.
  - `roundRobinPairs` (`clubEra.ts:377`, circle method) draws one matchday a week. A
    matchday is a `round` bracket: every pair, Bo5.
  - `foldMatchday` (`clubEra.ts:394`) folds the results into the table.
  - `sortTable` (`clubEra.ts:429`) orders it by match record, then game difference, then
    goal difference, then initial seed.
  - The Challenger playoffs are the top 4 in `single4` (Bo7). The champion is promoted
    next season.
- **Finale.** `finaleRefsFor` (`clubEra.ts:576`) takes each region's league top N, plus one
  slot for London's winning region, 16 in all. It is a 16-team Swiss into `hybrid8`.
- **Club Points and prizes.**
  - `clubPointsOf` (`clubEra.ts:621`) and `clubLeaderboard` (`clubEra.ts:641`).
  - `clubMoney` (`clubEra.ts:650`): real USD × `realToGame` × the prize money index × the
    difficulty's prize multiplier.
  - Event prizes: `clubEventPrize` (`clubEra.ts:657`). Table prizes: `clubTablePrize`
    (`clubEra.ts:675`). Leaderboard prizes: `clubLeaderboardPrize` (`clubEra.ts:683`).
  - `compileEventResult` gives club events 0 Season Points and the club prize
    (`careerResults.ts:178`).
  - `hasChampion` is false for a matchday (`careerResults.ts:117`).
- **Fields.**
  - `fieldForEvent` has a club branch (`worldSim.ts:1737`): the refs come from the club
    state, in slot order.
  - A missing org is replaced by a local side.
  - If the user's seat has no team (a short squad resolved without the player), a stand-in
    local side plays under the user's ref (R290).
- **No Season Points in a club season.** `ingestResult` skips `applyResultToStandings` for
  club ids. `ingestClubEvent` (`careerFlow.ts:8020`) folds every played club event into the
  state: the user's events (`careerFlow.ts:4312`) and the AI's (`careerFlow.ts:1946`).
- **Unofficial cups** are offered in any club week where the user has no official event
  (R289). Rocket Street, endless cups and Legends run unchanged.

### §3 Flow (store)

- **Takeover (R276).** A takeover at era 6 opens on the club W1 (12/10/2026).
  - Day 1: the Worlds 2026 recap. Day 3: the announcement (a public headline).
    Both come from `clubSeasonOpeningNews` (`careerFlow.ts:7833`), in EN and PT, under the
    news keys `clubRecap2026` and `clubAnnounce`.
  - The board mandate waits until day 4 (`boardFlow.ts:326`, `clubMandateWaits`).
- **Club business each Monday.** `clubMonday` (`careerFlow.ts:7856`) runs:
  - the invites news (W3)
  - each Open's draw and the user's open phase (the Swiss week)
  - London's bracket (W9, a Major-like berth)
  - league seats (W15)
  - the end-of-table pay and reputation, once per table
  - the Finale field (W26, a Worlds-like berth)

  Then `clubUserEventFor` (`careerFlow.ts:8010`) commits the club event whose field holds
  the user.
- **Founded rollover 2026 → 2027.** It goes into the club model with the same opening
  news, because `clubEraFrom` is 6 from creation.
- **Rollover between club seasons.** `summarizeClubSeason` is carried in
  `competition.clubPrev` and feeds R272, promotion and London seeding.
- **Season review.**
  - The Club Points leaderboard pays first (`settleClubLeaderboard`, `careerFlow.ts:8035`).
  - The review reads the league table: rank and table (`clubSeasonRankOf`,
    `careerFlow.ts:8067`). London counts as the Major and the Finale as Worlds.
- **Story end (R275).** With the flag on, the season-6 review ends the story
  (`careerFlow.ts:4718`, R291). A Finale title follows the existing Worlds title path:
  `titlesWorlds`, the credits fork, and the legacy grade.
- **Endless (2028+).** The club model repeats (`seasonModelFor`).

### §4 Systems that read Season Points / Major / Worlds

See section 4 of this report.

## 2. Tests and probes (exact commands, results)

All commands run from the worktree root, one heavy job at a time. `V` stands for
`node ../../../node_modules/vitest/vitest.mjs run`.

| What | Command | Result |
|---|---|---|
| Typecheck | `node ../../../node_modules/typescript/bin/tsc --noEmit -p .` | clean |
| Lint (changed files) | `node ../../../node_modules/eslint/bin/eslint.js <changed files>` | clean |
| Full suite | `V` | 298 files passed, 49 skipped; 3685 tests passed, 74 skipped, 0 failed (206 s) |
| Club engine unit tests | `V src/engine/career/clubEra.test.ts` | 17 passed |
| Club flow (EU partner takeover, full season; R274 old-save crossing) | `V src/store/clubEra.flow.test.ts` | passed |
| Club flow, opt-in (2-season R272 replacement, non-partner NA Opens run) | `CLUB_FLOW=1 V src/store/clubEra.flow.test.ts` | passed |
| Flag wiring | `V src/config/stagingFlags.test.ts` | 8 club-era cases passed |
| French fallback | `V src/content/i18n.fr.test.ts` | 18 passed |
| Classic seasons bit-exact, short (in the suite) | `V src/store/clubEra.classic.test.ts` | passed (NA 4242, 2 seasons) |
| Classic seasons bit-exact, full | `CLUB_BITEXACT=1 V src/store/clubEra.classic.test.ts --testTimeout=1800000` | 2 passed: EU 4242 and SAM 9100, seasons 0–5, save hash identical flag on vs off at every season start and end |
| Soft-lock, founded through 2029 | `P1_SOFT=1 P1_SOFT_REGIONS=NA,EU,SAM,OCE P1_SOFT_POLICIES=tuned P1_SOFT_DIFFS=normal,hard P1_SOFT_SEASONS=9 NEXT_PUBLIC_CLUB_ERA=1 P1_SOFT_OUT=<file> V src/store/careerSoftlock.probe.test.ts` | 8 careers, 9 seasons each (196–226 lobbies), **0 findings** |
| Soft-lock, takeovers at 2027 through 2029 | `P1_SOFT=1 P1_SOFT_ERA=6 P1_SOFT_REGIONS=NA,EU,SAM,OCE P1_SOFT_POLICIES=tuned P1_SOFT_DIFFS=normal,hard P1_SOFT_SEASONS=3 NEXT_PUBLIC_CLUB_ERA=1 NEXT_PUBLIC_REAL_ORG_START=1 P1_SOFT_OUT=<file> V src/store/careerSoftlock.probe.test.ts` | 8 careers (Next2Nu, Team Heretics, BS Competition, Wildcard; default pick = a third down the list), 3 seasons, 72 lobbies each, **0 findings** |
| Soft-lock, EU partner takeover (earlier, 2 seasons) | same with `P1_SOFT_REGIONS=EU P1_SOFT_SEASONS=2` | 48 lobbies, 0 findings |
| Event formats with both staging flags | `EVENT_FORMATS_PROBE=1 EF_REGIONS=EU,NA EF_SEASONS=8 NEXT_PUBLIC_CLUB_ERA=1 NEXT_PUBLIC_EVENT_FORMATS=1 EF_OUT=<file> V src/store/careerEventFormats.probe.test.ts` | 2 careers × 8 seasons, no soft lock, every classic Major/Worlds S0–S5 in its layout, 0 findings |
| Income | see section 3 | |

Notes:

- The event-formats probe now skips club event ids (`isClubEventId`):
  London and the Finale have their own shapes, covered by `clubEra.test.ts`.
  This is the only change to an existing probe.
- Not run: `npm run build` (forbidden by the brief), a browser playthrough
  (stage B has no screens yet), and the soft-lock probe on the other regions
  (MENA, APAC, SSA) and the `autopilot` policy.
- Not checked: a partner pick in the takeover probe. The default pick there is
  a third down the region list. The partner case is covered by the flow test
  and the earlier 2-season EU run.

## 3. Club-season income measurement

Probe: `src/store/clubEra.income.probe.test.ts`, opt-in.

```
CLUB_INCOME=1 CLUB_INCOME_OUT=<file> node ../../../node_modules/vitest/vitest.mjs run src/store/clubEra.income.probe.test.ts
```

All money figures below have the money index taken out: 2027 is ×1.150 the 2026 prize index.

**A. Placement profile.** This is deterministic: each profile is priced from the payout tables
on Normal. It compares the 2026 classic events (9 EU regionals, the Majors, Worlds) with the
2027 club events (London, the league table, the Finale and the Club Points leaderboard).

| Profile | Classic 2026 | Club 2027 | Ratio |
|---|---|---|---|
| top (regionals 3rd, 3 Majors top 6, Worlds top 6 · London 4th, league 2nd, Finale top 6, CP rank 4) | 275,000 | 166,348 | 0.60 |
| upper-mid (regionals top 6, 2 Majors top 8, Worlds exit · London top 8, league 4th, Finale top 8, CP rank 8) | 112,500 | 118,826 | 1.06 |
| mid (regionals top 8, 1 Major exit · London top 12, league 6th, no Finale, CP rank 12) | 49,500 | 73,609 | 1.49 |

**B. Simulated.** These are bot-played takeovers (policy `tuned`, Normal). Each org played
the 2026 season (classic, flag off) and then the 2027 season (club, flag on), over 3 seeds.
The prize figure is `stats.totalPrize` from the start of the season to its end.

| Org | Classic 2026 | Club 2027 |
|---|---|---|
| Karmine Corp (EU top) | 626k–1,032k | 86k–88k |
| NRG (NA top) | 585k–895k | 84k–85k |
| Manchester City (EU mid) | 31k–39k | 84k–90k |
| FUT (NA mid) | 35k–65k | 95k–111k |

In 2027 the taken-over squads are the 2027 world's rosters, so the user's results differ by
year. An earlier index-picked run had Gentle Mates earn 517k in 2027.

Why the club column is so flat (diagnostic run, Karmine Corp, EU, seed 9100, 2027): the
takeover is a weak side in this world. It went out in London's Swiss exit (9,200), won 4 of
its 11 league matchdays (no seat in the Finale), took the table prize (4,050) and played
unofficial cups. That makes 24,550 in the season. The other 63,600 is the Club Points
leaderboard payout at the season review, which every partner gets. So about three
quarters of a weak partner's club income is the leaderboard floor. This is the payout
table working as designed, not a missing credit, but it is what flattens the column. This
sample is evidence of variance, not a calibration.

**Result.** `realToGame` stays at **0.55**. With it a typical partner season (the
upper-mid profile) pays 1.06× a classic 2026 season. **The ±20 % target is not met at both
ends.**

- Top profile: 0.60×. Mid profile: 1.49×.
- The rulebook's Attachment D is much flatter than the game's classic payouts. The Club
  Points leaderboard pays every partner 50k–150k real dollars.
- One scalar can lift the top or cut the mid, not both. The only fix within "do not retune
  other economy numbers" is to change the rulebook-proportioned tables themselves.
- Decision for Miguel: R295.

**R295 decided (02/12, Miguel delegated the call: "o importante é manter o jogo balanceado").**
Every placement prize (London, the Finale, league and Challenger tables, the Opens' finals,
the Challenger playoffs) pays `CAREER_CLUB.prizes.eventLift` = 2 × its table value. The
Club Points leaderboard becomes the game's own curve: 150k, 135k, 125k, 115k, 90k, 60k,
35k, 20k, then 19k down to 17k, and 10k for ranks 13–24. Profile pricing (same probe, part
A): top 261,000 (0.95×), upper-mid 116,043 (1.03×), mid 49,957 (1.01×). BALANCE_VERSION 62.
Part B (simulated takeovers) is not rerun yet: it runs after stage B merges, alone on the
machine.

**R313 (02/12, after the merge): the simulation decides, not the profiles.** Part B rerun with
the staging flags on and the SAME year both ways (`CLUB_INCOME_SAME=1`: classic 2027 with the
flag off vs club 2027, same rosters, so the format alone differs). With R295 only, the club
season paid 0.43× (totals 0.38×): the league, which takes the place of the nine regionals,
paid 6k–1.8k real, and a side that keeps winning earns ~250k in classic regionals. The league
tables became the game's own steep curve (12-team 125k → 9k real, 8-team 110k → 12k) and the
Challenger share 0.35 → 0.25. Rerun: **mean ratio 1.00 over 12, totals 1.00** (per seed
0.58–1.93, the classic spread). The hand-built profiles now overshoot (upper-mid 2.1×) because
they assumed classic placements far below what the bot reaches with the staging flags
(classic 2027 FUT: 249k–278k against the mid profile's 49.5k); they stay in the probe as a
read of the tables, not as the target. Not measured: a non-partner's Opens → Challenger season.

## 4. §4 system inventory

Done in stage A (sane, not broken, flag on):

| System | Club-era branch | Where |
|---|---|---|
| Season goals | regionalReach = league/Challenger seat; regionalFinish p = league rank ≤ p; majorQualify = London berth + league top 6 (max 2); majorFinish = London placement; worldsQualify/Finish = Club Finale | `seasonGoals.ts` `clubGoalProgressOf`, `clubGoalReadsOf` |
| Board mandates (season package, classification, legacy objective) | same reads via `progressCtx` | `boardFlow.ts:433` |
| Board mandate timing (R276) | first club season: day 4, after the announcement | `boardFlow.ts:326` |
| Season review / grade | rank = league table rank (Challenger ranks below the league; no seat ranks last); majorsQualified = London; Worlds placement = Finale | `careerFlow.ts` `enterSeasonReview`, `clubSeasonRankOf` |
| Legacy grade / credits fork (R275) | Finale is tier "worlds": titlesWorlds, `worlds_won` end, legend grade; story end at season 6 with the flag | `careerFlow.ts:4718` |
| Honors | London (tier major) and Finale (tier worlds) go through `recordHonor` | `ingestResult` |
| Berth reputation / flags | London berth = Major berth (rep, `majorBerth` achievement flag, sponsor goal check); Finale field = Worlds berth (rep, `stats.worldsQualified`), miss costs the Worlds-miss rep | `clubMonday` |
| Event reputation | no per-matchday reputation; table end reads as a regional placement | `finishEvent`, `clubMonday` |
| Followed events (HQ watch/results) | London and Finale only, not matchdays or Opens | `resolveAiEvent` |
| Training forecast | club weeks are event weeks when the drawn field holds the user | `careerTraining.ts` `forecastWeek` |
| HQ, Sunday flow, weekend view | model-aware calendar reads (no phantom classic qualifier/regional) | `careerHq.ts`, `careerSunday.ts`, `weekendView.ts` |
| Bracket UI tables | `double24`, `round`, `single4` slots and copy | `CareerBracket.tsx`, `TournamentScreen.tsx`, copy `bracketShort/Sub/Rule` |
| Calendar week labels | new week kinds labelled | `hubShared.tsx`, copy `calendar.*` |

Left for stage B:

- **Screens.** Not designed yet:
  - the announcement ("Última hora") screen
  - an invites screen
  - the league / Challenger tables and the Club Points leaderboard
  - Calendar and lobby names from copy by `def.club` (the event names are English strings from `clubEventNameFor`)
  - the HQ race widget: `engine/career/raceTable.ts` reads `seasonPoints`, which is empty in a club season, so it shows an empty race.
- **Sponsor objectives** (`sponsorDeals.ts`). Split goals `majorQualify` / `majorFinish` can
  only be met in split 1 (London). In splits 2–3 they cannot be reached in a club season.
  `regionalFinish` counts each won matchday as a "top 8". The goal picker
  (`setSponsorGoalForSplit`) does not know the club calendar.
- **Board ultimatum missions** (`board.ts` `missionProgressOf`). They count matchdays as
  regionals, so they can be reached but not on the same scale.
- **Season-goal menu and chances** (`seasonGoals.ts` module-level `SCHEDULE`). The menu is
  built for 9 regionals and 3 Majors. The club reads collapse count goals to one table, so a
  "3 regionals" goal reads as the league finish.
- **Achievements.** `regionalDynasty` cannot be reached in a club season (it counts classic
  regional weeks). Other tier-based achievements fire on London (major) and the Finale
  (worlds). Not audited one by one.
- **Fan feed, media days, beats, inserts, the Rocket Street desk.** Their triggers are keyed
  on classic week kinds and tiers, and were not audited. They do not throw in the probes.
  `inserts.ts` reads the first classic regional week.
- **Window and split helpers outside the store** still use the classic calendar. In a club
  season the windows then mis-read on W3, W10 and W22:
  - `market.ts`
  - `transferList.ts`
  - `emergencySale.ts`
  - `lockerRoom.ts`
  - `established.ts`
  - `endless.ts`
  - `endlessFlow.ts`
  - the UI's `careerUi.ts` and screens

  `processDayArrival` (which opens and closes the windows) and the `careerFlow` gates
  (listing, trade, bid) are model-aware.
- **`careerTraining.periodHasBigEvent`** (the coach's preparation call) does not see the
  London and Finale weeks.
- **Analytics** (`careerAnalytics.ts`). The qualifier/regional funnels read the Opens' Swiss
  groups as qualifiers and matchdays as regionals.
- **`dateOfDay`** defaults by seasonIndex (R288). Pro career: untouched.

## 5. Decisions made (proposed R277–R295)

- **R277 — Club calendar.**
  - Windows: W1–3, W10–12, W20–21, W31.
  - Economy splits: W4–9, W13–21, W23–30. Boundary Mondays: W10, W22, W31.
  - Split-keyed rules (sponsor, board, coach notice) read the boundary as its classic week
    11, 21 or 31.
- **R278 — Reused tiers.** Club events reuse the classic tiers with a `def.club` marker:
  - Open Swiss group = qualifier (Swiss only)
  - Open finals = regional (GSL 2×8 → hybrid 8)
  - London = major (`double24`)
  - Matchday = regional (`round`)
  - Challenger playoffs = regional (`single4`)
  - Finale = worlds (Swiss → hybrid 8)
- **R279 — Opens.**
  - Two Swiss events (`…:sw1`, `…:sw2`) on the Swiss weekend, then one finals event the
    next weekend. The finals interleave the groups' qualifiers.
  - The 32 are drawn on the Swiss week's Monday: the strongest free orgs, with local sides
    filling the field.
  - 2027 Kick-Off: the real champion is seeded first (R276 "favourites", never scripted).
- **R280 — The user's open phase** is headless, on the Swiss week's Monday.
  - Up to 3 Bo5 series against the region's local sides. Two losses and out.
  - A short squad fails it.
  - It is announced in the inbox.
- **R281 — League matchday.**
  - One event per region and round with every pair (circle method).
  - Winners are "top8", losers "swiss_exit", and there is no champion.
  - No reputation per matchday. At the table's end:
    - Reputation reads as a regional placement: 1st champion, 2nd runner-up, 3–4 top 4,
      5–8 top 8, the rest swiss exit.
    - A Challenger table reads as a qualifier.
    - The user gets the table's prize.
- **R282 — League seats.**
  - The League takes, in order:
    1. the partners (strongest first)
    2. the Kick-Off champion
    3. last season's Challenger champion
    4. the League Open order
  - The Challenger League takes the next N.
  - Open order: finals placement (ties broken by finals slot), then the Swiss exits,
    interleaved.
- **R283 — London.**
  - 2027: the real bracket. A replaced partner's slot goes to its replacement.
  - 2028+: seeds by last Finale placement, then league rank, then strength. Seeds 1–8 wait
    in bracket order [1, 8, 4, 5, 2, 7, 3, 6]. Seed s meets the winner of round-1 pair
    (17−s, 16+s).
  - Places 13–24 share "swiss_exit".
  - Bo5, with Bo7 from the upper semis on. No grand-final reset.
  - Saturday plays 6 rounds; Sunday plays the last 8.
- **R284 — Finale field.** Announced on the W26 Monday. Each region's league top N, plus one
  for London's winning region, listed in region order.
- **R285 — Club Points.** Partners only (London + league rank + Finale). The leaderboard
  pays partners by rank; the table runs to 24 and 20 are paid.
- **R286 — Money.**
  - Real USD × `realToGame` × the prize money index × the difficulty's prize multiplier,
    quantized.
  - Open finals and Challenger payouts are the game's own numbers.
  - League tables pay at the table's end.
  - As in classic, AI orgs book no prizes.
- **R287 — Replacements.**
  - A missing real partner is replaced by the region's strongest non-partner.
  - R272: a local-side Kick-Off champion does not become a partner; the region's strongest
    free org takes the seat.
  - A local-side Challenger champion is not promoted.
- **R288 — Dates without a save.** `dateOfDay` without a model uses the club model for
  s ≥ 6 when the flag is on. It mis-dates only an old save finishing 2027 on the classic
  calendar. Stage B should pass the save's model.
- **R289 — Cups in club weeks.** Unofficial cups are offered in any club week with no user
  event: Opens, London, league and Challenger playoff weeks, as well as the open and
  off-season weeks.
- **R290 — Short squad.** A short squad's committed club event resolves with a stand-in
  local side under the user's ref. The matchday counts on the user's table instead of
  vanishing.
- **R291 — Story end (corrected in review, 02/12).** Only a career that started before
  season 6 (a founded club) ends at the season-6 review. A takeover that starts in 2027 has no
  Final Whistle, as on main today (`careerFlow.ts` story-end check; asserted in
  `clubEra.flow.test.ts`). The original stage-A rule is kept below for the record.
- **R291 (original) — Story end.** With the flag, the season-6 review ends the story for every career
  whose clock reaches it (founded and takeover), as the classic 2026 end does. A takeover
  that starts in 2027 therefore gets the credits after its first season and continues into
  endless. Later seasons are endless.
- **R292 — Opening news.** The Worlds 2026 recap (day 1) and the announcement (day 3) are
  public news; the announcement is a headline.
- **R293 — Goals and mandates.** Season goals and mandates read the club season as in
  section 4 (count goals collapse to the single league table).
- **R294 — Berths.** A London berth counts as a Major berth and the Finale field as a
  Worlds berth (reputation, flags, stats).
- **R295 — Income (for Miguel).** `realToGame` stays 0.55, centred on a typical partner.
  Miguel to pick one:
  - (a) accept the flatter, rulebook-faithful club economy
  - (b) steepen it by changing the club tables

## 6. Known gaps and risks

- **The user's Open phase is abstract** (R280). The user does not play those series on the
  event screen. The Swiss groups and finals are played normally.
- **Club event names are English** (`clubEventNameFor`), as classic event names are. Stage B
  should name them from copy by `def.club`.
- **AI club events go through `resolveAiEvent`**, which simulates every matchday of every
  region: about 160 extra one-round events a season. The cost was not measured separately.
  A club season ran in about 4 s with the bot.
- **`competition.club` grows over a season.** It holds tables, opens and slots, a few KB.
  `eventResults` is capped as before, and the user's own results are kept.
- **The window mis-reads listed in section 4** (W3, W10, W22) can show a window as open or
  shut in a screen or an engine gate that does not take the model. They cause UX
  inconsistencies, not soft-locks, in the probes run.
- **The income target is not met at both ends** (section 3).
- **London prize and Club Points tables** use the rulebook's proportions as summarized in
  PROPOSTA §1. The leaderboard's 13–24 flat rate and the Open and Challenger amounts are
  inventions.
