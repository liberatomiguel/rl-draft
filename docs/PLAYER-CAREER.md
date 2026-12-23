# Player Career (carreira de jogador)

Written from scratch on 2026-12-22. It replaces the v2.2 "Pro" attempt
(`docs/PRO-SPEC.md`, `engine/career/pro`), which ran a hidden manager save and
was discarded by Miguel. Reference for direction: his GDD of 22/12. This file is
the design and the map; numbers live in `src/config/playerCareer.ts`.

Flag `FEATURES.playerCareer`: on in dev, tests and staging, off in production.
Route `/player`, key `rocket-draft:player:v1`, three slots.

## In one line

You are 13, it is RLCS X, nobody knows you. Climb ranked, find a trio, win small
cups, turn 15, get signed, and see how far one player can go, whether you play for
five minutes or three hours.

## Decisions

| # | Decision | Why |
|---|---|---|
| PC1 | Own engine, own world, own save. Nothing of the manager's flow is called. | The old attempt inherited 9,000 lines and their bugs. The world is real rosters per season (2020-21 to 2027), then it evolves by itself. |
| PC2 | Age 13 in RLCS X, one year a season. RLCS from 15. | Two seasons with their own content (ranked, trio, cups, academy) before the RLCS: the wait is the story, as it was for the real prodigies. |
| PC3 | A week is 3 blocks and a weekend. A season is 36 weeks. | One tap plays a week. A season is 30 to 60 minutes. |
| PC4 | Idle moves the same calendar: 1 block an hour, a week every 4 h, at most 3 weeks an absence. | Same blocks, seeds and gains as playing, so it can neither break the game nor be skipped "wrongly". Moving the device clock buys nothing that a click does not. |
| PC5 | Idle always stops before what matters: an RLCS event, a big cup, an offer, a contract, the season's end. | You come back to a match day, never to a missed one. Absence costs nothing. |
| PC6 | Coming back after 4 h gives one "overnight find": pick 1 of 3. Once a day, on the host's clock. | The pull to return the next day is a small choice, worth about a third of a week. No streak, nothing expires. |
| PC7 | The match runs in 15 second ticks and reads your call as it changes. | Real influence with no interruption: posture, priority and one "take over" a game, all optional. No key-moment pop-ups. |
| PC8 | The same priority game after game is read by the opponent; each style has its counters. | No dominant posture. |
| PC9 | In 3D the game is settled first, so calls apply to the next one, and the screen says so. | The viewer stages a result. |
| PC10 | Quick results use the same ticks with the coach's calls. | Watching is never an advantage; good calls are a small one. |
| PC11 | No hidden talent. Overall is the mean of the six attributes, ceiling 99 for everyone. | Bad seeds are not a punishment. |
| PC12 | Money buys gear, staff and a home with small capped effects. | It is progress you can see, never the way to win. |
| PC13 | Tunables stay out of `balance.ts`. | A change there marks every duel link stale. |
| PC14 | The favourite is studied: opponents gain strength against a team above 82, in full at 94, and more after recent RLCS titles. The screen says it ("They studied you"). | Without it a late career won everything. It never lowers the player's own rating. |
| PC15 | A trio of friends has a strength ceiling (82) and loses its best to the orgs. | Signing has to matter, and staying with friends stays playable for a while. |
| PC16 | Chapter 4 asks for three of its four goals. | A pro who lives in scrims never has to grind the ladder to Supersonic Legend. |
| PC17 | "Next event" stops only for what needs an answer, and a second tap always moves. | An offer on the table or a match day used to hold it still. Covered by a test over five seasons. |
| PC18 | A special card of the collection can be the mentor (its attributes are learned 10% faster). | The one bridge from the draft game, small on purpose. |
| PC19 | **Key plays.** Two moments a game stop for a choice of three, with the odds, the attribute and the price of failing in sight, then a needle to time. 12 seconds, then instinct decides. A switch leaves them all to instinct. | Miguel found rc.1 too passive. The GDD (10) warned against forced interruptions, so nothing is lost by not answering: the win curve against the gap stays the same. |
| PC20 | One interaction everywhere: matches, ranked nights, scrims, tryouts and the 1v1 use the same plays (`plays.ts`). | Depth without a new rule in each place. |
| PC21 | Training by hand: five short games with a grade (C to S). The best grade of the season adds 0 to 12% to training on that attribute, in the routine too. A bad grade never costs. | Skill counts once, no daily grind. |
| PC22 | "Quick" does any block without playing it. | Playing by hand is worth 1 to 2 overall early and about 0.5 late. |
| PC23 | Three goals a stretch (coach, team or his own), and one small ask a series. | There is always a next thing to do, with a reward. |
| PC24 | Orgs show their interest and its reasons; with enough of it he asks for a tryout. One dream org. | Signing was something that happened to him; now he can go for it. |
| PC25 | Personality (star, team heart, cold head) grows only from what the player chose himself. | A play style with a small effect, never a stat to farm by waiting. |
| PC26 | Home asks one thing at a time: who is waiting for an answer, then "What now?". The routine moved to its own card. | rc.1 stacked eight panels with no clear next step. |
| PC27 | Saves of rc.1 open: `heal.ts` fills the new fields, the persist version stays 1. | Staging players keep their careers. |

## Loop

- **Week:** choose or repeat 3 blocks (ranked, training, lab, scrim, replays,
  stream, rest), then the weekend (a cup, an RLCS event, or rest).
- **Season:** three splits (2 Regionals and a Major each), windows between them,
  Worlds, awards, one trait to pick, contracts.
- **Career:** eight chapters of goals ("the Road"), from Unknown to Legend.
  Decline from the mid twenties, retirement by choice from 24, or at 36.

## Measured (rc.2, 22/12, bots, 12 seasons a career)

| Player | Overall at 14 / 16 / 18 / 21 / 24 | Regionals | Majors | Worlds |
|---|---|---|---|---|
| Good calls, Competitive, NA (10) | 71 / 82 / 89 / 93 / 95 | 22 | 6.4 | 3.1 |
| Plays every block well, NA (10) | 72 / 84 / 90 / 94 / 96 | 25 | 7.4 | 3.1 |
| Good calls, Hard, EU (12) | 69 / 80 / 87 / 92 / 94 | 17 | 4.3 | 1.8 |
| Careless, Competitive, NA (8) | 63 / 72 / 79 / 85 / 88 | 6 | 1.3 | 0.4 |

Idle against active, overall after six seasons: once a day 87.6, three times a
day 87.1, once a day plus two weeks played 87.3. Only the real days differ: a
season takes about 17, 7 and 9 days. These are small samples: read
the title counts as a direction.

Rerun: `PC_SIM=1 npx vitest run src/engine/player/balance.sim.test.ts` (also
`idle`, `match`, `world`, and `soak`: whole careers from 13 to 36 in the seven
regions, looking for dead ends and broken numbers). `PC_OUT` picks the report file.

## Map

| System | Engine (`src/engine/player`) | Screen (`src/components/player`) |
|---|---|---|
| Creation, mentor | `create` | `CreateScreen`, `Mentor` |
| World, seasons | `scene`, `calendar`, `season`, `news` | `WorldTab`, `SeasonReview` |
| Week, training, ranked | `week`, `ranked`, `growth` | `NowPanel`, `Routine`, `TrainingTab` |
| Key plays, drills, sets | `plays`, `config/playerPlays.ts` | `KeyPlay`, `Drills`, `SessionScreen` |
| Goals | `asks` | `Asks` |
| Scouts, press, 1v1, personality | `people`, `persona` | `Radar`, `Inbox`, `TrainingTab` |
| Idle | `idle` | `IdleReport`, `Routine` |
| Events, matches | `bracket`, `events`, `match` | `EventScreen`, `EventReport`, `Pitch` (2D), `Stage3D`, `live` |
| Teams, contracts | `offers`, `team` | `TeamTab`, `Offers` |
| Money, home, staff | `life` | `LifeTab` |
| Story, goals, legacy | `story`, `road`, `legacy` | `StoryCard`, `RoadPanel`, `Moments`, `RetiredScreen` |

`flow.ts` is the only entry the store calls. Every function takes a draft save
and changes it; `store/playerStore.ts` clones, runs and persists. `bot.ts` plays
whole careers for the simulations and tests. Text: `content/copy.player.en.ts`
and `.pt.ts`, read with `usePlayerCopy()` (French reads English). `PlayerApp`
picks the screen from the save's phase.

A save is about 60 to 90 KB; three slots fit the browser's quota with the rest.

## Not in yet

- No cloud copy of the save, no profile XP, missions or achievements from it.
- Seasons keep the 2026 format after 2027 (no Club Championship).
- The 3D view shows the match; it has no camera on the player's own car.
- Legends of retired careers do not come back in a new save.
