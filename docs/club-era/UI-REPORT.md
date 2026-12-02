# Club era — stage B report (B1 correctness, B2 screens, B3 verification)

Branch `club-era/engine`, worktree `.claude/worktrees/club-era`. Brief: `SPEC-UI.md`.
Nothing was pushed, built or deployed. Everything is behind `FEATURES.clubEra`
(`NEXT_PUBLIC_CLUB_ERA=1`); with the flag off every screen takes its classic path.

Commits (oldest first):

| Commit | What |
|---|---|
| `0a860cb9` | B1: window/split/date helpers read the season model; club goals, missions, sponsors; names from copy; funnel names |
| `2689f657` | Club standings (league, Challenger, Club Points, Finale race); HQ race widget; matchday result news |
| `e17e65b9` | Day-3 Breaking interstitial |
| `b7caaead` | Calendar: club names and dates, the five stages as season progress, a partner's rounds shown ahead |
| `8ff9322c` | HQ opening cards: Worlds 2026 recap and W3 invites; invites news carries seed / next Open |
| `06295c5a` | Event screens: London 24-team format, bracket rows, Bo5, club field, Club Points and club prizes, matchday opponent / stakes / digest |
| `64458832` | Season review in club figures; Finale champion line; `finalWhistleBody` names the season; interstitial only before London |
| `96850a84` | Takeover pick: each org's 2027 road |
| `7b12782d` | Balance fingerprint refreshed for `CAREER_CLUB.worlds2026` (version stays 61) |
| `66a95caa` | Phone HQ glance tile reads the club league table; standings headers stay on one line; standings / HQ / calendar shots |
| (this) | This report |

## 1. B1 — correctness the engine left

1. **Window / split helpers read the model.** `calendar.ts:360` `windowIndexOf(week, model)`;
   the market, transfer list, emergency sale, endless bids, board freeze, locker-room
   deadline, HQ / market / autopilot / bots pass `seasonModelOf(save)` (`market.ts`,
   `transferList.ts`, `emergencySale.ts`, `endless.ts`, `established.ts`, `lockerRoom.ts`,
   `careerUi.ts`, `endlessFlow.ts`, `lockerRoomFlow.ts`, `auditHumanBot.ts`).
   Test: `src/store/clubEra.helpers.test.ts:81`, where for every day of a club season each helper
   agrees with `windowIndexOf(week, "club")`.
2. **`dateOfDay` takes the save** (`calendar.ts:205`, R288): callers in the screens pass the
   save so a 2027 classic save keeps classic dates (`clubEra.helpers.test.ts:110`).
3. **Sponsor objectives**: `sponsorDeals.ts:175` `goalDeadlineOf` → `clubGoalDeadlineOf`.
   A club contract's goals are the Opens result, London placement, league position by a
   matchday and the Finale. Its "regional tries" are league matchdays (`helpers.test.ts:190`).
4. **Board missions and season-goal menu**: `seasonGoals.ts:107` builds the club menu on the
   club calendar's real counts (`CLUB_SEASON_GOAL_CANDIDATES`, `clubEventChancesOf`).
   `board.ts:19-20` covers the ultimatum and legacy missions (`helpers.test.ts:177`).
5. **Achievements**: `regionalDynasty` = the club treble (league + London + Finale,
   `careerFlow.ts:4581` `clubTrebleOf`). The league title counts as a regional title, and an
   Open's Swiss advance sets `qualifierAdvanced` (`helpers.test.ts:204`).
6. **Big events and world life**: `careerTraining.ts:426` `periodHasBigEvent(period, model)`
   sees London and the Finale. The desk reports London / Finale berths. The fan feed's
   best-in-region claim skips matchdays (`fanFeed.ts`). Media days read the model
   (`mediaDaysFlow.ts`).
7. **Names from copy**: `clubEraUi.ts:17` `clubEventNameOf(C, ref)` reads
   `clubEra.eventName` (EN `copy.career.en.ts:4854`, PT `copy.career.pt.ts:4815`).
   `eventNameOf` routes by `def.club` or the event id (`clubRefOfEventId`), and news items
   carry `eventId` / `clubEvent` (`helpers.test.ts:136,150`).
8. **Analytics**: `careerAnalytics.ts:242`: `career_event_completed` carries `clubEvent`
   (`kopen_swiss`, `league_matchday`, `london`, `finale`, …). Club split summaries fire on
   W10 / W22 / W31. This is a prop, not a new event (`helpers.test.ts:162`).

## 2. B2 — screens

| Moment | Done | Where |
|---|---|---|
| Day 1 recap | HQ card: champion crest, final score, both semis (real Worlds 2026 for a takeover from `CAREER_CLUB.worlds2026`; a founded club sees its own record) | `hub/ClubOpenerCard.tsx:30,43`, mounted `HubScreen.tsx:120`; data `balance.ts:1459` |
| Day 3 Breaking | Full-screen portal: paper slab, headline, $2.5M / 64 / 20, five-stage timeline with dates (London and the Finale marked), where the org enters, one CTA. Shown once; it stays in News. Only while the season runs and before London | `news/ClubAnnouncement.tsx:37` (due), mounted `CareerShell.tsx:179` |
| W3 invites | HQ card + news: partner → London seed, league seat and its range; not a partner → the next Open and its date | `ClubOpenerCard.tsx`; `careerFlow.ts:7974-7984`; `newsText.ts:120`; `engine/career/clubEra.ts:308` `london2027SeedOf` |
| Standings | Tabs: Club League per region (Finale cut line, the extra seat when the region won London), Challenger League (promotion line), Club Points (payout per place), Finale race; the user's row marked with the coloured hairline | `standings/ClubStandings.tsx`, `clubRaceView.ts:27-159`, `StandingsScreen.tsx:416` |
| HQ race widget | Reads the league table: position, gap to the Finale line, rounds left. The phone glance grid's race cell does the same ("Club League · #5 · 1-1 · In a Finale seat") | `hub/ClubRaceBlock.tsx:29`, `hub/HubGlance.tsx` (club branch after `raceTone`) |
| Calendar | Club week names from copy, dates from the model, the five stages as season progress (London / Finale marked like a Major / Worlds), a partner's London and league rounds shown ahead | `CalendarScreen.tsx:674-681`, `clubEraUi.ts:58` |
| Event screens | London: 24-team format lines, its own Saturday / Sunday rules, upper and lower bracket rows (UB R1/R2, LB R1–R5), Bo5 (Bo7 only where `londonBo7Rounds`), club field in the lobby, club prize table and Club Points. League matchday: opponent, table stakes (rank, line status), Win/Loss digest with score, series, W-L and standing; no prize-pool or Season Points lines | `WeekendPlan.tsx:45-87`, `FormatRules.tsx:19-20`, `CareerBracket.tsx:107-120`, `CareerMatchCenter.tsx:49`, `lobbyField.ts:19`, `hubShared.tsx:212`, `EventRewardsTable.tsx:26`, `NowCards.tsx:303-305`, `EventScreen.tsx:304,1198-1214`, `clubEraUi.ts:96-139` |
| Season review | Club figures: league (or Challenger) rank with W-L, London, Club Finale, Club Points with leaderboard rank, prize money; "Club Finale champions"; the founded club's story-end copy names the season | `SeasonScreen.tsx:123,166,344` |
| Takeover pick | Each org row tags its 2027 road ("Partner · seed N" / "Kick-Off Open" / "League Open"), and the dossier says it in a sentence with the date | `takeover/TakeoverPick.tsx:102,200`, `clubEraUi.ts:120` |

New strings are all in `copy.career.en.ts` and `copy.career.pt.ts` under `clubEra`
(`opener`, `announce`, `race`, `opponent`, `digest`, `review`, `takeover`, `eventName`).
The PT was written natively ("cabeça de chave 10 em Londres", "Primeiro passo: …, em …").
French falls back to English, except `finalWhistleBody`, which became a function in all
three languages (`fr/career.hq.ts`).

## 3. Screenshots (`docs/club-era/shots/`)

Shots come from fixture saves made by `src/store/clubEra.uiFixtures.probe.test.ts`
(`CLUB_UI_FIX=1`), loaded into the dev server on port 3230. The fixtures are an EU partner
takeover (Team Heretics) from 12/10/2026 at d1, d3, W3, W9 (London), W14, W17, W24, W27, W32
and the end; a SAM non-partner (MIBR) at d1, W3, W4 and W17; an SSA non-partner at d1; and a
founded club from late 2026 (s5) into 2027 (s6) at d1, d3, W17 and the end.

| Screen | Files |
|---|---|
| Day-3 Breaking | `announce-1280-en`, `announce-1280-pt`, `announce-375-pt`, `announce-320-pt` |
| HQ recap / invites | `hq-recap-1280`, `hq-recap-375`, `hq-invited-375`, `hq-open-road-375-pt`, `hq-open-road-320-pt` |
| HQ in the league | `hq-matchday-1280`, `hq-glance-league-375` |
| Standings | `standings-league-1280`, `standings-league-375`, `standings-points-1280`, `standings-points-320`, `standings-finale-race-1280`, `standings-finale-race-320` |
| Calendar | `calendar-dec-london-1280-en`, `calendar-w14-1280-en`, `calendar-w17-375`, `calendar-w17-320`, `calendar-progress-320` |
| London | `event-london-lobby-1280`, `event-london-field-1280`, `event-london-live-1280`, `event-london-bracket-1280`, `event-london-bracket-375`, `event-london-saturday-320` |
| League matchday | `event-matchday-lobby-1280`, `event-matchday-result-1280`, `event-matchday-result-375`, `event-matchday-result-320` |
| Season review | `review-partner-1280`, `review-partner-375-pt`, `review-founded-story-end-1280` |
| Takeover pick | `takeover-pick-partner-1280`, `takeover-pick-open-1280`, `takeover-pick-list-320`, `takeover-pick-file-320` |

All files are `.jpg`. Not every screen has all three widths. The gaps are the London lobby and
field at 375/320, the season review at 320, the takeover pick at 375, and the matchday lobby
at 375/320. At 320 every checked screen reported `scrollWidth === innerWidth` (no horizontal
scroll).

How the playthroughs were done: the fixtures were stepped day by day with the real store and
then opened in the browser, rather than clicked through 224 days by hand. Live clicks covered
the takeover door, the interstitial dismiss, a London match day (lobby → live → bracket), a
league matchday played to its digest, the standings tabs, and a founded club's review →
story end.

## 4. Tests and probes

All commands were run from the worktree.

| Command | Result |
|---|---|
| `npx vitest run --testTimeout=30000 --hookTimeout=60000` (full suite, first run at `96850a84`, dev server stopped) | 1 failure: `balanceVersion.test.ts`, whose fingerprint was stale after `CAREER_CLUB.worlds2026` was added in `8ff9322c`. Fixed in `7b12782d` (hash `504f6e1b`; `BALANCE_VERSION` stays 61, the branch's unreleased club-era bump). |
| Same command, rerun at `66a95caa` (final code) | **Green**: 349 files (299 passed, 50 skipped), 3772 tests (3697 passed, 75 skipped), 239 s |
| `P1_SOFT=1 NEXT_PUBLIC_CLUB_ERA=1 npx vitest run src/store/careerSoftlock.probe.test.ts --testTimeout=600000 --hookTimeout=600000` (alone) | 1/1 passed in 619 s, after `7b12782d` |
| `npx vitest run src/components/career src/content src/store/clubEra.helpers.test.ts src/data/sharedPath.test.ts --testTimeout=30000` (after the last code change) | 28 files, 240 tests passed |
| `npx vitest run src/store/clubEra.helpers.test.ts` | 12/12 (B1.1/B1.2 helpers on every day of a club season, B1.3–B1.5, B1.7, B1.8, London seeds, opener windows, takeover status) |
| `npx tsc --noEmit -p .` | clean |
| `npx eslint` on every changed file | clean |

Not run: `npm run build` (forbidden by the brief), `FR_REPORT=1` on `i18n.fr.test.ts` (French
falls back; the normal `i18n.fr.test.ts` is part of `src/content` and passes), and the
event-formats probe with the flag (stage A covered it).

## 5. Decisions taken (proposed R296+)

- **R296 — Helpers take the model.** Every window/split helper outside the store takes the
  save's `SeasonModel` (default classic); `dateOfDay` takes the save (R288 applied).
- **R297 — Club sponsor goals.** A contract in a club season picks from Opens result,
  London placement, league position by a matchday and the Finale. Its "regional tries" are
  league matchdays.
- **R298 — Club season-goal menu.** A separate candidate list on the club calendar's real
  counts, with chances from `clubEventChancesOf`. Board missions count matchdays.
- **R299 — Club legacy / treble.** `regionalDynasty` in a club season = league + London +
  Finale in one season. The league title counts as a regional title for the existing
  achievements.
- **R300 — Analytics.** Club events add a `clubEvent` prop to `career_event_completed` rather
  than a new event (PostHog budget). Split summaries fire on W10 / W22 / W31.
- **R301 — Opening cards, not popups.** The Worlds 2026 recap and the W3 invites are HQ
  cards (and news), not headline popups. The day-3 interstitial stays the season's only
  full-screen moment.
- **R302 — The interstitial's window.** It shows once, only while `phase === "running"` and
  before London's week, and it suppresses the generic headline popup for the same news.
- **R303 — The paper slab.** The interstitial's lower third uses the paper material (the
  broadcast slab) once per career. This is ENERGY 3 by design.
- **R304 — Partner rounds are display-only.** The calendar shows a partner's London and
  league rounds ahead of time. The agenda (what the engine schedules) is unchanged.
- **R305 — Club prizes and points from settlement.** The event screens, rewards table and
  digest read `clubEventPrize` / `clubEventPoints` (the settlement's own functions). They
  never use a copy of the table.
- **R306 — Matchday digest.** A league round's digest is Win/Loss, the score, the series and
  the standing. No placement, prize or Season Points line.
- **R307 — London's 13th–24th.** London's early exits read as one band ("13th–24th"), as the
  real format does.
- **R308 — Season review in club figures.** Five figures in a club season; the Finale
  champion line replaces "Worlds champions". `finalWhistleBody(season)` names the season.
- **R309 — Takeover status from `partners2027`.** A takeover pick's tag and dossier line read
  the real 2027 partner list and seeds, not the save.
- **R310 — Matchday news keys.** A league round posts `clubMatchdayWon` / `clubMatchdayLost`
  news (`careerFlow.ts:4508`), not the classic
  `resultUser` ("Swiss exit at … Round 1").

## 6. Still rough

- **The top bar says "Split 2 · Week 17"** in a club season. The club calendar has no splits
  for the player; it should read the stage ("Club League · Week 17").
- **Calendar "Regional" badge** on a league matchday (`calendar-w17-375`): this is the classic
  tier badge. It should say "Club League".
- **Community cups clash** with league Saturdays and the Kick-Off Open Saturday (e.g. "Next
  stop: Neon Cup" on the same Saturday as the SAM Kick-Off Open). Cups need the club
  calendar's busy days.
- **The tour copy** (first-session tour) still mentions Season Points.
- **Fan feed and media lines** use the English `def.name` for club events in PT.
- **The partner's planned rounds are display-only** (R304): the engine's agenda is unchanged,
  so the calendar shows them as "ahead" rather than as agenda entries.
- **Old fixtures carry the pre-change ticker line** "finishes Swiss exit at EU Club League ·
  Round 1" (the classic `resultUser`). New saves post `clubMatchdayWon/Lost`. A save made
  between `0a860cb9` and `2689f657` would keep those old lines in its ticker.
- **London lobby "field level" stars** average all world orgs, not the 24 in the field.
- **WeekendPlan title breaks mid-word at 320** ("CHAMPIONSH IP SUNDAY"). This predates the
  club era (`[overflow-wrap:anywhere]`).
- **Top-bar advance button squeezes the date** at 375/320 with long club-event names. The
  label truncates, but the button is wide.
- **The matchday bracket is one column** (a single Bo5). It works, but it reads like a
  placeholder. A head-to-head card would be better.
- **Club Points names truncate** at 320 ("Gentle Mat…"); the payout and points stay readable.
- **The founded-club fixture had no seat anywhere** in 2027 (it never qualified through the
  Opens), so the Challenger League hero was checked only through the takeover fixtures.
  The founded review was checked at the story end.
- **The London Saturday lower bracket** was checked as a view, not played round by round.
- **The weakest EU org has a 0% stretch goal chance** in the club goal menu, and one goal is
  out of reach for it. This is a tuning call for Miguel (R298).
