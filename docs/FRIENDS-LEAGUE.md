# Friends League (prototype, branch `feat/friends-league`)

Status 15/12/2026: playable prototype behind `FEATURES.friendsLeague` (on in
dev and staging, off in production unless `NEXT_PUBLIC_FRIENDS_LEAGUE=1`).
Not shipped. Decision log: DESIGN-DECISIONS #378 (the league) and #379 (the
rooms Worker).

## Why

PostHog, last 30 days (to 15/12): 12,482 people started a session, 85 played a
duel (0.7%). Weekly duels created: 6, 30, 44, 35. Since 1/11, 90 duel links
failed to open as `malformed` (31 people), against about 30 people who
answered one. Most broken links carry two codes in the hash
(`#c=<A>#c=<B>`), which `readDuelHash` reads as one value. The duel is barely
used and a large share of the people who receive one hit a broken link. Fix
that first (separate hotfix), then give friends a reason to bring more friends.

## The flow

1. **Create** (`/league`): the draft rules (always the full team: three
   players, sub, coach and org; then region, rerolls,
   overalls shown or hidden), the format (teams 2-12, one or two groups, group
   series Bo1/Bo3, playoffs none/final/top 4/top 8, playoff series Bo1-Bo7,
   final Bo3-Bo7), an optional draft clock (5/10/15 min) and a name.
2. **Invite**: a private link `/league#j=<code>`. The code carries the rules
   and the seed; nothing is stored on a server.
3. **Lobby**: seats, who is ready, bots (`Add a bot`, `Fill with bots`).
4. **Draft**: the organizer opens it; everyone drafts the duel's boards for the
   seed (same tables, same cards, two friends can pick the same player). A
   team can be redrafted until the reveal.
5. **Reveal**: the organizer reveals when all are ready (or the clock ran
   out: seats without a team leave). All teams appear together.
6. **The show**: one step at a time, moved by the organizer: the teams, each
   matchday (results + table), each playoff round (the pairs first, the
   results only at the next step, so a series can be watched before anyone
   knows it), the champion (final MVP, runner-up, a link to the whole league).
7. **Watch**: any series in the 3D viewer with the broadcast HUD (the career's
   `MatchStage` and `BroadcastHud`), game by game, spoiler-free when undecided.
   In a live room the organizer's "watch" puts it on every screen.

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
  so no friend sees another team before the reveal; and it says who has the
  room open. When the organizer's page comes back, the friends greet it again.
- **Without a wire** (rooms off, unreachable, or the daily quota spent): each
  friend drafts alone and sends their team as a link (`#e=`); the organizer
  pastes it (or opens it in their browser) to seat the team. After the reveal
  the organizer shares the league link (`#v=`), which plays the same show.
- **Organizer gone after the reveal**: a friend gets "Continue on my own" and
  moves through the league alone (every team is already on their screen), and
  "Follow the organizer again" when they return.

Build variables (all optional):

| Variable | Effect |
| --- | --- |
| `NEXT_PUBLIC_LEAGUE_ROOMS_URL` | The rooms address. Default `wss://rooms.rocketdraft.app`; local `ws://localhost:8789`. |
| `NEXT_PUBLIC_LEAGUE_LIVE=0` | Kill switch: rooms off, links only. |
| `NEXT_PUBLIC_FRIENDS_LEAGUE=1` | The league in a production build (off by default). |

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
   `node workers/league-rooms/test/smoke.mjs ws://127.0.0.1:8789` (15 checks:
   presence, sealing, stamped ids, impostor refused, foreign origin refused,
   ping, rate limit). The same script runs against `wss://rooms.rocketdraft.app`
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
`leagueBot`, `leagueViewer`, `leagueRoom`, `league.test.ts`). Wire:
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
- The show moves only with the organizer; without them, friends continue on
  their own.
- Exhibition only: no XP, rating or cards.

## Decisions waiting on Miguel

1. Same-time only, or also an async league (a draft deadline of hours or days,
   results when the deadline passes)? The code already supports the
   link-based path; async needs only longer clocks and a "results at" time.
2. Where the league lives: a card on `/duel` (now) or its own entry on Home.

## Later

- **Auction draft**: every manager gets a budget, the boards become lots and
  friends bid in rounds (sealed bids per round, ties by seed). Makes sense only
  with live rooms; it removes "two friends pick the same player" by design, so
  it would be a separate league mode, not a replacement.
- A season of leagues with the same friends (points across leagues).
- Spectators: anyone with the invite who does not take a seat already follows.
