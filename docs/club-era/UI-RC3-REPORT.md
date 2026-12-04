# Club era rc.3 — front C report (pyramid screens)

Branch `club-era/pyramid`, worktree `.claude/worktrees/pyramid`. Brief: `SPEC-PYRAMID.md` §4.
Nothing was pushed, built or deployed. Every string is in `copy.career.en.ts` and
`copy.career.pt.ts` (same keys; French falls back to English).

## What each screen does now

| § | Screen | Change | Files |
|---|---|---|---|
| 4.1 | Calendar, HQ week strip, day card | Cup ties carry a swords icon; strip names are short (`Cup · SF`, `Series · Stop 3`, `League · R4`); a week with a Cup tie and a league round shows both; legend row for the Regional Cup | `CalendarScreen.tsx`, `DayCard.tsx`, `EventTierIcon.tsx`, `clubPyramidView.ts` |
| 4.2 | Standings | Two new tabs, **Regional Cup** and **Regional Series**, each with a scope line that calls it the game's own competition. Cup: a hero with your path, round tabs, ties with winners and upset tags, the next round shown as "To be drawn" with its pool (a final of two is shown as known). Series: a hero (place, points, stops won, next stop), the table with the Series Finals and Cup cut lines (dashed while projected, tags once made), capped at 16 rows plus yours, with "Show all". Six tabs become two rows of three on a phone | `ClubStandings.tsx`, `PyramidStandings.tsx`, `clubPyramidView.ts` |
| 4.3 | HQ prep card | Focus grid (Normal week, Study the opponent, Sharpen a style, Rest, LAN bootcamp), dossier level, weight marks, stakes (fee / prize / what a loss costs). Per R351, on the event week's Monday the head reads "Set the week's plan today"; after Monday it reads "plan is set", by you or by the coach. The Series entry card (enter / withdraw, partner invitation) sits beside it | `ClubWeekCards.tsx`, `ClubPrepParts.tsx`, `HubScreen.tsx` |
| 4.4 | Pre-series brief | Dossier (basic or full; a full dossier says "Teamplay by nature, Possession for today" when the two differ), stakes, weight, team talk cards on top of the directives. A basic dossier hides the matchup read line | `SeriesRoom.tsx` (PlanStep), `ClubBrief.tsx` |
| 4.5 | Break | The coach's read appears as chips in the live dock after a game's final whistle: timeout, a style switch, a sub. One click applies it. The board lingers 3.5 s, then the next game starts on its own. No modal, no new stop; pause holds the linger | `SeriesRoom.tsx`, `balance.ts` (`MATCH_LIVE.coachReadHoldMs`) |
| 4.6 | Result | A grid with the series score, the fee or Cup prize (count-up), table place with movement and record, or Cup through / out / won, and reputation. A Cup title and a Series stop win get the milestone moment; a Cup upset gets a pill | `EventScreen.tsx`, `clubPyramidView.ts` |
| 4.7 | Finances | A **Club income** board shows the season total from the competitions, a stacked bar (match fees, partner share, Cup and Series prizes), and rows with counts; partner share installments are shown as pips with the next date. Ledger rows have club labels | `ClubIncome.tsx`, `FinancesScreen.tsx` |
| 4.8 | Refusals | `setPrepFocus` / `setTeamTalk` / `setClubSeriesEntry` refusals are namespaced by the store, and the HQ error text says why (the plan is set on Monday, the stop is closed, partners are invited to a few stops only, league clubs cannot enter while their season runs) | `careerStore.ts`, `hubShared.tsx` |

Also fixed: the matchday result news named the wrong opponent. **Root cause:** a
round's event result holds every tie of the round, so its first non-user row
was a stranger. It now reads the user's own tie (`careerFlow.ts` `finishEvent`).
The Cup upset rule is now one function, `cupBigSideOf` (`clubPyramid.ts`), shared
by the news and the bracket.

## Shots (`docs/club-era/shots/rc3-*.jpg`, all under 150 KB)

calendar (1280 en, 375 en, 320 pt) · hq-week-cup-league (1280 en/pt, 375 en) ·
hq-prep (1280 en/pt, 375 en, 320 en/pt; league, study variants) · hq-series-entry
(1280 en, 375 en, 320 pt, withdrawn 320 pt) · preseries (full 1280 en / 375 en /
320 pt, basic 375 pt) · break-coach-read (1280 en, 375 pt) · result-cup (1280 en,
375 en, 320 pt) · result-table (1280 en, 375 en, 320 en/pt) · standings-cup
(1280 en, 375 en, 320 pt, r32 1280 en) · standings-series (1280 en, 375 en,
320 pt, eu-partner 375 en) · finances-club-income (1280 en, 375 en, 320 pt,
sam 1280 en) · finances-ledger (1280 en).

## Decisions (proposed, for the coordinator to record)

- **R353** The coach's read lingers 3.5 s on the finished game's board, with its chips in the dock, then the next game starts on its own (`MATCH_LIVE.coachReadHoldMs`).
- **R354** Club refusal keys are namespaced by the store (`clubPrep:` / `clubSeries:`) so generic keys like `locked` stay unambiguous.
- **R355** There is one Cup upset rule (`cupBigSideOf`), and the news and the bracket both read it.
- **R356** HQ prep card: the focus grid has "Normal week" as the quiet option; the team talk lives on the pre-series screen, not on HQ.
- **R357** Series cut lines are dashed while projected and become row tags once made.
- **R358** The Cup uses the swords icon, and the week strip uses short names.
- **R359** Finances: club ledger labels plus a Club income board.

## Tests

- `src/components/career/clubPyramidView.test.ts` (new): Cup bracket invariants, Series table (ranks, points, stops played from the stop champions, partner without a row), club income sums, short names.
- Passing: view, `i18n.fr`, prep and engine tests (8 files, 99 tests). `tsc` and `eslint` are clean on the touched files.
- **Failing, not caused by this front:** `clubEra.pyramid.flow.test.ts`, "an rc.2 save … exactly as rc.2" (`ae8f9912` vs `2b9ace70`). With my only flow change reverted, the hash is the same `ae8f9912`, and my other changes are UI-only. It most likely comes from R350/R351 in the base; the expected print needs a look.
- `src/store/clubEra.uiFixtures.rc3.probe.test.ts` writes the shot fixtures (probe; runs only with `CLUB_RC3_FIX=1`).

## Rough edges

- `roundOpponentOf` (store) ignores the Cup; the HQ card works around it with `cupTieOpponentOf`.
- A basic dossier still hints at the style through the approach notes.
- Season progress (calendar) has no Cup / Series stages yet.
- The "Normal week" choice has no selected state of its own.
- Not seen in a real save: an upset pill, the Cup title moment, the Series stop-won moment, or a partner's invitation being accepted. All four are covered only by code paths and view tests.
