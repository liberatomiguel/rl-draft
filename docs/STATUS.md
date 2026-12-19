# Project Status — current state only

Updated **2026-12-18**. History: `CHANGELOG.md`. Career map:
`ROAD-TO-WORLDS-STATUS.md`. Earlier handoffs: `docs/handoff-rc9/`.

## Production

- **Main v2.3.10** (2026-12-19): the cut-corner special cards carry no `filter` on the card (iPhone washed a drafted legendary out to white), and the share image draws specials in their v8 skin, Legacy Orgs with their +5 (`card-skins.json` from `build:card-skins`). Check the legendary on an iPhone.
- v2.3.9 (2026-12-19): the reveal is every team on its field, the groups beside it; the matchup before game 1 shows both fields (#397); the header keeps its gap when signed in (#398).
- v2.3.8 (2026-12-18): Hall of Fame draws are independent per card (one hit pulled the team's other Hall of Fame / Contender cards with it). v2.3.4 to v2.3.7 are the Friends League rounds (see docs/FRIENDS-LEAGUE.md).
- v2.3.3 (2026-12-18): the flag sprite also clips with clip-path (Safari showed each flag with its neighbours under the special card's drop-shadow).
- v2.3.2 (2026-12-18): special odds (Hall of Fame tiers below legendary, Legacy Orgs at the rare rate from Silver, every rank's special chance ×0.8, #389) Legacy Org cards unlock again, the FIFAe org card is a +5 special in play (#390), and no dark outline around the cut-corner cards.
- v2.3.7 (2026-12-19): league names required (account name when signed in, #393); a finished series goes back to the round, which shows every series' live score (#394); the quick chat wraps; the teams already in, cards included, during the draft (#395); the matchup before game 1, rerolls 5 by default, the chat's burst of 5 (#396). BALANCE_VERSION 81.
- v2.3.6 (2026-12-18): the league room's chat (rooms Worker `say`, needs `npm run rooms:deploy`) and each friend's own boards of the same level (invites `L4`, #391-#392). BALANCE_VERSION 79.
- v2.3.5 (2026-12-18): league series without the long load waits (each screen simulates the next game ahead; a screen away from its own series does not hold it), 5 s between games, skip votes on the reveal, the results and the gap between games. BALANCE_VERSION 78. v2.3.4: the rooms Worker sends the organizer's last room state to friends who arrive (no more empty 0/12 room).
- v2.3.1 (2026-12-18): musty (NRG sub RLCS X and 2021-22, Community and HoF Contender cards), free-draft only like every card or sub added after the seeded calendars (#388); the league team view's crests sized to the card. PostHog board "Friends League & Duel (Online)" (dashboard 1226778).
- v2.3.0 (2026-12-18): the Friends League on for everyone (Online in the navigation, rooms on the `rocket-draft-rooms` Worker; kill switch `NEXT_PUBLIC_FRIENDS_LEAGUE=0`) and the v8 special cards (Hall of Fame, HoF Contender, Org Legacy +5, the album collection with an Orgs tab). BALANCE_VERSION 76. Watch the rooms Worker in Cloudflare (Workers & Pages, `rocket-draft-rooms`, Metrics).
- v2.2.15 (2026-12-17): the career landing's intro calls it an "RLCS career mode" (EN, PT) for that search; measure from ~31/12.
- v2.2.13: Vatira's MVP photo keeps more native detail with a closer portrait crop and higher-quality WebP encoding.
- v2.2.12: the career landing's search snippet. The meta description opens with "Rocket League career mode"; the "Does Rocket League have a career mode?" answer opens with the game (EN, PT, FR). Title unchanged (#377).
- v2.2.11: 13 post-Kick-Off base-rating changes, Team Vision / PCS Stride names with every existing id preserved, and Vatira's Epic 98 OVR tournament MVP special with an event photo. BALANCE_VERSION 72. Evidence: `balance/2026-12-15-kickoff-update.md`.
- v2.2.10 calibrated org-mode board goals, finances, dismissal notices, retained League seats, pyramid prizes and favourite pressure (R451). v2.2.9 limits the turquoise arena to in-person 2027 events.
- v2.2.7 updated the career landing and roster-led database search pages (#376). v2.2.6 trusts the host clock (#374–#375); v2.2.5 corrected counted runs and rewards (#369–#373).
- v2.2.4 shipped the broadcast HUD, Skip replays and match-viewer bundle 0.9.0. Never run `patch-match-viewer.mjs` on bundles from 0.7.6 onward.
- v2.2.0 shipped the match viewer, 2027 Club Championship, Specialist/Breakout rarities and the 2.2 notices. The Kick-Off live notice is dead code after 14/12; remove in a later release.
- Club-era follow-ups: R426's note, R298 and rarity rates (#327). Pro career remains off. Earlier details live in CHANGELOG.
- **v2.2.11** (2026-12-15, staging first): the career landing's search snippet. The meta description opens with "Rocket League career mode"; the "Does Rocket League have a career mode?" answer opens with the game (EN, PT, FR). Title unchanged (#377).
- **Main v2.2.10** (2026-12-15): the org mode calibrated (R451): club-era board goals with their own calibration, the notice before a dismissal, the grant on the running bill and the owners' share, a League seat kept by a top-half finish, the pyramid prizes doubled, the favourite pressure. BALANCE_VERSION 71. v2.2.9 (the 2027 turquoise only at the in-person events) ships with it.
- **Main v2.2.7** (2026-12-14): search. The career landing opens on the 3D match viewer (hero, a row of viewer captures, the share image; `scripts/capture-viewer-shots.mjs`), speaks to console players and names the 2027 Club Championship; RLCS team and player pages lead with the current roster; `/how-to-play` and `/quiz` get an H1 (#376).
- **Main v2.2.6** (2026-12-14): the game day comes from our host's clock (`lib/gameClock.ts`, `/clock.txt`), not the device; mission sets and the login day only move forward (#374). #375, the server check for future and impossible days, is in `docs/sql/v225-profile-guard.sql`.
- **Main v2.2.5** (2026-12-14): the boards count what was played, after the first bot: a begun tournament counts when quit, career rewards paid once, fresh tournament randomness, a sticky server reset, the server guard on profile writes (#369-#373, SQL live).
- **Main v2.2.4** (2026-12-12): the match viewer's RLCS broadcast HUD on the stage (scoreboard, clock, series, crests; players with boost and action icons), the RLCS 2027 turquoise for that year's official events and the Club Kick-Off (HUD, cars, arena paint, goals), "Skip replays", and the career bar locked while a series is live. Viewer bundle 0.9.0 from `rocket-draft-match-viewer` main: the 0.8.2 HUD work, teams that defend before a goal and play their style (pressure, counter, passing, demolishers, mechanics), and the picture's effects (glow, grade, corners).
- **Main v2.2.0 = "Rocket Draft 2.2"** (numbered 2.2.0 after 2.2.15 on purpose) (2026-12-09): the staging line 2.3.0-rc.1–rc.15 shipped. The match viewer (Results / Highlights / Full match), the RLCS 2027 Club Championship (club era, regional pyramid, preparation, decisions), Specialist and Breakout rarities, the Duds Melow FURIA 2026 card, the 2.2 announcement and the 2.2 card on an old career's HQ (`hub/UpdateNotice22.tsx`, flag `update.2.2`), the RLCS Club Kick-Off live notice (9–13/12, Latin America only, `lib/kickoffNotice.ts`; dead code after 14/12, remove in a later release).
- Earlier 2.2.x (CHANGELOG): content pages link their other languages, thin database pages `noindex`, search passes, the RTW retune, one canonical org buff. The Pro career remains off.
- Open from the club era: R426's note, R298, the rarity rates (#327). Never run `scripts/patch-match-viewer.mjs` on a viewer bundle from 0.7.6 on (the patch is in `rocket-draft-match-viewer`'s sources).

## Staging

- v2.2.1; main is ahead.

## Release flags

Always on: `careerMode` (kill switch `NEXT_PUBLIC_CAREER_MODE=0`).
Off: `careerHardStabilityRule`, `proCareer`.

On in production except playtest (`RELEASE_BUILD`), off in dev/tests unless
enabled: `matchdayStyles`, `worldLife`, `matchdayDecisions`,
`matchdayBoxScore`, `realOrgStart`, `board`, `endlessVariety`, `fanFeed`,
`lockerRoom`, `mediaDays`, `eventFormats`, `clubEra`, `matchViewer`.
`previewTools` follows staging/dev; the type lab is dev only.
French is on except playtest (`NEXT_PUBLIC_FRENCH=0` disables it).

## Data and balance

- Ratings/rosters: `data-sources/teams.md`; org profiles: `org-buffs.json`; annual career references: `career-history.json`.
- `build:data` generates runtime JSONs; `validate:data` verifies them. Ambiguous career choices fail the build; draft cuts stay distinct.
- Real-field Normal/Hard and previous-save calibration: release report in `docs/balance/`.

## Open follow-ups

- Phone/browser checks remain unrecorded for held-mood marks, mood sheet, goal deadlines, dialog focus and TRAIN-MARKET widths.
- A dev-only React update-before-mount error on Saves remains unreproduced.
- `/duel` share art needs `node scripts/build-og-duel.mjs`.
- Miguel: `docs/sql/v2.2-referrals.sql` (its two calls answer 404 today). The guard SQL (#373, #375, #378) is live since 16/12 19:32 UTC; checked: functions identical to the file, no write error, no one flagged or hidden.
- Security review 16/12 (#378), shipped in v2.2.14. Open: Turnstile on the email sign-in form (a code flood can use up the 30 emails an hour) and the run-replay proposal; both are in #378.
- After 2.2.11 deploys, Miguel resubmits the sitemap, requests landing indexing and imports into Bing. Around 28–29/12 compare Search Console with #376 and 2–29/11 baselines (guide CTR 2.34 %, landing position 4.06, teams 9.6, players 11.2).
- Miguel: 2–4 minute career YouTube video, then landing embed with VideoObject; r/RocketLeague post and creator pitch. Drafts: untracked `marketing/seo-kit-carreira-2026-12-14.md`.
- rc.9 product follow-ups: locker-room/Hard dynasty, manager-post effects, inherited deals/signing cap, share-frame cosmetic and challenge-reset copy. See original handoffs and `PENDING-COSMETICS.md`.
- Friends League prototype on branch `feat/friends-league` (`FEATURES.friendsLeague`: on in production since v2.3.0), merged into `staging` for Miguel and friends to play. Redone 15/12 (the room fills as friends arrive, the format follows the team count, the league starts and runs itself) and 17/12 (every series is a broadcast on the room's clock, the same moment on every screen; shared speed and replay votes; Bo1 and a Bo3 final by default; each friend drafts the boards in their own order), again 17/12 (groups, bracket, leaders and box scores, a champion screen, the speed voted), and 18/12 (a lobby with Ready and Start, one 3-minute draft for everyone, the whole game behind a load gate, highlights and replays as votes both ways, live numbers, teams on the field, setup in cards for the league and the duel, the Home opens the league, a share image; the room closes to newcomers at the start and for everyone when the organizer leaves; Online in the navigation). Live rooms run on the separate Worker `rocket-draft-rooms` (rooms.rocketdraft.app, deployed 15/12 with `npm run rooms:deploy`). `docs/FRIENDS-LEAGUE.md`.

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
or deploy locally with `.env.local`. Saves stay on rocketdraft.app; staging
has a separate origin. Persist keys/versions are frozen; repairs additive.
Supabase Data API: max rows 100, and new tables are not exposed automatically, so every SQL file grants what the client needs (#378).
Hosting is a pure static export on an assets-only Worker. Art/manifests follow
the documented build pipeline.
