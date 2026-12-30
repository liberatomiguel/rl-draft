# Worlds, stories and eras (both careers)

Miguel, 30/12: a less repetitive end-game and, above all, a new career that is really
different from the one just won. `FEATURES.careerSagas`: on in staging and dev, off in
production, the playtest and tests until his gate. Off, or in a career without a saga,
nothing changes. Numbers: `src/config/sagas.ts` (not in `balance.ts`, so BALANCE_VERSION
does not move).

## Why (PostHog, 45 days to 30/12)

917 manager careers won Worlds, on average in the 7th season. 218 of those players did not
play another season; 52% started another career. About 23% of everybody who creates a
career creates a second one, and it was the same as the first.

## What there is

- **World.** A new career draws two rules that hold for all of it, never the ones of the
  last career of that mode. One redraw, or an ordinary world. Rules: a region on the
  rise, golden generation, lean years, closed market, wage limit, hunted champion, an
  attribute that decides, anything can happen, short careers (player).
- **Returning champion.** The last career that won Worlds is in the new world: the club
  as a rival club of its region, the player as the rival.
- **Stories.** A special start with one goal, optional. Stars open them. Losing one
  never ends the career.
- **Eras.** After a world title, every three seasons bring one more rule and a goal to
  pick, one of three (1 to 3 stars). The clock never waits for the pick.
- **Season events.** From the second season of a career with a saga, about half of the
  seasons have a rule of their own.
- **Career book** (Careers page). Every career that ended or won, with its stars.

A first career, before its first world title, has none of it. A career from before the
feature enters its first era at the turn after a world title.

## Rules worth knowing

- **What was earned is never taken.** The wage limit and the closed market only refuse
  signings, never with fewer than three players, and never a deal that lowers the bill.
- **The rise of a region** lifts its clubs by prestige (`riseShare`), so a small club is
  not crushed in its own region. In the player career the amateurs are not lifted.
- **The wage limit** is a share of what a top lineup asks, halfway between the region's
  best and the world's. On the region's alone a South American club could not pay a side
  able to win Worlds.
- **A story that already brings a rule** (`STORY_RULE`) is drawn without it.
- **AI players have no attributes in the player career:** there "an attribute decides"
  and "golden generation" act on the player only, and say so.
- A region full of real clubs (EU) gets one more seat for the returning champion.
- Staging and dev open every story and lend a champion when the book is empty.

## Map

| Part | Files |
|---|---|
| Numbers | `config/sagas.ts` |
| Shared engine | `engine/sagas/index.ts`, `book.ts`, `types.ts` |
| Manager | `engine/career/sagaWorld.ts`, `sagaRules.ts`, `store/sagaFlow.ts`; fields `save.saga`, `save.wageCap`, `world.fx` |
| Player | `engine/player/saga.ts`; fields `saga`, `sagaFx`; news kind `meSaga` |
| Book | `profileStore.careerBook` (synced with the profile) |
| Words | `content/saga/{en,pt,fr,wire}.ts`, `content/sagaCopy.ts` |
| Screens | `components/saga/*`, `components/career/hub/HubWorld.tsx` |

Tests: `engine/sagas/sagas.test.ts`, `store/saga.test.ts`, `engine/player/saga.test.ts`.
Probes: `SAGA_PROBE=1` on `store/saga.probe.test.ts` and `engine/player/saga.probe.test.ts`.

## Measured (30/12, bots, small sample)

- Manager, founded clubs, 10 seasons, NA, EU and SAM, two seeds each, with and without a
  world: no dead end in any. The wages the club could pay grew at a similar pace, except in
  one South American career whose own region had risen (28k against 209k a week in the 10th
  season). That is why the rise is now shared by prestige; that case was not run again
  with the bot of that measure.
- The soft-lock probe with every staging flag: seven regions, two policies, 7 seasons,
  no findings. Three more careers with a story (far away, only the young, half the money): none.
- Player, 14 seasons, NA, EU and SAM: Worlds titles with a world and without one are close
  (1 to 5 a career in both). "Early peak" was completed at 16 to 18, "The old champion" at
  19 to 23. "One club" and "Never signed" were always lost: the bot takes every offer.

## Open

- The bots do not win Worlds with a founded club, so how hard a world with rules is for
  a good player has to be judged by playing.
- Which stories and goals are picked and finished: no analytics event yet.
