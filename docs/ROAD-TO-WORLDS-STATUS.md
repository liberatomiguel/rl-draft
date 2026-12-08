# Road to Worlds — current state

Updated **2026-12-07**. Production **v2.2.15**, BALANCE_VERSION **60** (staging rc.5: **66**).
Decisions: R1–R436. Earlier handoffs: `docs/handoff-rc9/`.

## Historical balance

Annual references: `data-sources/career-history.json`; generated runtime
views: `careerPlayerCards` / `careerLineups`. The reference overall feeds
`development.anchorOverall`; destinations/rosters/coaches feed
`market.anchorLineupsFor` / `aiWindowMoves`. Desired teammates and locked
signings survive historical assembly; swap backfills use the actual displaced
player. User players/clubs and former managed clubs remain protected.

Reviewed FURIA/Falcons 2021–22, Gen.G 2022–23, Falcons 2025 coach and
Commutator's floor. Draft cuts remain distinct. Org buffs stay canonical.
Worlds compensation stays integral through 2022–23, fades in 2024–25 and
ends in 2026. Report: `docs/balance/2026-12-01-rtw-retune.md`.

The paired measurement's method, probes and limits are in the report.

## Released career systems

- **Real orgs/board:** take over an intact RLCS 2027 org or found a club. Established orgs have Standing, a three-goal mandate, confidence, dismissal without ending the save and a facilities/departments catalogue. Founded clubs retain the ladder and three plans.
- **Training/locker room:** coach plans, drills and load; weekly held morale, bench/promises/talk effects and a bounded match effect. The store calls the locker hook on writes.
- **Matchday:** series room, approaches/risk/focus, live games, one timeout and box scores.
- **World/feed:** media days and manager posts; AI growth/transfers/reserves; coach retirement; late rival projects and endless cups.
- **Event formats:** each season's Major/Worlds layout, unchanged total points/prizes.
- **Pro:** separate player-career stream, still off in production.

All release gameplay flags above ship through `RELEASE_BUILD` except Pro.
Dev/tests enable them explicitly with the corresponding `NEXT_PUBLIC_*`
variables. See root STATUS for the flag list and kill switches.

## Club era (staging only, `FEATURES.clubEra`)

From 2027 a season is the RLCS Club Championship (rc.1, R268–R311) plus the
game's own regional pyramid (rc.3, R317–R360): the Regional Cup, the Regional
Series, league fees series by series, and a week of preparation before each
official series (focus, dossier, team talk, the coach's read). Saves mark the
first pyramid season with `clubPyramidFrom`; an rc.2 club season finishes on
the rc.2 template. Brief and reports: `docs/club-era/`. After a club-engine
merge run `clubEra.pyramid.flow.test.ts` (the rc.2 golden) and the soft-lock
probes with the club flags.

rc.4 (R361–R436, `docs/club-era/rc4/`): one-day club events have no evening
stop; one HQ decision card, each choice mailed (`decisionInbox`); fee offers
answered in days (`feeOffers`); followers seek a target (`followers.ts`);
morale keeps success and care memories; a last-era world retires everyone by 29.

rc.5 (R437–R440): every decision holds the clock and is answered before the
game (`decisionBeforeGameOf`; bots and tests answer through
`store/decisionDefaults.ts`); the Cup's bracket is fixed (`cup.fixedBracket`).

## System map

| System | Engine → flow → screen |
|---|---|
| Calendar | calendar/sunday → careerFlow/careerSunday/careerDecisions → Calendar, HQ |
| Fields/results | worldSim/careerResults/eventLayouts → careerFlow → Event, Standings |
| Players/market | development/market/transferList (fee offers) → careerFlow → Squad, Market › Deals |
| Decisions/inbox | careerDecisions → decisionInbox → hub/decisionCards, DecisionCard → HQ, News |
| Training/money | training/economy/sponsorDeals → careerTraining/careerHq → Training, Finances |
| Matchday | matchday/matchdaySeries/matchTimeline → careerFlow → SeriesRoom, LiveGameView |
| Locker/feed | lockerRoom/fanFeed/followers/mediaDays → lockerRoomFlow/fanFeedFlow/mediaDaysFlow → Squad, News |
| Board/orgs | era/board/mandate/orgCatalogue → boardFlow/orgFlow → Takeover, HQ |
| Endless/Pro | endless/career/pro → endlessFlow/proFlow/proStore → Event/Pro |
| Club era | clubEra/clubPyramid/clubPrep → careerFlow (club section)/clubPrepFlow → HQ, Standings, SeriesRoom, Finances |

## Open follow-ups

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
