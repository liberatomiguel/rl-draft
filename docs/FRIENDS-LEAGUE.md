# Friends League (prototype, branch `feat/friends-league`)

Status 15/12/2026: playable prototype behind `FEATURES.friendsLeague` (on in
dev and staging, off in production unless `NEXT_PUBLIC_FRIENDS_LEAGUE=1`).
Not shipped. Decision log: DESIGN-DECISIONS #377.

## Why

PostHog, last 30 days (to 15/12): 12,482 people started a session, 85 played a
duel (0.7%). Weekly duels created: 6, 30, 44, 35. Since 1/11, 90 duel links
failed to open as `malformed` (31 people), against about 30 people who
answered one. Most broken links carry two codes in the hash
(`#c=<A>#c=<B>`), which `readDuelHash` reads as one value. The duel is barely
used and a large share of the people who receive one hit a broken link. Fix
that first (separate hotfix), then give friends a reason to bring more friends.

## The flow

1. **Create** (`/league`): the draft rules (classic or quick, region, rerolls,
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

- **Live** (Supabase Realtime broadcast + presence, no tables, no sign-in):
  the organizer's browser is the authority (`leagueRoom.ts`, host-authoritative
  state with a revision). Friends send `hello/join/entry/unlock/leave`; the
  organizer broadcasts the state. Teams stay out of the broadcast state until
  the reveal. Needs the Supabase keys in the build (`accountsEnabled`).
- **Without a wire** (staging today, local dev without `.env.local`): each
  friend drafts alone and sends their team as a link (`#e=`); the organizer
  pastes it (or opens it in their browser) to seat the team. After the reveal
  the organizer shares the league link (`#v=`), which plays the same show.

## Files

Engine: `src/engine/league/` (`leagueRules`, `leagueCode`, `leagueSim`,
`leagueBot`, `leagueViewer`, `leagueRoom`, `league.test.ts`). Wire:
`src/lib/leagueLive.ts`. Store: `src/store/leagueStore.ts` (plain
localStorage, not a persist contract). Screens: `src/app/league/`,
`src/components/league/`. Tunables: `LEAGUE` in `balance.ts`. Copy:
`LEAGUE_UI`. Analytics: `league_played` (created, joined, drafted, started,
finished, invalid).

## Known limits

- Entries are broadcast to the whole channel before the reveal; a friend who
  reads the network can see another team early. A real seal needs a server
  (an Edge Function or a table with RLS).
- If the organizer closes the page, the room pauses until it is reopened.
- Supabase free plan: 200 concurrent Realtime connections, 2M messages per
  month. One league of 12 is ~12 connections and a few hundred messages.
- Exhibition only: no XP, rating or cards.

## Decisions waiting on Miguel

1. Live rooms need Supabase keys in the staging build (today accounts are off
   there) and Realtime enabled on the project. Turn it on for staging?
2. Same-time only, or also an async league (a draft deadline of hours or days,
   results when the deadline passes)? The code already supports the
   link-based path; async needs only longer clocks and a "results at" time.
3. Where the league lives: a card on `/duel` (now) or its own entry on Home.

## Later

- **Auction draft**: every manager gets a budget, the boards become lots and
  friends bid in rounds (sealed bids per round, ties by seed). Makes sense only
  with live rooms; it removes "two friends pick the same player" by design, so
  it would be a separate league mode, not a replacement.
- A season of leagues with the same friends (points across leagues).
- Spectators: anyone with the invite who does not take a seat already follows.
