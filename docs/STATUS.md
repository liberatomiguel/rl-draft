# Project Status — current state only

> Updated: **2026-12-01**. History: CHANGELOG.md. Career map:
> ROAD-TO-WORLDS-STATUS.md. The rc.9 pass: `docs/handoff-rc9/` (SPEC.md and
> one handoff per front). Earlier gate documents: V2.2-STATUS.md,
> V2.3-STATUS.md, ETAPA-1-STATUS.md, PRO-SPEC.md.

## Current builds

- **Main = v2.2.8 (01/12/2026)**: organization buff levels are canonical across all eras and lineups; sponsor/regional variants share their profile. Source: `data-sources/org-buffs.json`. Player/coach overalls unchanged; BALANCE_VERSION 59. Overall/Worlds findings and reproducible evidence: `docs/balance/2026-12-01-overalls-rtw.md`.
- **v2.2.7 (30/11/2026)**: cosmetic titles use Industry Demi with
  wider letter spacing. Leaderboard titles have more room inside the chip.
- **v2.2.0 (30/11/2026)**: the whole game in French (the Pro
  career stays English), `FEATURES.frenchLocale` on in every build but the
  playtest (kill switch `NEXT_PUBLIC_FRENCH=0`), the French career landing
  `/fr/mode-carriere-rocket-league`, and the rewritten privacy policy. Plan:
  `docs/FRENCH-PLAN.md`; decisions #314–#317; rules and glossary:
  `src/content/fr/GLOSSARY.md`; coverage: `FR_REPORT=1` on
  `src/content/i18n.fr.test.ts`. v2.1.4 (ca5696b6, the rollback guard) ships with it: never
  roll back below v2.1.4, which reads a saved "fr" as the device default.
- **Before it, v2.1.3 (30/11/2026)**, `main`: 2.1.2, the career landing redrawn
  for 2.1 (two doors, org cards, mod table, new captures; DESIGN-DECISIONS #313),
  and 2.1.3, the career's first session (Skip to the next event R261, the
  arrival carries the mandate R262, day one cleaned R263, two onboarding steps
  and the career-event allowance for PostHog's 1M/month). After the deploy:
  request indexing of `/rocket-league-manager` in GSC; judge the landing on
  first events reached per landing visit, not careers created.
- **v2.1.1 (28/11/2026)**: the 2.1 release plus its metrics (`career_played`, the 2.1 fields on `career_created` / `career_season_completed`, `update_notice`) and the update notice moved to AppShell. PostHog: overview has "Desde a 2.0" KPIs and draft + career players per day; each dashboard has a "Novidades da 2.1" section.
- **2.1.0 (28/11/2026)** went from `staging` to `main`. The release is named **2.1**:
  the staging series 2.2.0-rc.1 to rc.8 continues as 2.1.0. BALANCE_VERSION
  58. On top of rc.8 (v2.3 locker room, media days, fan feed; event formats;
  the real-org takeover in RLCS 2027 with the board's mandate; Pro career;
  endless variety; the share kit):
  - **2.1.0:** Barlow back, the week inside the day card, the endless ticker, the 8-story newsroom, the release flags (DESIGN-DECISIONS #305–#312).
  - **rc.10 polish:** historical takeover rosters, a separate manager setup, a week-first HQ and lighter career screens.
  - **Every screen redrawn** (DS, HQ, TRAIN-MARKET, ORG-UI, CLUB-NEWS,
    DRAFT-UI, MATCHDAY, SHARE, STORIES, DUEL-UI fronts): Demi caps titles, a
    lead block per screen, large figures, cards for choices, rows for ledgers
    (`DESIGN.md` "Composition"; DESIGN-DECISIONS #209 to #300).
  - **Matchday:** the series room (plan, live game, end), two clicks per
    managed series; the live game as a broadcast board.
  - **Locker room that moves** (R211–R219): a weekly pull toward a target
    (results against expectation, form, load), a held mood, four player
    requests, a bounded match effect; the screens show the held mood with
    its trend and reason.
  - **The manager's post** after a big moment (R253–R257) and the Fans tab.
  - **Duel, team against team** (#225–#229, #294–#300): `/duel`, draft from
    the same boards, a best of 7 on the series engine; the rc.6 duel is gone.
  - **Established orgs** get their own catalogue (R220–R226); **coaches
    retire 28 to 35**, late endless projects from season 8 (R230–R235).
  - **Draft:** the absurd losses capped and Region-only placements re-priced
    (#221); share prompts and images (#255–#262).

## Flags (`FEATURES`, balance.ts)

On in every build: `careerMode` (kill switch `NEXT_PUBLIC_CAREER_MODE=0`),
`showEliminatorTeam`. Off everywhere: `careerHardStabilityRule`, `proCareer`
(probe `NEXT_PUBLIC_PRO_CAREER=1`). On in every production export except the
playtest (`RELEASE_BUILD`, since 2.1.0), off in dev and tests: `matchdayStyles`,
`worldLife`, `matchdayDecisions`, `matchdayBoxScore`, `realOrgStart`, `board`,
`endlessVariety`, `fanFeed`, `lockerRoom`, `mediaDays`, `eventFormats`.
`previewTools` follows staging/dev; the type lab is dev only.

## In progress: the French version

A separate session (branch `claude/gracious-chandrasekhar-ad406f`) translates
the whole game into French from `docs/FRENCH-PLAN.md` (EN fallback per key).

## Open in rc.9

- Not checked on a phone or in the browser after integration: the held-mood
  marks on Squad, the mood sheet, the goal deadline lines, the dialog focus
  fallback. Phone widths of the TRAIN-MARKET screens were never checked.
- A React "state update before mount" error on the Saves screen (dev only)
  was reported but not reproduced here (no browser run at integration).
- The `/duel` share image still shows the old duel's wording: its text and
  alt are updated, the art needs `node scripts/build-og-duel.mjs`.
- `docs/sql/v2.2-referrals.sql` not applied (Miguel's step).

## Miguel's pending decisions (from the rc.9 handoffs)

- Which staging flags ship in 2.1 (Pro: no).
- LOCKER: the positive match effect (+0.25, brief said +1.0), the Hard
  dynasty lean, "more load" asks about 3 a season.
- STORIES: about one post offer a season for weak clubs; the effect sizes.
- ORG: the inherited deal's profile per tier; the signing cap as the one
  standing figure. CLUB-NEWS: founded items in the Club's Progression for an
  org; the 50/50 mark twice in the newsroom.
- DS: Industry or Chakra Petch (`?type=chakra` on staging).
- SHARE: the "Share frame" cosmetic slot (#262); whether a podium counts as
  "went well" for the invite.
- BUGS: the challenge-reset copy (not applied).
- Carried: ETAPA-1-STATUS.md gate items, MATCHDAY-SPEC §11, PENDING-COSMETICS.md.

## The staging line

Staging accumulates stages; `main` moves only when Miguel decides. Publish by
fast-forward `git push origin HEAD:staging` after merging `origin/staging`
(never force, never a local deploy: `.env.local` holds the Supabase keys).

## Standing contracts

Player saves stay on rocketdraft.app; staging is a separate origin. Persist
keys/versions frozen, repairs additive. Pure static export, assets-only
Worker. Generated art and manifests follow the asset build pipeline.
