# Friends League

Status 18/12/2026: shipped in v2.3.0, on in production (`FEATURES.friendsLeague`;
`NEXT_PUBLIC_FRIENDS_LEAGUE=0` turns it off, `NEXT_PUBLIC_LEAGUE_LIVE=0` turns
the rooms off and keeps the links). Decision log: DESIGN-DECISIONS #378 (the league), #379 (the
rooms Worker) and #380 (series as broadcasts on the room's clock).

## Why

PostHog, last 30 days (to 15/12): 12,482 people started a session, 85 played a
duel (0.7%). Weekly duels created: 6, 30, 44, 35. Since 1/11, 90 duel links
failed to open as `malformed` (31 people), against about 30 people who
answered one. Most broken links carry two codes in the hash
(`#c=<A>#c=<B>`), which `readDuelHash` reads as one value. The duel is barely
used and a large share of the people who receive one hit a broken link. Fix
that first (separate hotfix), then give friends a reason to bring more friends.

## The flow

Redone on 15/12 after Miguel's first test ("the matches should be drawn by
themselves", "too many options", "the room fills as people arrive"), on 17/12
after his second ("the game must happen at the same time for both players",
"it takes too long", "whoever lost keeps watching"), and on 18/12 after his
fourth (a lobby with ready and start, one timed draft, the whole game, setup
in cards; DESIGN-DECISIONS #382).

1. **Create** (`/league`, the Home's friends card opens it): the draft as
   cards (Classic or Quick, overalls shown or hidden), rerolls 0-10 (5 by
   default since v2.3.7), the region; the format's lengths (groups and semis Bo1 or Bo3,
   Bo1 by default; the final Bo1 to Bo7, Bo3 by default) beside what the
   league becomes at 2, 3-5 and 6-12 teams; the names and the button. No seat
   count: the shape follows the teams (`planLeague`, `LEAGUE.format`): 2
   teams play the final; 3-5 one group, everyone plays everyone, the top two
   in the final; 6-12 two groups, the top two of each in the semifinals, then
   the final. `/duel` has the same setup style.
2. **Invite**: a private link `/league#j=<code>` (code `L3`). It carries the
   rules, the lengths and the seed; nothing is stored on a server.
3. **The lobby**: twelve seats, the empty ones dashed; the invite link with
   Copy. Opening an invite shows a dialog (the room, whose it is, the seats
   taken, your name, Join); then the friend presses Ready. The name is
   required (v2.3.7, #393): a signed-in player starts from their account's
   name, a guest types one before Join, Ready or Create work
   (`LeagueNameField`). A seat that still has none reads as `#N`, the chat
   included. The organizer adds bots
   (the first empty seat) and removes seats; their one action, "Start with N
   teams", needs two teams and every friend ready (`canStart`). Seats are
   taken only in the lobby.
4. **The draft**: everyone drafts at once, inside the league page
   (`LeagueDraft`, no tutorial, no reset), against one clock
   (`LEAGUE.draftMs`, 5 min) shown in the room strip with each seat's picks.
   Each seat drafts **its own boards of the same level** (v2.3.5+, invites
   `L4`, DESIGN-DECISIONS #391): the room's seed still draws each board's
   lineup (the anchor), met in the seat's own order (`duelPickStream`), and
   the seat gets a lineup from the 10 % of the pool ranked nearest the anchor
   by strength (`matchedLineup`, `LEAGUE.matchedBoards`). Everyone meets
   strong and weak boards at the same picks, with other players on them. An
   `L3` invite (made before) keeps the shared boards. A team in waits in the lobby, on the field (whole cards, as on the classic draft's results). At zero a
   screen finishes its draft with the best card left on each board
   (`bestPick`); `draftGraceMs` later a seat still without a team gets a
   bot's (`tickDraft`). Every team in reveals the league at once. Since
   v2.3.7 (#395), in an `L4` room a friend whose team is in sees the teams
   already in, a row opening the cards (`TeamsList`, `publicRoom(s, teamsIn)`).
   Before game 1 of a series the two teams face each other for 3 s, which
   the series' friends can skip (#396).
5. **The show runs itself on the room's clock** (`stepDueAt`, driven by
   the organizer's screen; the clock is the rooms Worker's, `roomClock.ts`):
   the teams (3 s), then each round, then its results and the table (3 s;
   no countdown runs longer since v2.4.0-rc.14, #434),
   up to the champion. A track of the stages sits under the title; the reveal
   shows the groups on the left and the teams on the right (yours on the
   field); each results step shows the tables beside the results and the
   league's leaders (`leagueStats.ts`); the bracket shows from the first
   playoff round. The champion screen: the champion on the field, its road
   and the final game by game, the final's score, runner-up and MVP, a share
   image (`leagueShare.ts`, post and story), the leaders, the final standings, every
   player's line, the bracket and a link to the whole league.
6. **A round is a broadcast** (`leaguePlayhead.ts`): each game of a series
   plays on every screen at the same moment, the whole game at 1.5x. A game
   starts once the series' friends with the room open have it loaded
   (`loaded` controls; `goMs`, 1 s, after the last, at most `loadCapMs` late), 3 s
   into the round at the earliest, the next one 3 s after a game ends (#434). Every fixed wait can be skipped by a vote: the
   teams and each results step ("Skip", a majority of the friends with the
   room open, `STEP_VOTE`), and the gap before a series' next game ("Start
   now", the series' friends, like a replay skip; it starts `skipGoMs`
   later, or its load gate counts from the vote).
   Since v2.3.4 every screen simulates the next game ahead (the series' next
   game while one plays, the next round's first during the reveal, the
   tables or behind the series' last game), so the gate mostly opens at
   once; a screen whose own series is not open says "do not wait for me"
   (`gateToAnswer`), so a friend watching another series holds no game. A
   screen that drifts, or comes back from a hidden tab, jumps to the room's
   moment; one still simulating a game on air holds its picture until it
   can. The series' two friends vote the speed (1x to 4x), highlights (on or
   off) and the replays (off or back on), and "Skip replay 1/2" during one;
   each changes once both pick it (one vote when the other friend is away).
   Under the viewer, the career's live numbers (bars and each player's
   line). A friend with no series that round (a bye, knocked out) opens the
   one with the most friends in it and watches. The organizer can move on
   without waiting.
   Since v2.3.7 (#394) the series a screen opened by itself goes back to the
   round `backToRoundMs` (3 s) after it ends ("Back to the round" on its
   last card does it at once), and the round lists every series on air as
   its score so far: `leagueSeriesGoals` takes each game's goals from the
   viewer's own timeline and `liveSeriesScore` places them on the room's
   clock between the game's start and the end a screen on it reported (a
   single game shows its goals; a longer series its games won, the goals of
   the game on in the note). Bots against bots that no screen times run on a
   guessed length (`guessedGameMs`: the play at the default speed and
   `replayGuessMs` per goal); they still do not hold the round.
7. **Spoilers**: a round's scores stay hidden until its results step, except
   the series that have finished on air and the live scores above. The match screen has no score of
   its own (the viewer's scoreboard is the score); the series' box score
   comes once it is over.

Results are `playLeague(setup, teams)`: deterministic, so every screen plays
the same league and the replay link (`#v=`) reproduces it anywhere.

## Live room vs links

- **Live**: a WebSocket to the rooms Worker (`workers/league-rooms`,
  `wss://rooms.rocketdraft.app`), one Durable Object per room. The organizer's
  browser is still the authority (`leagueRoom.ts`, host-authoritative state
  with a revision); the Durable Object is a relay that adds three things:
  each seat id belongs to the browser that claimed it first (a secret key in
  localStorage, `leagueSeatKey`), and every message carries the sender's real
  id; the friends' messages (their teams included) go to the organizer alone,
  so no friend sees another team before the reveal (in an `L4` room, before
  their own team is in); and it says who has the
  room open. When the organizer's page comes back, the friends greet it again.
- **The cars** (rc.21, #440): a friend's `set` message carries `car` beside `ok`; the
  organizer checks it and keeps it on the seat until the league begins.
- **The room's chat** (v2.3.6, DESIGN-DECISIONS #392): one button on every
  screen of the room (lobby, draft, show), a board on desktop and a sheet on
  a phone (`LeagueChat`). A seated friend's `say` (text up to 200 characters,
  or a quick-chat key that each screen shows in its own language,
  `QUICK_CHAT`) goes from the Worker straight to every screen, the sender's
  included, without the organizer's page. The last 50 lines go to whoever
  arrives (`_chat`), written as one storage row at most every 3 s. A friend
  without a seat reads only; muting is each screen's own choice; the pace is
  a burst of 5 lines per 6 s and 30 a minute per socket (v2.3.7; faster
  ones are dropped, the screen asks for a moment first).
  No chat without a live room.
- **The room closes** (Miguel, 18/12): to newcomers once the draft starts
  (opening the invite then says "This league has started"), and for everyone
  once the organizer leaves. The league lives in the organizer's tab
  (sessionStorage): a reload keeps it, another tab finds it over. The page says
  `bye` when it closes or leaves the league; the Worker then waits 15 s (a
  reload is back sooner), or 3 min when the socket dropped without a bye (a
  phone that put the page aside), and closes the room: every screen shows "The
  league is over", unless the league already has its champion. A closed room
  stays closed until it is wiped.
- **Without a wire** (rooms off, unreachable, or the daily quota spent): each
  friend drafts alone and sends their team as a link (`#e=`); the organizer
  pastes it in the room (or opens it in the league's tab) to seat the team.
  After the reveal the organizer shares the league link (`#v=`), which plays
  the same show.

Build variables (all optional):

| Variable | Effect |
| --- | --- |
| `NEXT_PUBLIC_LEAGUE_ROOMS_URL` | The rooms address. Default `wss://rooms.rocketdraft.app`; local `ws://localhost:8789`. |
| `NEXT_PUBLIC_LEAGUE_LIVE=0` | Kill switch: rooms off, links only. |
| `NEXT_PUBLIC_FRIENDS_LEAGUE=0` | Kill switch: the league off (on by default since v2.3.0). |

## Free-plan budget (checked 15/12/2026 in Cloudflare's docs)

The rooms run on the **Workers Free** plan, in the same Cloudflare account as
the site. Daily limits, reset 00:00 UTC (21:00 in Brasília):

- **Requests: 100k/day** (Worker) and **100k/day** (Durable Objects). Each
  WebSocket opened is one of each. A message **in** counts 1/20 of a
  Durable Object request; messages **out** are free (the organizer's state to
  12 screens costs nothing).
- **Duration: 13,000 GB-s/day.** Rooms use the Hibernation API: an idle room
  costs nothing, and the keep-alive `ping` is answered by the runtime without
  waking it.
- **Storage: 100k rows written/day**, 5 GB. A room writes one row per seat
  claim, one for the organizer and one alarm, and wipes itself two days later.
  The chat adds one row per 3 s of talking at most (a busy hour of chat is
  about 1,200 rows, a normal league a few dozen).
- A league of 12 is roughly 12-30 Worker requests (connections and
  reconnects) and 10-20 Durable Object requests: **thousands of leagues a
  day**. The duel made ~150 duels a month in November.
- **Over a limit**: the Worker answers errors until the reset, the screens
  fall back to links and keep retrying. The site is assets-only, so its
  requests never invoke a Worker script and are not counted; Supabase is not
  involved at all.
- Guards in the Worker: allowed origins (rocketdraft.app, staging, localhost),
  40 sockets and 64 seat ids per room, 180 messages a minute per socket,
  48 KB per message.
- Watch: Cloudflare dashboard → Workers & Pages → `rocket-draft-rooms` →
  Metrics.

## How to test

1. **Rooms alone**: `npm run rooms:dev` (port 8789), then
   `node workers/league-rooms/test/smoke.mjs ws://127.0.0.1:8789` (17 checks:
   presence, sealing, stamped ids, the room's clock in the welcome, a series
   control reaching the organizer only, impostor refused, foreign origin
   refused, ping, rate limit). The same script runs against `wss://rooms.rocketdraft.app`
   with `https://staging.rocketdraft.app` as the second argument.
2. **Local, two people**: `npm run rooms:dev`, then the site with
   `NEXT_PUBLIC_LEAGUE_ROOMS_URL=ws://localhost:8789`. Next's dev server
   refuses a second host, so for two separate browsers build the export and
   serve it with `wrangler dev`: `localhost` and `127.0.0.1` are two origins
   (two localStorages, two people).
3. **Staging with friends**: `staging.rocketdraft.app/league`, any phone.
   Saves there are apart from rocketdraft.app's.

## Files

Engine: `src/engine/league/` (`leagueRules`, `leagueCode`, `leagueSim`,
`leagueBot`, `leagueViewer`, `leagueRoom`, `leagueChat`, `league.test.ts`,
`leagueBoards.test.ts` with the boards measurement, `LEAGUE_BOARDS_SIM=1`). Wire:
`src/lib/leagueLive.ts`. Rooms Worker: `workers/league-rooms/` (own
`wrangler.jsonc`, `npm run rooms:dev` / `rooms:deploy`). Store: `src/store/leagueStore.ts` (plain
localStorage, not a persist contract). Screens: `src/app/league/`,
`src/components/league/`. Tunables: `LEAGUE` in `balance.ts`. Copy:
`LEAGUE_UI`. Analytics: `league_played` (created, joined, drafted, started,
finished, invalid).

## Known limits

- The organizer's browser holds the room: it sees every team as they come in
  (the friends do not). A seal against the organizer would need the room's
  state in the Durable Object.
- The show is driven by the organizer's screen; without it, friends continue
  on their own (from where the room was, on the same clock).
- The broadcast mirrors the viewer bundle's playback (0.9.0, the same in 0.10.0 and 0.11.0): it reads the
  bundle's internals (`seek`, `clipsCache`, `renderer.replays`) through
  `MatchStageApi.track`/`seek`. A new bundle must keep them, or the series
  falls back to playing on each screen with a 4-minute cap per game.
- A screen with reduced motion plays replays at the game's speed, so it jumps
  back to the room's moment during them.
- A room made before 17/12 (codes `L1`, `L2`; room state v1, v2) no longer
  opens.
- Exhibition only: no XP, rating or cards.

## Decisions waiting on Miguel

1. Same-time only, or also an async league (a draft deadline of hours or days,
   results when the deadline passes)? The link-based path already works
   without a live room; async needs a deadline and a "results at" time.
2. Where the league lives: a card on `/duel` (now) or its own entry on Home.
3. The show's pace: highlights at 1.5x by default, about 2 min a game with
   replays, less with them skipped or at 2x. Bo1 everywhere and a Bo3 final:
   a league of 4 or 8 takes about 15 to 20 minutes.

## Later

- **Auction draft**: every manager gets a budget, the boards become lots and
  friends bid in rounds (sealed bids per round, ties by seed). Makes sense only
  with live rooms; it removes "two friends pick the same player" by design, so
  it would be a separate league mode, not a replacement.
- A season of leagues with the same friends (points across leagues).
- Spectators: anyone with the invite who does not take a seat already follows.
