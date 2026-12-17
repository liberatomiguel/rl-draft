# Project Status — current state only

Updated **2026-12-17**. History: `CHANGELOG.md`. Career map:
`ROAD-TO-WORLDS-STATUS.md`. Earlier handoffs: `docs/handoff-rc9/`.

## Production

- **Main v2.2.15** (2026-12-17): the career landing's intro calls it an "RLCS career mode" (EN, PT) for that search; measure from ~31/12.
- v2.2.13: Vatira's MVP photo keeps more native detail with a closer portrait crop and higher-quality WebP encoding.
- v2.2.12: the career landing's search snippet. The meta description opens with "Rocket League career mode"; the "Does Rocket League have a career mode?" answer opens with the game (EN, PT, FR). Title unchanged (#377).
- v2.2.11: 13 post-Kick-Off base-rating changes, Team Vision / PCS Stride names with every existing id preserved, and Vatira's Epic 98 OVR tournament MVP special with an event photo. BALANCE_VERSION 72. Evidence: `balance/2026-12-15-kickoff-update.md`.
- v2.2.10 calibrated org-mode board goals, finances, dismissal notices, retained League seats, pyramid prizes and favourite pressure (R451). v2.2.9 limits the turquoise arena to in-person 2027 events.
- v2.2.7 updated the career landing and roster-led database search pages (#376). v2.2.6 trusts the host clock (#374–#375); v2.2.5 corrected counted runs and rewards (#369–#373).
- v2.2.4 shipped the broadcast HUD, Skip replays and match-viewer bundle 0.9.0. Never run `patch-match-viewer.mjs` on bundles from 0.7.6 onward.
- v2.2.0 shipped the match viewer, 2027 Club Championship, Specialist/Breakout rarities and the 2.2 notices. The Kick-Off live notice is dead code after 14/12; remove in a later release.
- Club-era follow-ups: R426's note, R298 and rarity rates (#327). Pro career remains off. Earlier details live in CHANGELOG.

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

## Standing contracts

Main moves on Miguel's request; staging has separate history. Never force-push
or deploy locally with `.env.local`. Saves stay on rocketdraft.app; staging
has a separate origin. Persist keys/versions are frozen; repairs additive.
Supabase Data API: max rows 100, and new tables are not exposed automatically, so every SQL file grants what the client needs (#378).
Hosting is a pure static export on an assets-only Worker. Art/manifests follow
the documented build pipeline.
