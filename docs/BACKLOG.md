# Backlog: open items rescued from finished documents

Written 2026-12-21, when the finished roadmaps, handoffs, probes and rc reports
left the tree. Current work is in `STATUS.md`; this is what was still open and
written nowhere else. Delete a line when it is done or refused.

The removed files are all in git at `18ab31aa` (v2.3.10):
`git show 18ab31aa:docs/<file>` reads one,
`git ls-tree -r --name-only 18ab31aa docs` lists them.

## Bugs and gaps

- **Two tabs open at once**: careers and Pro follow each other since #400; the
  profile only when the player comes back to the tab, so two visible windows can
  still drop a guest's XP. The draft in progress and the settings: last write wins.
- **`next` 16.2.9 has advisories fixed in 16.4.5+** (all in server features the
  static export does not have). Moving to 16.5 is its own change: read its docs,
  check the export and `postexport.mjs`.
- **Every page loads PT and EN** (44 + 37 KB gzip; in the career 86 + 78 KB more).
  French is already a lazy chunk; PT could follow it.
- **`career_saves` is 110 MB of the 180 MB database** (21/12, 1,453 players) and
  grows with every career. The free plan stops at 500 MB.
- A substitute who comes on in a series gets no training XP (`fieldedIds` does
  not change; was ETAPA-1).
- Special cards with no photo: 26 of 279 (list in `PENDING-COSMETICS.md`).
- Flags with no art: `ke`, `kr`, `ng`, `mena`. Achievements without art: 21
  were listed at the 2.0 launch, not recounted since.
- OCE, APAC and SSA have too few real orgs in 2027 (2, 3 and 1 in the base), so
  established-org careers there still meet generic teams.
- Never checked on a physical phone or on Safari: safe areas, the docks over the
  home indicator, the sticky training board.

## Decisions waiting on Miguel

- **Season 1's length.** `src/config/season.ts` has a placeholder end
  (2027-01-13). No screen reads it and nothing happens that day; the switch to
  Season 2 is a deploy that bumps `SEASON.id`. The freeze that goes with it is
  in `SEASON-FREEZE.md`.
- The Worlds split of R146 (EU 57 / NA 30 / others 13 early; 49 / 36 / 15 later).
- Locker room (R-series of the 2.3 line): the numbers were never measured; the
  room's mood is an average (one furious and one delighted player read "calm");
  a promise takes one tap, with no confirmation.
- Quick mode: the coach decides a final without asking.
- Mobile: fold the Home's search text on a phone; the Results ceremonies that
  play one after another.
- The unlock texts: which to keep (the inventory was `UNLOCK-COPY-AUDIT-rc38.md`).
- The list of teams that are stacks with no org.

## Ideas, not authorised

- Player Career: an interview that asks which club he dreams of (it left the creation in rc.20,
  Miguel 28/12), and what the answer changes when that club calls.
- Friends League: each friend's car seen by the others (today each one sees only his own, #437;
  needs a field in the rooms' protocol).
- Inherited contracts as the core of the established-org mode: buy-outs, paid
  terminations, demands at renewal; board requests paid in confidence.
- EWC (clubs) and FIFAe (national teams) in Road to Worlds; a player "in form"
  card; a grand-final bracket reset; Liquipedia ingestion; more collection
  categories; an RLCS guess-the-player daily; community ratings.
- A server that replays each run before it counts on the boards: the lasting fix
  for scripts that stay under every limit (DESIGN-DECISIONS #378).

Never: monetisation, lootboxes, betting.
