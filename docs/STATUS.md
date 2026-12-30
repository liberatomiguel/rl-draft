# Project Status: current state only

Updated **2026-12-29**. History: `CHANGELOG.md`. Career: `ROAD-TO-WORLDS-STATUS.md`.
Open items that are not current work: `BACKLOG.md`. Every doc: `README.md` (this folder).

**v2.4.17, not released** (branch `claude/exciting-fermi-gi52oa`): "Continue" is the career played last on any
device, a full device is told what was left out, and long play reaches the account (#457).

## Production

**v2.4.16** (2026-12-30), BALANCE_VERSION **85**, on https://rocketdraft.app. 2.4.0 is everything from rc.1 to rc.34; 2.4.1 the frozen trainings; 2.4.2 the Player Career landing redrawn; 2.4.3 training on the main card, the skill tree in sight, the viewer's main choices; 2.4.4 the Player Career and its house load faster (PC102, PC103); 2.4.5 contracts, ambitions and the Golden Boost (PC104 to PC109); 2.4.6 the Player Career measured, PostHog dashboard 1259635; 2.4.7 the match viewer 0.18.0, 1v1 as a duel; 2.4.8 the Golden Boost nominees, the MVPs and a fuller amateur year (PC110 to PC112); 2.4.9 titles weigh by event in the Golden Boost vote (PC113); 2.4.10 the Spanish and German landings, richer RLCS pages, a date per page (`page-dates.json`, written by the build and committed with it), no layout jumps, quicker taps (#454); 2.4.11 one Careers screen for both modes and the car's items on the 3D pitch, viewer 0.19.0 (PC114, PC115); 2.4.12 both careers in the account, matched by career and not by slot, with no question (#456), and the player's peak rank measured; 2.4.13 trainings simulated, the autopilot on the whole screen with one plan and one results board, a new rank celebrated (PC116 to PC120); 2.4.14 the goals of a 1v1 and a 2v2, the psycho in the skill tree, viewer 0.20.0 (PC121, PC122); 2.4.15 the first team comes whole, from the trials he passed (PC123), and every arena in the Player Career's matches (PC124); 2.4.16 the match stage in full screen, a goal shared as a video and the Octane's boost in one beam, viewer 0.21.0 (CHANGELOG).
Christmas gift live: a login from 24 to 26/12 (UTC) keeps the title North Pole MVP and the banner Snow Day (#409).

- **Draft, Daily, Quiz, Challenges, Missions, Season 1** (since 12/11), accounts and boards.
- **Road to Worlds**: 2027 Club Championship, established orgs, the 3D match viewer
  (bundle 0.20.0, built from `rocket-draft-match-viewer`; never run `patch-match-viewer.mjs` on 0.7.6 or later).
- **Friends League** (v2.3.0 to v2.3.10): rooms on the `rocket-draft-rooms` Worker,
  deployed apart from the site with `npm run rooms:deploy`. `FRIENDS-LEAGUE.md`.
- **v8 special cards**: Hall of Fame, Contender, Legacy Org +5.
- Languages: EN, PT, FR (FR falls back to English).

Watch: the rooms Worker in Cloudflare (Metrics), the "Friends League & Duel" board
in PostHog (dashboard 1226778).

## In progress

**Player Career** (`/player`), a new mode: live since 2.4.0 (on in every build but the
playtest). Latest pass: rc.34. Left to try by hand: the training games on a phone. `PLAYER-CAREER.md`.

**Career: game plan and training week** (R470 to R472, BALANCE_VERSION 83): live
since 2.4.0. Not seen on screen yet:
the LAN bootcamp button and the plan locked during a series; titles in simulated South
American careers rose (0.27 to 0.45 a season over all regions, small sample).

## Staging

Last built with v2.4.0. The match viewer's sources are committed on its own `main` since 0.18.0.
Not merged: `claude/amazing-brown-huvj5v`, a calibration of the old Pro mode (off, replaced by the Player Career).
The Workers Builds are refused since 29/12: the month's build minutes ran out (confirmed in the API) and renew on 31/12 at 23:59 UTC. After that a push to `main` publishes by itself. Until then: `npm run deploy` on Miguel's computer. A cloud chat: `DEPLOY-CLOUDFLARE.md` §5, "Publishing from a cloud chat".

Not seen by Miguel yet: the house models (PC100), the phone screens on a real phone (R482, R483, PC92, PC93).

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
