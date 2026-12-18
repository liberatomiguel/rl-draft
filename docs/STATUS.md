# Project Status — current state only

Updated **2026-12-15**. History: `CHANGELOG.md`. Career map:
`ROAD-TO-WORLDS-STATUS.md`. Earlier integration handoffs: `docs/handoff-rc9/`.

## Production

- **Main v2.2.10** (2026-12-15): the org mode calibrated (R451): club-era board goals with their own calibration, the notice before a dismissal, the grant on the running bill and the owners' share, a League seat kept by a top-half finish, the pyramid prizes doubled, the favourite pressure. BALANCE_VERSION 71. v2.2.9 (the 2027 turquoise only at the in-person events) ships with it.
- **Main v2.2.7** (2026-12-14): search. The career landing opens on the 3D match viewer (hero, a row of viewer captures, the share image; `scripts/capture-viewer-shots.mjs`), speaks to console players and names the 2027 Club Championship; RLCS team and player pages lead with the current roster; `/how-to-play` and `/quiz` get an H1 (#376).
- **Main v2.2.6** (2026-12-14): the game day comes from our host's clock (`lib/gameClock.ts`, `/clock.txt`), not the device; mission sets and the login day only move forward (#374). #375, the server check for future and impossible days, is in `docs/sql/v225-profile-guard.sql`.
- **Main v2.2.5** (2026-12-14): the boards count what was played, after the first bot: a begun tournament counts when quit, career rewards paid once, fresh tournament randomness, a sticky server reset, the server guard on profile writes (#369-#373, SQL live).
- **Main v2.2.4** (2026-12-12): the match viewer's RLCS broadcast HUD on the stage (scoreboard, clock, series, crests; players with boost and action icons), the RLCS 2027 turquoise for that year's official events and the Club Kick-Off (HUD, cars, arena paint, goals), "Skip replays", and the career bar locked while a series is live. Viewer bundle 0.9.0 from `rocket-draft-match-viewer` main: the 0.8.2 HUD work, teams that defend before a goal and play their style (pressure, counter, passing, demolishers, mechanics), and the picture's effects (glow, grade, corners).
- **Main v2.2.0 = "Rocket Draft 2.2"** (numbered 2.2.0 after 2.2.15 on purpose) (2026-12-09): the staging line 2.3.0-rc.1–rc.15 shipped. The match viewer (Results / Highlights / Full match), the RLCS 2027 Club Championship (club era, regional pyramid, preparation, decisions), Specialist and Breakout rarities, the Duds Melow FURIA 2026 card, the 2.2 announcement and the 2.2 card on an old career's HQ (`hub/UpdateNotice22.tsx`, flag `update.2.2`), the RLCS Club Kick-Off live notice (9–13/12, Latin America only, `lib/kickoffNotice.ts`; dead code after 14/12, remove in a later release).
- Earlier 2.2.x (CHANGELOG): content pages link their other languages, thin database pages `noindex`, search passes, the RTW retune, one canonical org buff. The Pro career remains off.
- Open from the club era: R426's note, R298, the rarity rates (#327). Never run `scripts/patch-match-viewer.mjs` on a viewer bundle from 0.7.6 on (the patch is in `rocket-draft-match-viewer`'s sources).

## Staging

- v2.2.1 (main is ahead: 2.2.2 to 2.2.4).

## Release flags

Always on: `careerMode` (kill switch `NEXT_PUBLIC_CAREER_MODE=0`),
`showEliminatorTeam`. Off: `careerHardStabilityRule`, `proCareer`.

On in production exports except playtest (`RELEASE_BUILD`), off in dev/tests
unless explicitly enabled: `matchdayStyles`, `worldLife`,
`matchdayDecisions`, `matchdayBoxScore`, `realOrgStart`, `board`,
`endlessVariety`, `fanFeed`, `lockerRoom`, `mediaDays`, `eventFormats`, `clubEra` and `matchViewer` (since the 2.2.0 release).
`previewTools` follows staging/dev; the type lab is dev only.
French is on except playtest (`NEXT_PUBLIC_FRENCH=0` disables it).

## Data and balance

- Ratings/rosters: `data-sources/teams.md`; org identity profiles: `org-buffs.json`; annual career references: `career-history.json`.
- `build:data` generates the runtime JSONs; `validate:data` verifies them. Missing ambiguous career choices fail the build. Draft cuts remain distinct.
- The new audit measures real Majors/Worlds fields in Normal/Hard and continuation of previous-version saves. Its method, limits and calibration changes are in the release report.

## Open follow-ups from the UI/integration handoffs

- Friends League prototype on branch `feat/friends-league` (`FEATURES.friendsLeague`: on in staging, off in production), merged into `staging` for Miguel and friends to play. Redone 15/12 (the room fills as friends arrive, the format follows the team count, the league starts and runs itself) and 17/12 (every series is a broadcast on the room's clock, the same moment on every screen; shared speed and replay votes; Bo1 and a Bo3 final by default; each friend drafts the boards in their own order), again 17/12 (groups, bracket, leaders and box scores, a champion screen, the speed voted), and 18/12 (a lobby with Ready and Start, one 3-minute draft for everyone, the whole game behind a load gate, highlights and replays as votes both ways, live numbers, teams on the field, setup in cards for the league and the duel, the Home opens the league, a share image; the room closes to newcomers at the start and for everyone when the organizer leaves; Online in the navigation). Live rooms run on the separate Worker `rocket-draft-rooms` (rooms.rocketdraft.app, deployed 15/12 with `npm run rooms:deploy`). `docs/FRIENDS-LEAGUE.md`.
- Duel link fix (the reply went to `/duel#c=A#c=B`, "this link does not open": Next 16 keeps the first visit's hash) is on `feat/friends-league` and staging only; production needs it as a hotfix, waiting on Miguel's OK.

- Phone/browser checks still unrecorded for held-mood marks, mood sheet, goal deadlines, dialog focus fallback and TRAIN-MARKET phone widths.
- A development-only React update-before-mount error on Saves was reported but not reproduced during integration.
- `/duel` share art needs `node scripts/build-og-duel.mjs`; its wording/alt were updated previously.
- `docs/sql/v2.2-referrals.sql` remains Miguel's account-side step.
- Request indexing of `/rocket-league-manager` in GSC after deploy; evaluate first events per landing visit.
- After 2.2.11 deploys (Miguel, in Search Console): resubmit the sitemap, request indexing of the main landings, import into Bing; around 29/12 compare the 28-day report with 2–29/11 (guide CTR 2.34 %, landing position 4.06, `/rlcs/teams` 9.6, players 11.2).
- Around 28/12, compare the 28-day Search Console report with the #376 baselines (database CTR and position, landing position, console queries).
- Open for Miguel: a 2–4 min Road to Worlds video on YouTube (then embed it on the landing with `VideoObject`), a new r/RocketLeague post and the creator pitch; scripts and texts in `marketing/seo-kit-carreira-2026-12-14.md` (untracked).
- Product follow-ups retained from rc.9: locker-room positive effect/Hard dynasty lean; manager-post frequency/effects; inherited org deals/signing-cap presentation; share-frame cosmetic; challenge-reset copy. See the original handoffs and `PENDING-COSMETICS.md` for the detailed proposals.

## Standing contracts

Main moves on Miguel's request; staging has separate history. Never force-push
or run a local production deploy with `.env.local` (it contains Supabase keys).
Player saves stay on rocketdraft.app; staging is a separate origin. Persist
keys/versions are frozen, repairs additive. Hosting is pure static export on
an assets-only Worker. Art/manifests follow the documented build pipeline.
