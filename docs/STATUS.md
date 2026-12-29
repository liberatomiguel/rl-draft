# Project Status: current state only

Updated **2026-12-29**. History: `CHANGELOG.md`. Career: `ROAD-TO-WORLDS-STATUS.md`.
Open items that are not current work: `BACKLOG.md`. Every doc: `README.md` (this folder).

## Production

**v2.3.16** (2026-12-24), BALANCE_VERSION **82**, on https://rocketdraft.app.
Christmas gift live: a login from 24 to 26/12 (UTC) keeps the title North Pole MVP and the banner Snow Day (#409).

- **Draft, Daily, Quiz, Challenges, Missions, Season 1** (since 12/11), accounts and boards.
- **Road to Worlds**: 2027 Club Championship, established orgs, the 3D match viewer
  (bundle 0.10.0, built from `rocket-draft-match-viewer`; never run `patch-match-viewer.mjs` on 0.7.6 or later).
- **Friends League** (v2.3.0 to v2.3.10): rooms on the `rocket-draft-rooms` Worker,
  deployed apart from the site with `npm run rooms:deploy`. `FRIENDS-LEAGUE.md`.
- **v8 special cards**: Hall of Fame, Contender, Legacy Org +5.
- Languages: EN, PT, FR (FR falls back to English).

Watch: the rooms Worker in Cloudflare (Metrics), the "Friends League & Duel" board
in PostHog (dashboard 1226778).

## In progress

**Player Career** (`/player`), a new mode: ships with 2.4.0 (on in every build but the
playtest since rc.19). Latest pass: rc.34. Left to try by hand: the training games on a phone. `PLAYER-CAREER.md`.

**Career: game plan and training week** (R470 to R472, BALANCE_VERSION 83): on staging
since rc.11, waiting for Miguel to play it. Not seen on screen yet:
the LAN bootcamp button and the plan locked during a series; titles in simulated South
American careers rose (0.27 to 0.45 a season over all regions, small sample).

## Staging

v2.4.0-rc.34: the Player Career's house, setup and training centre models redone (PC100; not reviewed by Miguel yet). rc.33: the Player Career's search pages (#452). rc.32: the Player Career's trainings redone on arrows and space, ranked points as in Rocket League, first match and its chat, trials answered by email (PC94 to PC99, #451, R484). rc.31: the phone's menus (#450, R483, PC93; not on a real phone yet). rc.30: overalls under 60 told apart on the 3D stage (match viewer 0.15.1; not reviewed by Miguel yet). rc.29: the second phone review, careers first (R482, PC92, #449; not played on a real phone) and the match viewer 0.15.0 (styles, skill tree and levels; not reviewed by Miguel yet; its sources are uncommitted in `rocket-draft-match-viewer`). rc.28: Legendary only for the very hard (#448). rc.27: rarities by how few players have the item (#447). rc.23 to rc.26: the Player Career's divisions, news, scenes, first chapter and inbox, and the garage redone (PC78 to PC91, #446). rc.22 and before: the PostHog review (#442 to #445, R480, R481), cars in the league, the house, the autopilot, the account's garage, the list of saves (#435 to #441, PC64 to PC77), `main` v2.3.16, the Player Career (fourth pass), the game plan and training week, the match viewer (what he has learned, new physics, each team's style, R473) in the career, the league and the Player Career, the director's camera by default and the new viewer controls (career and league, R474), the new career crests (R460, R461,
branch `feat/crest-v3`) and the interface review (branch `redesign/from-main`;
`DESIGN.md`, DESIGN-DECISIONS #419 to #429, R453 to R465), waiting for Miguel.

## Release flags

Always on: `careerMode` (kill switch `NEXT_PUBLIC_CAREER_MODE=0`).
Kill switches: `NEXT_PUBLIC_PLAYER_CAREER=0`, `NEXT_PUBLIC_FRIENDS_LEAGUE=0`, `NEXT_PUBLIC_FRENCH=0`.
Off: `careerHardStabilityRule`, `proCareer` (replaced by `playerCareer`).

On in production except playtest (`RELEASE_BUILD`), off in dev and tests unless
enabled: `matchdayStyles`, `worldLife`, `matchdayDecisions`, `matchdayBoxScore`,
`realOrgStart`, `board`, `endlessVariety`, `fanFeed`, `lockerRoom`, `mediaDays`,
`eventFormats`, `clubEra`, `matchViewer`. `previewTools` follows staging and dev.

## Open

Miguel, on the accounts and consoles:
- Turn CAPTCHA on (v2.3.12 is live, so it is safe now) in Supabase (Authentication,
  Attack Protection, Turnstile) with the secret of the widget "Rocket Draft sign-in"
  (Cloudflare, Turnstile). #403.
- Search Console: compare the 28-day report around 28/12 with 2–29/11 (guide CTR
  2.34 %, landing position 4.06, teams 9.6, players 11.2), #376. Read 29/12: landing position 3.3,
  guide CTR 2.16% at 6.3, 12,003 clicks. Clicks fell 44% and impressions 33% from 14-18/12 to 24-27/12:
  look again in mid January. After 2.4.0, ask for the indexing of the five pages of #452.
- Career video for the landing, r/RocketLeague post, creator pitch:
  `marketing/seo-kit-carreira-2026-12-14.md` (untracked).

Product:
- After v2.3.13: read `quality_page_feel` by `clsPart` and `inpPart` after a few days (#404).
- The legendary special card on an iPhone (v2.3.10) still needs a look on the phone.
- Phone checks not recorded: held-mood marks, mood sheet, goal deadlines, dialog
  focus, the training and market screens' widths.
- A dev-only React "update before mount" error on Saves, never reproduced.
- `/duel` share art: `node scripts/build-og-duel.mjs`.
- Career questions kept from rc.9: the locker room's positive effect, Hard dynasty
  lean, manager-post effects, inherited deals.

## Standing contracts

Main moves on Miguel's request; staging has its own history. Never force-push, and
never deploy locally with `.env.local`. Saves stay on rocketdraft.app; persist keys
and versions are frozen, repairs additive. Supabase Data API: 100 rows at most, and
new tables are not exposed by themselves, so every SQL file grants what the client
needs (#378). Hosting is a pure static export on an assets-only Worker.
