# Player Career (carreira de jogador)

Written from scratch on 2026-12-22, redesigned on 2026-12-23 after Miguel's
second design document (GDD v2: chapters, flow, calendar, training, matches,
economy). It replaces the v2.2 "Pro" attempt (`docs/PRO-SPEC.md`), which he
discarded. This file is the design and the map; numbers live in
`src/config/playerCareer.ts`.

Flag `FEATURES.playerCareer`: on in dev, tests and staging, off in production.
Route `/player`, key `rocket-draft:player:v1`, three slots.

## In one line

You are 13, it is RLCS X, you are Diamond and nobody knows you. Train, climb to
Champion, meet your trio, win small cups, join a real lineup, sign for a club,
and see how far one player can go.

## Decisions

| # | Decision | Why |
|---|---|---|
| PC1 | Own engine, own world, own save. Nothing of the manager's flow is called. | The world is real rosters per season (2020-21 to 2027), then it evolves by itself. |
| PC2 | Age 13 in RLCS X, one year a season. RLCS from 15. | Two seasons of their own (ranked, trio, cups) before the RLCS. |
| PC3 | A week is 3 blocks and a weekend. A season is 36 weeks. | One tap plays a block, and finishing it turns the page by itself. |
| PC4 | **The time away never moves the calendar.** Only training and ranked go on (Miguel, 23/12). See PC39. | He wants a reason to come back, not a career that plays itself. |
| PC11 | No hidden talent. Overall is the mean of the six attributes, ceiling 99 for everyone. | Bad seeds are not a punishment. |
| PC12 | Money buys gear, staff, a home and businesses, with small capped effects. | Progress you can see, never the way to win. |
| PC13 | Tunables stay out of `balance.ts`. | A change there marks every duel link stale. |
| PC14 | The favourite is studied: opponents gain strength against a team at the top. The screen says it. | Without it a late career won everything. It never lowers his own rating. |
| PC15 | A trio of friends has a strength ceiling and loses its best to the clubs. | Signing has to matter. |
| PC18 | A special card of the collection can be his inspiration (its attributes are learned 10% faster). | The one bridge from the draft game, small on purpose. |
| PC28 | **Eight chapters, each closed by an event of the career** (first trio, a stronger lineup, first club, top 8 at a Regional, first Major, a world title). A page opens each one: what changes and what comes next. Areas, programmes and shops open with the chapters: three areas in chapter 1, five later. | rc.2 showed everything at once and no story. Goals are measured in his career, never by a list of errands. |
| PC29 | **One recommended action on Home**, already filled in (`guide.ts`), with the only orange button. "Something else" changes it. Short, middle and long goals beside it. A ranked night, scrims and a tryout are sessions of games in a row. | "Caminhos confusos" was the complaint on rc.1 and rc.2. |
| PC30 | **A game is resolved whole from its seed, then watched**: 3D stage, quick, extended or full, or straight to the result. He brings his own plan (a stance and one of seven priorities), never the team's; a change counts from the next game. No pop-up stops a game. | GDD v2 §11. It replaces the key plays of rc.2 (PC7, PC9, PC19, PC20). What is on screen can never disagree with the result. |
| PC31 | **Ten training programmes** with levels, each a short game the first time and "without playing it" after. Seventeen mechanics are learned inside them; from the Specialist level one can be his signature move. A good grade adds up to 15% to that block, a bad one costs nothing. | GDD v2 §8. |
| PC32 | Ranked is three separate queues (1v1, 2v2, 3v3); each leans on different attributes, both to win and to learn. A new career starts in Diamond, about 50 overall. | GDD v2 §7. |
| PC33 | The way up is trio, established lineup, club. The step to a lineup needs level and cups; clubs watch him by reputation, and he can ask for a tryout. A club brings structure, a wage, a season goal and the coach's asks. | GDD v2 §10. |
| PC34 | What scrims show (attack, defence, rotation) says what to train next, worth 35% more. | Scrims were a button without a consequence. |
| PC35 | A home that changes on screen (his room), a setup with levels, staff, sponsors with a target, businesses late. | GDD v2 §13. |
| PC36 | The year ends in three pages (the season, the awards, what comes next), with real nominees for each award. | GDD v2 §14. |
| PC37 | A Swiss pairs nobody twice while the group has another draw. | The pairing took the lowest seed left and could corner itself. |
| PC38 | Saves of rc.1 and rc.2 open: `heal.ts` keeps what he earned (level, money, titles, team, cards) and fills the rest. The persist version stays 1. | Staging players keep their careers. |
| PC39 | **The time away** (Miguel, 24/12: many games, each worth little, noticeable, never needed). While the page is closed he plays on in real time: a ranked game every 12 minutes and a 30 minute training after every five, by his mix, queue and programme, for 12 hours at most. MMR moves by the real odds, up and down, at half the step of a game he plays and with no extra speed far from his level: a night is worth a little less than one ranked night of the week (`PC_IDLE.mmr`). What it teaches falls 15% an hour. **A full absence halves what the next one teaches, and each career week played gives 6 points of it back** (never under 4%): living on it, or moving the device's clock, leads nowhere, and nothing scolds him. Days, energy, offers, cups and money never move. Results come at fixed moments of the clock, so the live card on Home (`idleNow`) and the report agree. | It replaces the sessions saved up, where nothing happened once they ran out. |
| PC40 | **The newsroom only says what the save holds** (`wire.ts`). Results, transfers and awards leave a short note when they happen (16 kept); the races, the fields, the ladder and the rising names are read from the week's tables. Stories about him weigh by his reputation, so he goes from a line to the headline. Nobody real is ever quoted. A race with equal points says so, with how many teams share the lead. The badge counts only what happened since he last opened the news (`unreadNews`): how the week stands is not news. | GDD v2 §16: a world that lives without him. |
| PC41 | **Every event has an MVP race** of five names, with ratings (`awards.ts`). His team's are the ones they played; the others' come from their results, on the scale of the match engine. The champion's players have the edge. An Open Qualifier has no winner and no MVP. | Miguel: "premiações de melhor jogador da temporada e do evento, que você pode ser indicado ou ganhar". Before, a champion with the best rating of his own team was the MVP and nobody else existed. |
| PC42 | A block stays the unit of time; the screen shows it as dated days (`days.ts`). "To the next event" is the same step in a loop, a block at a time (`runRoutine`), until something needs him: a new offer or the partner's call the first time, a chapter, an event or the year's end every time until he deals with it. | He turned down a calendar that is a chore. |
| PC43 | **Playing with the team is playing 3v3.** Each team practice, scrim block, cup or RLCS series closes 5% of the gap between his 3v3 rating and what his level holds, upwards only, with no game counted. It stops at the best rank he reached by queueing, so no goal, unlock or leaderboard place can come from it. A ranked block with no queue is the coach's pick (`coachQueue`): 3v3, and 2v2 one week in three once he has a team. | A pro at a Major was Champion I in 3v3, the mode he plays for a living. |

PC5 to PC10, PC16, PC17 and PC19 to PC27 belonged to rc.1 and rc.2 and are gone
(git has them). "Let the routine do it" and "On to the next event" are buttons he
presses: they do move the calendar and stop for whatever needs an answer.

- **PC44 One page, one question (interface review, 24/12).** The four areas with
  tabs are gone. The rail lists every page by name in three groups (player,
  competition, life) and `components/player/pages.ts` is the only list of pages:
  address, icon, group, the chapter that opens each, and its tabs. A tab stays
  only where two views answer the same question. Tabs and filters live in the
  hash (`#compete/2v2`, `#compete/rlcs-EU-season`).
- **PC45 One lead per page.** Each page opens on the slab title and one coloured
  field with one filled button; what can be picked on that field gets an ink
  outline (`.club-picked`), never a second fill. Ranked shows one queue at a
  time. Forming the trio takes the lead's place on Home.
- **PC46 A report closes at the top.** The time away and the season review have
  Continue in the title row on a computer; on a phone it is the bottom button.
- **PC47 Each fact once.** No label above a title, no news category, no second
  copy of a number on the same page; what explains goes in a hint. Energy is
  always "Takes 13 energy" beside the button that spends it.

## Loop

- **Block:** training, ranked, team practice, scrims, content, bootcamp or rest.
- **Weekend:** a cup, an RLCS event, or nothing.
- **Season:** three splits (2 Regionals and a Major each), windows, Worlds, the
  awards, one trait to pick, contracts.
- **Career:** the chapters. Decline from the mid twenties, retirement by choice
  from 24, or at 36.

## Measured (23/12, bots)

Good calls, Competitive, a day away every 3 weeks, 12 seasons, 6 careers a row:

| Region | Regionals to Majors to Worlds | Chapters reached at season |
|---|---|---|
| NA | Majors 8.3, Worlds 2.2 | 2 at 0.1, 3 by 1, 4 at 2, 5 by 3, 6 by 4, 7 from 5 to 10 |
| EU | Majors 9.2, Worlds 2.2 | same |
| SAM | Majors 8.2, Worlds 2.5 | same |

Overall goes from 65 at the end of the first season to about 97 at the twelfth.
Six careers a row: read the title counts as a direction.

Idle, overall after 8 seasons (4 careers a row): never away 93.1, a day away
every 10 weeks 93.7, every 3 weeks 94.9, every week 95.0. In the middle of a
career the gap is at most 3.8.

Rerun: `PC_SIM=1 npx vitest run src/engine/player/balance.sim.test.ts` (also
`idle`, `match`, `world`, and `soak`: whole careers from 13 to retirement in the
seven regions, looking for dead ends and broken numbers). `PC_OUT` picks the
report file.

## Map

| System | Engine (`src/engine/player`) | Screen (`src/components/player`) |
|---|---|---|
| Creation | `create` | `CreateScreen` |
| Chapters, what to do next | `chapters`, `guide` | `Chapter`, `HomeArea`, `home/Lead`, `home/Moves`, `Rail` (pages in `pages.ts`) |
| Week, routine | `week`, `flow` | `Routine`, `Weekend`, `Result` |
| Training, mechanics | `programs`, `growth` | `Drills`, `profile/Training`, `profile/Mechanics` |
| Ranked, scrims, tryouts | `ranked`, `session`, `scouts` | `SessionScreen`, `compete/Ranked` |
| Events, matches | `bracket`, `events`, `match` | `EventScreen`, `MatchRun`, `Plan`, `Pitch` (2D), `Reports` |
| Time away | `idle` | `Routine` (`RoutineBoard`), `report/Away` |
| Week and weeks ahead, to draw | `days` | `home/Weeks`, `compete/Calendar` |
| Newsroom, leaderboard | `wire` (notes in `news`), words in `content/player/wireText` | `home/Newsroom`, `compete/News` |
| Awards | `awards` (events), `season` (the year) | `Reports`, `SeasonReview` |
| Teams, contracts | `offers`, `team`, `asks` | `team/Squad`, `team/Interest`, `team/Offers`, `Deals`, `Meet` |
| Money, home, people | `life` | `room/*`, `garage/*` |
| World, seasons, news | `scene`, `calendar`, `season`, `news` | `compete/Rlcs`, `SeasonReview` |
| Story, legacy | `story`, `legacy`, `records`, `stats` | `StoryCard`, `Record`, `Mentor`, `RetiredScreen` |

`flow.ts` is the only entry the store calls. Every function takes a draft save
and changes it; `store/playerStore.ts` clones, runs and persists. `bot.ts` plays
whole careers for the simulations and tests. Text: `content/copy.player.en.ts`
and `.pt.ts`, read with `usePlayerCopy()` (French reads English). `PlayerApp`
picks the screen from the save's phase; the area and tab live in the URL's hash.

## Not in yet

- 3D for 1v1 and 2v2: the viewer only plays three a side, so those two use the
  2D pitch and say so. It needs work in the viewer's own repository.
- The garage (GDD v2 §15): ready in its own repository, not in the game.
- Becoming a manager after retiring (GDD v2 chapter 8).
- A camera on his own car.
- No cloud copy of the save, no profile XP, missions or achievements from it.
- Seasons keep the 2026 format after 2027 (no Club Championship).
