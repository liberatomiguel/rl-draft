# Club era rc.3, front A: the regional pyramid (engine report)

Brief: `SPEC-PYRAMID.md` §1–§2. Branch `club-era/pyramid-engine`. Decisions R317–R334
below; the integrator moves them to `ROAD-TO-WORLDS-DECISIONS.md` and the CHANGELOG.

## 1. What shipped

| Part | Where |
|---|---|
| Template switch (`CareerSave.clubPyramidFrom`), rc.2 golden | `calendar.ts` (`clubPyramidFor/Of`, every club calendar read takes `pyramid`), `careerFlow.ts` (creation, rollover), `clubEra.pyramid.flow.test.ts` |
| League spread (8-team W15, 17, 18, 20, 22, 23, 25) | `CAREER_CLUB.pyramid.league8Weeks`, `clubLeagueWeekOf` |
| Regional Cup | `clubPyramid.ts` (field, draws, fold), `clubEra.ts` (fields, results, prizes), `careerFlow.ts` `pyramidMonday` |
| Regional Series, Finals, W12 cut, Challenger seat | same files; `initClubSeason` / `leagueSeatsFor` (seat), `openEntrantsFor` (`forced`) |
| User's Series choice | `setClubSeriesEntryFlow` / `clubSeriesEntryBlockOf` (careerFlow), store action `setClubSeriesEntry(stop, enter)` |
| Match fees, partner share, Cup/Series prizes | `clubEra.ts` (`clubMatchFee`, `clubTableEndPrize`, `clubShareInstallment`, `clubEventPrize`), `careerFlow.ts` (`clubUserEventDone`, `settleClubLeaderboard`) |
| Goals, sponsors, board | `seasonGoals.ts`, `sponsorDeals.ts`, `board.ts` |
| News, names, copy | 8 news keys, `clubEra.event/chip/eventName` (Cup rounds, stops), `clubEra.pyramid.*`, goals, deadlines, sponsor wording (EN + PT) |
| Bo7 Cup final | `playoffBestOf(format, round, seeds)` (playoffs.ts; callers pass the seed count) |

## 2. Decisions

- **R317 Template switch.** `clubPyramidFrom` (optional) = the first season on the pyramid:
  set at creation for a club-era start and at the rollover into a club season when absent.
  A save inside an rc.2 club season has none and keeps the rc.2 template to its next season
  turn (D7). Calendar reads default to the pyramid; the store always passes
  `clubPyramidOf(save)`. Golden: an rc.2 save captured at 2027 W16 plays out to the rc.2
  fingerprint `2b9ace70` (recorded on bee2ef39).
- **R318 League spread.** 8-team regions play W15, 17, 18, 20, 22, 23, 25; every league ends
  W25. The weeks live in `CAREER_CLUB.pyramid` (not `calendar`): rc.2 saves keep W15–21.
- **R319 Cup field.** 32 (EU, NA) / 16. Entry order: partners (by strength) → last season's
  league non-partners by rank → last season's Challenger by rank → strength up to
  size − circuit seats → the Series points leaders after stop 2 → strength → local sides.
  Field set on W5's Monday.
- **R320 Cup draw and days.** Round 1: the top half of the entry order against the bottom
  half shuffled; later rounds an open draw (seeded, `clubcup:{s}:{r}:{round}`) on the Monday
  after the round. Ties Wednesday (Bo5, the league's best-of); the final Saturday W28, Bo7.
- **R321 Cup rewards.** A tie won pays the prize of its round (keyed by teams left); a loss
  pays nothing; the final pays the champion's prize. No reputation per tie. The title is a
  regional title (honours, `titlesRegional`, rep `regionalWin`).
- **R322 Series format.** Ten Sunday stops (W2, 3, 7, 8, 10, 16, 19, 22, 24, 27), the classic
  16-team regional (Swiss → double8). The Finals are ONE day, Sunday W29 (the spec allowed
  Saturday + Sunday): 8 teams, a hybrid8 bracket with no stage, slots 1v4, 2v3 | 5v8, 6v7.
- **R323 Series fields.** Never a partner outside its invitations; League and Challenger
  clubs not in W15–25. Field: accepting AI partners → the user (when in) → eligible orgs by
  points then strength → local sides.
- **R324 Invitations and the user's choice.** Partners are invited to stops 1–4 and 10. An
  AI partner accepts with 0.5 (seeded per partner and stop); the user partner's default is
  declined. A non-partner is entered by default and may withdraw. The choice is open until
  the stop week's Friday; the week's field is redrawn on a change.
- **R325 Points.** 20/16/13/11/8/6/2 per stop; partners and local sides earn none.
- **R326 W12 cut.** The points top 4 without a seat (partners, the Kick-Off champion and the
  promoted side excluded, locals never) skip the League Open's gate (`gate.seeded`) and
  are forced into its Swiss.
- **R327 Series champion's seat.** The Finals champion takes a direct Challenger seat next
  season (first in the Challenger list), unless it is a partner, promoted, or gone.
- **R328 Series rewards.** Stop and Finals prize tables; a stop's reputation (t2Win /
  t2Final) counts once per split; the Finals give regionalWin / regionalTop4; a stop win
  and the Finals title count as tier-2 titles (`titlesT2`, honours "t2").
- **R329 Match fees.** League and Challenger series pay `feeShare` 0.35 of the table's pool:
  unit = pool × 0.35 / (3 × n(n−1)/2), a win 2 units, a loss 1. The end prize is the rest in
  the table's own proportions, the rounding remainder to rank 1: fees + end prizes = the
  pool exactly (unit-tested for every region, kind, difficulty). Fees are paid for the
  series the user plays (a skipped round pays nothing; AI orgs record none, R286).
- **R330 Partner share.** The leaderboard floor (`leaderboardRest`) in 8 installments
  (W1, 5, …, 29, ledger "Partner share"); the season-end leaderboard pays prize − advanced,
  never below zero.
- **R331 No lift.** Cup and Series prizes are `clubMoney` (real × realToGame × index ×
  difficulty) without `eventLift` (the ×2 stays on the five real events).
- **R332 One event at a time.** Monday commits the week's earliest user club event; after
  a finish or a skip the next one commits (`commitNextClubEvent`). A Cup Wednesday is a
  matchday (no training that day). Entering a stop is refused while a Community Cup is the
  week's event; withdrawing frees the week (no new community offer that week).
- **R333 Systems that read the pyramid.** Season goals add `clubCup` (reach the last
  16/8/4/2, win), `clubSeries` (win a stop, reach the Finals), `clubChal` (top 4, title);
  partners never get Series or Challenger goals. Deadlines `pyrCup`, `pyrSeries`,
  `pyrSeriesFinals`, `chalPlayoffs`. Sponsor contract goals set on the pyramid count a Cup
  tie and a Series stop as an official matchday (worded so, `goalClub` 2); there is no
  dedicated Cup-round sponsor kind. Board missions use the region's league weeks.
- **R334 Calibration.** Cup per tie won 2,000 / 3,000 / 4,500 / 6,500, final 12,000; Series
  tables as drafted. Partners 1.085× classic (mean), 1.040× (totals); (c) met; (d) not met
  for title contenders (0.95× on average, rc.2 0.82×), structural. See §3.

## 3. Calibration (§2.4)

**Method (R313).** `src/store/clubEra.income.probe.test.ts`, classic 2027 against club 2027
with the same rosters, Normal, the staging flags on, seeds 9100, 4242, 1234, 777, 31337
(20 partner runs, index out). `CLUB_INCOME_RC2=1` replays the same seeds on the rc.2
template (the baseline). (d) and (c) are judged on a passive manager (no buys, no sales,
no bids, no mandate) so the bot's market noise stays out; the tuned bot's lows are printed
beside them.

```
export NEXT_PUBLIC_MATCHDAY_STYLES=1 NEXT_PUBLIC_WORLD_LIFE=1 NEXT_PUBLIC_MATCHDAY_DECISIONS=1 \
  NEXT_PUBLIC_MATCHDAY_BOXSCORE=1 NEXT_PUBLIC_REAL_ORG_START=1 NEXT_PUBLIC_BOARD=1 \
  NEXT_PUBLIC_ENDLESS_VARIETY=1 NEXT_PUBLIC_FAN_FEED=1 NEXT_PUBLIC_LOCKER_ROOM=1 \
  NEXT_PUBLIC_MEDIA_DAYS=1 NEXT_PUBLIC_EVENT_FORMATS=1 NEXT_PUBLIC_CLUB_ERA=1
CLUB_INCOME=1 CLUB_INCOME_SAME=1 CLUB_INCOME_PART=partners CLUB_INCOME_SEEDS=9100,4242,1234,777,31337 \
  CLUB_INCOME_OUT=<file> V src/store/clubEra.income.probe.test.ts --testTimeout=3600000
# (b)/(c): CLUB_INCOME_PART=others CLUB_INCOME_SAME=0 (CLUB_INCOME_CHAL_RANK, default 8)
# baseline: add CLUB_INCOME_RC2=1
```

**Chosen tables** (real money; the game pays `clubMoney`, about ×1.27 in 2027 on Normal):

| Table | Value |
|---|---|
| Cup, per tie won (keyed by teams left) | 32: 2,000 · 16: 3,000 · 8: 4,500 · 4: 6,500 · final: 12,000 (champion's run 28,000 in EU/NA). First draft 3,000 / 4,500 / 7,000 / 10,000 / 25,000 |
| Series stop | champion 6,000 · runner-up 3,500 · third 2,500 · fourth 2,000 · top 6 1,400 · top 8 1,000 · Swiss exit 500 (unchanged) |
| Series Finals | champion 20,000 · runner-up 11,000 · top 4 7,000 · top 6 4,500 · top 8 3,000 (unchanged) |

The Cup's cut went mostly to the final (W28, outside the W1–W25 window), so the rounds
inside the window keep most of their money. The Series tables did not move: (c) holds with
room and partners do not play stops in the bot.

**Results** (20 partner runs; 10 + 10 non-partner runs):

| Target | rc.2 template | rc.3, first tables | rc.3, chosen |
|---|---|---|---|
| (a) partners, mean of run ratios (0.95–1.10) | 0.977 | 1.127 | **1.085** |
| (a) partners, totals | 0.985 | 1.080 | **1.040** |
| (d) passive partner's W1–W25 low ≥ classic | 0 of 20 | 7 of 20 | **6 of 20** (low 0.947× classic; rc.2 0.821×) |
| (c) weak passive non-partner at or below zero before W25 | – | 0 of 6 (3 seeds) | **0 of 10** (lowest 87.7k) |
| (b) rank-8 non-partner (EU nto, NA lsf) | – | – | league seat 9 of 10 (1 no seat); season prizes 56k–191k |

- (a) per partner (chosen): Karmine 1.14, FUT 1.11, Manchester City 1.08, NRG 1.00. A single
  run ranges 0.69–1.67 (rc.2 0.53–1.77): the seasons diverge, so judge the mean and the total.
- (d) is **not met** and cannot be met with the Cup/Series tables. Every low (classic and
  club, all 40) falls in W25, so (d) compares the money banked by W25. rc.3 lifts every
  partner's low by 50–70k over rc.2 (the share installments and the fees), but the
  title-contending partners stay below: Karmine 0.91×, FUT 0.88× (Man City 0.99×, NRG 1.02×).
  Classic pays nine regionals inside the window; the club league pays 0.65 of its pool at its
  close, which R318 moved from W21 to W25. Closing those 35–121k gaps with the Cup would
  take several times the first draft's Cup money and break (a). **Decision for Miguel:**
  accept (0.95× of classic on average), or raise the league's `feeShare` (a spec value, not
  one of the tables this front tunes).
- (b) the tuned bot buys, so its own lows dip below zero in 4 of 10 runs (EU 777 −79k,
  NA 4242/777/31337 −24k to −44k, each with one to three sales). No target was set for (b).

## 4. Tests and probes

`V` = `node ../../../node_modules/vitest/vitest.mjs run` from the worktree.

| What | Command | Result |
|---|---|---|
| Pyramid unit rules (money identity, Cup field/draw, Series eligibility/fields/Finals, template has no same-day clash, names/ids) | `V src/engine/career/clubPyramid.test.ts` | 13 pass |
| rc.2 golden + pyramid end to end (SAM partner, NA weak side) + the Series choice (accept, withdraw, refusals) | `V src/store/clubEra.pyramid.flow.test.ts --testTimeout=1800000` | 5 pass (golden `2b9ace70`) |
| Club flow, classic bit-identical | `V src/store/clubEra.flow.test.ts src/store/clubEra.classic.test.ts --testTimeout=1800000` | 2 files pass (3 pass, 1 skipped) |
| Engine club tests | `V src/engine/career/clubEra.test.ts src/engine/career/seasonGoals.test.ts src/engine/career/sponsorDeals.test.ts src/engine/career/board.test.ts src/engine/career/calendar.test.ts src/engine/tournament.test.ts src/engine/tournament.swissOnly.test.ts` | pass; with the pyramid and French files, 8 files / 124 tests after the tuning (`clubEra.test.ts`: the W22 assertion now reads rc.2's template explicitly and the pyramid's beside it) |
| French | `V src/content/i18n.fr.test.ts` | 18 pass; the new `goals.deadline`, `news.*` keys fall back to English; `finances.deal.goal` reads stale (its English gained the pyramid wording) |
| Types | `node ../../../node_modules/typescript/bin/tsc --noEmit -p .` | clean (exit 0) |
| Lint | `node ../../../node_modules/eslint/bin/eslint.js <touched files>` | 0 errors; 4 warnings, all rc.2 (`clubLeagueSeat` / `clubChallengerSeat` bodies ignore `p`) |
| Soft lock | `P1_SOFT=1 P1_SOFT_ERA=6 P1_SOFT_REGIONS=NA,EU,SAM,OCE P1_SOFT_POLICIES=tuned P1_SOFT_DIFFS=normal P1_SOFT_SEASONS=2 NEXT_PUBLIC_CLUB_ERA=1 NEXT_PUBLIC_REAL_ORG_START=1 P1_SOFT_OUT=<file> V src/store/careerSoftlock.probe.test.ts --testTimeout=1800000` | 0 findings (NA, EU, SAM, OCE; 2 seasons each, 54–56 lobbies) |
| Income probe | see §3 | |

## 5. Known gaps

- No dedicated Cup-round or Series-result sponsor objective: on the pyramid a Cup tie and a
  Series stop count as official matchdays for the existing kinds (R333).
- The bot never answers the Series choice (partners decline, non-partners stay entered), so
  the simulations measure a partner without Series income; the accept path is covered by
  `clubEra.pyramid.flow.test.ts` only.
- (b) depends on the League Open gate (three series against local sides): a non-partner
  around rank 15 reached no seat in 5 of 6 flag-off runs. The probe's (b) now starts at
  rank 8 and prints the tier reached.
- French: `clubEra` is a T3 group (English); the new `goals`, `news` and sponsor keys fall
  back to English until a French batch (`FR_REPORT=1`).
- `clubRewardRowsOf` / the lobby prize pool return nothing for a Cup tie (round bracket)
  or a stop (no layout); the prizes are `clubEventPrize` per placement.
- The short-squad skip news (`regionalSkipped`) names a club event in English (rc.2
  behaviour, shared code outside the club section).

## 6. Notes for the screens front

- New kinds `cup` (`round`), `series` (`stop`), `seriesfin`. Names: `clubEventNameOf` (copy
  `clubEra.eventName(kind, region, phase, group, round, stop, left)`), chips
  `clubEra.chip`; English names parse back through `clubRefOfEventName` (feed, moments).
- A Cup tie is `{stage:"none", bracket:"round"}`: one series, Bo5 (final Bo7), on a
  **Wednesday** (the final Saturday W28). The lobby/HQ must not assume a weekend matchday.
- The Series Finals are `{stage:"none", bracket:"hybrid8"}` with 8 teams starting in slot
  order (`tournament.ts` `clubEight`), one Sunday. A stop is the classic regional (no
  `layout`).
- A week can hold two user events (Wednesday tie, then Saturday round or Sunday stop):
  `pendingEventDef` holds one; the next commits when it is done.
- Series choice: `useCareerStore().setClubSeriesEntry(stop, enter)`; disabled state from
  `clubSeriesEntryBlockOf(save, stop, enter)`; state `club.seriesUser {withdrawn,
  accepted}`, `seriesUserIn(club, region, stop, week)`; deadline the stop week's Friday
  (`pyramid.series.choiceDeadlineDow`). Refusals land in `lastError` (`blocked`, `invalid`,
  `notInvited`, `notEligible`, `closed`, `busy`); strings in
  `clubEra.pyramid.entryErrors` (not yet wired into `errorTextFor`).
- State: `club.cup[region] {entrants, rounds, winners, champion}`, `club.series[region]
  {points, fields, winners, opensSeeds, finalsRefs, champion}`; table via
  `seriesStandingsOf`. Summary: `challengerRank`, `seriesChampions`. Copy for the review and
  lists: `clubEra.pyramid` (`cupRound`, `cupOut`, `seriesPoints`, `challengerRank`, …).
- News keys: `clubSeriesInvite`, `clubCupDraw` (`final` 1 on the final), `clubCupUpset`,
  `clubCupWon`, `clubSeriesStopWon`, `clubSeriesFinals`, `clubSeriesSeeded`,
  `clubSeriesFinalsField`.
- Ledger: "Partner share" and the fee lines (the round's English name) are renamed from copy
  in `ledgerRefNameOf`.
- `SeasonGoalRows.familyOf` shows the new goal kinds with the regional icon.
