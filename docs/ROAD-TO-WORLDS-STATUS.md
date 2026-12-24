# Road to Worlds — current state

Updated **2026-12-21**. Production **v2.3.10**, BALANCE_VERSION **81** (the career
is as of v2.2.11; 2.3.x was the Friends League). Decisions: R1–R451.

## Historical balance

Annual references: `data-sources/career-history.json`; generated runtime
views: `careerPlayerCards` / `careerLineups`. The reference overall feeds
`development.anchorOverall`; destinations/rosters/coaches feed
`market.anchorLineupsFor` / `aiWindowMoves`. Desired teammates and locked
signings survive historical assembly; swap backfills use the actual displaced
player. User players/clubs and former managed clubs remain protected.

Report: `docs/balance/2026-12-01-rtw-retune.md`.


## Released career systems

- **Real orgs/board:** take over an intact RLCS 2027 org or found a club. Established orgs have Standing, a three-goal mandate, confidence, dismissal without ending the save and a facilities/departments catalogue. Founded clubs retain the ladder and three plans.
- **Training/locker room:** coach plans, drills and load (a five-day week and proficiency in the game plan on `feat/team-identity`, R470 to R472, not on staging yet); weekly held morale, bench/promises/talk effects and a bounded match effect. The store calls the locker hook on writes.
- **Matchday:** series room, approaches/risk/focus, live games, one timeout and box scores.
- **World/feed:** media days and manager posts; AI growth/transfers/reserves; coach retirement; late rival projects and endless cups.
- **Event formats:** each season's Major/Worlds layout, unchanged total points/prizes.
- **Pro:** discarded (22/12). The player career is a new mode with its own engine: `PLAYER-CAREER.md`.

All release gameplay flags above ship through `RELEASE_BUILD` except Pro.
Dev/tests enable them explicitly with the corresponding `NEXT_PUBLIC_*`
variables. See root STATUS for the flag list and kill switches.

## Club era (`FEATURES.clubEra`, in production since v2.2.0)

From 2027 a season is the RLCS Club Championship (rc.1, R268–R311) plus the
game's own regional pyramid (rc.3, R317–R360): the Regional Cup, the Regional
Series, league fees series by series, and a week of preparation before each
official series (dossier, the coach's read). Saves mark the
first pyramid season with `clubPyramidFrom`; an rc.2 club season finishes on
the rc.2 template. Specs: `docs/club-era/`. After a club-engine
merge run `clubEra.pyramid.flow.test.ts` (the rc.2 golden) and the soft-lock
probes with the club flags.

rc.4–rc.5 (R361–R440, `docs/club-era/RC4-SPEC.md`): one HQ decision card
(`decisionInbox`); fee offers (`feeOffers`); every decision holds the clock
until answered (`decisionBeforeGameOf`; bots and tests answer through
`store/decisionDefaults.ts`).

rc.6–rc.10 (R441, `FEATURES.matchViewer`, in production since v2.2.0): the match viewer.
The engine settles every game first; `viewerScript.ts` hands the viewer
(`components/match/viewer`, bundle in `public/match-viewer/`) the goals to
stage. rc.11 (R442–R446): the skip plays its days (`startSkip`/`stepSkip`,
driven by `CareerAutopilot`; `advanceToNextStop` stays for bots and tests),
the plan board (`event/PlanBoard.tsx`), the setup summary
(`wizard/CareerSetupSummary.tsx`), the Series entered by default, a job
change at the turn swaps the club refs (`swapClubRefs`, R446). Open from the
rc.11 review: the viewer bundle has no cancel for a preload (a skipped game
simulates on in its worker), the bundle reads only the OS reduced-motion
setting (not "Reduce visual effects"), and two club goals ("regionalReach",
"regionalFinish") only show as missed at the season's end.

## System map

| System | Engine → flow → screen |
|---|---|
| Calendar | calendar/sunday → careerFlow/careerSunday/careerDecisions → Calendar, HQ |
| Fields/results | worldSim/careerResults/eventLayouts → careerFlow → Event, Standings |
| Players/market | development/market/transferList (fee offers) → careerFlow → Squad, Market › Deals |
| Decisions/inbox | careerDecisions → decisionInbox → hub/decisionCards, DecisionCard → HQ, News |
| Training/money | training/trainingWeek/economy/sponsorDeals → careerTraining/careerHq → Training, Finances |
| Game plan | styles/gamePlan → gamePlanFlow → Squad (`plan/GamePlanBoard`), pre-match (`event/PlanStep`) |
| Matchday | matchday/matchdaySeries/matchTimeline → careerFlow → SeriesRoom, LiveGameView |
| Locker/feed | lockerRoom/fanFeed/followers/mediaDays → lockerRoomFlow/fanFeedFlow/mediaDaysFlow → Squad, News |
| Board/orgs | era/board/mandate/orgCatalogue → boardFlow/orgFlow → Takeover, HQ |
| Endless/Pro | endless/career/pro → endlessFlow/proFlow/proStore → Event/Pro |
| Club era | clubEra/clubPyramid/clubPrep → careerFlow (club section)/clubPrepFlow → HQ, Standings, SeriesRoom, Finances |

## Open follow-ups

Org mode: review `docs/ORG-MODE-REVIEW-2026-12-15.md`, fixes R451 (v2.2.10;
four provisional choices, each behind a switch). Still open: weak sides climb slowly,
the choice screen under-reads the squad (C2). Probe and calibration refit:
`src/store/orgReview.probe.test.ts` (`ORG_REVIEW`, `ORG_FIT`).

Retained product questions: positive locker effect (+0.25 vs the original
+1 brief), Hard dynasty lean, post frequency/effects, inherited org deals and
Standing presentation. UI phone/focus checks remain in root STATUS. Broader
infinite-era and human-manager difficulty measurement can extend the current
historical audit. Earlier probes found no founded/takeover softlocks; Pro's
Worlds participation remained above its original target.

## Contracts

Persist version **3**, saveVersion **5**, unchanged. Repairs additive. Existing
saves load through the same migration; derived catalogue ratings can update,
while stored results/progress are retained. Pro has its own key and no account
copy. Saves stay on rocketdraft.app; hosting remains a pure static export.
