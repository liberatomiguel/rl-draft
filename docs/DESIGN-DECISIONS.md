# Design Decisions (beyond the base document)

The base document ([GAME-DESIGN.md](GAME-DESIGN.md)) left some gaps that had
to be closed to ship a coherent MVP. Every call is listed here with its
rationale so it can be reviewed — none of these are sacred.
Items marked ~~struck~~ were superseded by the v0.2 feedback round.

## Gameplay rules

1. **Person-level exclusion covers players, coaches and subs.**
   The rule "a player picked once cannot be picked again in later rolls"
   is enforced on the *person*, not the card — and extended to coaches/subs
   for consistency (Mew drafted once = every Mew card is gone for that run).
   Orgs don't need it (a single org slot already blocks repeats).

2. ~~Player cards can fill the substitute slot.~~ **Removed in v0.2** by
   direction: only sub cards fill the sub slot. The sub-scarcity problem
   (few lineups carry one) is covered by the free-reroll rule below; growing
   the subs dataset further reduces friction (see DATA-GUIDE).

3. **Free reroll when stuck** (v0.2, replaces "forced skip"). If nothing in
   an offer is pickable, the player is granted a free reroll that does NOT
   consume the difficulty budget. Voluntary skips still don't exist.

3b. ~~Slot-target picking (v0.2): select the card, then click the
   destination slot.~~ **Replaced in v0.5.1 by direction**: ONE click drafts
   the card into the first open compatible slot. Player slots are
   functionally identical (positions are cosmetic), so the second click was
   pure friction.

4. **Lineups are drawn without replacement** within a run (no repeated
   offers). If the pool ever exhausts (tiny dataset + many skips), it resets
   silently, keeping person exclusions.

5. **Swiss pairings are pre-computed** one round ahead so the UI can show
   "your next opponent" before you press play (anticipation beats surprise
   here). The simulation still happens on click.

6. **When the user is eliminated, the rest of the tournament auto-simulates**
   so the results screen can say who won the title. Costs nothing, adds story.

7. **Playoffs = DOUBLE ELIMINATION Bo7** (v0.2), 8 teams seeded
   1v8/4v5/2v7/3v6 from Swiss results. Lower bracket R2 crosses sides to
   delay rematches. One grand final (no bracket reset — flag if wanted).
   **Third-place series**: in pure double elim 3rd/4th are decided without a
   match; per direction we added a bronze decider — LB semifinal loser vs
   LB final loser — played right before the grand final.

8. **Legacy is in the MVP** (the base doc deferred it) — it was nearly free
   on top of the difficulty system and completes the unlock loop:
   win on Hard → Legacy appears on setup.

9. **Opponent teams can include people you drafted.** Facing "Vitality
   2022-23" while you own zen is allowed — it's a what-if fantasy draft, and
   blocking it would distort the opponent pool. Flag for review if it feels
   wrong in playtests.

10. ~~Special card appearance is per-offer (7%) on each player card that
    has a special version.~~ **Reworked in v0.5** — see decision #23:
    specials belong to the player and roll at 16% with rarity weighting.

## Scope

11. **MVP 1 ships with a slice of MVP 2** (special cards + collection +
    13 achievements + XP/rank + run history). Rationale: the special-card
    unlock rule is the core replay motivator ("finish the run even when
    losing"), and validating the loop without it would test the wrong game.
    Cut from MVP 2 still pending: collection categories beyond specials.

12. **UI language: English.** The base doc's copy examples are English and
    esports UI convention favors it. Every string lives in
    `src/content/copy.ts`, so a PT-BR pass is a single-file translation.
    **Open question for Miguel.**

13. **Placeholder art**: initials in a hex shield, gradient by rarity; org
    monograms; country code chips instead of flag images (no external
    requests, works offline). `imageUrl`/`logoUrl` fields are already in the
    schema for real art later.

## Technical

14. **Single `/play` route with phase switching** (no URL per game phase).
    The run is one continuous, refresh-safe flow; deep links into a half
    -finished draft would create broken states. Hub pages (home, collection,
    profile, how-to-play) have real routes.

15. **Seeded RNG with a persisted cursor** — reload-deterministic runs and a
    free path to daily challenges (shared seed).

16. **Zustand + localStorage** (`persist`) over Context/Redux: tiny API,
    built-in persistence, model matches "one run store + one profile store".

17. **The dataset is honest about uncertainty**: unknown coaches are either
    absent (old eras) or generic "Coaching Staff" cards (modern eras), never
    invented people. Some assignments are best-effort and documented as such
    in DATA-GUIDE.md.

## v0.2 additions

18. **No resume system.** Returning to the menu resets the run. Refreshing
    the page mid-run still restores it — that protects against accidents,
    not intentional exits. *(v0.5: the exit was guarded by ONE confirmation
    modal. **v0.6.0 removed the modal by direction** — see decision #30. The
    no-resume rule itself is unchanged.)*

19. **Spoiler-safe playback.** The tournament simulates ahead internally but
    the UI derives standings/brackets only from *revealed* series, so the
    auto-playback never leaks results before showing them.

20. **"Untouchable"** (no goals conceded all run) is implemented literally
    as directed and is therefore near-impossible by design (~25+ games all
    with clean sheets). It doubles as a long-term chase goal. If it should
    be attainable, the goal model in `match.ts → flavorGoals` is the knob.

21. **Asset conventions over configuration**: org logos, rank art (two sets)
    and special-card photos are looked up by id under `public/`, with styled
    fallbacks when missing. Dropping files in is the whole integration.

## v0.5 additions (first live-playtest round)

22. **Vacant coach/sub picks removed** (reverts the v0.3 punt). Players felt
    forced into dead picks; instead, blocked offers free-reroll and the draw
    softly favors staffed lineups when only those slots remain
    (`DRAFT.staffScarcityBoost`). Vacant cards still render — stamped, never
    pickable — so the lineup reads historically honest.

23. **Specials belong to the PERSON, not one base card.** Any Kronovi card
    can roll any Kronovi special (the old per-base-card link made specials
    nearly unfindable). Which one appears is rarity-weighted
    (`SPECIALS.rarityWeights`) so legendaries stay chase pulls. A special
    carries its own historical moment: org/season display AND chemistry use
    the special's base lineup, not the card it replaced — the card *becomes*
    that moment.

24. **Superteam compression** (`TEAM_RATING.superteamPivot/Slope`): team
    rating above 94 counts at 0.55×, both sides. Without it the historical
    super-rosters (~102 raw) made titles near-impossible (measured 0% on
    Hard, <9% on Normal with a good draft). Compression preserves ordering;
    it only narrows gaps at the very top. Applied before the difficulty
    shift so the knob stays independent.

25. **Org identity unification + region splits** in the generator: era
    spellings/sponsor names map to one org (Dignitas, Vitality, Chiefs,
    Mock-It, Pioneers/QuikTrip) so org chemistry connects across eras, while
    same-name-different-org cases (Pioneers OCE/SSA, FUT NA/SSA) split per
    region. Lineups keep their era display name.

26. **Playback is user-centric**: the Match Center never shows AI series
    uninvited; standings step per ROUND; future opponents stay hidden until
    the current round is fully revealed (Swiss pairs by record — an early
    pairing reveal is a result spoiler). Pacing favors readability over
    speed; 2×/4×/skip remain for the impatient.

## v0.5.1 additions (hotfix round, by direction)

27. **Hidden runs show org logos but mask special identities.** Blackout
    hides *ratings knowledge* (overalls, buffs, rarity), not *history* —
    you're supposed to recognize teams. Specials flip the other way: the
    frame/holo/effect say "a special is live", but the photo, title, type
    and moment stay secret until results, otherwise a recognizable photo
    gives away the card's strength on the mode about knowledge.

28. **Special sightings are rare again (6%)**: with the per-player pool the
    16% rate surfaced several per run. Specials are the chase, not the
    routine — collection pace comes from playing more runs, not more drops
    per run.

29. **Era logos are data, not filenames-only**: `org.logoEras` (generated
    from a curated map) + season `order` resolve which asset a card wears,
    with graceful fallback to the default logo. Drop-in stays the workflow:
    `public/orgs/<orgId>@<era>.png`. Curate eras only when an org's rebrand
    is era-defining (NRG first); wrong-era logos are a polish bug, not a
    data error.

## v0.6.0 additions (Main Stage — last polish before 1.0)

30. **Leaving the run resets it silently; the confirmation modal is gone**
    (supersedes the v0.5 leave-guard, by direction). Navigating off `/play`
    to any page clears the run (owned by `AppShell`, which clears whenever the
    route isn't `/play`); a refresh on `/play` still resumes. A dedicated
    **"Reset run"** button sits next to the difficulty tag for deliberate
    restarts — kept behind ONE confirmation because a mis-tap mid-tournament
    that wipes a draft is worse than one extra tap (the removed modal was the
    *every-exit* friction, not this intentional action). The no-resume rule
    (#18) is unchanged.

31. **Eliminator reveal is experimental and flag-gated**
    (`FEATURES.showEliminatorTeam`). On a LOST run, a subdued strip at the
    bottom of results shows the historical lineup that knocked the user out:
    the opponent of the user's LAST lost series (chronological), so a Swiss
    exit shows the 3rd-loss team and a bracket exit shows the knockout. Kept
    low-key on purpose (small base cards, muted panel) so it informs without
    competing with the placement hero. **Easy to revert**: set the flag false
    → `results.eliminatedBy` stays null → the UI block renders nothing.
    Flagged for review — may not survive to 1.0.

32. **Special-rarity color identity** (by direction): legendary → white & gold
    (Ultimate Team "Legend" language), mythic → red, epic → purple/pink,
    rare → dark purple. A glanceable tier identity on the frame, halo and
    title accent. Rare moved off indigo onto deep purple so it reads distinctly
    from the *blue* base-card (90+) frame.

33. **Hidden-run specials wear the drawn lineup's crest** (overrides part of
    #27, by direction). The masked "?" looked broken beside the other cards;
    a masked special now shows the OFFER lineup's logo — the same crest as its
    offer-mates — instead of a bare "?". Crucially it shows the *lineup's* org,
    NOT the special's own moment org, so the card stays consistent with the
    offer AND the special's identity (title/type/overall/moment) stays secret
    until the results reveal. Non-hidden modes are unchanged (real photo).

34. **Special unlocks grant XP by rarity** (rare 10 · epic 20 · mythic 40 ·
    legendary 75, `XP.specialUnlock`). Added AFTER the difficulty multiplier
    like achievement XP — it's a collection reward, not run performance — and
    shown as its own line in the breakdown. Kept small by direction: the chase
    is the card itself, the XP is a nod.

35. **Card kinds are color-tagged**; drafted cards on the field show their
    rarity border. Each card wears a small role pill (player blue · coach
    amber · sub emerald · org region-colored) so kinds read at a glance, and
    the org card's region uses the same accent as the draft-draw region badge.
    On the "Your Team" field, drafted cards now carry their rarity border
    (special → rarity color + glow; base → gold/silver/blue) — but only when
    overalls are visible, since rarity is hidden information on blackout runs.

## v0.6.1 adjustments (tuning round, by direction)

36. **Reset run restarts in place** (amends #30). The in-run Reset button now
    starts a FRESH draft on the same mode/difficulty/visibility
    (`runStore.restartRun`) rather than dropping to the setup screen — the
    player wanted a fast re-roll of the same run, not a reconfigure.

37. **Special-rarity palette, take 2** (amends #32). Rare returns to its
    original bluish dark-purple (indigo); epic becomes orange/amber (the
    purple/pink read poorly and sat too close to rare); mythic stays red;
    legendary is pushed further from gold base cards — a near-white
    platinum-gold border with a traveling shimmer + the brightest halo, the
    single most special card in the game. Per-tier EFFECTS (holo/sheen/halo)
    now ramp rare → legendary so rarity reads from across the screen.

38. **Field special FX show on hidden runs too** (amends #35). A special's
    PRESENCE is public information (the card frame already announces it), so a
    special drafted onto the pitch shows its living rarity glow even on Hard —
    only base-card rarity (gold/silver/blue) stays hidden when overalls are.
    The field treatment is a glow effect, not just a border.

39. **Collection is one grid** (amends the v0.6.0 rarity sections). Unlocked
    cards lead (rarity → overall), then locked cards in the same order — a
    single album reads better than four stacked sections.

40. **First Hard win gets a Legacy-unlock celebration.** Unlocking a whole new
    mode is a milestone; it now gets a full-screen prismatic moment alongside
    the card-unlock and rank-up ceremonies. All three (and the eliminator
    reveal) dismiss on a tap anywhere on the overlay.

## v1.1.1 additions (post-launch follow-up)

41. **Privacy Policy + Changelog are now translated (amends the v1.0 "EN by
    design" scope).** v1.0 deliberately kept long-form prose EN-only. v1.1
    reverses that for these two pages: the prose lives in `PRIVACY` /
    `CHANGELOG_PAGE` copy groups and follows the EN/PT switch. SEO is preserved
    by keeping each route a server component that exports `metadata` and renders
    a `"use client"` `…View`. Version numbers, codenames and dates stay
    language-agnostic; only prose + labels translate. Other historical CONTENT
    (card flavor, achievements, player/org names) remains EN by design.

42. **`specialCards.json` is hand-maintained, decoupled from the generator.**
    Miguel curates the special cards directly in the JSON (now 83). The generator
    (`scripts/build-dataset.mjs`) no longer writes the file — it only reads it to
    re-validate `baseCardId` refs and to regenerate the photo README — so
    `npm run build:data` can no longer clobber the hand-edits. This makes
    `specialCards.json` the second hand-maintained data file (alongside
    `achievements.json`); the legacy `SPECIALS` catalogue is kept as reference
    only. Rationale: the catalogue and the live file had drifted (regenerating
    would have reverted 83 → ~54 cards), and editing the JSON directly matches
    how Miguel actually works.

43. **In-game analytics are aggregate, scalar and non-PII**, emitted only from
    the store layer (never `engine/`, never React render). Events: `run_started`,
    `tournament_started`, `run_completed`. The privacy policy was updated to note
    analytics also covers "how the game performs" so it stays truthful. Difficulty
    / mode / placement / win counters cannot fingerprint a player.

## v1.2.0 additions (Regional Champions)

44. **Region lock is a draft-POOL axis, orthogonal to difficulty/mode.** Rather
    than a new `RunMode`, a region lock is an optional choice on the existing
    setup screen that just narrows the lineup pool; difficulty, Classic/Quick,
    Swiss + playoffs and chemistry are all unchanged. Implemented by computing
    `poolLineupIds` from the region and reusing the SAME mechanism daily
    challenges already use — so the engine needed no new mode. `Worldwide` (no
    lock) is the explicit default and is the unchanged Worlds experience.

45. **Worlds vs regional teams are separated by a `samOnly` tag + a
    `draftableLineups` default, not by deleting/duplicating data.** The general
    draft, opponents and daily all draw from `draftableLineups` (= `!samOnly`);
    the region-locked mode draws from the full per-region set (`region === X`,
    which includes both Worlds finalists and `samOnly` Top-8 teams). This keeps
    ONE dataset, makes "general = Worlds only" a single safe default, and means
    adding a region later is data-only. Net: nothing changed for today's modes.

46. **SAM Top-8 merged as a labeled trailing section in `teams.md`, not spliced
    per-season.** The generator reads a team's SEASON from its own team line and
    its REGION from the nearest `### REGION` heading, so a self-contained
    "Regional Top-8 (sam-only)" block at the end is parsed correctly AND keeps the
    curated 208-team Worlds file untouched/low-risk — which mirrors the
    conceptual Worlds-vs-regional split. Done via a one-shot UTF-8 Node merge to
    avoid PowerShell mojibake on accented orgs (Leviatán/KRÜ).

47. **"Creator" rarity + the Wings easter egg.** A new `creator` special rarity
    (pink/violet) sits beside the four earned tiers; there is exactly ONE creator
    card ("Rocket Draft Creator", `liberatorl`). Uniqueness is intrinsic (a single
    catalogue entry), so no per-account dedup was added. Mechanism (revised after
    playtest, v1.2.0): the Wings lineup is EXCLUDED from the normal draw and the
    opponent pool, then **force-injected** into one offer at `DRAFT.easterEggChance`
    (~1%/offer, region-locked SAM only); when it appears the Creator card is
    GUARANTEED on LiberatoRL's card — so finding the lineup is the only gate. The
    first cut (a low draw-weight × the 5% special roll) compounded to effectively
    unfindable, which is why it moved to an explicit force-inject + guarantee. Its
    team-wide `+2 all` is a player-card
    `team_attribute_boost` (the engine was extended to honor team boosts from
    player specials, previously coach-only). Obtaining it grants a **secret**
    achievement (new `AchievementDef.secret`, masked in the grid until earned) —
    so the card and the achievement reveal each other only through play.

48. **Celebratory overlays: full-screen via portal, advance-only-on-input.** All
    three (unlock ceremony, rank-up, Legacy unlock) now share `CeremonyPortal`,
    which portals onto `<body>` (the results screen's `rise-in` transform was
    re-anchoring inline `position:fixed`, per the AGENTS.md pitfall). Auto-dismiss
    timers were removed by direction — a celebration should never vanish before
    the player has looked at it.

## v1.2.1 additions (launch polish)

49. **Reaching MAX chemistry is a threshold remap, not a reward buff.** The
    player asked to make Perfect chemistry actually attainable. The safe lever is
    the TIER thresholds (Perfect 80→72, etc.), NOT `chemistryMaxBonus` or the pair
    weights: the chemistry rating bonus is percent-based, so lowering tier labels
    changes ZERO rating math — the overall-dominant anchors and full-tournament
    outcome tests can't regress — and it doesn't touch the AI (already ~100%
    chemistry, so already getting full bonus). A 3-player country stack (9 raw =
    75%) now reads Perfect, which is the intended "commit to a theme and it pays
    off" payoff. (Matches the project memory: reward chemistry via reachable
    player scoring, never via the field-wide bonus.)

50. **A featured Daily is an authored OVERRIDE, and a Daily owns its own overall
    visibility.** Rather than reshuffle the template wheel, specific dates get a
    hand-written `DailyConfig` via `AUTHORED_DAILIES` (deterministic, so "same run
    for everyone" holds). To let the featured day run a STRONGER field while still
    SHOWING the special cards, daily visibility was decoupled from the difficulty's
    hidden-lock — `config.hiddenOverall` is now the single source of truth in
    `startDailyRun` (a Hard daily no longer force-hides). This also corrects the
    pre-existing "Champions Only" template, which always intended visible overalls.
    The featured draft is HAND-SCRIPTED (`scriptedLineups`: an exact lineup per
    pick, each optionally forcing a specific special), not just "2 guaranteed".
    This buys full curation — balanced teams, distinct orgs, a single Dignitas,
    al0t's special on pick 2 and violentpanda's legend on pick 5 — deterministic
    and the same for everyone. The forced special shows REGARDLESS of slot state
    (the legend is a showcase even when not pickable); since specials are player
    cards, a player who fills all three player slots early can't draft the pick-5
    legend, so a deliberately weaker team carrying the coach/sub sits right before
    it to nudge leaving a slot open. A scripted offer that can't fill the remaining
    slots falls back to a normal staff-aware draw so the run always completes.

51. **Achievement colour = variety within a tier, with Legend the fixed apex.**
    The wall read monochrome (all Rare blue, all Epic violet). Each non-Legend
    tier now carries a SPREAD of distinct hues (still trending cool→vivid by
    rarity so the tier stays legible), assigned by the existing stable per-id
    `hueIndex`. Legend keeps a SINGLE prismatic identity by direction — the apex
    should look uniform and premium, so colour variety stops below it.

52. **The mobile in-card logo is the single shrink point for card-fit.** The
    v1.2.0 logo enlargement (`lg` 64→72px) is great on desktop but overflowed the
    nameplate on narrow mobile cards — the same root cause behind BOTH the draft
    and the team-reveal "cut info" reports. Fixed once, in `GameCard`, with a
    mobile-only responsive logo (40/56/72 by breakpoint) plus a one-step trim of
    mobile padding and the overall number; desktop is byte-identical. The
    team-reveal staff cards were additionally widened on mobile (they're the
    narrowest at `w-24`) so their badges clear the frame.

53. **Legacy relevance is a `historicalStrength` floor, not an overall buff.**
    A community overall review marked 20 SAM regional rosters "Legacy" — they
    should headline the SAM legacy gauntlet, but their reviewed overalls (avg
    78–84) leave them at solid/underdog, which the legacy opponent sampler
    (`opponentTierWeights`: elite 2.6 · strong 1.2 · solid 0.15 · underdog 0.1)
    all but filters out. `historicalStrength` is the *only* lever for legacy
    presence and it never touches the draft pool or the rating math, so a new
    `legacy` flag in `teams.md` floors flagged lineups at **"strong"** (elite
    kept if naturally derived). Chosen **"strong" over "elite"** so they sit level
    with FURIA — the genuine SAM Worlds qualifier — rather than outranking it;
    chosen **flag over inflating overalls** so the GAME-DESIGN §25 "overall stays
    dominant" anchors and the card ratings stay intact. All 20 are `samOnly`, so
    the effect is contained to region-locked SAM runs (their share of a SAM
    legacy field goes ~21% → ~74%); it also mildly lifts them in SAM hard/normal,
    which is acceptable since they are the region's historic best.

54. **Chemistry is the player's edge — opponents lose their chemistry bonus on
    Hard/Legacy.** Players reported that even a very good team got eliminated in
    the Hard/Legacy Swiss. Root cause: every AI lineup is a real roster at ~100%
    chemistry, so the shared `chemistryMaxBonus` handed the *whole field* a
    near-flat bonus a drafted all-star mix (~20% chemistry) could never match —
    on top of the rating shift, a stronger field and more specials. Fix: a
    separate `opponentChemistryMaxBonus`, set to **0** on Hard and Legacy
    (easy/normal keep both caps equal — they weren't the problem). Chosen over
    other knobs because it's the most *targeted* lever (it closes the exact
    player-vs-AI gap rather than nerfing opponents across the board) and the most
    thematic (your chemistry is *your* reward for a coherent draft; the AI's
    strength is raw talent + history). Tuned, not removed: opponents keep the
    rating shift, the elite-weighted field, hidden overalls and specials, so the
    ladder still reads Normal < Hard < Legacy. Simulated impact on a "good" (≈92.5)
    drafted team reaching playoffs — Hard ~65%→~88%, Legacy ~5%→~28% (worldwide);
    the title stays a long shot on Legacy. Anchors in GAME-DESIGN §25 are
    untouched (overall still dominates; user chemistry cap unchanged). A new
    `balance.test.ts` Legacy case pins "hard but not impossible".

## v1.3 readiness (invariants the accounts/sync patch must not break)

55. **Invariants the accounts/sync patch (Supabase + login +
    guest→account migration + daily leaderboard) MUST preserve.** This is a big
    patch touching persistence and identity; the list below is the contract it
    is NOT allowed to violate. Each line is the failure it prevents.
    *(Shipped in v1.4 — login is email + 6-digit code, NOT Discord OAuth as first
    drafted here; all the invariants below were preserved.)*
    1. **Engine purity.** `src/engine` never imports React, storage, network,
       analytics, Supabase or OAuth — it stays pure/deterministic. ALL account,
       auth, sync and remote-fetch code lives in `store`/`lib`/UI only (same rule
       analytics already follows, #43). A Supabase import under `engine/` is a bug.
    2. **Determinism is `{seed, rngState}`.** A run replays identically only from
       its persisted `seed` + RNG cursor (#15). Sync must store BOTH **verbatim**
       — never re-roll, re-seed or "normalize" them server-side — or a synced run
       diverges on replay and the result no longer matches the leaderboard.
    3. **Shared daily seed stays client-derived.** `src/lib/daily.ts` derives the
       daily seed from the date so "same run for everyone" holds (#15, #50); the
       leaderboard only ever compares runs sharing the same date-seed. Don't move
       seed derivation server-side in any way that changes the derived value.
    4. **Store boundary.** `runStore` is the EPHEMERAL in-flight run (no-resume,
       #18/#30); `profileStore` is the DURABLE source of truth and the only thing
       to mirror to the cloud. Don't collapse the two or sync the run store.
    5. **`applyRunResults` is the single funnel.** It is called exactly once, by
       `finishRun`, to apply XP / wins / unlocks / counters / history / daily.
       Sync hooks AFTER it — observe the resulting state, never re-apply results
       on a second path — or counters double-count.
    6. **Persistence keys & versions are contracts.** Keys are
       `rocket-draft:{run,profile,settings}:v1`; schema versions are run **3** and
       profile **11**. The `:v1` is a STORAGE-KEY NAMESPACE, *not* the schema
       version (the version lives in the persist config). Any new persisted field
       needs a profile `version` bump + a `migrate()` that deep-merges defaults
       (the existing migrate already deep-merges `settings`/`flags`).
    7. **Full `ProfileState` is the migration payload.** Guest→account migration
       must carry the WHOLE durable profile, not a subset:
       `xp`, `runsCompleted`, `wins` (per difficulty: easy/normal/hard/legacy),
       lifetime counters (`playoffAppearances`, `podiums`, `swissWinsTotal`),
       `unlockedSpecials`, `achievements`, `runHistory` (capped at
       `HISTORY_LIMIT`), `dailyResults`, `settings` (setup memory:
       `lastDifficulty`/`lastShowOverall`/`lastMode`/`lastRegionLock`) and the
       onboarding `flags` (`seenHowToPlay`/`seenLegacyIntro`/`seenRegionalIntro`).
       Dropping a field silently resets that progress on first sign-in. (See the
       current `ProfileState` in `profileStore.ts` — now also includes `mmr`,
       `legacyUnlocked`, `challengesCompleted`, `records`, `gamesWon`,
       `goalsScored`.)
    8. **`balance.ts` stays the single source of tunables** — any new sync/daily
       cadence numbers go there, never inlined.
    9. **Copy in both `copy.en`/`copy.pt`** — all new auth/leaderboard strings
       are translated, per the v1.1.1 EN/PT contract (#41).
    10. **Data via `src/data/index.ts` with its integrity checks** — leaderboard
        lineup/special refs resolve through the existing data layer, not ad-hoc.
    11. **SSR-safety.** Persisted/account state is read only after `useMounted`,
        so the server render never reads localStorage or a client-only session.
    12. **Process discipline.** Commit per milestone (`vX.Y.Z`), and log the patch
        in `CHANGELOG.md` + record any deviation here in `DESIGN-DECISIONS.md`.

## v1.2.7 additions (info pages, PT translation, technical polish)

56. **Content-page copy lives in server-only `src/content/pages.{en,pt}.json`,
    NOT in the `copy.{en,pt}.ts` runtime dictionary.** This is a deliberate,
    documented deviation from the "every player-facing string goes in copy.ts"
    rule. `copy.ts` is imported by the client `useCopy()` layer, so it ships in
    the client bundle on every page; adding ~3k words of long-form page prose to
    it would bloat all JS. The content pages are server-rendered per locale, so
    their copy is JSON imported only by the server routes — out of the client
    bundle, still fully translated and shape-checked (`ContentPageCopy`). The
    hard rule still governs interactive UI chrome (which DOES go in `copy.ts`).

57. **i18n = toggle translates everything in place + dedicated `/pt/*` SEO URLs
    (NOT full app-wide locale routing).** Chosen over full `[locale]` routing,
    which would need middleware + URL/toggle sync + hydration reconciliation —
    real usability/regression risk on launch day, overlapping accounts/sync (#55).
    How it works (Paradigm A):
    - The EN/PT header toggle (`settingsStore.lang`) is the single source of truth
      and now translates the content pages + the home SEO block **in place**, just
      like the game UI — `LocaleContent` is mounted-gated to the URL's canonical
      locale, so SSR ships EN HTML at bare paths (crawlable) and PT HTML at `/pt/*`,
      while the toggle swaps either for the player. (Initial cut shipped the
      content pages as server-EN-only — they didn't follow the toggle; fixed after
      launch-day review.)
    - `/pt/*` URLs render PT in SSR (crawlable PT + hreflang) AND run `SyncLocale`
      to set the session to PT, so a visitor landing from search gets the whole
      UI — header, footer, game — in Portuguese. Bare/EN paths do NOT force EN
      (they respect a returning player's saved preference).
    - Home SEO links are locale-aware (`localePath`): a PT player's links point at
      the `/pt` URLs. The route map lives in `pageRoutes.ts` (no JSON imports) so
      the home bundle never pulls in content-page copy.
    - Content-page copy is JSON imported per-route (`pages.{en,pt}.json`), not in
      the global `useCopy` dict (#56), so prose doesn't bloat every page's JS.
    Full `/en` + `/pt` routing for the *whole* site (incl. the game) was offered
    and declined for now — marginal SEO upside on interactive pages, big refactor.

58. **Canonical host stays the bare apex `https://rocketdraft.app`.** Chosen
    because the whole codebase already declared it (metadataBase, sitemap, robots,
    OG, JSON-LD). Enforced by a host-conditioned 308 `www`→apex redirect in
    `next.config.ts` + (ops) setting apex as the Vercel primary domain so `www`/
    `http` 301 there too. Reverting to `www` would mean rewriting every derived
    signal for no gain.
    *(Enforcement superseded by #102. The apex is still canonical, but the
    `next.config.ts` redirect is long gone, and on Cloudflare a static export
    cannot redirect between hosts. `www` → apex is now a Cloudflare zone
    **Redirect Rule** (301, keeps the query string), and Vercel's primary-domain
    setting no longer applies.)*

59. **`/special-cards` is a curated, public, no-spoiler showcase — the in-game
    `???` locked-collection mystery is preserved.** The SEO audit suggested
    exposing locked cards publicly for indexable content; that would attack the
    collection's discovery mechanic. Instead the public page celebrates a curated
    set of legends using only card flavor/history that is already public RLCS
    fact, fully decoupled from a player's unlock progress (which stays in the
    logged-in collection). SEO benefit without spoiling gameplay.

60. **Deferred (not a regression): the home's full mobile-LCP fix.** The biggest
    mobile-LCP lever is stopping the home from importing the ~434 KB `@/data`
    barrel via `@/lib/daily` + `runStore`. That touches the **deterministic daily**
    (#15) and must be done carefully with `npm test`, so it is left as a focused
    follow-up rather than rushed in alongside the SEO pass. The safe wins were
    taken now: `counts.ts` (kills the direct barrel import for two integers) and
    dropping `fetchPriority="high"` on the decorative rank emblem.

## v1.3 (rewards, chemistry, legacy rebalance)

61. **Legacy is a chase, not a wall — winnable only by a great, chemistry-built
    draft.** Live feedback: a 2-hour stream produced zero Legacy titles even with
    good teams. Root analysis: the field was all-elite (`opponentTierWeights.elite`
    2.6) AND every org could repeat (#62), so every match read as a top-5 superteam.
    Fix is structural + tuning: org-unique fields, `opponentRatingShift` 1.2→0.6,
    elite weight 2.6→1.8 (a *mixed* iconic gauntlet), user `chemistryMaxBonus`
    2.6→2.9. Measured target: a ~95.5 chemistry draft wins ~8%; a 92.5 "good" team
    ~0%. Legacy stays strictly harder than Hard. The `balance.test.ts` Legacy band
    was deliberately rebased (playoffs is now reachable; the *title* is the gate)
    and a reachability assertion added — a future regression that re-walls Legacy
    fails the suite.

62. **One lineup per org in a tournament field.** A bracket is a set of distinct
    teams; facing "FURIA 24" and "FURIA 25" in one Swiss broke the fiction and
    stacked the strongest orgs against the player. `generateOpponents` now draws
    org-unique, with a fallback that only repeats an org when a small regional pool
    (e.g. SAM) genuinely can't fill the field otherwise. Applies to every
    difficulty. Does not touch the draft pool.

63. **Chemistry reachability via new SOURCES, not a higher field-wide cap.**
    Perfect chemistry was "near-impossible", and region-locked play (everyone same
    region/often same country) needed a sensible floor. Added a **same-region pair**
    link (weakest pairwise tier, below same-org — lifts a mixed-nationality roster
    out of Poor) and **coach/sub nationality** links (same country, region at half).
    Safe by construction: AI historical lineups already saturate `maxRaw` (≈100%),
    so new sources do NOT inflate the field — they only help the PLAYER reach the
    cap. Honours the project memory (reward chemistry via reachable scoring, never
    the field-wide bonus) and extends #49. On Hard/Legacy the user cap also rose
    (2.1→2.3 / 2.6→2.9), which is a pure player buff there since the AI cap is 0.

64. **Progression unlocks CONTENT — rank-gated rewards.** The rank ladder did
    nothing in practice. Now (`RANK_REWARDS`): special-card rarities unlock by rank
    (Unranked none → Diamond legendary), appearance chance ramps at the top
    (Champion 8 / GC 12 / SSL 16%), the Collection is locked until Bronze, and Hard
    unlocks at Silver. Implemented by folding the rank chance into the existing
    `specialChanceMult` and adding a rarity filter to `rollSpecial`, so the draft
    engine stays mostly unchanged and the **daily is exempt** (no rank gate — its
    scripted specials and RNG sequence are untouched). Bronze lowered 400→300 so a
    single run clears Unranked. Back-compat: anyone who already won Hard/Legacy
    keeps Hard access regardless of XP. Bronze–Diamond keep the familiar 5% chance,
    so the gate is felt as *unlocks*, not a nerf to existing players.

65. **Special cards are never identity-masked by difficulty — only the number and
    rarity hide.** v0.7 over-masked: on hidden-overall runs a special showed only a
    team-logo silhouette. That contradicted GAME-DESIGN §11/§14 ("specials still
    show, with `??` for the overall"). Now a special always shows photo + title +
    org/season + full buff in every mode; only the overall number and the rarity
    label hide on no-overall runs. Collection-locking (uncollected → `???`/`??`)
    stays orthogonal to difficulty — that's the unlock reward, not the hidden-run
    mask.

66. **Draft anti-frustration tilt is a global, difficulty-independent soft weight —
    and never touches the daily.** A long session of all-no-hope drafts is
    frustrating; `DRAFT.tierBias` (0.35) softly favors historically stronger
    lineups (elite ~1.35×, underdog ~0.9×) without removing weak teams. It does NOT
    read difficulty (the hard rule "difficulty never shapes the draft pool" holds —
    this is a flat feel tweak) and is mode-gated OFF for the daily so the
    globally-shared seed stays byte-identical (`weightedPick` with a ×1 weight is
    provably identical to the prior `pick`).

## v1.3.1 (live-feedback pass)

67. **Difficulty is tuned to felt team-strength targets, not abstract bands.** Live
    play set the goalposts: ~90 "good", ~92 "elite", ~95 "dream". Normal — a good
    team can win, an elite has strong odds. Hard — 90 can't win, 92 ~10%, 95
    comfortably. Legacy — 95 ~10%, 92 very rarely, 90 never. Achieved by retuning
    `opponentRatingShift` + `opponentTierWeights` per difficulty (measured with a
    fixed-team harness across totals). The Bo7 gauntlet is inherently steep — a
    3-overall gap is the difference between "almost never" and "~10%" — so Legacy's
    elite-team rate lands below the loose "2%" wish; that's accepted. Hard's true
    difficulty is drafting with overalls hidden, which a fixed-team test can't model.

68. **Region-locked play is normalised, not left easy.** A regional pool (SAM) tops
    out ~5 overall below worldwide, so the same difficulty was trivially easy. A
    flat `REGION_LOCK.opponentRatingBoost` (+3) is added to every region-locked
    opponent so the regional curve mirrors worldwide with adapted overalls: a
    SAM-best (~90) draft faces ~the same odds a worldwide dream (~95) does. Threaded
    via `buildLineupTeam(extraShift)` ← `generateOpponents` ← `initTournament`
    options ← the run's `regionLock`. A single flat boost is slightly harsher than
    worldwide on Normal/Hard and on-target on Legacy — acceptable for a focused
    regional challenge; one tunable.

69. **Perfect chemistry demands real org/lineup overlap; the bar must be FULL.**
    Reworking #49: Perfect now means a 100% bar (`raw ≥ maxRaw`, maxRaw 12→15), and
    shared-org (3) outranks same-country (2), so a country-only or country+staff
    stack caps at Good — Perfect needs same-org or same-lineup player pairs.
    Same-kind pairs MERGE into one readout line (a Brazil core is one "+6", not
    three "+2"s), and coach/sub state a named reason, not a vague "connection".
    Still safe vs the overall-dominant anchors (AI lineups still saturate; the
    rating reward stays percent-based).

70. **A drafted special wears the DRAFTED org on YOUR field — only the Collection
    shows its moment.** Amends #23: the moment still drives chemistry and the card
    art/title, but the on-field crest/season follow the lineup you drafted from (a
    yanxnz FURIA special pulled from a Rebel offer reads as a Rebel pickup). The
    Collection is unaffected because it resolves a special via its OWN base card id,
    so it still shows the historical moment. Implemented in `resolvePlayerCard` /
    `resolveCoach` (display uses the passed card, not the special's base).

## v1.3.2 (second live-feedback pass)

71. **The bottleneck is BUILDING a strong team, not the strong team's win rate.**
    Live insight: a dream team's ~10% Legacy win is fine, but dreams are rare to
    assemble, so run-level odds felt impossible. Two compounding fixes: (a) win
    rates raised (shifts Normal -1.3 / Hard -0.5 / Legacy -0.3), and (b) chemistry
    made easier to max so more drafts reach high totals. Both lift P(win a run)
    without making any single matchup trivial.

72. **Hard is NOT rank-gated.** The v1.3 Silver gate on Hard broke the flow in
    playtest (you want the real challenge available immediately). `RANK_REWARDS`
    keeps the `hardMode` field for structure but it is always true; only the
    Collection and special-card rarities remain rank-gated.

73. **Region-lock favours winnability over strict parity.** A regional (SAM) field
    tops out far below worldwide and its opponent range is compressed, so NO flat
    boost gives a strong SAM team worldwide-parity (~15% Legacy) without making a
    typical one unwinnable — measured: a SAM-95 wins 84-96% across boosts 0-2. So
    the boost (now +2, was +3) targets the TYPICAL team (a ~90 wins Legacy ~18%,
    not ~40%) and accepts that strong SAM drafts win comfortably. SAM is the more
    accessible, region-pride mode by design.

74. ~~Superseded by #87 (chemistry is now additive).~~
    **Chemistry: 3 same-country = Great, +1 org connection = Perfect** (refines
    #69). Country alone still can't reach Perfect (Great is its cap), but the
    threshold from there is a single real org link (org-loyalty, or a coach/sub who
    shares the org). Same-country STAFF is a deliberately soft bonus
    (`staffCountryBonus` 0.5) that can't complete a country stack on its own —
    only a real org connection does. maxRaw 11.

## v1.3.3 (Legacy difficulty retune)

75. **Legacy is the all-time wall again — only a worldwide-elite (~97) draft wins,
    and SAM mirrors that curve (per-difficulty region boost).** Supersedes the
    Legacy half of #71 and the Legacy part of #73. Live feedback: Legacy had become
    too easy (an overall-97 draft won ~53%). Re-tuned on **real-team sims** (teams
    built from actual cards, so situational stats — not just overall — match the
    game): `legacy.opponentRatingShift` 0 → 2.3 puts an overall-97 worldwide draft
    at ~15%, the best-ever 99 at ~46%, a 95 at low single digits, a 92 ≈ 0.
    For SAM, `REGION_LOCK.opponentRatingBoost` became per-difficulty (was one flat
    +2): **legacy 2 → 2.3**. **Anchor choice (by direction, revised after playtest):**
    the first v1.3.3 draft anchored the theoretical SAM ceiling (~95) at 15%, but
    live SAM play showed real drafts land in the 80s — the pool is weak and random,
    so overall 92 is already a rare-good result and 95+ is essentially never built.
    Anchoring at 95 made the title near-impossible in practice. So we **anchor the
    best REALISTICALLY-ACHIEVABLE SAM team (overall ~92) at ~15%** instead. The
    engine's effective SAM opponent shift = `legacy.opponentRatingShift` (2.3) + this
    boost = **+4.6**; real-team sims then give a typical ~90 team ~2%, a 92 ~15% (the
    anchor), and the rare 95/97 unicorns a lot (once-in-a-lifetime SAM drafts —
    acceptable since they almost never occur). The weak SAM pool + larger shift nets
    to a field ~90-94, below the worldwide ~97 field — matching the lower SAM
    achievable ceiling, and mirroring worldwide where the best achievable ~97 also
    wins ~15%. easy/normal/hard keep +2 — Hard SAM stays easy at the top this pass.
    **v1.3.4 ease (by direction):** the worldwide ELITE end was a touch too punishing
    (a 97 dream won only ~15%), so `opponentRatingShift` dropped 2.3 → 1.65 — a 97 now
    wins ~25%, the all-time 99 ~60%, base unchanged. To keep SAM exactly where it was
    tuned, the SAM boost rose 2.3 → 2.95 (effective SAM shift pinned at +4.6). One knob
    moves the whole worldwide curve, so 97→30% would drag the 99 to ~65% and lift the
    base; ~25% is the agreed sweet spot between "a real elite shot" and "still brutal".

76. **The draft anti-frustration tilt weights by roster OVERALL, not historical
    strength.** The v1.3 tilt softly favoured "historically stronger" lineups
    via `historicalStrength`. That tier tracks roster overall worldwide (elite teams
    ARE high-overall: elite 93.2 / strong 88.5 / solid 84.3 / underdog 77.5) but is
    miscalibrated in the compressed SAM pool — there "strong" teams averaged LOWER
    overall (81.9) than "solid" ones (83.9) and there is no elite tier, so the tilt
    barely moved SAM offers (good-team ≥84 share 15.5% uniform → 16.3% tilted) and
    sometimes favoured the worse team. Fix: weight by the lineup's roster overall,
    normalised within the draw pool, so it self-adapts to any pool. Worldwide is
    preserved (mean offered overall +0.64 → +0.60, near-identical). Region-locked
    pools (SAM) use a firmer `regionTierBias` (0.6 vs 0.35) because that pool is
    bottom-heavy and needs more push: SAM good-team share 15.5% → ~19%, weak (≤78)
    36.6% → ~27%. Never filters the pool (weak rosters still appear); daily stays
    byte-identical (tilt off there).

77. ~~Superseded by #87 (chemistry is now additive).~~
    **Chemistry rewards SHARED CAREER history, not just the drafted card.** Two
    players who once shared a lineup (ex-teammates) or an org link even when their
    drafted cards are from different teams — built from each player's full career
    set (all their cards' orgs/lineups). Placed in the strongest-wins ladder:
    drafted lineup (4) > drafted org (3) > **career lineup (3)** > country (3) >
    **career org (2)** > region (1.5). Deliberately NOT additive — a same-country
    stack still tops out at Great (#74 invariant preserved), because career links
    don't stack on the country link; they replace the weak region/no-link for MIXED
    rosters of veterans who crossed paths. AI is unaffected (single real rosters
    already link by drafted lineup).

78. **The sub is squad DEPTH that scales with quality, and can be special.** The
    sub was the weakest slot — a flat +1 consistency / +1 experience plus a small
    overall bump. Now the depth bonus scales with the sub's overall (a strong or
    special sub is a real bench; a token one barely registers), giving the slot a
    reason to draft well. Subs can also roll specials now (specials belong to the
    person, so e.g. a Turbopolsa sub can appear as one of his Worlds-MVP cards).
    Still bounded so the sub never rivals a starter — it's depth, not a 4th player.

## v1.4 (Legacy ease, MMR, challenges, ops)

79. **Legacy eased toward ~5% total win rate — WW AND SAM, reversing the #75 SAM
    pin.** PostHog showed Legacy's live total win rate at ~2-4%; Miguel wants ~5%
    in both the worldwide and the region-locked (SAM) pools. Calibrated with a
    FAITHFUL blended sim — real drafted teams (`buildUserTeam` over every lineup)
    run through full tournaments — whose baseline reproduced the live ~2.6% WW /
    ~1.9% SAM, so the model is trustworthy. Change: `legacy.opponentRatingShift`
    1.65 → 1.35 (a flat per-opponent shift, added after compression, so it widens
    the gap most at the top where it's thinnest — a 97 dream ~25% → ~29%, a 92 stays
    near zero) and `REGION_LOCK.opponentRatingBoost.legacy` 2.95 → 2.05 so the SAM
    effective shift falls 4.60 → 3.40. **This deliberately reverses #75**, which had
    PINNED SAM at +4.6 so WW eases wouldn't touch it; v1.4's goal is the opposite —
    ease SAM too. The ease is intentionally LIGHT (Miguel's directive — Legacy has
    been retuned many times): in-sim blended only reaches ~3% because the sim
    weights weak historical teams a real drafter would never commit to, so live
    should land higher (~4-5%); the plan is to re-read PostHog after deploy and nudge
    again if short, rather than over-buff the elite now. `balance.test.ts` Legacy
    anchors still hold (good ~0%, strong ~2%, dream ~29% < the 40% ceiling). Hard was
    left untouched — it has its own rate. Levers deliberately NOT moved:
    `seriesFormRange` (global upset engine, guarded by the §25 match anchors) and
    `superteamSlope`/`Pivot` (reshape the whole hierarchy).

80. ~~Superseded by #82 (win-only rework).~~ Original rationale kept for history:
    **MMR — a cosmetic skill rating parallel to XP.** Starts at 200, rises a small
    capped amount per finished run (placement base × per-difficulty multiplier, +1
    region-locked), never spent or lost (cloud merge = MAX). Tuned ~50× slower than
    XP so it reads as skill, not playtime; surfaces on the profile card and as a
    leaderboard category (it replaced the Total-XP board). NOT a gameplay input —
    lives entirely in the profile store + `balance.ts` (`MMR`/`mmrForResult`), engine
    untouched. **No rank/achievement reset for the v1.4 patch** (would frustrate
    veterans): instead, MMR is BACKFILLED for pre-MMR profiles from their title
    history (`mmrBackfillFloor`) so a Supersonic Legend doesn't land on the board at
    200, and the new achievement set's already-satisfied counters are SILENTLY
    pre-marked on migrate (no toast/XP) so the swap doesn't spam veterans.

81. **Challenge mode is rank-gated at Bronze, alongside the Collection.** The whole
    mode (home card + the `/challenges` route) is locked while Unranked, mirroring
    the Collection's Bronze gate — a new player has a clean menu and unlocks both at
    once after their first run or two.

## v1.4 staging-review adjustments (2026-06-21)

82. **MMR reworked to a flat, win-only economy (revises #80; re-tuned v1.4.4 — see #101).**
    Playtesting showed the placement-curve MMR over-rewarded — a fresh account with mediocre
    results drifted to ~1200 and elites blew past 1500. New rule: MMR moves **only on a title**,
    by a flat table — Easy **+1**, Normal **+2**, Hard **+5**, Legacy grand finalist **+4**,
    Legacy title **+9** (v1.4.4 values; originally Easy/Normal +1, Hard +3, finalist +5);
    every other outcome **0** (no placement curve, no per-Swiss-win,
    no difficulty multiplier, no regional bonus). Start stays 1000; gains are linear and
    tiny, so climbing well past 1600 is a deliberate grind. **Retroactive backfill is
    capped at 1600** (`MMR.backfillCap`) via a saturating curve of title history
    (`MMR.backfillScale`, K=120): the best current players land *near* 1600, a title-less
    account stays at start — Miguel's brief ("good players near 1600, above is a grind").
    Daily titles earn MMR (a real tournament); Challenge mode never reaches the MMR path.
    Profile **v10 → v11** HARD-RESETS mmr to the new value (a one-time correction of the
    inflated old values, not a `Math.max` floor). The Legacy grand-finalist (+5) can't be
    reconstructed in backfill from aggregate counts (no per-difficulty runner-up counter)
    — an accepted minor undercount.

83. **Legacy unlock decoupled from Daily/Challenge wins (`legacyUnlocked` latch).** Miguel:
    a Daily/Challenge Hard win should still count as a **title** (achievements, leaderboard,
    MMR) but must NOT open Legacy. Rather than stop counting those wins (which would also
    drop them from titles), a dedicated `legacyUnlocked` boolean is set ONLY by a
    Classic/Quick Hard (or Legacy) championship; `selectLegacyUnlocked` reads it. Migrate
    seeds it `true` for anyone with an existing Hard/Legacy title so no one loses access;
    it's in the durable sync slice (OR-merged) so it propagates across devices.

84. **Challenges: all Bo7, rerolls scale with difficulty, 20 challenges across every rank.**
    Every series is Best-of-7 (schema `bestOf: z.literal(7)`). Rerolls were a flat 8 →
    now `CHALLENGE.rerollsByDifficulty` (easy 8 / normal 5 / hard 3 / legacy 0): the easy
    tiers stay forgiving, the brutal ones make every pick count (0-reroll can't soft-lock —
    a dead offer still grants a free reroll). The set grew 10 → 20, with `rankRequired`
    spread so **every rank Bronze→SSL unlocks new content** (gradual release; `tier`/rarity
    is now visual + difficulty-band only, independent of the rank gate). XP retuned into
    per-rarity bands (Common 80–110 → Legend 440–560): rewarding without trivialising the
    rank climb. Every seed is **sim-validated into a band** by `challenges.test.ts`, which
    now asserts BOTH a floor (legend ≥0.15 / others ≥0.30) and a **ceiling (≤0.85)** so no
    fixed seed is a walkover. The sim is deterministic (fixed seeds), so the bands are
    stable; `sim.opponentShift` is the per-challenge tuning knob.

85. **Rank-image lock messages.** Rank-locks show the unlocking rank's badge (reusing
    `RankBadge`): locked Challenge cards and the Collection's per-rarity locks. (The home
    Collection/Challenges tiles were tried with a Bronze badge but reverted to the original
    padlock glyph — Miguel preferred the lock there.)

86. **Special-card rarity ladder retune + secret Creator from Bronze.** Each rank
    Bronze→Platinum unlocks ONE visible rarity (rare→epic→mythic→**legendary at Platinum**,
    moved down from Diamond so Platinum isn't a dead rank); the per-run appearance chance now
    **ramps from Diamond** (4% Bronze–Platinum → 6/9/12/16% Diamond→SSL), not from Champion.
    The secret **Creator** card (the dev easter egg) is eligible from **Bronze** but never
    advertised (the Collection's rarity grid omits the `creator` tier), and its boost rose
    **+5 → +7** (schema cap raised to 7) so the low-overall (71) card is worth slotting — it
    stays rare and un-buildable-around, so it doesn't move competitive balance. The per-rarity
    ABSOLUTE rates (`SPECIALS.rarityChance`, the v1.4 kronovi fix) are fully honoured at every
    rank — the rank only gates which rarities are eligible and scales all rates by a mult.

87. **Chemistry reworked from STRONGEST-LINK to ADDITIVE (reverses #74/#77's "strongest link
    only").** Miguel: "the player weighs ALL factors when building for chemistry, so all
    factors should count." Per pair, raw = CONNECTION (same lineup > ex-teammates > shared
    org) + HERITAGE (country > region) — two independent axes summed, so a same-country pair
    who also shared an org now scores both (the old model masked the org behind the country —
    the reported "shared-org chemistry sometimes doesn't work"). WITHIN an axis only the
    strongest form counts, because the alternatives describe the SAME relationship (ex-
    teammates already implies a shared lineup/org); stacking them would double-count it and
    explode the bar. Recalibrated `maxRaw` 11→10 + rescaled weights so the invariants HOLD:
    3-same-country = Great (not Perfect), a real connection completes to Perfect, random =
    Poor, mixed-region = Good. **Sim-neutral:** AI lineups still saturate to 100% and
    Hard/Legacy weight AI chemistry at 0, so the field isn't inflated (verified).

88. **Rank-up ceremony fires on a challenge clear.** The full-screen rank-up celebration was
    only wired into the tournament results, so a challenge whose XP reward crossed a rank
    ranked the player up silently. The `ChallengeScreen` now fires the same ceremony, using
    the XP captured the instant before the reward (`ChallengeRunState.xpBefore`) so it's
    robust to re-renders and the one-and-done reward path.

89. **Difficulty is tuned on a REALISTIC, deterministic draft sim — by win-rate-vs-final-
    overall, not a hardcoded team (#79.1).** Miguel: "real play, with real people, is far
    more complex than a preset overall." The old `balance.test.ts` anchors fed the sim fixed
    92.5/95.5/97.5 team objects — which don't reflect what a draft produces (chemistry,
    specials, the players you actually get) and were flaky on thin margins. Replaced by
    `difficulty.sim.test.ts`: a competent player DRAFTS via the real engine (synergy-aware, so
    chemistry is built like a person), RESETS until satisfied (real reset rate ≈ 40 drafts per
    kept team — modelled as best-of-N), and we measure the TITLE rate by the team's FINAL
    displayed overall. It is fully deterministic (fixed seeds → identical every run), so it
    doubles as the tuning tool (prints the curve) and never flakes.
    **Legacy retune off that curve:** the #79 ease (shift 1.65 → 1.35) overshot — a worldwide
    98+ pinnacle was winning ~47%. Target curve (Miguel): a ~92 team ≈ 0% (non-elite almost
    never wins) but the very best team a player can build (98+) has a real, satisfying ~40%
    shot (avoid "can never win" frustration). Tuned `legacy.opponentRatingShift` 1.35 → 1.70
    → **1.2** so the whole elite tier climbs — worldwide 96-97 ≈ 15%, a 98+ pinnacle ≈ 49%,
    a ~92 team ≈ 0%. SAM is on its OWN lower, flatter scale (weaker pool, ~93 ceiling, very
    high chemistry), tuned via `REGION_LOCK.opponentRatingBoost.legacy` 2.05 → 1.0 → **1.5**
    (its ~92-93 ceiling ≈ 34%, never impossible) — this boost moves IN LOCKSTEP with the WW
    shift so the SAM curve stays put (effective SAM shift = 1.2 + 1.5 = 2.70) when the WW
    shift is lowered to lift the worldwide elite tier. Live PostHog Legacy win rate
    (~25-30%) is inflated by the heavy reset behaviour + low volume + self-selection, so it is
    NOT the tuning target — the curve is. Supersedes #79's specific shift/boost values.

## v1.4 international Majors & content-creator cards (2026-06-22)

90. **Three distinct "special-person" rarities, by direction.** `creator` (rose/violet) is
    liberatoRL ONLY — the one secret dev card. `wings` (orange) is the Wings E-Sports easter egg
    (repi + ninja23509). `community` (emerald/teal) is for content creators who help spread the
    game (gian, jato). `creator`/`wings` are easter-egg (secret in the collection, rareSpawn-only);
    `community` is a normal-draw rarity at the **rare tier** (`rarityChance` 0.045, Bronze+).
    Collection sort order (direction): legendary → mythic → epic → rare → content-creator → Wings
    → Creator. Because gian/jato are coaches in the base, the content-creator cards ship as
    **coach** specials. **firewall154 is DEFERRED** — he exists only as a SUB and the special
    loader anchors `baseCardId` to player/coach cards only; per direction it waits until the SAM
    base expansion gives him a player/coach card (cf. Turbopolsa, who is both player and sub).

91. **Easter-egg rarities (`creator` + `wings`) are rareSpawn-EXCLUSIVE.** The Wings line carries
    three secret cards: the Creator (liberatoRL, centered) plus Wings cards for repi + ninja23509
    (+4 to team overall and every stat, overall = base). They surface only when the Wings line is
    drawn, via the rareSpawn path that guarantees a person's special there. `rollSpecial` excludes
    BOTH `creator` and `wings` from normal rolls, so a person who owns OTHER cards (repi) can't
    surface a Wings card off the Wings line. LiberatoRL is pinned to the middle player slot so the
    Creator is always centered when the easter egg appears.

92. **Imageless specials show the drafted team's org logo.** A special with no assigned art now
    renders the ORG CREST (not stylized initials): the **drafted lineup's** crest in-game (a
    special's displayed org follows the card you drafted, not its historical moment — #v1.3.1),
    and the **base card's** crest in the Collection (resolved via `resolveSpecial(baseCardId)`).
    So a Wings card on your field shows whatever crest you drafted it under, but the Collection
    shows the Wings crest. `GameCard` `SpecialArt`.

93. **Coach situational boost ×1.5 → ×2.0 (v1.4).** Coaches add a small per-attribute boost to
    their `bonusType`, which feeds the in-match situational modifiers (clutch in deciders,
    experience in playoffs, etc.). Bumped to make coaches — base and special — pull more weight,
    WITHOUT touching the OVERALL contribution (`TEAM_RATING.coach`) that anchors the Legacy
    difficulty curve (#89). Coach specials are NOT separately rated: they roll on the same
    per-rarity table and rank gates as player specials (`rollSpecial`), keyed by their own
    coach-special catalogue.

## v1.4 "World Stage" final pass (2026-06-22)

94. **Legacy nudged ~1-2% harder; WW and SAM hardened INDEPENDENTLY (not lockstep).**
    Miguel wanted Legacy "a touch harder, sem exagero." Worldwide `opponentRatingShift`
    1.2 → 1.3: on the realistic sim the 98+ pinnacle tightens ~49% → ~42% while the 96-97
    elite tier holds ~15% (a ~92 team still ≈ 0%; all bands pass). The effect concentrates
    at the very top — pushing further risks the "never win" frustration #79.1/#89 fixed, so
    +0.1 is the ceiling. SAM was hardened SEPARATELY this pass: the +6 regional teams (#95)
    reshaped the SAM pool on their own, and `REGION_LOCK.opponentRatingBoost.legacy` 1.5 →
    1.65 makes SAM ~1% harder overall (88-91 tighter; ~92-93 ceiling ~36%, a real shot).
    This INTENTIONALLY breaks the old "SAM moves in lockstep so its curve stays put" rule
    (#79.1) — this time both scales were meant to toughen. Validated on
    `difficulty.sim.test.ts`; all 20 challenges stayed in band (no re-seed). `balance.ts`.

95. **6 more SAM-only teams + 2 rare specials (by direction).** Black Dragons / Cadê Meu
    Boost / NoX Gaming (S1 · 2016) and BS+Competition / Bigodes / Plot Twist (2026) join the
    regional pool (`sam-only, legacy`). 8 new people; the rest reuse existing SAM ids. The
    `sosa` name collided with an existing CA/APAC person (Virtus.pro 2025) — by Miguel's
    direction they are the SAME person, so the card reuses that record (no disambiguation,
    so the card reads CA/APAC). Two new rare player specials: royales "NRG beater" (87, base
    Plot Twist 2026) and freedom "OG Brazil Goat" (89, base Black Dragons 2016). `teams.md`,
    `build-dataset.mjs`, `specialCards.json`.

96. **Collection defaults to the official catalogue; special-person cards appear only once
    owned.** The creator/wings/community rarities are tied to a PERSON, not a competitive
    achievement, so they no longer show as locked silhouettes nor count toward the album
    total — they surface (and add to the total) only when unlocked. So the denominator reads
    the official count (88) until the player earns a special-person card. New
    `isSpecialPersonRarity` engine helper; the view derives one `collectibleCards` set that
    every total reads from. `engine/cards.ts`, `CollectionView`.

97. **Core Web Vitals + Vercel build hardening (no design change; recorded for the why).**
    (a) The mobile **CLS 0.44** hard-fail was reserved-then-injected layout: mount-gated
    blocks (rank/XP, the daily card) with no reserved height shoved the page down on
    hydration. Fixed by reserving height and mount-gating the date-derived daily text — which
    also killed a **React #418** hydration mismatch (the STATIC home was baking the build
    day's daily, then the client rewrote it). The hero (LCP) moved OUT of the `rise-in`
    opacity-0 island so it paints in the SSR HTML. (b) Fonts are **self-hosted** (the `geist`
    package + committed Rajdhani woff2 via `next/font/local`) to remove the build-time Google
    Fonts fetch — the most likely cause of the **45-min Vercel build timeout** (the build is
    ~45s locally, so the timeout is an environment hang, not slow compute; a stalled
    `fonts.googleapis.com` request fits). The home `@/data` de-barrel (INP / −146 KiB) stays
    a deferred follow-up (#60). `HomeMenu.tsx`, `layout.tsx`, `tsconfig.json`.

98. **Legacy SAM hardened at the top (v1.4.2).** The +6-SAM-teams pass (#95) had an
    unintended side effect: the new teams (kv1 88, drufinho 87, …) + chemistry/specials
    raised the ACHIEVABLE SAM draft ceiling well above 93, and the flat opponent boost
    (1.65) barely reaches that high — so the top was far too easy (playtest: champion with
    a 93 AND a 95 roster back to back; sim: 92-93 ≈ 36%, the new 94+ pinnacle ≈ 61%).
    `REGION_LOCK.opponentRatingBoost.legacy` 1.65 → **2.8** (effective 2.95 → 4.10): now
    92-93 ≈ 22% (a 93 wins ~1-in-5), 94+ pinnacle ≈ 47% (rewarding, mirroring the WW 98+
    ≈ 42%), blended ≈ 18%. WW Legacy untouched. The earlier worry that the flat boost was
    "ceiling-insensitive" (#94) was a too-small (+0.15) test; a real bump (+1.15) moves the
    top properly. `difficulty.sim.test.ts` SAM band retuned to (0.15, 0.35) with a 94+ < 0.6
    guard. `balance.ts`.

99. **Legacy SAM re-anchored to its ~95 ceiling (v1.4.3).** Player feedback: SAM Legacy was
    too easy — you could reach/win the grand final with "not so strong" teams. The key fact
    Miguel gave: the strongest SAM roster ever built is **~95** (the real achievable ceiling),
    and the curve up to #98 had been tuned/measured by **title rate alone**. A title rate stays
    modest even when a weak team makes the final and *loses*, so it hid the real problem — at
    boost 2.8 a 90-91 team REACHED the grand final in **32%** of runs and a 92-93 in **68%**.
    Diagnosed by extending `difficulty.sim.test.ts` to log the reach-the-grand-final % next to
    the title %. `REGION_LOCK.opponentRatingBoost.legacy` 2.8 → **4.0** (effective 4.10 → 5.30):
    now 90-91 ≈ 3% title / 14% final, 92-93 ≈ 13% / 48%, the 94-95 ceiling ≈ 32% / 87%, blended
    ≈ 10% / 34%. Non-elite is walled out, the best-possible team keeps a real shot, never
    impossible. Target picked with Miguel from a measured boost sweep (3.6 / 4.0 / 4.4) — 4.0 =
    "wall the weak, keep the top rewarding". WW Legacy untouched; the flat SAM curve means this
    also hardens the middle. `balance.ts`, `difficulty.sim.test.ts`.

100. **Challenge specials collect win-or-loss, like a normal run (v1.4.3, bugfix).** The
     Challenge flow only persisted the challenge's *reward* special, so specials you drafted and
     fielded in a challenge never entered the Collection (player-reported). Decision: collect the
     fielded specials whenever the challenge is PLAYED — win or loss — exactly as a normal run
     does at completion (`compileResults` → `applyRunResults`), not gated on clearing it. Drafting
     and fielding a card is the unlock event; clearing only governs the *reward* (XP + reward
     card), which stays one-and-done. Implemented as a standalone `profileStore.collectSpecials`
     called from `runStore.playChallenge`. See CHANGELOG [1.4.3] "Fixed".

101. **MMR per-title award re-tuned (v1.4.4, refines #82).** Miguel's call: the v1.4 table
     (Easy/Normal +1, Hard +3, Legacy finalist +5, Legacy title +9) under-sold a Hard title
     and let the Legacy *runner-up* out-earn it. New table — Easy **+1**, Normal **+2**, Hard
     **+5**, Legacy finalist **+4**, Legacy title **+9** — makes Hard read as real prestige and
     ranks the Legacy grand-finalist just *below* a Hard title (a final you lost is worth less
     than a tier you conquered). Win-only economy and the saturating backfill are unchanged
     (#82). **Forward-looking only:** `mmrRawGain` uses the new table for live gains; existing
     profiles already backfilled at profile-v11 are NOT recomputed (no version bump — MMR is
     cosmetic and "never lost / cloud-merge max", so a one-time re-base wasn't worth resetting
     everyone). `balance.ts` `MMR.award`.

## Static relaunch (Cloudflare) + request/performance diet (unreleased, 2026-10-03)

102. **Hosting is Cloudflare Workers Static Assets: a pure static export with no
     Worker script.** Production on Vercel Hobby was disabled (HTTP 402) after it
     passed 3M requests in a month against the 1M cap. The app has no server code,
     so `next build` now writes a plain static site (`output: "export"` → `out/`).
     `wrangler.jsonc` deploys it as assets only. On Cloudflare, static-asset requests
     are free and not metered; only Worker-script invocations count (100k/day on the
     free plan, then Error 1027).
     - **Hard rule:** no Worker script, ever. `wrangler.jsonc` has no `main` and no
       `run_worker_first`.
     - **Nothing that needs a server may be added:** route handlers that read the
       request, `rewrites`/`redirects`/`headers()` in `next.config.ts`,
       middleware/proxy, Server Actions, ISR, dynamic routes without
       `generateStaticParams`.
     - **Where things live now:** cache and security headers in `public/_headers`;
       404 handling and trailing slashes in `wrangler.jsonc`
       (`not_found_handling: "404-page"`, `html_handling: "auto-trailing-slash"`);
       `www` → apex in a Cloudflare zone **Redirect Rule**, which supersedes #58's
       Vercel enforcement.
     - **Trade-offs accepted:**
       - no deploy-skew protection;
       - 307 (not 308) for `/x/` → `/x`;
       - `NEXT_PUBLIC_*` must be present at build time;
       - a Windows build needs the `postexport` segment-folder flatten (a no-op on
         Linux).
     - `workers_dev` and `preview_urls` are off, so the only public origin is the apex.
       The cutover runbook is `docs/DEPLOY-CLOUDFLARE.md`.
     - **Rejected alternatives** (STATUS had listed both as the next levers):
       - Cloudflare in front of Vercel. Cloudflare doesn't cache HTML/JSON by
         default, so pages, RSC payloads and the first request for every asset would
         still reach Vercel. Vercel also discourages reverse proxies.
       - Vercel Pro ($20/mo). It restores the site with no code change, but it isn't
         free, and a fan game with no revenue doesn't need it.

103. **Internal links prefetch only on intent (`AppLink`).** Next 16 prefetches every
     link that enters the viewport. In the static export that cost 5 requests per
     link (a HEAD + 4 segment `.txt` files) plus route JS, 41–68% of our own-host
     requests.
     - `AppLink` starts with `prefetch={false}` and switches a link to Next's normal
       prefetch on the first real mouse hover (`pointerType === "mouse"`) or keyboard
       focus (`:focus-visible`). It stays switched for that link instance.
     - Touch input never counts as intent, so a tap can't start a prefetch that races
       the navigation. **Trade-off:** touch devices fetch the route payload (one small
       `.txt`) and its JS on tap, so navigation is slightly less instant on phones.
     - An explicit `prefetch` prop from the caller always wins.
     - ESLint forbids importing `next/link` outside `AppLink.tsx`.

104. **`experimental.inlineCss` removed (reverses the [1.1.7] PageSpeed change), by
     measurement.** Inlining made sense when the CSS was ~18 KB. At 149 KB raw (17.4 KB
     br) it was copied into every HTML page *and* every RSC `.txt` payload:
     - home HTML: 488.6 → 42.2 KB raw;
     - `/play` navigation payload: 306.3 → 11.8 KB;
     - `out/`: 80 → 35.7 MB.

     **Cost:** a first visit now waits on a render-blocking stylesheet (cached as
     immutable afterwards). [1.1.7] credited inlining with mobile LCP 3.5 s → 1.4 s,
     although that measurement predates the CWV fixes in #97. **Revert is one line**
     (`experimental: { inlineCss: true }` in `next.config.ts`). Revert only if
     PageSpeed FCP/LCP regresses measurably after cutover, and accept that the
     payloads grow back.

105. **Pre-generated, content-hashed WebP plus an asset manifest instead of a runtime
     image optimizer.** A static host has no `/_next/image`.
     - `scripts/build-images.mjs` runs in `prebuild` and writes WebP variants under
       `public/img/**` (org logos 96/264 px, specials 256/512 px, ranks in a 224 px
       box) plus `src/generated/asset-manifest.json`. Because the names are
       content-hashed, `/img/*` is cached as immutable for a year.
     - The manifest is also the existence check. `src/lib/assets.ts` returns `null`
       for a missing asset, so the UI renders its fallback with **no request**. That
       ended the guaranteed 404s.
     - The drop-in convention is unchanged: Miguel still drops PNGs into `public/…`. A
       dropped PNG reaches production only on the next `npm run build`.
     - **Dev keeps the raw PNGs** (`unoptimized`, helpers treat every asset as present)
       so photo curation shows up on refresh.
     - The raw PNGs are still deployed, so old shared URLs keep working, and `/flags`
       is still served as raw PNG.

106. **No runtime zod: the dataset is validated at build/CI time, not on page load.**
     zod plus the schemas were 66 KB gz and ~60–80 ms of main-thread work on every
     page, only to re-check JSON that never changes between builds.
     - `src/data/index.ts` now serves typed casts.
     - `src/data/validate.ts` (schemas, duplicate ids, referential integrity, ranks)
       runs in `npm test`, `npm run validate:data` and `prebuild`, so a bad dataset
       still fails `npm run build`.
     - `integrity.test.ts` checks that the runtime data deep-equals the zod output and
       that no runtime file imports zod.
     - This refines #55.10: data still flows only through `src/data/index.ts`, and its
       integrity checks now run before the build instead of in the browser.
     - The deploy build must therefore be `npm run build` (devDependencies installed),
       never a bare `next build`.

107. **The persist contract is frozen by a test (#55.6).**
     `src/store/persistContract.test.ts` pins every persisted store's key and version
     (`settings` unversioned, `profile` 11, `run` 3, `career` 3).
     - It requires a `migrate` for every versioned store and forbids `skipHydration`
       and unknown `rocket-draft:*` keys.
     - It pins the `partialize` shapes and replays the profile migrate from every
       older version.
     - Changing a key or version is now a deliberate act: update the test's `CONTRACT`
       in the same change and write an additive `migrate`. Players' saves are never
       reset.
     - The persist-contract test runs in `prebuild` (`npm run test:contract`), so both
       release paths (Workers Builds and `npm run deploy`) are gated on it.

108. **`lite-fx` is automatic only, and capable devices never get it.**
     `SettingsEffects.tsx` adds `html.lite-fx` when `navigator.deviceMemory ≤ 2`
     (`LITE_FX_MAX_DEVICE_MEMORY_GB`) or the OS asks for reduced motion.
     - **No new setting.** It reuses the "still" look that Settings → Reduce motion
       already has (both classes share the CSS block): no backdrop blur on big
       surfaces, opaque fallbacks, decorative loops stopped.
     - **Threshold:** `deviceMemory` is Chromium-only and bucketed, so ≤ 2 means phones
       with roughly 3 GB or less. The diagnosis floated ≤ 4; ≤ 2 keeps mid-range
       phones on the full look.
     - The constant lives in `SettingsEffects.tsx`, not `balance.ts`, because it is a
       rendering heuristic, not a gameplay tunable.
     - The class is added after hydration, so `<html>` never has a className mismatch.

109. **Third-party SDKs load lazily; PostHog feature flags/remote config and
     `$pageleave` are off.**
     - posthog-js (~75 KB gz) loads after `load` + idle, and @supabase/supabase-js
       (~61 KB gz) loads only for a stored session, a sign-in or the leaderboards.
       Neither is needed to render a page.
     - Events fired before PostHog is ready are queued with their original timestamps
       and replayed.
     - `advanced_disable_flags: true`: the code uses no flags, and it removes
       `config.js`, `/flags` and the 5-minute polling. A side effect is that features
       toggled in PostHog's project settings (heatmaps etc.) can no longer switch on
       remotely.
     - `capture_pageleave: false`: no insight in `docs/ANALYTICS.md` uses it.
     - **Accepted cost:** a metrics discontinuity at the cutover. Very early bounces
       are no longer counted, there is no `$pageleave`, and UTM properties can be
       missed if the visitor navigates before the SDK starts. Pre/post numbers aren't
       directly comparable (CHANGELOG "Unreleased — Static relaunch").

---

> **Road to Worlds (career mode) keeps its OWN decisions log** —
> [`ROAD-TO-WORLDS-DECISIONS.md`](ROAD-TO-WORLDS-DECISIONS.md). This file is
> the DRAFT game's decisions only; the two modes are documented separately so
> their rationale never tangles. (Design spec: `ROAD-TO-WORLDS-DESIGN.md`;
> status: `ROAD-TO-WORLDS-STATUS.md`.) Decision #74/#77/#87 above concern the
> DRAFT chemistry model's use of a card's real *career history* — unrelated to
> the career mode.

## v2.0 "Season 1" (unreleased, 2026-10-16 →)

110. **Profile persist v12 = the Season 1 hard reset, with the pre-season archived in
     the save.** The persist contract changes once in v2.0. The migrate snapshots the
     v11 profile's `xp`, `mmr`, rank, runs, titles and challenges cleared into
     `legacy.preseason` BEFORE resetting `xp → 0`, `mmr → SEASON_RATING.start`,
     `challengesCompleted → {}` and opening a fresh `season` block; collection,
     achievements, lifetime counters, run history and records are untouched;
     `lifetime.xp` keeps the cumulative total. The SAME normalisation runs inside
     `mergeProfiles` on both inputs, so a cloud row written by an older build (no
     `season`) is archived + reset instead of re-inflating a Season 1 profile. Why in
     the save and not only in the DB: guests (localStorage only) get their legacy
     rewards too, and a signed-in player sees the recap immediately, before the sync
     lands. The cloud adds what only the server knows (`preseason_position`, grants).
     The `xp` / `mmr` cloud COLUMNS are frozen (never written by the v2.0 client, DB
     trigger refuses them) and are the pre-season Hall of Fame.
111. **Season Rating replaces the title-only MMR for live play.** v1.4's MMR only moved on
     titles, which made the board a "who played the most" count. Season Rating moves on
     every finished run by placement × difficulty (`SEASON_RATING.delta`), with small
     NEGATIVE deltas on Swiss exits (floor 0) so volume alone does not climb, and the
     first 5 runs of a season protected (soft landing after the reset). The profile
     field keeps the name `mmr` so every reader (results readout, leaderboard push)
     stays unchanged. Merge rule: rating can go DOWN, so a plain MAX would resurrect a
     loss from another device — the copy that has played more of the season wins, a tie
     takes the MAX. Daily ×1.25 (shared puzzle, one shot), Quick ×0.5, hidden overalls
     +15 % on gains. Challenge runs and Road to Worlds give Season XP only.
112. **Missions are deterministic per date and gated by what the player can do.** One
     mission per tier (easy / medium / hard) for the UTC day and the ISO week, drawn
     with the seeded RNG from the period key over the ELIGIBLE catalog (rank, Legacy
     unlock, career flag). The chosen ids are stored with the key so ranking up never
     changes a live set. Progress flows through typed events emitted by the stores
     after the fact (no engine coupling); rewards auto-grant on completion (no claim
     step: nothing to forget). Login streak counts the first open of a day with no
     run required, and a gap resets the streak but never removes rewards (`best`).
113. **Event-exclusive cards bypass the rank rarity gate inside their window.** The week's
     card is the community moment, so everyone should be able to hunt it; the rarity's
     base rate still applies. The Special Hunt ramp (×3 after N finished runs in the
     window) rewards persistence late in the week without making the card a guaranteed
     drop. The eligibility is fixed at draft creation (`draft.eventSpecials`) so a run
     that crosses midnight stays deterministic, and the shared Daily applies only the
     window (same odds for everyone on the same day).
114. **Series momentum (loser of the previous game +1.5) instead of a different sim.**
     The per-series form roll (±4.5, the upset engine) made series lopsided: 43 % of
     series between equal teams were 4–0 and a +6 favourite scored 7–0 in a quarter of
     its games. A small bounce for the trailing side spreads results inside the series
     (sweeps 22 %, real comebacks, flagged for narration) while the series-level win
     probabilities and the §25 anchors stay where they were. The scoreline flavour was
     re-tuned at the same time (same RNG draw count). The golden master was regenerated
     once for this; challenges are re-validated in Phase 2.
115. **Cosmetics are derived, never stored as truth.** `cosmetics.owned` is a cache with
     unlock dates; the entitlement comes from facts the profile already keeps (the
     pre-season snapshot, grants, season peak rank, streak, stars, quiz, missions). A
     renamed catalog entry can never strand a save, and a cloud merge recomputes the
     union from the merged facts. `equipped` is the only player choice; null = auto
     (best owned by catalog priority) so veterans see their rewards without visiting the
     locker. All cosmetics are CSS/SVG — zero image assets, zero requests.

116. **Challenge stars pay once each; the challenge itself is replayable.** v1.4 was
     one-and-done, which left 20 puzzles with no reason to return. v2.0 keeps the
     "never re-pay the same reward" rule (#55.5) but splits the reward into three
     stars: the clear, and two authored conditions. The profile stores a bit mask per
     challenge (merge = OR), XP is granted only for bits that are new, and a cleared
     challenge stays playable until all three are lit. Draft-shaped stars (chemistry,
     overall caps, no specials, reroll limits) are deliberately NOT sim-validated —
     they depend on the player's choices — while outcome stars (sweep / goals /
     concede) must be reachable on the fixed seed. Gauntlets reuse the same engine
     (stages are plain series with the boss handicap); a stage loss ends the attempt
     so the "survive" fantasy holds without a new state machine.

117. **Offense and defense weigh on every game (shared sim).** Until v2.0 the
     match sim read four of the six attributes (mechanics proc, consistency
     dampening, clutch in deciding games, experience in playoffs) and
     offense/defense did nothing outside special-card effects — Road to Worlds
     playtesters noticed ("+offense parece que não faz nada"). `gameSide` now
     adds `offenseWeight × norm(offense) + defenseWeight × norm(defense)`
     (0.5 each) to every game score. `norm` caps at ±1.2, so the combined swing
     is ≤ ±1.2 rating — overall stays dominant (the §25 anchors and the
     difficulty sims pass unchanged); the golden master was regenerated
     (tournament signature only) and `ch-perfect-storm` moved its opponent
     shift −8 → −9 to stay in its legend band. `src/engine/statEffects.ts`
     reads the same constants back as legible per-attribute effects for the
     career Training screen ("Clutch: +0.4 rating in deciding games").

118. **Persist contract: the career store also persists `achievements`
     (additive, version 3 unchanged); the profile gains `careerMarks`.** Road
     to Worlds achievements (ROAD-TO-WORLDS-DECISIONS R32) are permanent and
     cross-save, so they cannot live inside a save slot. The career store's
     `partialize` now writes `{ slots, activeSlot, achievements }`; older
     stores rehydrate with an empty memory (`onRehydrateStorage` fills the
     default — no `migrate`, no version bump). The profile mirrors unlocked
     ids in `careerMarks` (durable, merged as a union in `mergeProfiles`) so
     the cosmetics derivation can award career titles/badges/frames from
     facts like every other source (`career-mark`). `persistContract.test.ts`
     was updated deliberately for this entry.

131. **The final Season 1 cosmetics set, and its rules (rc.20).** Source:
     Miguel's `Rocket-Draft-Cosmeticos-Atualizado.md` (kept at
     `data-sources/badges/cosmeticos-atualizado.md`) and the revised badge
     design file. (a) Titles and banners are CSS, no assets: the tier decides
     the treatment (common grey · uncommon weak colour · rare strong colour
     + light glow · epic gradient + glow + holo · legendary white gold + glow +
     holo + tilt; banners add colour and a sheen up the ladder). Banners are
     gradient stacks; the overlay darkens again at the right edge and on
     phones so the rating always reads (#130's budgets still apply: only
     transform moves). (b) Season 1 rewards COUNT FROM THE RESET: the "since
     Season 1" sources subtract the pre-season snapshot (titles, runs, the
     specials dated before it). Badges keep their lifetime rules (approved
     earlier, unchanged). (c) The in-season rank track is BACK (supersedes
     #126): generic items the first time a rank is reached, lower ranks
     included, kept once owned. (d) Pre-season peak-rank rewards are
     CUMULATIVE (supersedes #124a for ranks — the design file says "pico ≥");
     board rewards stay one band each, now 1 · 2 · 3 · 4–10 · 11–50. (e) The
     manual grants own four reserved colours no other title may use (a test
     enforces it). (f) Unlocks get a pop-up in the special-card ceremony
     language, fed from the owned-map diff in the profile store; hydration and
     the cloud merge are silent so a sync never re-announces. (g) Three fixed
     challenges carry exclusive cosmetics for three stars, with draft-shaped
     stars (`sameRegion`, `sameSeason`) that read the roster — not
     sim-validated, like chemistry (#116). (h) Consecutive Legacy titles are a
     durable profile counter (`legacyStreak`); the live streak follows the
     device that played more, the best is monotonic.

132. **Banner art is pre-rendered, never live SVG (rc.21).** Miguel's banner
     generator draws with turbulence, blur and displacement filters — the same
     class of cost that froze the board with live badge SVGs (#129). Rule:
     a banner is ONE WebP from build-images (`build:banners` → `build:images`),
     drawn as a background image; every effect on top is CSS limited to
     transform / opacity (holo band on epic / legendary) or a static
     box-shadow (the hero glow), and SMIL animation from the design file is
     never shipped. The hero shows the full 1240 × 200 art; rows and
     thumbnails crop it (cover, anchored right / at the focal area) under a
     thin veil so names and ratings always read. Title treatment calls:
     uncommon and rare stay quiet (they are the common case on a board);
     epic and legendary carry the glow and the band; a per-title glow colour
     lets gold titles glow orange and grant titles keep their reserved
     colours.
133. **The v2.0 base export is applied as delivered (rc.24).** Miguel's database
     project (`rocket-draft-database`, export 2026-10-26, 1383 approved
     decisions) lands as data: 22 changed blocks and 149 new ones in
     `teams.md` (289 → 438 lineups), 18 new + 13 edited specials, 204 country
     entries (six corrections: diaz BR, greazy NO, ivn AT, juicy FR, rezears DE,
     torres823 ES), 364 birth dates, 62 org logos (incl. the 20 national flags).
     Generator support: the `· recorte: <name>` segment for a second roster of
     an org in one season (it joins the id, existing ids never change),
     `PERSON_ID` for homonyms (`zen|OCE`, `misty|national-my`,
     `abdullah|national-om`) and `BIRTHDAY`. No saved id disappears (checked
     file by file) and the export's 425 post-build overall checks pass. **Not
     applied:** D01 (the Chiefs S6 / Tainted Minds S6 trios are swapped in the
     game) — fixing it renames six cards that sit in player saves, so it needs a
     save migration (old → new card ids) first; it stays a known data error.
134. **Region-only mode for every region with depth (rc.24; was SAM only).** The
     `sam-only` flag means "region-only" in any region (the JSON field keeps its
     historical name `samOnly`, read by the base project too). NA, EU, SAM,
     MENA and OCE get the mode (`REGION_LOCK.regions`): EU 116, NA 95, SAM 93,
     OCE 45 and MENA 25 draftable rosters. APAC and SSA stay "Coming soon" (too few rosters); their rosters
     flagged region-only play in the GENERAL pool instead (`isRegionOnly`), so
     nothing in the dataset becomes unplayable and those rosters move into
     their mode automatically the day the region opens. A remembered region
     that is no longer offered falls back to worldwide on the setup screen.
135. **National teams (FIFAe 2024/2025) are a rare draw, all-special, collected
     as a set (rc.24).** 32 national rosters live in their own seasons
     (`fifae-2024` / `fifae-2025`, same `order` as the RLCS season of the year,
     so era logic and the career are untouched) with `national-<iso>` orgs.
     Rules: (1) never in the normal draw, the opponent field, dailies,
     challenges, the quiz or the career's club history; (2) a classic/quick
     draft injects one at `DRAFT.nationalTeamChance` = 2.5% per offer (≈ one in
     6 classic runs, one in 10 quick runs; the Wings egg stays 1% and
     SAM-only), worldwide from the non-region-only teams, in a Region-only run
     from that region's; (3) undiscovered teams weigh ×3 so the album (133
     cards) can be completed without making the next find predictable; (4) EVERY
     card of the lineup shows as its national special — rarity/type `national`,
     a trophy-gold frame distinct from the white-gold legendary, the flag as the
     art, the roster's own overall and a +2 all-attribute team buff (≈0.1–0.2
     rating: the value is the overall); (5) SEEING the team collects all of its
     cards (you draft one per offer — a full set would otherwise need the same
     rare draw three or four times), with a toast; (6) they form their own album
     (one crest per team, by edition) and do NOT count toward the special-card
     totals or Collector / Curator / Completionist, whose pacing stays as it
     was. The cards are DERIVED in `@/data` (id `nt-<base card id>`), never
     hand-written, so a roster edit in `teams.md` carries over. National team
     names are English in the data (like every org) and Portuguese in the PT
     UI (`NATIONAL_TEAM_NAMES_PT`).
136. **Region boosts per region × difficulty, fitted to worldwide parity
     (rc.24).** Measured before and after the expansion with the realistic
     reset-draft method (`difficulty.matrix.test.ts`, 600 sessions × 12 runs per
     cell, plus the population metric). Worldwide did not move (title rate
     Easy 84.6 → 86.2, Normal 53.7 → 53.5, Hard 40.4 → 39.9, Legacy 9.1 → 8.4 %;
     the Legacy curve keeps 96-97 ≈ 15 % and 98+ ≈ 54 %), so `DIFFICULTY` is
     unchanged. The regional field did need its own numbers: with SAM's flat
     +2/+2/+2/+4, EU Legacy fell to 0.7 %, NA Legacy to 1.9 % and OCE Hard (58 %)
     was easier than OCE Normal (44 %) — on Hard the AI gets no chemistry, which
     outweighs the 0.6 shift gap in a small, real-roster field (SAM had the same
     inversion: Normal 35 % < Hard 40 %). The rule now: **a good drafter wins a
     Region-only run about as often as a worldwide run at the same difficulty**
     (≈85 / 54 / 40 / 9 %). Fitted from a 3-point sweep per cell and verified:
     SAM 83.1 / 53.3 / 40.6 / 9.3, EU 85.2 / 54.4 / 40.6 / 9.5, NA 85.0 / 53.4 /
     40.0 / 10.0, MENA 85.4 / 54.1 / 40.3 / 8.8, OCE 84.3 / 51.4 (then nudged
     1.5 → 1.35) / 39.4 / 8.6. Deliberate side effect: SAM Easy and Normal get
     easier (61 → 83 %, 35 → 53 %) — they were harder than worldwide while being
     described as the accessible mode. SAM Legacy keeps 4.0 and its #99 curve.
     Regression guard: the effective opponent shift rises with the difficulty
     in every region (`regional.test.ts`).
137. **Challenges re-tuned by boss shift only — every original seed kept
     (rc.24).** The bigger pool moved 17 of 27 fixed-seed challenge drafts out of
     band (0–100 %). `challenges.tune.test.ts` (opt-in) scanned the boss
     `opponentShift` per seed and found an in-band value for all 17 on their
     ORIGINAL seed, so every challenge keeps its exact draft and theme; only the
     boss strength moved (e.g. European Dawn +4 → −1.5, Time Capsule +1 → −8,
     Carry the Rookie −9 → −3.25). The scan is kept as a tool for the next pool
     change (Miguel's memory note: pool or special-RNG changes always do this).
138. **APAC and SSA stay closed; their region-only rosters are dormant (rc.25,
     supersedes #134's fallback).** Depth check: a Region-only run fields 15
     opponents (one per org when possible). SSA has 11 rosters / 10 orgs — it
     cannot fill the bracket. APAC has 20 rosters / 16 orgs (overall 64–82): it
     can, but every run would face 75% of the region and draft from the same 20
     teams. MENA (25) is the smallest viable region. Miguel's call: rosters
     flagged region-only in a closed region must NOT play in the general draft
     (rc.24 had moved them there). They — and their national teams (Malaysia
     2025, South Africa 2024/2025) — stay dormant: no draft, no opponent field,
     and no slot in the national album until the region opens
     (`isRegionOnly` = the flag; `isObtainable` = flag + open region).
139. **Renamed cards keep their old ids as aliases (rc.25, D01).** Chiefs
     Esports Club S6 and Tainted Minds S6 had swapped trios. Card ids are
     `<person>-<lineup>`, so the fix renames six cards that live in run-history
     replays (synced to the cloud), runs in progress and cloud rows written by
     older builds. Instead of a save migration (two persist-contract bumps and
     no reach into other players' cloud rows), `src/data/cardIdAliases.json`
     keeps each old id as a lookup key for the corrected card: everything saved
     resolves forever, chemistry and display use the corrected lineup, and the
     persist contract is untouched. The alias test retires each old id and
     requires it to point at the same player's live card.
140. **Difficulty is calibrated on live play, by reset profile (rc.25,
     supersedes #136's "realistic-metric parity").** Miguel's guidance: Hard and
     Legacy have no rerolls, so players RESET until a good run — Legacy must not
     get easy for those runs; Legacy's opponent field differs; each region drafts
     from its own pool. Method: `difficulty.matrix.test.ts` records each drafted
     team's reset count (profile 0,1,2,3,5,8,12,20); a geometric reset model fitted
     on `main` worldwide reproduces PostHog exactly (Oct 13–26, volume-weighted
     win rate Easy 64.6 · Normal 34.5 · Hard 22.3 · Legacy 4.1 %; mean resets ≈0.6
     on Easy, ≈2 on the others — consistent with ~0.75 draft restarts per finished
     run). That model gives each pool a **live-like** rate; **grinders** = 12+
     resets. Rule for every pool, worldwide included: live-like ≈ live worldwide;
     on Hard/Legacy grinders may not beat live worldwide grinders (54.3 / 12.3 %);
     the stricter side sets the value. Live baseline facts: SAM Easy/Normal were
     far harder than worldwide (30 / 17 % vs 65 / 35 %) with Normal < Hard; SAM
     Legacy already matched worldwide (3.7 / 12.0 %). On the v2.0 pool, typical
     worldwide play barely moved, but Legacy grinders rose to 16 % (97-98 mythics,
     national teams at 95-96). Result (live-like / grinders, final values):
     WW 65.5 · 33.7 · 21.8/54.3 · 2.8/12.5 — SAM 65.0 · 34.7 · 23.3/52.5 · 4.3/13.3 —
     EU 63.3 · 34.0 · 21.2/54.3 · 3.0/12.6 — NA 63.2 · 34.9 · 22.3/44.6 · 3.8/11.5 —
     MENA 64.5 · 34.4 · 22.6/45.0 · 3.9/10.4 — OCE 65.9 · 34.0 · 21.8/54.3 · 3.2/11.5
     (Easy · Normal · Hard · Legacy). Worldwide shifts: Normal −1.3 → −1.05,
     Hard −0.7 → −0.5, Legacy 1.3 → 1.6; the region table is in `REGION_LOCK`.
     The trade-off, flagged for Miguel: typical worldwide Legacy lands ≈2.8 %
     (live ≈4.1 %) because capping grinders costs everyone a little; Legacy 1.3
     would keep typical ≈3.7 % with grinders ≈16 %.
141. **Challenges, round two (rc.25).** The dormant APAC/SSA rosters and D01
     changed the worldwide pool again, moving 9 fixed-seed challenges out of
     band (the new difficulty shifts moved none on their own). The scan found
     in-band boss shifts on the original seed for 8 of them; Perfect Storm
     (Legacy, overall cap 90) needed a new seed (29610 → 29812) — theme-safe, the
     cap is its constraint.
142. **The shared path never loads the dataset (rc.26, closes the #60
     follow-up).** The root layout, the home and the content pages reach no
     `@/data` barrel through static imports; only the game pages (`/play`,
     `/challenges`, `/collection`, `/profile`, `/quiz`, career) load the dataset
     chunk. (a) The run store loads on demand (`store/lazyRunStore.ts`): AppShell
     clears a run through a persisted-run check, or directly once the store is
     loaded (as before, and `clearRun` still logs the abandonment); the home's
     play cards load it, set it up, then open `/play` — which opens anyway if
     the chunk cannot load. (b) The profile store, toasts and locker read a light
     catalog (`data/catalog.ts`): achievements, challenges, every valid special
     id. National ids are derived from the lineups, so `build:data` writes them
     (`nationalSpecialIds.json`) and the integrity suite asserts they equal the
     barrel's derivation: the saved-special prune (persist migrate, cloud
     hydrate, cloud merge) keeps exactly the old set. `@/data` re-exports the
     catalog's maps, one copy per page. (c) Dataset-free halves for counter
     achievements, the quiz player state, challenge stars and the daily plan.
     (d) The home's daily tile takes every restricted pool as viable; the run
     still checks the real pool (Pure Bracket fallback), so a test requires every
     pool a template can ask for to stay viable — the smallest, MENA, has 20
     lineups for a threshold of 8 (#15's determinism: same config over five
     years of dates). (e) `src/data/sharedPath.test.ts` walks the static imports
     and fails `validate:data`, and with it the build, when the layout or a light
     page reaches the barrel; a new game page joins its `GAME_ROUTES`.
     Trade-off: the first Play click after a cold home waits for the run-store
     chunk (warmed on mouse hover / keyboard focus); every light page ships
     ~79 KB gz less JS. `specialCards.json` (~10 KB gz) stays shared for the
     counters and the prune.
143. **A Swiss never replays a series (rc.27, GAME-01).** The pairer used to
     shuffle each record group and pop pairs off the end with no memory of
     earlier rounds, so most 16-team Swisses replayed at least one series
     (181 of 200 all-AI Swisses in the v2.0 plan's sweep). It now reads the
     history from the played `rounds` (no new persisted field) and pairs the
     record groups by a complete depth-first search with a rematch allowance
     that only rises above 0 when a stored history already holds a rematch.
     (a) The RNG is consumed exactly as before (one shuffle per group, in
     order) and the search tries the old pop order first, so every round the
     old pairer got right is byte-identical: a test replays the old pairer on
     2,000 campaigns and checks pairs, sides and the RNG cursor. (b) For 16
     teams / 3W-3L a rematch-free same-record round always exists, even after
     rounds an older build paired with rematches: the round 2-3 groups hold at
     most one past opponent per team, the round-4 groups of six at most two
     (Dirac: degree >= 3 in the allowed graph). In the round-5 2-2 group of
     six every team met at most three of the others (its round-4 opponent left
     the group), a WWLL/LLWW member at most two (its round-3 opponent went 3-0
     or 0-3), and any other member's round-2 opponent can only be a WWLL/LLWW
     member, so no K3,3 or K4 of past meetings forms — the only Tutte
     obstacles left. The independent review ran an exhaustive search over every
     same-record matching and result: 4.27 M states entering round 4 and
     1.71 B round-5 groups (5.69 M / 2.27 B with legacy histories), none
     without a clean pairing; the allowance and the node budget only guard
     input outside the format. (c) A run or career event saved mid-Swiss
     before rc.27 may hold a pre-computed round with a rematch (about 1 in 5
     mid-Swiss saves): `upcomingSwissPairings` keeps a clean stored round as
     it is, and repairs a dirty one group by group — record groups without a
     rematch keep their pairs, a group holding one takes its closest clean
     pairing (two pairs change, the player's pair is kept when it was clean,
     so the announced opponent stays) — with no RNG at all; a stored round that
     does not fit the records is re-paired from its own seed (FNV of the
     records). The next-opponent cells read the same helper as the engine.
     (d) What changes for players: under the old pairer 82.5 % of 6,000
     simulated Swiss stages had a rematch; exactly those stages now differ
     from the first round that would have rematched (fixed seeds included:
     52 of 60 sampled daily seeds play a different Swiss than before). The
     difficulty matrix (WW, 200 sessions, same seeds) moved within noise —
     titles easy 84.7 -> 83.1 %, normal 49.9 -> 48.8 %, hard 39.5 -> 39.8 %,
     legacy 5.5 -> 6.1 %; population +-0.3 pp — and challenges never use a
     Swiss. Cost: about +0.1 ms per Swiss stage. The golden master's seed
     20260709 (rematches in rounds 3 and 5) was regenerated; seed 555555 had
     none and is unchanged.

144. **Dialogs never move the page; a reserved scrollbar gutter (rc.29,
     DRAFT-02/06/07).** Three rules for every overlay (Modal, ceremonies,
     unlock pop-up, tour):
     - One ref-counted lock (`components/ui/dialog.ts`) owns the scroll lock,
       the focus trap and Escape. Escape reaches only the topmost dialog, and
       focus returns to the opener.
     - `html { scrollbar-gutter: stable }` keeps a classic scrollbar's space,
       so neither a dialog nor a route change shifts the layout. Browsers
       without it get body padding. While a lock holds and a gutter is
       reserved, the canvas turns `--bg-dimmed` (black, the only tone that
       matches it seen through the 70–95 % scrims).
     - Pop-ups that are not part of the run (cosmetic unlocks, the login
       calendar) wait in `store/overlayHoldStore.ts` while a live tournament,
       a challenge series, a ceremony, the tour or the season recap is up.
       They settle for one frame first, so a hold set by the same click wins.
     Trade-off, Miguel to confirm: on desktops with classic scrollbars
     (Windows/Linux), a short page ends its header and footer borders and the
     ambient glow 10–15 px before the window's edge, as a long page does beside
     its scrollbar. The alternative is a gutter only while a dialog is open,
     but then routes jump sideways again, as before rc.29.

145. **Analytics is production-only and read off the store's write (rc.32,
     OBS-01).** The 2.0 catalogue (`ANALYTICS-EVENTS-2.0.md`) is built in
     `src/lib/analytics.ts`, provisional until Miguel approves it.
     (a) A hard guard, not only a missing key (Miguel, 29/10):
     `analyticsAllowed()` needs a production build (NODE_ENV production, no
     `NEXT_PUBLIC_NOINDEX`, no `NEXT_PUBLIC_PLAYTEST`) AND the host
     `rocketdraft.app`. Elsewhere the provider never downloads the SDK (no
     pageviews either), `trackEvent` drops the event and `connectAnalytics`
     refuses a sink, so staging, playtest, a local preview, dev and tests send
     nothing even with a key set by mistake.
     (b) Every event carries `release` (`SITE.version`, kept equal to
     package.json by a test), `balanceVersion` (`BALANCE_VERSION`, an integer
     hand-bumped by any tuning commit; `balanceVersion.test.ts` fingerprints
     every balance.ts export except FEATURES and fails until the bump),
     `schemaVersion`, `environment`, `locale` (registered by the settings
     store: analytics imports no store, so it loads before `window` exists in
     tests) and `gameMode`. Scalars only, strings capped, no names.
     (c) The career events are DERIVED from the write: `careerAnalytics.ts`
     compares the save before the action with the save the career store just
     wrote (a result banked, a milestone first set, a split boundary crossed,
     a review written, the squad / staff / scout / mail change of a named
     action). No hook in `careerFlow.ts` (shared with the arc bot and the
     other fronts); exactly once per saved change, whatever path banked it;
     a reload only rehydrates, so it never fires one. Each `actionId`
     (careerId:season:day:kind:ref) is sent at most once per session.
     (d) `careerId` is a random id the store stamps at creation
     (`CareerSave.careerId`, optional, never read by the engine); an older
     save derives a stable one from its seed.
     (e) The quality events wrap persistence without changing it:
     `store/persistStorage.ts` makes zustand's own localStorage reads and
     writes and returns each migrate's result, reporting a failed write
     (quota), an unreadable save or a failing migrate, then rethrowing to
     where the error went before. Keys and versions are untouched.
     Trade-off: each career write runs the diff (a few array scans) when
     analytics is allowed; the career's load-time `saveVersion` upgrade can
     report again after a reload with no action in between (same `actionId`:
     count distinct).

146. **One plan of record; an old plan or spec says it is history (rc.32,
     ENG-02).** `ROADMAP.md` is the plan of record for 2.0 (since rc.26);
     `STATUS.md` / `ROAD-TO-WORLDS-STATUS.md` are the current state. A doc
     that used to be a plan or a spec keeps its text (the history and the
     rationale stay greppable) and opens with a **"Status: HISTORY"** banner
     that names what supersedes it and what in it is still live: the V2 plan
     (its §6–§8 stay live), `CHALLENGES-DESIGN.md` (the live set is
     `challenges.json`), `TUNING-HARD-LEGACY.md` (the method is #140's). A
     generated doc says how to regenerate it (`COSMETICS-CATALOG.md`,
     `DATA-AUDIT-rc32.md`, `CAREER-BASELINE-rc30.md`) and is never hand-edited.
     Runbooks are checked against the code when touched: every cited path and
     `npm run` script must exist, and a quoted value must match `balance.ts`
     or say it is a snapshot.

147. **The module inventory and its severity scale (rc.32, ENG-01).**
     `MODULE-AUDIT.md` lists every module once — its job, persistence, the
     tests that import it, findings and status — in eight packages, each
     closed with the commit and the command that show it. Severity follows
     ROADMAP's priorities: P0 integrity (saves, money, softlocks), P1 a
     visible wrong result or a 2.0 redesign item, P2 a real defect with a
     narrow case, P3 hygiene (a tunable outside `balance.ts`, a missing
     direct test, a stale comment). A front fixes only P0/P1 in its own
     files; a finding in another front's files is listed "for the rc.32
     integration", and one that would change a design rule goes to Miguel
     (C-1: R31's 16-org seats keep Karmine Corp and most later EU, SAM and NA
     orgs out of every career). A row changes with its module.

148. **The URL decides the language of a page's static HTML (rc.32,
     DRAFT-11).** The export renders each page once, and the root layout
     hard-coded `lang="en"` while `useCopy()` answered EN until the client had
     mounted: a visitor landing on a `/pt` page saw English chrome (header,
     footer, nav, the EN toggle pressed) and `lang="en"` until hydration.
     - `<html>` is a Client Component, `components/layout/LocaleRoot.tsx`. The
       export renders it with each page's pathname, so it knows the URL's
       language and provides it (`UrlLocaleContext`). `/pt` and the PT content
       pages export `lang="pt-BR"` (the hreflang tag) and PT chrome. The other
       34 pages export the same HTML as before.
     - `lib/locale.ts` lists exact URLs (`PT_PATHS`, from `PAGE_ROUTES`), not a
       `/pt/` prefix: the 404 page is rendered once, in English, and served at
       `/pt/<typo>` too, so a prefix rule would make its hydration disagree.
     - `useUiLocale()` (copy.ts) is the URL's language before mount and the
       saved one after; `useCopy()` and the EN/PT toggle use it. `SyncLocale`
       still sets a PT page's language before the first paint, so nothing
       flashes. `<html lang>` moved from SettingsEffects to LocaleRoot (one
       owner); React writes only `lang` there, so the runtime classes stay.
     - Locked three ways: `locale.test.ts` ties `PT_PATHS` to the route files,
       `LocaleRoot.test.ts` checks the server render, and postexport's "check
       page languages" checks the exported HTML (`lang`, the pressed toggle,
       one header/footer text per language).
     Rejected: a second root layout in route groups (every EN↔PT link would be
     a full page load) and a post-export HTML rewrite (the chrome would stay
     English and the HTML would disagree with the hydration). Not changed: a
     returning player who saved PT still sees one English frame on the EN URLs
     (`/`, `/play`…); only per-language copies of those pages could avoid it.
     The PT chrome's links still point at the EN URLs (`/about`, not
     `/pt/sobre`), as they did after hydration: a WEB-01 question.

149. **One flag sprite, and a loaded logo serves the smaller sizes (rc.32,
     WEB-02).** Measured with `scripts/request-budget.mjs` (#150), a whole
     Classic run from a cold home was 65–78 requests over ten seeds, against
     the budget of 75. Flags were 5–14 of them (one PNG per country). Logos
     cost 6–7 more, because each drafted org was fetched at 264 px for the
     offer and again at 96 px for the roster.
     - Flags: `build:images` packs every `public/flags/<cc>.png` into one
       palette PNG, `img/flags/flags.<hash>.png` (9 KB for 34 flags, 1-year
       immutable). Each flag is cover-cropped into CountryChip's 18 × 12 CSS px
       box at 3×, with an edge-copied gutter so a downscaled neighbour never
       bleeds in. The manifest's `flagSprite` gives the geometry, and
       CountryChip clips the sprite `<img>` to its box. On an error it falls
       back to the raw PNG (every deploy keeps `/flags/`), then the text chip.
       Dev shows the raw PNGs. A palette PNG beat WebP here (q90 14 KB,
       lossless 21 KB), and data URIs would have cost 35 KB of JS.
     - Logos: assets.ts remembers the widest variant of each logo that has
       loaded in the tab (TeamLogo's `onLoad`), and `orgLogoSrc` answers it
       for any smaller size, never the other way. It is empty on the server and
       during hydration, so no HTML changes.
     Result over ten seeds (desktop; seeds 1–3 count the same on mobile): a
     whole Classic run went from 65–78 requests (mean 72.8) to 56–59 (mean
     57.6). Flags fell from 5–14 to 1 and logos from 24–28 to 19–22, and the
     cold home stayed at 26. A drop-in flag or logo still needs only
     `npm run build:images` and the manifest commit.

150. **Prefetch on a mouse that moves; the request budget is a script (rc.32,
     WEB-02).** AppLink took any mouse `pointerenter` as intent. Browsers also
     send pointer events when a link slides under a resting cursor (a scroll,
     a closing dialog), with zero movement. In a measured run that prefetched
     `/profile`, a route the run never visits: 8 requests (HEAD, 5 segments,
     2 chunks), enough to break the budget on its own.
     - Intent is now a mouse `pointermove` with movement (`isMouseIntent`), or
       keyboard focus. Checked on both builds: a real hover still prefetches,
       and a link scrolled under a resting cursor fetches nothing.
     - `scripts/request-budget.mjs` (Playwright) is the measure. Each run gets
       a fresh context and a seeded `Math.random` with a fixed clock, so a seed
       always drafts the same run. Desktop clicks park the mouse in the margin,
       mobile (Pixel 7) taps, and each screen is scrolled once. It counts the
       requests to the site's own origin that reached the network, by stage
       and type, and exits 1 over the budget (75 for the whole run). The rc.29
       reference (77–80) matches its `--natural-mouse` runs on rc.31 (78–83),
       which include that accidental prefetch. On rc.32 those runs give 56–59,
       the same as with the mouse parked.

151. **National teams: finding one is not owning its cards (rc.33, COL-01b;
     supersedes #135's grant on the find).** The find records
     `profile.nationalDiscovered[lineupId]` (the date, synced to the cloud as
     a union keeping the earliest) and reveals the album page with a "New
     album page" toast; it grants nothing. Each drafted national card is
     collected when the run ends, won or lost, through the same path as
     every special, and the results ceremony announces it; an abandoned run
     keeps the discovery only. Why the run's end and not the pick: one rule
     for every special (the collection already says "draft it and finish the
     run"), the ceremony already exists, and a pick-and-restart cannot farm
     cards. Old profiles: a team with any owned card counts as discovered
     (derived, never written back); granted cards are kept. The drop: a
     complete team weighs 1, every other ×`nationalUndiscoveredWeight` (3,
     unchanged); the engine field is `nationalTeams.complete` (a run saved
     before rc.33 is read through `discovered`, same RNG use). Pacing: the
     worldwide album (17 teams, 72 cards) now needs at least 72 finds, about
     420 Classic runs against 150–180 in rc.32 — a Gate 4 question
     (`nationalTeamChance` or a weight for found-but-incomplete teams).

152. **NEW in the draft means "not owned", decided before the offer
     (rc.33, COL-02a).** `RunState.offerNew = {round, ids}` is stamped right
     after every offer is drawn (start, daily, challenge, pick, reroll),
     before discovery or any grant, and the draft reads it; a run saved
     before rc.33 falls back to the inventory. NEW shows only on cards that
     can be drafted. "Not owned" is not "not seen". An unowned national card
     keeps its name (the header already names the team).

153. **A national team's org card gets the national visual only (rc.33,
     COL-02b).** `components/cards/cardFrame.ts`: a `national-*` org card
     draws a static gold frame, the stage light behind the flag and a
     "National team" tag, hidden-overall runs included; its buff is
     unchanged. It is not a collectible (no specialId, no slot; the flag is
     the page's crest). The album counts one slot per collectible card: the
     three players, the coach, and the sub for the five teams that fielded
     one — 133 cards, 121 in the obtainable album.

154. **"New" markers: one seen-state per scope (rc.33, COL-02c; reused by
     Etapa 3's UX-06).** `engine/newItems.ts` (pure): a `SeenState` of item
     keys; `newKeys(state, available)` (an absent state means nothing is
     new), `markSeen`, `seedOnChange` (the first arrival seeds from what was
     there before), `withQuietArrivals` (content a cloud merge brings counts
     as seen). The profile scope (`engine/profileNew.ts`: `sp:` specials,
     `nt:` national teams, `ch:` Challenges) feeds tags and dots from one
     summary. Opening the content clears an item; visiting a tab does not.
     Stored on the device only (`profile.newItems`, not in the cloud slice);
     an existing profile sees nothing new on its first load after the
     update. The persist contract keeps its keys and versions
     (`nationalDiscovered` joins its SACRED list).

155. **Road to Worlds' achievements in the general list (rc.36, ROADMAP
     UX-05; R87 f).** The list (`AchievementsGrid`: /achievements and the
     profile) gets a mode filter — All · Draft · Road to Worlds, the last two
     only while `FEATURES.careerMode` is on — and a Road to Worlds section
     with the same trophy card. One source per id: ids, tiers, XP and rules
     stay in `data/career/achievements.ts` (a light module, so the shared
     path stays off `@/data`); their words move from the career copy to the
     core copy (`ACH_UI.careerItems`, EN and PT), which the Club screen and
     the toast read too; the draft catalog never holds them
     (`pruneEarnedAchievements` would drop them). One record of what is
     unlocked: the profile's `careerMarks` (cloud-synced, union-merged,
     untouched by the Season reset) and the career store's memory (dates,
     the Worlds difficulties) mirror each other silently, both ways
     (`withProfileMarks`, `marksMissingFrom`: on load and before every
     settle), so a mark another device holds is never granted twice (no
     toast, no XP) and none is lost. The counts beside the list read both
     sets. No persist key, version or field changed.


156. **Authored challenges keep their calibrated database edition (rc.36.11).**
     Adding RLCS 2027 shifts fixed-seed offers even when historical cards are
     unchanged; 11 difficulty-band checks regressed while the untouched staging
     passed all 35 challenge tests. Pin the 27 existing puzzles with the optional
     `constraint.maxSeasonId: "rlcs-2026"`. Filter by season order inside the
     existing draft pool so regional/worldwide weighting and RNG consumption
     remain unchanged, including pool resets. General and regional drafts use
     the new edition. No boss shifts, seeds, reward values, balance version or
     persist keys/versions change. Future puzzles can name a later ceiling.

157. **Every authored star needs a reproducible legal solution (rc.36.16,
     CH-02; Miguel, 07/11).** Win-rate samples with independent match seeds do
     not prove fixed-seed playability. Check in action traces that use only
     offered cards and legal paid/free rerolls, retain the actual RNG cursor,
     and earn all three stars. Replay them through the engine and the store,
     including a reload, then assert repeat attempts never repay stars.
     Catalog changes must keep these proofs passing. The human-readable
     solutions are spoilers in CHALLENGE-SOLUTIONS-rc36-16.md, not an in-game
     auto-solver. Difficulty still needs Miguel's human playtest.

158. **Draft Lab is a no-match challenge format (rc.36.16; expansion authorized
     by Miguel, 07/11).** A roster objective replaces the boss clear; two extra
     roster conditions use the same star masks and rewards. Scripted offers
     have no paid rerolls. No synthetic match or hidden win RNG is used. The
     existing 27 IDs and save contracts stay intact; 18 new IDs are additive.

159. **Daily completion is a once-per-UTC-date event (rc.36.16, CH-03).** Keep
     both daily modes after the seed/attempt/reward checks. A completed Daily
     cannot start or pay a second official attempt, including a restored stale
     run. A finished Quiz guess is a no-op for XP, counters AND missions. Make
     all clues available before its final guess; refresh open surfaces at UTC
     midnight and reject the previous date's pending submission. No account
     or cross-tab sync protocol is changed.

160. **Daily coherence requires a whole-run proof (rc.36.17; Miguel, 08/11).**
     Pin reviewed daily seeds for one year starting 09/11/2026 UTC. Every date
     has a legal title+bonus action trace, replayed through the real store,
     including reload and once-only rewards. Keep published older dates intact.
     The 11-template wheel covers every type before repeating and separates
     Hard/Legacy days. Daily-only field shifts live in balance.ts (version 14),
     without changing Classic/Quick/career simulation. Reach-playoffs replaces
     future low-conceded bonuses that rewarded shorter losing runs. Quiz uses a
     fixed shuffled deck of eligible players and a minimal prefix only when
     career/peak clues cannot distinguish the answer. Refresh the reviewed
     calendar before its end or whenever data/rules change; proofs fail on drift.

161. **Challenge progression reads existing durable facts (rc.36.17).**
     Rank AND a named prerequisite remain required. New content may additionally
     ask for one of several milestones: clears, stars, perfects, quizzes or RTW
     Regional/Major/Worlds marks already mirrored into the profile. Career has a
     Draft alternative so no exclusive career wall blocks the catalog. Cleared
     IDs always remain replayable. UI, New markers and startChallenge share one
     pure predicate; no career-store imports or persistence migration are needed.

162. **Cosmetic motion has a clean still fallback (rc.36.17, UI-01/02).**
     Keep the complete artwork for reduced effects. Rasterise a separate static
     background without moving geometry, then overlay a transparent static
     WebP texture animated only with CSS transform/opacity. Live SVG/SMIL
     repainted at 303 ms/s in the production probe, so it is authoring-only.
     Preserve animated groups' painted descendants and animated gradients;
     use identical crop positions across both layers. Previews animate too,
     dense leaderboard rows remain still, and offscreen layers are hidden.
     Centre badge slots and opaque silhouette bounds, moving art/glow/mask
     together. The login calendar shows actual XP on every date and previews
     rewards without granting them. The Season Tracker reflects #131's existing
     rank-up grants; it does not reinstate the superseded turnover rule #126.

## Open questions for review

- UI language final call (EN now; PT-BR translation is one file).
- Should opponents be allowed to field people you drafted (decision #9)?
- Hidden runs currently hide opponent team ratings too (full blackout).
  Alternative: show opponent ratings, hide only yours.
- Grand final bracket reset (LB team must win twice)? Currently single GF.
- "Best player" of the run is currently overall + small variance — a deeper
  per-game impact model is possible if it matters.
- Liquipedia-fetched art is a bootstrap: a curation pass over
  `data-sources/asset-overrides.json` will be needed for misses and
  same-name org collisions (e.g. FUT Esports NA logo).

119. **Cosmetics v3: tiered art, avatars, no auto-equip, exclusive items
     hidden, preview tools.** Miguel on rc.1: badges were "extremamente simples
     e feias", frames all round, titles valueless, the locker "jogado". Every
     cosmetic is now layered SVG whose decoration rises with the tier (Basic
     flat → Legend wings/laurels + holo); rank rewards borrow the rank's
     palette. A fifth kind, **avatar** (15 presets, 6 owned by everyone),
     replaces the framed rank emblem as the profile's face; the rank emblem
     uses the menu art set everywhere (the profile art set is no longer
     referenced). `equipped` slots are explicit or empty — the AUTO mode is
     gone (`resolveEquipped` returns nothing for an empty slot; only the
     avatar falls back to the starter). `cosmetics.seen` tracks what the
     player has looked at so the profile can count new items. Items flagged
     `exclusive` (pre-season legacy, manual grants) are hidden from the locker
     unless owned. `FEATURES.previewTools` (dev + NEXT_PUBLIC_NOINDEX=1 builds)
     enables an "unlock everything" switch and a fictional leaderboard — never
     in the production deploy. Cloud: `equipped_avatar` column added to the
     v2.0 SQL (plan §6B) before Miguel runs it.

120. **Home is a bento with three tiers; the quiz is a modal; the login streak
     is a modal.** Hierarchy (Play › Today › You) replaces the flat grid; Quick
     Draft is Classic's secondary action; the quiz opens in place because it is
     a minigame (the /quiz page stays for SEO and history); the streak gets its
     moment once per day in a modal instead of a toast. "Week N of 9" is gone
     until the season length is final.

121. **Cosmetics: the game's own visual language, no avatars, no frames.**
     Miguel on rc.2: the layered badges were "feias, pobres e mal feitas", the
     frames all round, the profile and boards "um carnaval", disconnected from
     the clean, minimal UI (the logo, the Legacy emblem, the achievement
     icons, the special-card effects). Reset: badges are outlined shapes with
     a stroke glyph in one gradient stroke; titles are the UI's tag chip;
     banners stay dark on the left; decoration follows the special-card tiers
     (basic muted → legend holo). The avatar + frame mechanic is removed
     entirely (the `equipped_frame` column stays in the SQL, always null, and
     `equipped_avatar` was never shipped). Supersedes the art parts of #119;
     the no-auto-equip, `seen` and preview-tools parts stand.

122. **No "Reduce motion" switch; "Reduce visual effects" instead (rc.4).** The
     manual reduced-motion override stopped CSS animations the game waits on
     (the draft reel's `onAnimationEnd`) and stalled the draft. Rather than
     teach every awaited animation about a second motion flag, the switch is
     now a PERFORMANCE switch: `html.reduce-fx` = everything `lite-fx` does
     (no big backdrop blurs, no decorative loops) + no holo / glare layers on
     special cards + no collection tilt. Rule: decoration may be dropped,
     animations with an end the game listens to may not. The OS
     `prefers-reduced-motion` keeps its own CSS block and the reel's skip.

123. **Badges are illustrated art; the first equipped badge is featured (rc.4).**
     Supersedes the badge part of #121: Miguel's approved "Gema & Moldura"
     catalog (36 badges, static SVG per badge, exported from his design file by
     `npm run build:badges`) replaces the line-art badges; titles and banners
     stay line art until their replacements land. Rarity gains an **uncommon**
     step (the file's five-step ladder). "Featured" is POSITIONAL (index 0 of
     `equipped.badges`) so neither the save nor the cloud row changed shape.
     The ids of the approved catalog are its art keys; the rc.3 badge ids were
     staging-only and are dropped (never shipped to players).

124. **Reward rules from the approved catalog (rc.4).** (a) Pre-season board and
     peak-rank rewards are NOT cumulative: one band per player (Champion #1 ·
     Runner-up #2 · 3rd · 4th · 5th · Elite #6–10 · Finalist #11–50; peak rank =
     that rank's badge only); the provisional titles / banners use the same
     bands. (b) Veteran Drafter counts runs WON (titles, any mode/difficulty);
     Scholar counts quiz days solved. (c) World Champion badges count Worlds
     won across every career save (`profile.careerWorldsWon`, floored from the
     existing marks). (d) Dynasty is one season: peak SSL + 3 Worlds + 25 Legacy
     titles, in any order (`season.careerWorlds` / `season.legacyTitles`), kept
     forever once earned — season-scoped rewards (the track, Dynasty) never
     drop when the season's facts reset. (e) The locker never spoils: locked
     items show as rarity silhouettes, and only rewards earned by playing are
     teased; season-track and leaderboard / rank / grant rewards appear only
     once owned.

125. **Badges are chosen into SLOTS, not toggled (rc.5).** Miguel on rc.4: the
     toggle + "tap to feature" strip was confusing. The three slots are the
     model: a new badge fills the first free slot; when full, the player picks
     the slot to replace; a shown badge is selected to swap places with
     another slot (the featured slot is just slot 1) or removed with a bin.
     Slots stay packed (removing closes the gap), so the saved list and the
     cloud row are unchanged.

126. **Rank and rating rewards only at a season's turnover (rc.6).** Miguel: no
     in-season rank track. The Season 1 track rewards (`s1-*`) are removed;
     the `season-rank` source stays for the Season 1 set handed out when the
     season ends (the design file's `rankBadge(rank, "s1")`). Supersedes the
     track part of #119/#121. The provisional pre-season titles / banners
     (board place, SSL title) stay: they were handed out at the pre-season's
     turnover, consistent with the rule.

127. **Badges have rarity effects, borrowed from the special cards (rc.6).**
     Common / uncommon plain; rare → epic → legendary escalate (holo sweep →
     rainbow holo + sparkles + aura → gold rays, pulsing aura, 3D tilt). The
     holo is masked by the badge's own SVG and blend-composited, repeated
     motion is transform-only, and everything is dropped by `reduce-fx` /
     `lite-fx` (#122) and frozen by reduced motion. Below 28 px a badge renders
     plain (the effects would be noise).

128. **Badge effects must never re-raster the art (rc.7, supersedes the look of
     #127).** The badge SVGs carry their own glow and 3–4 blur filters each;
     rc.6's animated drop-shadow + color-dodge froze the profile. Rules: only
     transform / opacity animate; no CSS filter or blend mode on badges; the
     holo is one soft band inside a static mask, normal alpha; nothing runs
     off screen (IntersectionObserver → `data-live`), and the masked layer
     only exists on screen. Visual: the art's glow is not doubled — rare and
     epic get a light sweep (epic prismatic + twinkles), legendary a strong
     3D sway with a riding reflection and pointer tilt. No rays.
     rc.8 (Miguel): rare plain; epic a little softer; legendary still at rest
     (tilt on hover only) with a wide, faint warm halo behind the art.

129. **Badge art ships as pre-rendered WebP; nothing on the board may repaint
     per frame (rc.9).** The SVGs stay the source (build:badges), but
     build-images rasterises them (96 / 224 px) like the logos, so the browser
     never runs their blur filters. Cosmetic loops on the board (legendary
     title sheen, banner sheen) move with transform; no filter on banner
     patterns. Legendary look (Miguel): a gentle idle sway again (size-scaled),
     a slow riding reflection, and a pulsing gold aura in the badge's own
     silhouette instead of a round halo. Pre-season Champion → rare.
     rc.10 (Miguel): more sway (±24°) and hover tilt (34°); the aura became a
     wide soft gold glow with fine, faint rays turning slowly behind the badge
     (transform / opacity only, rays skipped on board-row badges).
     rc.11 (Miguel: "the glow went back to a circle; the rays are too long"):
     the glow is the badge's silhouette blurred at BUILD time (build-images
     *.glow.webp) — elegant and shape-true at the cost of one static image;
     rays shortened to a detail just past the edge; hover tilt 26° / 17° / 10°.

130. **Legendary badges rest still; performance is MEASURED, not assumed
     (rc.13).** Miguel: drop the idle tilt and the rays, keep the glow. And
     "transform/opacity only" was not enough on its own: one animation the GPU
     cannot take (here a sheen on an inline box) forces main-thread frames,
     and then EVERY animation on the page updates on the main thread. Rule:
     before shipping visual effects, check a production build in headless
     Chrome (CDP: idle Performance.getMetrics TaskDuration per second, plus a
     trace for `Animation` events with `compositeFailed`) — `npm run
     perf:probe` does it. Budgets with every badge unlocked and a legendary
     banner on: profile ≤ 80 ms/s, board ≤ 60 ms/s (rc.13 measures ~40 and
     ~20), zero composite failures.



## 2026-11-09 — rc.38, Miguel's cosmetic review

Miguel supersedes the v1.3 photo exception: whenever a draft hides overall,
special-card art stays secret through offers, roster and review, until final
results. Use the same run visibility flag in the shared renderer, with the
team crest as fallback. Visible drafts and collection/reveal remain unchanged.
Manual grants use the distinct Exclusive rarity (above Epic, below Legendary);
Unique would incorrectly imply a one-of-one item. The existing `exclusive`
boolean still controls ownership visibility and also applies to legacy items
of other rarities. Rank-up celebrates the rank and existing unlock text; each
cosmetic retains its subsequent individual unlock ceremony.


### rc.38.1 clarification — rarity metadata versus title art

Miguel clarified that creating Exclusive must preserve manual titles' original
stroke, gradient, glow and sweep. Render these titles with the existing Epic
art treatment, preserving their individual palettes; use cyan only for rarity
identification (labels, list rings, ceremony accents). 50/50 Staff is white.
The rank-up header/emblem belongs on the dark backdrop outside the lower card.
Open cosmetic follow-ups live in PENDING-COSMETICS.md and STATUS links to them.


### rc.38.3 — special photo masking reverted (2026-11-09)

Miguel explicitly reverses the rc.38 hidden-art decision. Special-card photos
are visible during the draft/review regardless of overall visibility and
collection ownership, restoring the pre-rc.38 rule. Hidden-overall runs still
hide overall numbers; existing rarity/collection masks are unchanged. The
rc.38 art-masking notes and captures are historical, superseded by this decision.

## 2026-11-11 — rc.47, launch wave (progression, draft, web)

- **Season rank curve x11.** SSL at 675k XP (was 60k), from the real distribution of 423 profiles; nine-week targets: casual Platinum, regular Champion, hardcore SSL in the last week. Pre-season veterans keep the rank achievements of the rank they held.
- **Season Rating** scores the top 4 only and a Swiss exit costs points; no cap by difficulty.
- **Rank unlocks.** Bronze: Collection and Challenges. Special cards from Silver; FIFAe national teams at Gold.
- **Draft difficulty** is calibrated against production (main) on the same bot policy, not against raw bot averages; details in `docs/handoff-2.0/C3.md`.
- **Daily Quiz:** one clue at a time, five guesses; a six-clue ladder opens its last two on the final guess. XP 120/95/75/55/40.
- **Challenge scoreboard** reuses the career clock at 2x (a Bo7 in about 20 s).
- **Footer below the first screen.** `<main>` has `min-h-svh`; a footer in view moved while profile pages hydrated (CLS 0.14–0.35 on a phone).
- **Search-intent and career-only pages.** `PAGE_ROUTES` gains `simulator`, `manager`, `fantasy`; `CAREER_ONLY_PAGES` exist only with `FEATURES.careerMode` and `scripts/postexport.mjs` deletes their export otherwise. Their URLs must not contain `/career`.
- **One metadata helper.** Every page uses `pageMetadata` (`src/lib/contentMeta.ts`); no page sets `robots`, so the NOINDEX build's blanket rule holds; the build fails otherwise.
- **Entrance animation starts at opacity 0.01**, so server-rendered text counts as the LCP at first paint.
- **No inline CSS** (`experimental.inlineCss` rejected: it duplicates the stylesheet in every HTML).
- **Security headers without a script policy** in `public/_headers` (HSTS, `X-Frame-Options: SAMEORIGIN`, COOP, partial CSP). The game no longer loads inside a third-party iframe.

## 2026-11-12 — rc.50, wave 2 (analytics, tour, mobile, performance)

- **Analytics catalogue 2.0 (A1).** Replaces the rc.32 catalogue (#145), which never reached production. PostHog bills per event and the plan holds 1 million a month; the measured pace (127 per player-day) would break it at 260 players a day. Rules: few events with many properties; one event per run, per tournament and per season; resets as a counter; `$pageview` once per route per session; nothing per pick or per day advanced. Guard without a server: `playersPerDay` in a static JSON switches a per-device cap and sampling on above 700 players a day; a fixed breaker at 400 per device per day. The device's analytics state lives in `localStorage` (`rd-analytics:v1`), outside the save contract. Series breaks: `run_started`, `tournament_started` and `special_used` stop; `run_abandoned` falls about 85 %.
- **Guided tour instead of text modals (T1).** `data-tour` tokens on real elements; a hidden twin is skipped, so a mobile and a desktop variant can carry the same token. The draft tour has its own flag, `seenDraftTour` (Miguel: Season 1 is a reset, veterans see it once too); Skip marks the current chapter only.
- **Achievement names: PT in copy, EN in `achievements.json`.** `EN.ACH_UI.items` is empty and the screens fall back to the catalogue (one source for the English text); a test fails if a PT entry is missing.
- **Mobile navigation of the career is a native selector (M1)**; phones stay in portrait.
- **Progress fills animate by transform (P1).** Extends #128–#130 to progress bars and the HQ day marker: `scaleX` / `translateX`, never `width` / `left`.
- **AudioContext outside the click (P1).** Created in idle time after the first gesture; a cue before that is skipped.

## 2026-11-12 — rc.51, cosmetics review (catalogue, run marks, banner frames)

- **The review file wins over the art file's captions.** The revised badge file carries stale captions (Scholar "meta a definir", Road Warrior `car-three-seasons`, Supernova 90). Conditions follow Miguel's review file of 11/11, checked item by item: Supernova stays 75 (the rc.38 decision), On Target becomes 50, Rocketeer moves to Grand Champion, the 50/50 Staff title is removed. Hypernova exists only in the art file, so its 120 stars come from there. Open for Miguel: Supernova 75 or 90.
- **Ids of the new items follow `<family>-<kind>-<name>`** (`challenge-`, `run-`, `career-`, `grant-`); the design file's banner key is the art key. The Staff badge is drawn as `5050` in the file and exported as `50-50-staff` (`KEY_ALIAS` in `build-badges.mjs`): an id that reached staging saves is not renamed.
- **Run marks share `profile.careerMarks`.** Technician, Clean Sweep and Trade Minister need a permanent fact a finished Classic run leaves behind. A new persisted field would touch the persist contract and the cloud row; the marks list is already permanent, union-merged with the cloud and untouched by a Season reset, so the run marks live there under a `run-` prefix (`src/engine/runMarks.ts`), next to the `car-` marks. Readers that mean "has a career" filter on `car-` (the analytics funnel). Unknown ids were already ignored by the career achievement memory.
- **Classic feats are Classic only.** Daily, Quick and Challenges never set a run mark. Technician also excludes region locks (the review file: a worldwide run) and compares the country of the three players, the coach and the substitute; the org is not part of it. Trade Minister counts the five locks playable today (NA, EU, SAM, MENA, OCE); a new lock does not move the goalposts unless the list in `cosmetics.ts` changes.
- **Day One is strict and registered once.** The three starters are recorded on the Monday split 1 opens (`save.dayOne`, additive and optional). Any official three-player event that fields anyone else, a stand-in for an unavailable starter included, ends the run for that season, even if the original three return. A save already past that Monday gets its first registration next season rather than a guessed baseline.
- **Passport Stamped counts the berth, not the Major.** The flag is set when the Major field is announced with the user in it. A save from before rc.51 that already played a Major has the mark too (`stats.majorsQualified`).
- **Regional Dynasty counts the calendar.** Every `regional` week of the season schedule must be a user title in that season's results, plus the Worlds win; qualifiers and tier 2 / 3 events are not regionals.
- **Banner motion: frames, not planes, from rc.51 on (extends #132).** The rc.23 split (a still base + moving planes with filters stripped) cannot reproduce art whose movement lives inside a mask, a blend mode, a gradient or a filter. For Wildfire, Heatwave, Cosmic Ascension and every later banner the build evaluates the design file's SMIL at three moments (chosen so the frames differ the most) and bakes complete images; the UI cross-fades them. Only shapes with a translate animation stay planes, moved by a CSS transform along the design vector in art units (`--cos-u`). Runtime rule unchanged: opacity and transform only, nothing repaints, lite / reduced effects show the complete still. Cost accepted: three full frames per banner (75 to 280 KB at the widest size, loaded only for the banner on screen). The 13 banners Miguel already reviewed keep the plane split (`PLANE_SPLIT` in `build-banners.mjs`); moving one to frames is deleting its key there.
- **`cos-prestige` (the CSS sparkle accent) is not drawn on framed banners:** their own sparkles already change between frames.

## 2026-11-12 — rc.52, weights of the top rarities

- **Legendary badges: size says less, light says more.** 8 % larger than the rest (rc.23 used 16 %), and the glow is a bloom, not a rim: three blurs of the silhouette composed at build time, no layer tight enough to draw an outline. The rule stays one static image and opacity only.
- **Epic titles have two weights.** An epic title earned by playing (login, rank, challenge, career) carries `soft`: same gradient and holo band, quieter rim and glow. The gold epics (pre-season podium, Road to Worlds champion), the pre-season Grand Champion red and the manual grants keep the full treatment. A new epic title earned by playing should take `soft` too.
- **Creator is orchid magenta**, clear of the two supporter roses and the raspberry; reserved like the other grant colours.
- **rc.53: Supernova is 90 stars** (Miguel, 12/11), closing the open point of the rc.51 section: the star ladder is 25 / 50 / 90 / 120.

## 2026-11-12 — E1, achievements review (Season 1)

Miguel, 12/11: some achievements are far too easy and several make no sense. Evidence: how many of the 455 real pre-season accounts hold each v1.4.8 achievement, and a per-run frequency probe (`achievements.rates.probe.test.ts`, 12,000 simulated Classic runs). Full review: `docs/handoff-2.0/E1-achievements.md`.

- **Fifteen ids are retired, and the players who hold them lose them.** A retired id leaves `achievements.json`; `pruneEarnedAchievements` drops it from every profile on the next load (migrate, `hydrateDurable`, cloud merge). Accepted for these fifteen only, because each was a participation trophy or free: `ach-hattrick` (435 of 455 accounts), `ach-blowout` (434), `ach-four-goals` (433), `ach-goals-100` (428), `ach-solo-show` (420), `ach-giant-slayer` (416), `ach-swiss-flawless` (414), `ach-goals-250` (406), `ach-games-50` (405), `ach-all-eu` (362), `ach-open-era-title` (338), `ach-all-na` (307), `ach-all-sam` (183), `ach-all-oce` (56), `ach-all-mena` (49). The first nine happen in most runs without intent. New Wave is how 39–58 % of titles are won anyway (most of the pool is 2020+). The five single-region rosters became free in 2.0: a Region-only draft offers nothing else, so the achievement lands at the review screen. SSA and APAC have no Region-only draft and keep theirs. The XP those ids paid is not taken back (Season XP starts at 0 for everyone; `lifetime.xp` is not recomputed). `__fixtures__/preseason-held-ids.json` lost the same fifteen, so the guard in `preseasonRehearsal.test.ts` still fails if any other held id leaves the build.
- **A held id never changes meaning or threshold.** To make something harder, the old id is retired and a new id is added (Hat-Trick → Double Hat-Trick at six goals; Giant Slayer → Giant Killer, a final won against a team rated 2+ above). Tier and XP may change on a held id: the XP already paid stays, the tier is only the frame. Ten were demoted (Untouchable, Reverse Sweep, Perfect Sync, Game Wizard, Goal Machine to common; The Long Way, In Perfect Sync, Champions Only, Loaded to rare; Reunion to epic).
- **Debut stays although everyone has it.** First Lineup + Debut are the 200 XP that reach Bronze on a first run whatever its result, which is what opens the Collection and Challenges (the `RANKS` note in `balance.ts`). They, Lift-Off and First Pull are the early hooks; nothing else is meant to be earned by accident.
- **Secret achievements.** `"secret": true` in `achievements.json` (the field existed for Stone Wall and Behind the Game; nine carry it now). Until earned, the grid card shows "???" and a hint-free line (`ACH_UI.secretTitle` / `secretHint`) with no name, no description and no group icon; the tier frame and the XP stay visible. Toasts and the results screen only ever show earned achievements, so they cannot leak one. A secret is always a feat or an easter egg, never a plain volume counter the profile screen already displays, with one exception: Unbreakable (five Legacy titles in a row) is the hidden top of a visible ladder.
- **What the silent backfill covers.** `backfillSatisfiedCounters` pre-marks, with no XP and no toast, the LIFETIME counters a veteran already satisfies (now also Hard titles, every difficulty, podiums, Daily wins, the Legendary cards). It never pre-marks a run feat, a secret, or a Season system (quiz, login, missions, stars, Legacy streak, Region-only titles): those are earned live and pay.
- **Season-system achievements are judged where the fact changes.** Quiz streaks, login streaks and mission counts never pass through a run, so the store sweeps `evaluateSeasonSystemAchievements` right after those writes. Only that subset: a login can never toast a lifetime milestone. The challenge rules moved from `runStore` into the engine (`evaluateChallengeAchievements`).
- **No new persisted field.** Every new achievement reads data the profile already keeps; the persist version stays 12. Achievement thresholds stay in the evaluators, as before (they are definitions, not gameplay tunables; `balance.ts` is untouched).
- **Road to Worlds achievements live in the mode's own catalogue (extends #155).** Seven were added there, all on condition kinds the evaluator already had (two read the rc.51 cosmetic flags set at the Worlds win). No draft achievement depends on the career: with `FEATURES.careerMode` off it would be visible and impossible. Back-to-back Worlds, a low-budget Worlds and Worlds on Hard were left out because no existing signal can prove them (they need a new condition kind in `src/engine/career/achievements.ts`).
- **A full roster from one historical lineup cannot be an achievement:** the draft offers each lineup once and takes one card from it. Reunion (three players of one org) is the reachable version.

## 2026-11-12 — rc.54, the Season 1 cutover (rewards, boards, tours, the frozen archive)

Miguel's launch-day decisions, with the consequences that are not obvious from the code.

- **The pre-season pays the peak rank only (replaces the cumulative rule of rc.20).** A Supersonic Legend gets the Supersonic Legend badge and title, not the eight below. `legacy-rank` is an exact match now; the unused `exact` flag on the source is ignored. No production save is affected (v2.0 was never live); staging profiles lose the lower-rank badges on their next refresh.
- **One frozen place per pre-season board, each paying its own band.** The five boards are the ones v1.4.8 showed: rating, titles, Legacy titles, Legacy overall, regional overall (`PRESEASON_BOARDS`). A player can be Elite on one board and Third on another and gets both; the same band on two boards is one reward. Rank and board rewards are independent. `preseason.position` stays the rating place (the Hall of Fame and the board row read it); `preseason.positions` holds all five. The cloud is the only source of the places, so a sync REPLACES them instead of merging (a board frozen again before launch must not stick).
- **Tie-break at the freeze: rating, then XP, then who synced first.** On the two "highest overall" boards many accounts share the top value (56 at the top Legacy overall on 12/11), so the rating decides who is first there. An account needs a finished run to be placed, and a positive value to be placed on a board.
- **Season 1 boards count the season only.** Season Rating, Titles, Legacy Titles, the five regional title boards and RTW World Titles all read `season_*` columns, so a new season is a new race and the season-end reward can use the same "place per board" rule. A regional title is a title won with that region lock, on any difficulty and mode. The lifetime `regionTitles` exists beside the season's share for achievements.
- **Tours are once per season reset, per player, not per device or per career save** (`profile.tours`, tour id to the season it was seen in, synced with a per-tour max). The pre-2.0 one-shot flags no longer suppress anything: a veteran sees each tour once in Season 1. A tour in front holds the reward pop-ups (`intro` hold).
- **The freeze cannot run "a day later"** (the old §6-C note). Its eligibility reads the lifetime `runsCompleted`, which v2.0 keeps counting, and v1.4.8 accounts were live until the deploy. The freeze, the backup and the `xp` / `mmr` lock run together minutes before the deploy (`docs/handoff-2.0/CUTOVER.md`).
- **The frozen places are server-owned from the day the columns exist.** A trigger discards any client write to `preseason_position` / `preseason_positions` (insert or update); otherwise a player could claim a place before the freeze.
- **Public views are SELECT-only.** A view created in `public` inherits INSERT / UPDATE / DELETE for the anonymous role; a plain single-table view owned by `postgres` is auto-updatable and skips the table's row security. Every public view must `revoke all` first, then grant SELECT.
- **Season 1 has a start date and no end date.** `endsAt` / `weeks` are placeholders with no reader; nothing on screen promises a length.
- **A save migration is reported to analytics after the store finishes loading**, never from inside the persist migrate: the first event of a visit opens the session, and the profile registers what a session carries only at the end of its module.
- **rc.55: `sp-gian-community` leaves the catalogue with Miguel's final card package, and 31 real accounts held it.** They lose it from their Collection on the next load (the migrate prunes unknown ids). Deliberate removals of anything a real account holds are listed in `src/store/__fixtures__/preseason-held-ids.json` under `retired`; the rehearsal test fails for any other held id that disappears.

## 2026-11-13 — v2.0.9, launch-day rating and regional fields

- **#156 A regional field can be deepened, not only boosted** (`REGION_LOCK.fieldDepth`, `regionFieldDepth()`). The flat boost of #136 moves every opponent alike, so it cannot fix a pool with one or two elite teams and a weak rest: raising it until the top 4 is as rare as worldwide takes the title to 0%. Field depth closes a share of each opponent's gap to the strongest team drawn and leaves that team alone. Only MENA Legacy has one (0.5). Calibration target from now on: title rate AND top-4 reach AND Swiss exits against worldwide, because the top 4 pays Season Rating.
- **#157 Season Rating has a soft ceiling per difficulty; this amends #111's "no per-difficulty ceiling".** Miguel (13/11): he is against containing volume, so the ceiling only trims and never stops paying. Each difficulty has ascending steps; from a step on, a gain is multiplied by its `factor` and is at least 1; losses are untouched; Legacy has none (its table went down a little instead: 70 / 35 / 17, Swiss exit -5). `seasonRatingDelta` applies it only when it is given the rating before the run, and the history re-price of 2.0.5 / 2.0.6 uses the frozen `retuneTable` (the 2.0.6 rows): a later table never reaches back into results already paid. **No rating is taken from anyone**: the three accounts above 1,600 on launch day keep what they have.

## 2026-11-13 — v2.0.10

- **#158 Legacy joins the soft ceiling of #157 instead of getting a harsher table.** The Swiss-exit penalty is paid by the average Legacy player (half of the runs), not by the strong one, so raising it lowers the bottom of the board and leaves the top where it was. Steps 1500 (x0.75) and 2500 (x0.5).
- **#159 A pre-2.0 client may not overwrite a Season blob** (server trigger, `docs/sql/v2010-reject-stale-client-write.sql`). The client cannot fix this: the old code is already on the player's device. The trigger ignores the write (the row keeps every value) and the old client is not told, so it keeps working locally until its next reload brings v2.
- **#160 Worldwide Legacy keeps its shift (#140 stands).** The launch-day title rate of 0.7% is a property of who plays it (weak, un-reset teams), not of the field: Legacy is the mode where resetting for a 96+ team is the game, and Miguel's rule that a reset-heavy player must not win more than about 12% leaves no room to ease it with a flat shift. Open question for Miguel: whether a 94–95 team should have a real chance (it needs a different lever than the shift).

## 2026-11-13 — v2.0.11

- **#161 The profile save keeps a second copy under a key the pre-2.0 code never touches** (`rocket-draft:profile:v1:backup`). The persist contract (key `rocket-draft:profile:v1`, version 12) is unchanged: a healthy save is read from the main key exactly as before. The second copy is read only when the main key holds an older version, is missing or cannot be parsed, which is what an old tab leaves behind. Why not "trust a v11 save that still has a season block": the old code merges the season's numbers into its lifetime fields with its own rules (a pre-season XP total above the season's would become the season XP), so nothing it wrote can be trusted. Why not rename the key: every other reader (the sync's stored-copy fold, the contract test, a second 2.0 tab that has not updated yet) keeps working unchanged this way. Cost: the profile is written twice (same JSON).
- **#162 #159 is applied.** The server trigger went live on 13/11 together with a full restore point (`archive.profiles_backup_20261113`). Open: the pre-season snapshot inside the blob can still be inflated by a device that reset before 2.0.11 (the merge takes the MAX); the frozen columns of the row hold the true values to clamp it to.

\n
## 2026-11-13 — v2.0.12

- **#163 Legacy rating pays for the title, not for the top 4; this replaces the 2.0.5 rule that the average Legacy run must out-earn the average Normal run.** Miguel (13/11) on player feedback: Legacy paid too much. The points came from third / fourth places (53%), so those and the lost final were cut (17 → 6, 35 → 20) and the title kept (70). A player who reaches Legacy brackets without winning now nets about zero a run; the Swiss exit went from -5 to -3 so that he does not sink. The full launch-day table (36 / 18 / 8 / -7) was rejected on the same data.

## 2026-11-17 — v2.0.24

- **#164 A newcomer meets one pop-up, not three; the first language follows the browser.** Miguel (17/11) on the launch data. The 2.0 announcement is for players with a pre-season only (it replaces "to new and returning players alike" of the cutover build), the login calendar stays closed on a newcomer's very first login (the XP is still paid), and a device with no saved settings starts in Portuguese when the browser's first language is Portuguese. The static HTML of an English URL is still English, so such a player sees English for a moment before the page mounts, as a returning Portuguese player always has. The welcome tour is kept as it is.

## 2026-11-17 — v2.0.26, the career save in the account

Roadmap ROADMAP-RTW-2026-11-17, Etapa 1 (Miguel, 17/11: players are asking; it ships ahead of the stage gate). Recorded here and not in ROAD-TO-WORLDS-DECISIONS because it touches the rule on player saves.

- **#165 A signed-in player's career slots have a copy in the account; localStorage stays the copy the game plays from.** One row per account and slot in a new table, `career_saves` (`docs/sql/v2026-career-saves.sql`), apart from `profiles`: the profile row is pushed every few seconds and read by the board views, and a career is 230 to 350 KB of JSON (30 to 50 KB gzipped, the form it travels and is stored in). The persist contract is unchanged: key `rocket-draft:career:v1`, version 3, saveVersion 5. This amends the hard rule "player saves = localStorage only": the account copy is a backup and the way to another device, never the source.
- **#166 Careers do not merge, and a clock never decides alone.** The rule (`lib/careerCloud.ts`, pure) compares the local save, the account row and what the two last agreed on (the base: which career, which cloud revision, which local stamp). One side ahead of the base wins without a question: this device's progress goes up; a device that has not touched the career since the last sync takes the account copy (a fast-forward, with a one-line message). Both moved, two different careers in one slot, or the account copy deleted elsewhere: the player is asked, with both copies described and the newer one marked. The brief said "resolve by date": the date marks the newer copy in the notice and sets the default button, but it is not applied silently, because a device clock can be wrong and the loser is a whole career. The server arbitrates every write (`push_career_save` refuses a write whose expected revision is stale), and an answer in the notice is carried out only on the situation the player was looking at (same kind, same account revision, same local stamp); if any moved, the notice stays up with what is true now. The local stamp (`lastPlayedAt`) is now strictly increasing, since the rule compares it for equality and a clock can repeat or step back.
- **#167 The base lives under its own key, `rocket-draft:career-cloud:v1`.** It is bookkeeping (a random device id and, per account and slot, the base), written as plain localStorage JSON, not a zustand persist store and not a save, so `persistContract.test.ts` is untouched. Losing it costs the player one question (or nothing, when both sides hold the same copy), never a save.
- **#168 Deleting a slot deletes the account copy; a file only goes into an empty slot.** The delete confirmation says so. The mark is written for the signed-in account only, or, with nobody signed in, for the one account this browser has known (with two or more on record nothing is marked and the career comes back at the next sign-in, the safe mistake): on a shared browser one person never deletes another's backup. The delete itself names the revision this device last saw, so a copy another device has played since is left alone and comes back instead. A slot that holds a different career than the account does goes up without a question only when it carries that mark (the player's own delete or replace); otherwise it is a question. Export / import of a save file is for everyone, guests included (roadmap D4): plain JSON with a checksum that catches a damaged file and is not a lock, since localStorage is already editable. A file is never loaded over a career: the player deletes the slot first.
- **#169 The first release is for the `creator` grant only, which is Miguel's account alone** (`CAREER_CLOUD_AUDIENCE = "staff"`, `CAREER_CLOUD_STAFF_GRANTS`, `lib/careerCloudGate.ts`; the 50/50 Staff grant was the first draft and was dropped the same day, since other people hold it). Staging runs with accounts off, so production is the only place the account path can be checked; one constant opens it to everyone. The file export / import is not behind it. Cadence: a slot goes up 30 s after the last career action (`CLOUD_SYNC.careerPushDebounceMs`), at once at the end of an event or a season and when the tab is hidden; a tab back after a minute asks the account again.

## 2026-11-18 — v2.0.29

- **#170 The device's saves belong to one account at a time; signing out leaves a fresh guest with no careers.** Miguel (18/11) found that signing out kept the progress and that the next account to sign in inherited it, grants included; the career slots behaved the same way once the cloud save opened (#165, #168). This narrows #55.7 (the guest → account migration carries the whole profile): only a GUEST's progress and careers are migrated, and only into the first account that signs in. After that the device remembers its owner. Signing out stashes the owner's profile and moves its career slots aside on the device, and the device resets to a fresh guest (onboarding flags included, since they are part of the profile); the account's next sign-in brings both back, so "never lose progress" holds when the last push could not run. A sign-in as a different account than the owner starts clean. Deleting an account keeps the local progress and careers as the guest's, as the delete dialog promises. Devices signed out before 2.0.29 have no owner, so what was left on them is still treated as a guest's once. The three career slots stay three per device, now three per account on each device, and the account's three cloud copies come down to any device it signs in on.

## 2026-11-18 — v2.0.32

- **#171 A page whose build files failed to load repairs itself; a 404 for a build file is never cached.** A player's Road to Worlds stayed on the career shell's loading placeholder in one browser, reloads included, while his save was intact (it opens normally in the current code) and another browser played. Cause: during a deploy's propagation (version skew, a few seconds) a page from the new version asked a location still on the old one for a new chunk and got a 404; `public/_headers` gives `/_next/static/*` a one-year `immutable` Cache-Control and Cloudflare sends it on that 404 too, so the browser reused the 404 on every load; and Turbopack's runtime never settles a chunk whose `<script>` tag failed before it looked, so hydration waited forever (no error screen, no analytics). Three measures. (1) An inline script in the root layout (`lib/assetHeal.ts`, production builds only) watches the page's resource entries: a `/_next/static/` script, or a stylesheet the page applies, answered 400+ (from the network or the cache) is fetched again with `cache: "reload"`, which replaces the cached copy, and the tab reloads once; without `responseStatus` (Safari) a watchdog does the same when the app has not mounted 20 s after `load`. One repair per tab per minute, none without sessionStorage, none for a network failure or a prefetch; the next load reports it (`quality_error`, source `heal`). It also heals browsers that already hold such a 404, on their next visit. (2) The error screen's reload for a failed chunk fetches that chunk again first. (3) A zone Response Header Transform Rule sets `Cache-Control: no-store` on a 404 under `/_next/static/` (Miguel's dashboard step, docs/DEPLOY-CLOUDFLARE.md §9); the long cache on real files stays, since `_headers` cannot tell a 404 from the file. Not chosen: a short max-age for every chunk (a revalidation per chunk per load, and PageSpeed flags it) and a Worker script (the hard rule).

## 2026-11-18 — v2.0.33

- **#172 The career landing owns "Rocket League career mode"; the guide takes the guide intent; the share image and the VideoGame node are the page's own.** Miguel (18/11) asked for the best possible ranking while career-mode searches peak. Evidence: his Search Console export (17/08–16/11), PostHog (12–18/11) and a manual Google check (hl=en, gl=us). No Rocket League site puts "career mode" in a title (the two career sims say "Career Simulator" and have you play one player; the club managers that rank are downloads), so the landing's title and H1 lead with "Rocket League Career Mode & Manager Game", and the description and the new first section name what sets it apart: a browser game, no mod or download, a club rather than one player. The H1 is also the anchor text of every content page's link to it. The guide led with the same words and Google showed it, not the landing, for the head query; its titles now lead with "Road to Worlds Guide" / "Road to Worlds: Guia". The new section answers the question an AI Overview answers ("Does Rocket League have a career mode?") in neutral terms, naming kinds of projects, not rivals. A page-specific share image (public/landing, through `pageMetadata`'s new `image` option) and a `VideoGame` node for Road to Worlds replace the site image and the site-wide node on that page only. Same pass: an active team's page names its current roster in its title and H1 ("… Rocket League Roster — RLCS 2027 & Past Seasons"), the way roster searches are worded, and a short `llms.txt` maps the site for answer engines (no engine documents ranking by it; it costs nothing; robots already allows every crawler). Not done: a page aimed at a rival's name ("rlcs draft" is draftrlcs.app's brand and a navigational query; Google's AI Overview already names Rocket Draft there), separate thin pages per platform ("career mode mobile", "… ps5"). Kept: the URL `/rocket-league-manager` (indexed and ranking; a move would reset it).

## 2026-11-17 — broadcast package pilot (unreleased, awaiting Miguel's approval; #173–#176 were #164–#167 on the design branch before it met main v2.0.33)

- **#173 The interface follows an RLCS broadcast package: solid matte surfaces, hard corners, colour as team bars; glow and motion are reserved for rarity and rewards.** Miguel (17/11) asked for the generated look to go and chose this direction over a filter-only pass. The audit found the look came from a few shared primitives: one glass panel for every container, wide-tracked caps labels above every title, outlined chips, a halo on the primary button and three ambient glows behind every page. Design read: game hub and draft flow for RLCS fans, broadcast graphics language, ENERGY 2 / RHYTHM 2 / MOTION 2. Rules that follow: a panel is opaque; a top bar on a panel marks a real state (selected, live, which side a mode belongs to) and is never decoration; a status tag names a real state ("Live" only for a series being played); one filled button per screen; a kicker stays only where it says what the title does not. The skewed orange tick before section titles is the motif and stays. Supersedes the "Dark premium theme" note in `globals.css`.

- **#174 The direction lives in `DESIGN.md`; the first pass of #173 was a filter without one.** Miguel reviewed the first pass (17/11): not close, in places worse, be bolder, keep the esports desk. Cause: the pass removed glass, glow and tracking and added nothing, which leaves the sterile default (dark boxes, thin grey lines, small radius). Decision: write the direction before the code and hold every screen to it. ENERGY 3 / RHYTHM 2 / MOTION 2. Blue and orange are two sides shown as solid fields; paper white is the accent; the 12 degree cut is the one motif (title slab, primary button, active tab, stripes) and is used nowhere else; titles are heavy italic and large; a page mixes blocks, lists and strips instead of repeating one box. Display face: Industry, chosen by Miguel. Open: Industry needs a licensed webfont with the full character set before it can ship (the files supplied are a personal-use trial with 66 characters); until then Barlow Condensed is the shipped stand-in. `AGENTS.md` now points UI work at `DESIGN.md`.

- **#175 Third pass: minimal and premium, with the card as the reference object.** Miguel on the second pass (17/11): on the right road but overdone. Too much bold, interfaces too strong, the bar on the top edge of a panel reads as generated too, too many italics, and the draft cards (the best-looking part) no longer matched the rest. Decision: ENERGY 3 becomes 2, and the chrome is cut from the cards own stock instead of competing with them. Night-blue floor and boards (the common card body), hairline frames, corners stepping up to the card (3 / 7 / 12 / 14). Nothing heavier than Demi, text never heavier than Medium, enforced by loading no heavier file and turning synthetic bold off. Italic only on the wordmark. Gone: paper slabs, slanted buttons, stripe fills, solid orange and blue fields, the top bar on panels (state is a coloured hairline). The two modes on the Home use the gold and blue card frames because they are the two largest cards in the game. `DESIGN.md` rewritten; #174 stands for the process (direction first) but its visual rules are superseded.

- **#176 Fourth pass: the solids and the title highlight come back with a card finish; weights go up one step; the system reaches the career.** Miguel on the third pass (17/11): now too light. Bring back the solid blocks on the Home with a more premium air, bring back the highlight on titles, heavier weights are fine, less air above the Home title, no italic on the header logo, then go on to the career, a little bolder, and remove the generated look from everything. Decision: the two Home modes are solids again (orange draft, blue career) but rounded to the card corner with the card sheen and texture, and their actions are inverted; section titles are a paper slab with the orange chip in upright Bold (`.title-slab`, so every screen that uses `SectionTitle`, career included, gets it); Bold is the title and button weight, Demi the label weight, text 400 / 600, Black and Ultra stay out, italic stays on the Home wordmark only; the season rating sits on a paper cell. Career: no blurred orbs behind panels (7 removed), no glow on a state (bracket cells, selected tiles, ladder highlight, calendar and match-centre buttons were the old gradient plus halo), the career tab bar is solid and marks the current tab like the main nav (ink text, orange rule). Gold glow stays on trophies, titles and champion saves: that is reward. The layouts Miguel tuned in rc.40 to rc.50 were not touched.

- **#177 Fifth pass: a board is drawn once; the career HQ has a stage and a flat rail; the shell is designed.** Miguel (18/11): the identity is good, now review every screen in depth, the career first, bento cards and hierarchy, and publish to staging. Findings of the audit against the rulebook: boards inside boards on the HQ (each block drew its own panel inside the screen's), about ten boards of equal weight, a tab bar left at its starter value (12px text links), icons in tinted tiles, a chip hanging under locked market cards, pills on tags, 9 and 10px labels, em dashes across the career copy, an arrow on almost every link. Rule kept from here on: a box is drawn only around one object, and never inside another box; a list inside a board is hairline rows. One filled button per screen (the HQ had three). The em dash is out of every player-facing string, replaced by a colon, a comma or a full stop; a lone dash for an empty value is a hyphen. Mobile, the event weekend and the copy rhythm pass are still to do.

## 2026-11-24 — the phone redesign (v2.1.0-rc.5, staging)

Miguel (24/11): players complain about the phone and leave; redesign every
screen for it, nothing extra on screen and nothing missing. Plan, audit and
measurements: `docs/redesign/MOBILE-PLAN.md`. Rules: `DESIGN.md`, "Phone".
The career's side of it is R148 in `ROAD-TO-WORLDS-DECISIONS.md`.

- **#178 The phone gets its own layout under 640px, and desktop is not touched.** Everything is `max-sm:` classes and one phone block at the end of `globals.css` (unlayered, so it wins over utilities without `!important`). The same components render on both: a phone layout is a CSS state or a phone-only twin (`sm:hidden`) beside the desktop one, never a second screen. Checked after every stage at 1280px by computed style.
- **#179 A run has no site navigation on a phone.** `PlayView` sets `html[data-immersive]`; the bottom nav, the footer and the play strip are off while a run is in play (every destination on the nav left `/play` and reset the run). Setup, review, tournament and results end in a dock over the bottom edge (`.action-dock`), which replaced the floating action bar. While picking, a fixed team dock (three players, coach, reserve) replaces the pitch, which comes back on Review. Toasts open from the top: they covered the docks.
- **#180 Home on a phone: both modes inside the first screen.** The hero, the two modes and TODAY were cut from 1,820px to 1,129px; Discord and "Buy me a coffee" left the phone hero for the end of the menu; the header keeps logo, language, rankings, settings and account. The search text under the menu stays as it is.
- **#181 Hub lists on a phone.** Challenges are a grid of compact tiles, two to a row (opponent and its overall, the name, the kind, then the rank that opens it, the stars or the XP); the brief and the three star goals are in the briefing the tile opens. Stage 5 first drew them as rows and Miguel asked for the grid back (24/11). The Collection shows three cards to a row and every rarity open (stage 5 closed the empty ones; Miguel: it can come open). Achievement groups and the Profile's season track open on demand (`PhoneFold`), the only place a section is folded: 114 rows are the content there. Leaderboard boards and filter chips are one row that scrolls sideways.
- **#182 The 44px / 11px rule stays global, as a floor.** Stage 6 was to replace it with per-component sizes. Measured instead: with the screens redesigned on top of it, it distorts nothing that was found (links inside running text are rare and the content pages' closing links are standalone), while removing it would shrink targets on every screen already checked. It is documented as "the phone floor"; the dead bars it carried (`.mobile-action-bar`, `.mobile-action-space`, `.mobile-results-space`) are gone.
- **Not done:** a physical phone and Safari; a signed-in profile and an album or challenge list with progress were not seen; the Results ceremonies (unlock, rank-up, Legacy) still play one after another; the Profile is still about five screens; event playback keeps its controls above the series.

## 2026-11-24 — the Daily's best draft (staging)

- **#183 A finished Daily shows the best draft the day allowed and a percentile against simulated drafts; neither feeds back into the game.** Miguel (24/11) picked the daily habit (PLANO-PROXIMO-NIVEL §5); the RLCS Draft rival already shows an optimal draft. "Best" is the highest team rating the game itself computes (`rating.total`: players, coach, sub, org, chemistry, specials), not a tournament result, which depends on match rolls and would make the "optimum" a lottery; on a day whose objective caps the overall (Underdog) the best draft is the strongest one at or under the cap, since the strongest team overall would miss the day's point. It is computed on the device, not shipped as a generated JSON: an exact search costs about 0.1 s on a desktop (0.4 s worst over the reviewed year), runs in 10 ms slices so a phone never stalls, and stays correct after a dataset edit, which a pre-computed file would not. The analysis starts from the same `createDailyDraft` the run uses, on a copy of the day's RNG, and its bots draw their choices from their own RNG, so a daily's offers, rolls and opponents cannot change (the 365-day store replay is the reference). The percentile is honest about its source: 200 seeded bots of varied taste, labelled "simulated drafts, not real players" wherever the number shows; when a real Daily board exists, its distribution replaces the bots through `ScoreDistribution` (`source: "players"`) without other changes. The share line carries numbers only, never the roster, so posting it spoils nothing. The panel appears only on the results screen, after the day is recorded.

## 2026-11-24 — friend duel by link (O2, staging)

- **#184 The friend duel is an exhibition with its own, profile-free draft rules.** GAME-DESIGN has no duel. A duel is a Classic or Quick run whose seed, mode, difficulty, region and overall visibility travel in a link; the draft follows the Daily's path (a fixed seed, nothing read from the profile or the date): the special-card table is `DUEL` (Diamond rarities without national teams, baseline odds) for everyone, no event cards, no national-team draw, no rank gate. A normal run cannot be shared as it is, because its offers depend on the player's rank and the day's event cards. The bracket takes its own seed derived from the run seed, so the field is the same whatever rerolls each side spent (the Daily does not do this; its field follows the draft's RNG). The duel grants nothing (no XP, Season Rating, cards, achievements, missions, history or Legacy unlock): the seed is known in advance and can be replayed until it is perfect, which is the reason authored challenges pay only once. Results compare by placement, then Swiss wins, playoff series, games won, goal difference. The link carries a check value against edits and cut links; it is not a signature, so a score typed by hand with a valid check still opens (accepted: no server, nothing is at stake). Up to 6 runs per link (the first and the latest replies). Any combination of difficulty and region opens, Legacy included, since nothing is earned.


## 2026-11-24 — v2.2 Pro, slice 1 (staging only, `FEATURES.proCareer`)

- **#185 The player career (Pro) persists under its own key, `rocket-draft:pro:v1` (version 1), with three slots of its own.** Miguel (24/11) wants player and manager careers on the device at the same time, more than one of each; sharing the manager's three slots would halve both and put a second save type behind every career screen. So `persistContract.test.ts`'s `CONTRACT` gains a fifth line on purpose; no existing key or version moves. It persists only `{ slots, activeSlot }`; its `migrate` is additive (it keeps every slot it can read and pads the list to three), so a later shape change bumps the version and adds a step without losing a career. A `ProSave` holds the same `clock`, `world` and `competition` types as a `CareerSave`, so the future bridge to a manager career in the same world (R150) needs no migration. Not yet: the account copy (`career_saves`, #165) and the per-account device ownership of #170 cover the manager slots only; the Pro joins both after the Etapa 2 gate, before it reaches production (staging runs with accounts off).

## 2026-11-26 - v2.2 integration (staging)

- **#186 `agePassAndIntake` keeps `world.formerSquad` in every build, and the two flag-off digest tests pin one field of the save instead of hashing the whole of it.** A sold founder's id (`fic:{region}:starterN`) comes from no world generator; `WorldState.formerSquad` is what lets it resolve after the sale, and `agePassAndIntake` rebuilt the world without it, so after the next season rollover the founder stopped resolving and his buyer fielded a stand-in. The board front found it (its handoff called it a base bug), and the fix is NOT behind a flag: a flag-off career with a sold founder now differs from rc.6 by exactly this, and the two flag-off digests (`careerBoard.flagOff.test.ts` season 2, `endlessFlagOff.test.ts` seasons 2 and 3) were refreshed once for it. Every other flag-off byte is unchanged. The second part is about how those digests are kept: both hashed the whole save, `createdAtAppVersion` included, so every version bump failed them for a reason that has nothing to do with the game. They now hash the save with that one field set to a fixed string (`2.1.0-rc.6`); nothing else is excluded, so a real change still fails them. A future deliberate change to flag-off behaviour refreshes the digests and says so in the changelog's Fixed or Changed section.

## 2026-11-27 - v2.2 rc.6, ORGMODE UI-A: the way in (staging)

- **#187 The career door is the second screen with two solids, and each solid has a picture window.** `/career/new` with `FEATURES.realOrgStart` opens on two things the player enters: found a club on the career's blue (the Home's career card leads here) and take over an organization on orange. DESIGN.md allows solids for "the two modes on the Home"; this is the same case (two ways into the game, side by side, each finished like a card, each action the solid's inverse), so it is the one other screen that carries two. Each solid has a dark window cut into its top (the card's picture window, `--bg` inside a hairline): the crest builder's own crests in three stages, and the current logos of the two most storied first-season organizations of EU, NA and SAM. Logos are drawn in their current version, not the 2020 era variant: several era logos are black and vanish on the window. The window is the only box inside the solid; the facts are rows under hairlines in the solid's ink.
- **#188 The pick's chosen row carries the orange inset rule on desktop too.** The organization list is one board of rows per tier (rows, not boxes); the chosen row takes the tint and the 3px inset rule `.phone-rows` gives a chosen row on a phone, at every width, because a row inside a board has no hairline of its own to colour. It is the row's state, not a bar on a panel's edge.
- **#189 The player's own mark has one door (`UserOrgMark`).** Every screen that draws the player's org (HQ squad cards, Club, top bar, Saves, OrgMark `"user"`) goes through it: an established org (`identity.realOrgRef`) wears its real logo, a founded club its crest. `userOrgMark.test.ts` fails when a screen draws `identity.crestId` or `meta.crestId` by hand.

## 2026-11-27 - v2.2 rc.6, ORGMODE UI-B: the board (staging)

- **#190 The season plan is three cards on desktop and one board of rows on a phone, from one markup.** The plans are a radiogroup inside `.phone-rows` with `sm:grid-cols-3`: at 640 px and up each plan is a `.panel` card and the chosen one takes the orange hairline; under 640 px the same buttons become rows and the chosen row takes the `.phone-rows` inset rule. Money (budget, bonus) is set as figures; confidence is one line ("+12 if met · −15 if missed") because it is a swing, not an amount. The board's proposal is a tag (a real state) and preselected. One filled button: "Accept the expected plan".
- **#191 The Board page has one object.** The chosen objective is the page's one strong board (`panel-strong`): the sentence large, the progress as a figure with its bar, the band at the start and now (green or red when it moved). Every other section has its own shape (brief as a paragraph, ultimatum as a board on an orange hairline, other asks as a list on the floor, confidence as a figure with a meter and a log, standing as a tier strip with a track, the manager as a strip of figures, the money as a strip that opens Finances). While the plan is pending, the plan is the object; at the review the verdict is, and the objective board is not repeated under it.
- **#192 The confidence meter's fill takes the state's colour.** Ink above the warning line, orange between the lines, red under the ultimatum line; the two lines are drawn on the meter and named in place (the ultimatum's label ends at its line, the warning's starts at its own) so they never collide at 320 px. It is the meter's value, not a decoration: the HQ block and the phone row read the same colours.
- **#193 Standing reads as four tier cells and a track.** The org's tier cell takes the orange hairline (its state); the track carries the marker, the next tier's promotion line (green) and the relegation floor (red), each said in a sentence under it. The promote and keep lines differ (R167), so the tiers are not drawn as segments of the track: a segment would put a mid-table org at 20 inside "underdog".
- **#194 On a phone the plan's action sticks to the bottom edge inside its board.** The three plans are longer than one phone screen, and the action sits in the HQ day card (not a direct child of the screen root, so `.action-dock` cannot carry it). The button's wrapper is `sticky` above the bottom bar under 640 px, bounded by its own board, so it rides along while the plans scroll and stops at the board's end. The day card's `overflow-hidden` became `overflow-clip` (same clipping, no scroll container), or sticky would not engage.
- **#195 The door's sentence is desktop only.** At 375 x 812 the second door's action sat behind the bottom bar. On a phone the doors keep the picture window (slimmer), the title, the three facts and the action; the one-sentence body shows from 640 px. Both actions are on the first screen at 375 x 812 (measured: the takeover action ends at 750 px, the bar starts at 755).

## 2026-11-27 - v2.2 rc.6, ORGMODE UI-C: money and operations (staging)

- **#196 An established org's Finances lead with the season budget, above the balance strip.** The founded club's focal object is the balance; an established org's is the board's allocation and what is left of the season's money, so the budget board comes first and the three-figure strip stays under it as the weekly statement. Two large figures share the screen's first block (the allocation and the season's end); the allocation is the bigger one and the strip below is one size down.
- **#197 The season's money is one bar of spent, committed and free, sized to the money, not to the allocation.** `seasonBudgetOf.free` is the balance plus contracted income minus commitments, so spent + committed + free equals the cash carried in, the board's money and the income: the bar is that total ("the season's money"), with the allocation as the figure above it. A bar sized to the allocation would not add up whenever the org carried cash in or earned prizes. When the commitments pass the money, the free part becomes a red "Short" part and the sentence under the bar says by how much (a functional colour, not a highlight).
- **#198 Before the season plan the allocation figure shows the board's proposal in the faint ink, never the red day-one projection of `free`.** The pending state names the plan and links to the Board page; the season's-end figure adds the proposal, as UI-B's money strip does.
- **#199 Operations show one camp, the tier the org runs.** An established org always runs the structured camp (engine decision); listing the lighter camp with its own run button would run the other one.
- **#200 Releasing a retained staff member asks once (a modal with Keep / Release).** The retainers an org inherits are the cheapest lever on the wage line and a release is not undone for free (re-hiring is at the going rate), so the action states what it saves per split and per week before it happens. Hiring stays one tap, as on the founded ladder.
- **#201 The established org's words live in the copy, at the paths of the words they replace (`orgmode.words`).** `components/career/orgCopy.ts` merges them over the career copy for an established save (`useActiveCareerCopy`, `useOrgCareerCopy`); a founded club gets the copy object itself. One test checks every replacement exists at its path with the same type and never says "reputation".

- **#220 The mood is a face and a word; only the extremes carry colour.** Five line faces drawn to the icon spec (24 grid, 1.8 stroke, `h-4 w-4` inline) live with the locker room (`locker/lockerUi.tsx`), not in `ui/icons.tsx`: they are one glyph with five mouths and nothing else uses them. Angry is `--bad`, delighted `--good`; unhappy, settled and content use the text greys, so a squad of three moods does not turn the board into a traffic light.
- **#221 A player's face is his overall in the Draft's rarity frame.** The game has no portraits; the locker room's rows, the talk and the mood sheet use the HQ reserve row's framed overall (`card-frame card-<rarity>`), the card being the reference object.
- **#222 The manager's own post is a board with a blue hairline.** In the fan feed and in the HQ composer the manager's post sits in a small board (`border-blue/40`) with the club's mark, so it reads as his among the fans' rows; it is the information blue, never a fill. The receipt is a red tag (a real state) and quotes the post inside a grey hairline.
- **#223 The desk's tab strip scrolls sideways on a phone when it has four views.** With the fan feed on, Inbox / Newsroom / Transfer window / Fans no longer fit 320 px (PT does not fit 375): the strip scrolls like the inbox's filter chips and the open view is scrolled into the middle. Flag off, the strip is unchanged.


## 2026-11-27 - v2.2 share kit (staging)

- **#202 Share images are cut from the cards' stock.** The floor, a strong board with the card texture, the placement or headline on the paper slab with its orange chip, figures set as numbers with a quiet label, and the roster as the game's cards drawn in their rarity frames (body and border gradients of `globals.css`, special photos, flags, crests). Glow appears only where DESIGN.md allows it: a card's rarity and a title (the gold frame of a champion run or a Worlds-winning club). Two formats: post 1200 × 630 and story 1080 × 1920 (story content kept between 220 and 1700 px for the Instagram bars).
- **#203 One share sheet, channels as plain links.** No social SDK or script: WhatsApp, X, Reddit and Telegram are their share URLs, the image goes through the Web Share API (files) or the clipboard, and nothing leaves until the player picks. The channel buttons carry their names, not brand logos (the icon set has no brand marks, DESIGN.md "Icons"). The sheet's one filled button is Share (Download where the browser has no share sheet).
- **#204 The Daily post carries a square per series (green won, red lost).** The one place an emoji appears in the game's words: it is the player's post, read outside the game, and the square grid is how daily-puzzle results are recognised in a feed. Miguel may refuse it (the grid is one function, `roadGrid`).
- **#205 The Home has a fourth section, "With friends": a pair of boards** (the duel, the invitation) between Today (a list) and Your progress (a strip), so no two sections share a template. The duel starts in one click on Classic, worldwide, with the last difficulty and overall setting (a locked difficulty falls back to Normal).
- **#206 Share links point to production with utm tags; the duel link keeps the current origin.** A post made from any build brings friends to the real game and reads as a share in analytics; the duel link is the game's own state (seed and runs), unchanged from v2.1.
- **#207 Sharing earns the Ambassador title on the first share, by any channel.** The game cannot see whether a post went out (a link opens another site, a copy may never be pasted), so the action in the sheet is the fact, as Miguel asked on 27/11 ("adicionar um título"). It is a profile mark (`share-first`) on the run marks' list, so the persist contract and the account row are unchanged. A reward for friends who actually came to play needs evidence the client cannot fake; it waits for Miguel's choice (server referral or duel replies, PENDING-COSMETICS.md).
- **#208 Friends brought to play are counted on the server, per browser, after a first play.** Miguel chose the server count over duel replies (27/11). The code belongs to an account (a guest's links carry none, so the share sheet invites guests to sign in); the friend needs no account. A claim is sent once, by a browser that had never played when it landed and has now finished a run or a career event, so a returning player clicking a link never counts. The server refuses the owner's own code and caps a code at five claims a day: the claim function is callable with the public key, so a script could otherwise fill a code in seconds; with the cap the banner takes a day of scripting, which a cosmetic can live with. No IP is stored (privacy page, "Invite links"); IP-based limits stay possible if abuse shows up.

## 2026-11-27 - rc.9 DS front: type, spacing, chrome, Squad

Miguel on rc.8: the look is heavy, letters too tight, white bold piled up, no hierarchy, no room. Deviation from the earlier DESIGN.md "Type" table (Bold 700 to 800 for every title and button, caps everywhere, 0.02em tracking).

- **#209 The weight ladder steps down one weight, by role, globally.** Bold (700) for the one title of a screen (`h1`) and the key figure of a block (display text at 24px and up); Demi (600) for section and card titles (`h2`, `h3`, `.card-title`, the slab) and for display text that asks for `font-bold` (buttons, names, row figures); Medium (500) for `font-semibold`/`font-medium` display text (nav, tags, labels). Applied through unlayered rules on the utilities the screens already carry (`.display.font-bold` and so on), so the 800 call sites change without touching them. Reason: one decision in one file is the only way 600+ elements move together; the alternative (editing every screen) is the wave-2 fronts' job and they now inherit the floor.
- **#210 Industry's Black file is no longer declared.** `font-extrabold` resolves to Bold; nothing renders at 800. Saves a preloaded font file.
- **#211 Tracking is set by role, not per element.** Caps under 16px 0.07em, caps 16 to 18px 0.05em, caps titles 0.03em, mixed case 0.005em (Chakra: 0.06 / 0.045 / 0.025 / 0.01). The old `.display` rule (unlayered, 0.02em) had been silently overriding every `tracking-*` utility on display text, which is why letters read as glued.
- **#212 Card titles, names, dates and headlines are mixed case.** Caps stay for section titles (the slab), tabs, tags, buttons and labels. Body text 15px / 1.55 on desktop and 14px on a phone, secondary 13px, done by retuning Tailwind's `--text-sm`/`--text-xs` for the text face only (display text keeps 14 / 12 so buttons and tags hold). Spacing scale 4 to 48 as tokens; a board written `p-4`/`p-5` gets `--panel-pad` (16 phone, 24 desktop) and `.card-head` follows it.
- **#213 Type lab: Chakra Petch on staging and dev.** OFL files in `src/app/fonts/` (latin and latin-ext, 400 to 700, 700 italic for the wordmark), declared with `preload: false` so production never fetches them. `html[data-type]` swaps the variable set; `?type=` and a plain localStorage key (`rd-type-lab`, not a persist key) remember it; the Settings control renders only when `STAGING_BUILD` or dev. Default stays Industry.
- **#214 The kicker is Medium, 12px, in the faint step, and its colour yields to a caller's utility.** The label is the quietest of the three text steps; a kicker that names a state (the locker's "waiting for you" in orange) can colour itself.
- **#215 Career top bar: one figure.** The date is the bar's figure (17px Demi, mixed case); the club name is mixed case; budget and reputation are 15px Medium under faint labels. Tabs are Medium caps, the current one Demi over the orange rule; desktop tab padding tightens under 1280px so the ten tabs keep one row at 1024.
- **#216 Toasts.** News: the blue masthead spans the card and holds the X (the X's room is reserved inside the band, not as padding around the whole toast); the headline is mixed-case Demi. Mail and the rest: one hairline in the source's colour (no ring on a border), the icon without a tinted tile, the source as a kicker with the sender beside it, the subject in the display face, no repeated "Mail →" footer (the whole toast is the link). `line-clamp` works again.
- **#217 Squad is built around who plays.** The starters board is the focal point (team rating as its figure); roster stability is one faint line inside it (orange only when the next new face costs points). Bench and coach are a board each. Contracts take the rest of the left column: sorted by end date, column heads, each row reads who (face, name that opens the sheet, role, age, mood), when it ends (or weeks left in orange), what it costs, then renew, list and release as quieter controls.
- **#218 Morale lives with the players.** The mood shows on every starter and bench tile and on each contract row, where it opens the player's mood sheet. The locker block, under the season stats in the right column, keeps what asks for the manager: talks, promises, and the standing of his word as one line. Read through the existing view helpers (`moodOf`, `moraleOf`); the LOCKER front's engine is untouched.
- **#219 A disabled primary button is a grey slab.** Faded orange (40% opacity) read as dark brown on a phone, the survey's "hard to spot" report; disabled outline and ghost buttons keep the 40% fade.


- **#225 The duel is team against team on rules the challenger sets.** Miguel, 27/11: the standings duel ("jogar um draft simples não é interessante o suficiente para desafiar alguém") is replaced. The challenger chooses the draft mode (Classic or Quick), the rerolls for the whole draft (presets 0, 3, 7; default 7), overalls visible or hidden, the region (worldwide or one region, the pool and the special table of #184 unchanged) and the seed is fixed in the link. Difficulty is no longer a rule: the series reads one profile (`DUEL_MATCH.matchDifficulty`, normal) for both sides, and the "Hard hides the overalls" lock goes with it (the toggle alone decides). Never shipped to production, so the old format-1 links are not kept: they read as "unsupported". An exhibition as before (#184): no XP, rating, cards, missions or achievements; `DUEL_GRANTS` says so and a test proves no duel module imports the profile, progression, missions or achievements.
- **#226 Both friends meet the same boards: a board is a function of (seed, slot, board index).** The classic draft draws offers from one running RNG and drops lineups already shown, so a reroll changes every later offer. The duel derives a sub-seed per (slot, board index): the lineup comes from `drawNextOffer` on a canonical draft (nothing drafted, nothing shown), the cards' specials from a second sub-seed through the scripted path, so only availability reflects the friend's own roster. A board with no pickable card for the friend (the classic draft's free reroll) is skipped on its own and costs nothing; the next index is the one the other friend would see at that index. Both may draft the same card; a friend's own earlier pick still blocks that person for them. Lineups are not drawn without replacement across slots, so the same lineup can come up twice in one draft (the price of path independence; the pool is hundreds of lineups).
- **#227 The match is a best of 7 on the game's own series engine, played in a canonical order.** `simulateSeries` has a first and a second side (draw order of the series-form rolls, ties in the overtime roll go to the first). To make the result a function of (seed, both teams), the teams always play sorted by their cards and the result is turned to the caller's A and B; swapping them mirrors the series exactly (same goals, minutes, scorers, stats). Both teams are built by `buildUserTeam` (chemistry, coach, sub count for both), both are `isUser`, same difficulty profile, no opponent shift, stage "playoff". The series rolls come from the seed alone. Per game: `buildGameTimeline` clock (regulation, overtime, goals at their minute, scorers) and `buildSeriesBoxScore` lines with running team totals, both built on the canonical series and turned the same way. Equal teams win about half of the seeds (test).
- **#228 The links: format 2, challenge and reply.** Same encoding style as #184 (base 36, FNV check, hash). Challenge: rules, seed, challenger's name and team. Reply: both teams, so the challenger watches the same series. Cards by id (specials as `id+special`, org as the lineup it was drafted from, players sorted), names cleaned to 16 units and escaped, a code of at most 1600 characters (typical reply under 700; the worst case built from the longest ids is measured in `duelLink.test.ts`). Error kinds unchanged; a format-1 code is "unsupported". Integrity check, not a signature (as #184).
- **#229 New match, and no record.** `duelRematch(reply, asker)` returns the same rules on a new seed derived from the old (`nextDuelSeed`), with the asker as challenger: they draft first and send a new challenge. A local best-of record is out of scope (the persist contract stays frozen, no stored fields). The screens read the engine through `duelViews.ts` (rules in words, scoreline, game rows, timeline rows with formatted clock, winner line, link error text).


## 2026-11-27 - rc.9 LEGACY: the absurd losses and the final overall

- **#220 The upset guard: in a Region-only Draft run, a rival's hidden lift fades out of the player's series as the SHOWN gap grows** (`DRAFT_UPSET_GUARD`, `engine/match.ts` `guardedSide`). Every regional rival plays above the overall the screens show: the difficulty shift (as worldwide), plus the region boost and, in MENA, the field depth (`REGION_LOCK.fieldDepth` 0.5 lifts each rival by half its gap to the best team). Measured (`difficulty.matrix.test.ts`, `SIM_TAIL=1`, 2,880 tournaments, live reset profile): in MENA Legacy a rival shown 10-14 below the player played 9.8 above its number on average, the effective gap was +0.4 and the player lost 27.5% of those series; 42% of MENA Legacy runs ended on a loss to a rival shown 8+ below (worldwide 0.1%). The guard keeps the whole lift below a shown gap of 5, none of it at 10 and beyond, linear between; the user's own team, AI-vs-AI series, worldwide runs, the Daily, challenges and the career are untouched (only a Region-only opponent carries `TournamentTeam.regionLift`, stamped by `initTournament` with the guard on). It moves ratings only: a series draws the same numbers in the same order (`upsetGuard.test.ts`). Rejected: a cap on the underdog's series probability (needs a probability model the engine does not have, and changes the draw count); shrinking the per-game roll by gap (moves every difficulty's curve, worldwide included); an honest display alone (Hard and Legacy hide every overall during the run, in 100% of live runs, so players judge the loss by the rival's name and their own final number).
- **#221 The guard's retune rides on it** (`DRAFT_UPSET_GUARD.boostDelta`, read by `regionOpponentBoost` only while the guard is on, so `enabled: false` restores rc.8 exactly). Removing the tail raised the title rate where the tail was (MENA Legacy 3.6 to 5.3%, OCE Legacy 7.4 to 13.3%, 2,880 tournaments each); the strong rivals carry it back: MENA Hard +0.3, Legacy +0.5, OCE Hard +0.1, Legacy +1.5. After: every region × difficulty title rate within 1 point of rc.8. What does move: MENA Legacy top 4 36% to 64% and Swiss exit 34% to 10% (the weak-looking rivals are weak now), MENA Hard top 4 76 to 83%. Top 4 pays Season Rating, so Miguel decides whether MENA Legacy needs its field reshaped (pool weights) rather than a hidden lift. **MENA compensation (Miguel 27/11: MENA was made harder because it paid too much rating; the guard must not give it back).** With the plain table the guard raised the rating points a run pays (5,760 tournaments per cell): MENA Legacy 5.66 to 9.53, SAM Legacy +13%, OCE Legacy +13%, MENA Hard +6%, MENA Normal +4%, EU Legacy +4%; every other cell under 2%. The honest matches cannot carry it back: a lift for rivals shown near or above the player takes the title rate down (MENA Legacy 3.8 to 0.9-1.9%) while Swiss exits stay at 11-13%, and a wider fade brings the tail back (end@8+ up to 17%); the old Swiss exits were the absurd losses, and a 35-lineup pool for a 15-team org-unique field leaves no room in the pool weights. So `DRAFT_UPSET_GUARD.ratingRows` gives those six cells their own placement row for CLASSIC Region-only runs while the guard is on (`seasonRatingDelta` takes `region`; worldwide, Quick, Daily and the v2.0.5 re-price keep the table): the title keeps its value and the placements that became easier pay less (MENA Legacy final 20 to 9, third/fourth 6 to 3, Swiss exit -3 to -6). Points per run are back within 1.1% of rc.8 in those cells (the others stay under 2%); the placement shares stay the guard's.
- **#222 The team overall has a breakdown that adds up** (`engine/overallBreakdown.ts`). The Review and Results screens list players + coach + sub + org + chemistry + specials beside a big number that also went through the superteam curve (above 94 a point counts 55%), the 99 cap and a rounding, none of them listed: three 99 cards with nothing else list 99.0 and read 97. The function returns labelled parts in tenths that sum exactly to `displayTeamOverall`, adding `curve`, `cap` and `rounding` lines when not zero; copy keys `REVIEW.rowCurve`, `curveNote`, `rowCap`, `rowRounding`, `rowSum`, `endedBy`, `playedAt` (EN/PT). Display only: no number moves.
- **#223 The double rounding stays.** `displayTeamOverall` rounds a total already rounded to 0.1 (96.46 reads 97, a strict round would give 96). It is not a defect a player can see: every screen, the challenge stars, the duel and the Moneyball achievement read the same function, so the number never disagrees with itself. Changing it moves challenge stars and achievements, so it is left and the breakdown reconciles with it.
- **#224 `run_completed` carries the player's series** (`engine/runSeriesFacts.ts`, `docs/ANALYTICS-EVENTS-2.0.md`): series won and lost, the rivals' average shown overall, losses to rivals shown 5 / 8 / 10+ below, the worst such gap, and the series that ended the run (rival's shown overall, the strength it played at, gap, score, round). No production event carried an opponent rating, so the complaint could only be proxied; these let the guard be checked on real players.

## 2026-11-27 - rc.9 SHARE: the invitation, the prompts, the images

- **#255 The invitation is words and a link.** Miguel: the invite "não precisa de imagem". The sheet sends a first-person message in the player's language with the game's link (referral code and utm kept), one of three by context: just won a title, plays the career, plays the draft (`lib/share/inviteText.ts`). The context is read only when the sheet opens, so the Home's first paint never reads the career store.
- **#256 The invite prompt opens once per player, ever.** Not on the first day the game is open (`login.total` of at least 2), and only at a pause that went well: the end of a podium run after five runs, or a career season review. Shown is done: any close counts. The record is one plain `localStorage` key outside the zustand stores (`rocket-draft:share-prompts:v1`, read and written in try/catch, memory fallback), so the frozen persist contract does not move. The rules are pure functions (`inviteDue`, `onTitle`), tested in `sharePrompts.test.ts`.
- **#257 The share-image prompt is sparse by rule.** After a draft title (not a duel) or a career regional, Major or Worlds title: never the first title, never the next two after a prompted one (so never on consecutive wins), seven days between two, five per device, one prompt of either kind per session, never while a ceremony, an unlock, the login calendar or any other modal is up, and "Don't show again" ends it. A lost run never prompts. Numbers: `SHARE_PROMPTS` (balance). The opt-out is a quiet line under the preview so the prompt keeps two actions.
- **#258 A share image shows the team, cleanly (revised 27/11).** The first redraw (a poster-sized headline, three tilted cards) was refused: "exageradas demais ... não mostram bem o resultado. antes estava melhor, só estava feio". The content of the original images is back, drawn quietly: every drafted card (players, coach, sub, org) as the game's own cards, straight, side by side, none hidden, in the centre of the image; the result as a title-sized line (Demi caps, 52 px on a Post, 72 on a Story) with the mode and the difficulty above it, the path in one sentence and the road as small squares; the run's three figures (team overall in paper white, chemistry, the Swiss record). A career shows the crest, the club and the manager, the title won or the season, the series record (paper white) and the prize money, the trophy shelf as four quiet figures, and the starting three plus the coach as cards wearing the crest. No tilt, no overlap, no glow beyond the cards' rarity (the title frame is a gold hairline with no light); orange once, in the wordmark.
- **#259 The profile banner personalises the image, behind the content.** The equipped banner (through `resolveEquipped` and `bannerArtSrc`, so the manifest decides which art exists) is a band behind the top, faded towards the content, laid at the strongest opacity from 0.5 down that keeps every text box over it at 4.5:1 against its worst pixel; if none passes, the stock stays plain. Measured over all 27 catalog banners: the worst case still drew at 0.34 (story) and 0.22 (career post) with 4.52 to 4.58:1.
- **#260 One signature per image, banner contrast re-measured.** The wordmark and the link sign each image once, at the foot. With the new layouts the banner draws at 0.18 to 0.22 behind a run image and the Story (the title line and the figures sit over the band) and at 0.5 behind the career Post, every text box at 4.5:1 or better (worst 4.53:1, `challenge-banner-back-to-basics`). (The first version of this entry dropped the career story's cards; #258 revised brings them back.)
- **#261 The share bench is development only.** `SharePreviewDev.tsx`, `lib/share/devPreview.ts` and `career/share/careerPreviewDev.ts` load through a `lazy(import())` inside `process.env.NODE_ENV === "development"` in `FriendsSection`; a production build folds the branch away and never emits the chunk. They stay in the tree because the evidence images are drawn by them from the running app (`window.__rdShare`).
- **#262 A share-image cosmetic is proposed, not built** (PENDING for Miguel): a "frame" slot that sets the image's hairline frame and corner mark (the gold title frame stays earned by a title). Details in `docs/handoff-rc9/SHARE.md`.
- **#263 The inbox is a list and a reader, and a mail that needs an answer says so.** Rows hold sender (faint), subject (ink while unread) and date; the one tag a row may carry is "Reply needed" (`mailNeedsReply`). The open message shows the subject as its headline in mixed case, the kind as a kicker and the one action under the text, primary when a reply is needed and secondary otherwise. With nothing open the reader shows two figures (unread, reply needed). Escape closes the open message (on a phone it returns to the list; it yields to a dialog). Greeting and sign-off are no longer printed (`mail.greeting`/`signoff` stay only for `resolveMail().body`, which a test reads).
- **#264 News is headline rows, not a feed of cards.** The newsroom is one board: a masthead (the desk's mark, unread, mark all read), quiet text filters, one lead in mixed case, then rows under hairlines (headline in ink, one body line only when it adds a fact, then subject, region and date in faint, the action last). A story whose title carries the fact has no body. On a 320 phone the masthead wraps to two rows instead of squeezing the name into a five-line column.
- **#265 Titles follow the owner's 27/11 rule.** Board and section titles on these screens are `.card-title` or the section slab (caps); headlines, names, option names and the club's own name stay in mixed case. The Club page's identity block is the club name large, the manager and region as one quiet line and four figures with labels under them.
- **#266 Saves are rows of one board.** A career is a row (crest, name, season and week, manager, difficulty, two figures, Resume as the one filled button, export and delete as text); an empty slot is a row with one outline button. The account state is one quiet line, shown only when signed in.
- **#267 The wizard's step titles are the step's name, in caps; option names are mixed case.** The sub line says what the choice changes (rivals and Worlds slots, who joins the first three, what the pick stays for) and no step has a kicker above its title. Difficulty cards list what differs, once.
- **#268 Follow and the announcements use the type system.** The follow board's titles are card titles; its empty state gives the reason (an event you are out of appears here) and the way back to HQ. The announcement modal's headline is a news headline (mixed case); its masthead is a kicker.
- **#269 Copy: facts end the line.** News and mail bodies end on their last fact (no aphorism, no closer), a headline carries what happened, a short label or hint carries no full stop, and PT never leaves an org or an event after a bare preposition (orgs take "a/à/da/na", events take "o/do/no"). Dead keys went out after a grep (`news.feed.newIn`, `leftScene`, `tpl.sponsorDropped`).

- **#280 One list of parts for the team overall.** Review and Results show the same `OverallParts` list, built from `overallBreakdown`: the players' average, then coach, substitute, organization, chemistry and specials, then the top-end curve, the cap at 99 and the rounding when they are not zero. Every row carries its sign in a chip and is drawn as well as read (a bar out of 99 for the average, a small bar from a centre line for each adjustment, green for a gain and red for a cost, one scale per team); the rows add up to the large number beside them (above it on a phone). The curve has one plain sentence (past 94 each point counts 55%, so the team number grows slower than the cards), shown once, under its row. Three 99 cards no longer read as an unexplained 97. Hidden modes (Hard, Legacy) keep "??" until Results, where the cards flip and a tag says "Overalls revealed".
- **#281 The series that ended the run is shown game by game.** On Results, "Who ended your run" lists the games (Won / Lost, overtime, the player's goals first), the rival's overall as every other screen shows it and, when it differs, "Played at N" (what the series was played at, from `runSeriesFacts`). Display only: `runEnd.ts` reads the finished tournament. Above the strip, both teams' marks sit around the series score (the player's loss in red). The title wraps on a phone instead of truncating the rival's name.
- **#282 Zero parts stay listed.** Coach 0.0 or Organization 0.0 is a fact ("your coach adds nothing"), so the rows are not hidden; only the curve, cap and rounding rows appear on demand.
- **#283 A reset says what it does.** In a challenge the reset modal says the same challenge restarts and is the same for everyone; in the Daily, that today's draft restarts with the same teams and offers; elsewhere a new draft starts on the same difficulty. Seeds and draws are untouched (EN and PT).
- **#284 Names stay mixed case on Results.** The highlight rows (best player, biggest win, toughest loss) and the achievement names read in Demi mixed case, not caps; card, section and screen titles stay caps.
- **#285 Phone fixes the ladder exposed.** The Worldwide key takes a full row on a phone (the word did not fit a quarter of 320 px); the collection's two album tabs share the width and stack their count under the name; a locked card shows its type only (the rarity is the section's title) at 11px; the Draft Lab tag no longer truncates beside NEW; the bottom nav gives Challenges and Collection more room under 360 px. The primary after a draft (Start tournament) and after a run (Play again) is flat orange with dark text, 44 px, docked at 375 and 320; the "dark brown" a player reported was the old faded disabled primary (#219) and the 0.4 s fade-in of a page, not a state of the button.
- **#286 Copy rule for the core groups.** A short label, title or hint ends without a full stop; a blurb that restates its title is cut; a key is deleted only after a grep for its name and for dynamic access (`grant-${id}` in `sourceLabel.ts` kept the COSMETICS `sources` that the audit listed as dead). EN and PT stay keyed alike.
- **#287 The changelog page is left to the owner.** `CHANGELOG_PAGE` (1,486 words, current entry 2.0.0) was not touched; the audit proposes collapsing everything before 2.0.0 into one line.

## 2026-11-27 - rc.9 HQ front: HQ, Calendar, Standings, Season review

- **#240 HQ is the day and its one action.** The day card (the date as the figure, the week strip, Play) or the pending decision is the only strong board and the only filled button; the training block carries the cycle's growth and the week's scrims under the plan they come from.
- **#241 The season plan is one choice of three cards.** rc.8 drew three boxes of four bold figures each. Each plan is now a card: its reach as one to three bars, the goal, the bonus if met as the one large figure, budget and confidence swing under a hairline. The board's proposal is preselected and tagged in orange; the picked card is the orange hairline; one Accept under them. While a plan (or an org's mandate) is pending, the season-goal board is not drawn at all: the decision above is the goal (rc.8 showed two contradicting goals).
- **#242 The goal rows say a reward once.** An org's board words the target's and the stretch's reward alike, so the line shows on the target only; a founded club's differ (+1 / +2 reputation) and keep both.
- **#243 Calendar opens on the next stop.** What the player decides is how far to move the clock, so the first board is the next stop (name, date, days away) with Continue and +1 day; then the month; then the stops after it as rows. Event days are a hairline in the tier's tone plus the tier icon, not a tinted fill; the window is a pale blue cell; today is the orange hairline. The window banner, the season and split badges and the per-stop boxes are gone.
- **#244 Season stats on HQ.** The season's player stats board sits on HQ on desktop and phone, with an honest empty state ("No series played yet this season") and nothing when box scores are off.
- **#245 Goal status is a tag only when it is a state.** Met, missed and out of reach get a tag; a goal in progress has none.
- **#246 The user's row is weight and a hairline.** In Standings, the final table and the title race the user's row is his name in Demi between two orange hairlines (our side, the state colour); the fill and the orange "You" tag are gone. The Season review shows only podiums as cards (titles gold, with the trophy) and counts the other events in one line: all eighteen events as equal boxes were a wall (R-14). Form chips share one tint (gold for a title, red for an early exit); the points stay the loud column. On a phone the standings stay a table of rows (they were a card per team).
- **#247 The Season review tells the season in order.** First what was won (outcome as the title, the grade as the one large figure, rank, points, titles and prize money as figures, then each event of the season as a card, titles in gold with the trophy), then what the goal paid, then what changes next (contracts, board, next season's books), then the detail (squad growth, final table, titles and record), then the one action. Duplicated figures (balance and reputation twice) and the glowing grade stamp are gone.

## 2026-11-27 - rc.9 TRAIN-MARKET: Training, the Market, the sheets, the money modals (written at integration from `50338431`)

- **#248 Training is built around one decision.** What the squad works on this cycle and how hard. A running plan leads with its gain as the figure and its four choices as rows that say what each does, with "Adjust plan"; with nothing running, the picker is the main action, empty by default, the recommendation tagged only where the preset or the coach gives one, then "Start training". Under it the squad's growth as one row per player; the coach, the week's scrims and the report on the side; what each attribute does at the bottom, out of the way. Miguel rejected the first pass as text-only rows ("clean is not bare").
- **#249 The Market stays a grid of cards.** The rows version was rejected; candidates are cards again, a locked candidate dimmed with its lock line faint (it was orange). Deals in progress are rows (`market/MarketRows.tsx` keeps `DealRow` and `OfferFact` only).
- **#250 The player sheet reads as the back of his card.** The overall is the one figure, who he is one quiet line, the potential a band with the overall marked in it, the six attributes and the contract rows under hairlines. No box inside the sheet; the host screen passes the actions.
- **#251 A sale's consequences are rows.** `SaleConsequences` (Market and HQ) shows what the ledger books: the balance after the sale (the fee net of the loan's share) and the wage bill before and after, label faint and figure on the right; an emergency-sale offer adds who leaves and what lands after the bank's share. The signing sheet and the trade sheet use the same rows.
- **#252 Value tags say what they mean to the seller.** A cost is red, a gain green; orange stays the action's colour. In training a gain is green and the rating line a plain value in ink; no blue outside links.
- **#253 Money modals say each rule once.** The lead in ink, then the facts as rows under hairlines, the footnote faint; no boxes, no folded terms. The loan's opening says how the loan works; the deadline warning says what the deadline costs and how to close the gap. Integration (28/11): the modals say "floor" (PT "piso") like the mail and Finances (the front had introduced "credit limit"), and the deadline warning names "Pay it all" in Finances as the way to repay early.
- **#254 Copy for the rebuilt screens.** Training's titles and states (nothing to plan while the season is not running), the candidate board's heads and what a candidate changes in the team, the sale rows, the notices' one-clause rules (`noticeNextEn`, `noticeWaysEn`), EN and PT keyed alike.

## 2026-11-27 - rc.9 ORG-UI: the established org's pick, mandate, money, operations and board

- **#270 The pick is a grid of org cards, the file a modal.** Miguel on the first pass: "não precisa separar por tier ... em formato de grid, abrindo as estatísticas do time que você clicar em um modal". The region filter, then the region's orgs as one grid (2 to a row on a phone, 6 at 1280): each card is the mark, the name, its problem in a line, its size as a tag and the squad's level as the figure. A card opens the org's file (squad cards, coach, money, structure, the deal in force, the mandate, difficulty and name) in a modal with the one action; Escape closes it and the focus returns to the card. The dossier's logo is keyed by org (an org without art kept the previous org's logo).
- **#271 The door is a sentence and an action.** The three "facts" rows under each door restated its sentence and are gone (with their copy).
- **#272 Finances lead with the budget, then the cash, then one bar.** Miguel on the second pass: "falta um número grande com o orçamento como era antes ... muitos textos explicativos". The established path reads `seasonMoneyOf`: the board's budget as the screen's figure, the cash beside it, and one bar of the season's money (cash + income still contracted) split into still to pay, kept by the mandate and free to spend, with the figures on its keys, so the sum reconciles without a sentence. Under it three blocks each led by a figure: income to come, still to pay (its lines as rows), the wage bill on its meter. rc.6's season budget card and the founded three-figure strip are off the established path (`SeasonBudget.tsx` deleted); before the mandate is read the budget is drawn faint as "paid when you read the mandate" and the bar counts it in. HQ's finance block adds the free-to-spend figure once the budget is paid. The ledger is rows under hairlines and names a sponsor by its brand and a facility by the catalogue, never a raw id.
- **#273 Sponsor copy without tier numbers.** "Tier 4 brands pay ..." became what the brand pays today and what full pay needs. The comparison table and the deal block of the first ORG-UI pass stay (not re-verified on a renewal, see the handoff).
- **#274 Operations are cards in the org catalogue's terms.** Built on `orgOperationsOf` (R220): two facility cards with their level as steps, what the built levels give, the next level's effect, its price, its upkeep and the board's sign-off; five department cards (staffed or not, effect, weekly pay, staff or close); the event camp. No founded item name is reachable on the established path (Finances, HQ block, Club summary). Actions are the store's founded actions the catalogue maps onto (no store edit).
- **#275 The standing is a word.** The Board page's standing board shows the tier as its figure, the four tiers as a strip, which way it drifts and what it means (`standingSenseOf`); the reputation number and its tier lines are gone (also on the Club page, which renders the same board).
- **#276 The Board tab fits at 1280.** With the Board tab the career nav wrapped "Careers" to a second row at 1280; tab padding steps up only from 2xl.
- **#277 The Board page reads confidence, the mandate, the last word.** Confidence first as a wide board (figure, meter with its two lines, why it moved), then the mandate's progress, then the board's brief as its own board ("the last word"); at the review the verdict leads. The kicker under the title is gone; the page reads the org's words (`useOrgCareerCopy`), so the board-funded upgrade names catalogue items; the season-money strip shows only for a founded club's owners (an established org's money lives in Finances).
- **#278 Copy pass (board, finances, orgmode, takeover, sponsor).** Dead keys removed in EN and PT after a grep (door facts, pick tierCount/rating/loading, ten dossier keys, board kicker/seasonOf/notChosen/offerLine/budgetCovers/issuesTitle/issuesNote/lastNote/verdictTitle, standing figures, the season budget card's labels, the dead deal rows, statementHint, bankNone, bootcampDesc, gearLadderHint). The welcome mail's theatrical tail and the plan blurbs were shortened.
- **#279 Unused.**

### rc.9 MATCHDAY (the series room, the live game, the setting; R240 to R247)
- **#233 The series room replaces the desk.** One board in three moments: the plan, the live games, the end. No stop between games (Miguel, 27/11). Two clicks for a managed series (Play the series, Continue), one to skip (Skip to the result); the slice-5 baseline was 5 to 7.
- **#234 The live game is a broadcast board.** `components/match/LiveGameView`: both crests and names large, the score as the screen's figure (Bold 60 to 72px), the clock under it (Demi 24 to 28px, orange in overtime), the 5:00 as a track that fills with the clock and takes a tick at each goal's minute in the scorer's side colour, the goals listed on their side. Side colours are the game's orange (the player's side) and blue (the other). At the whistle the loser's figure steps back to `--faint`. Motion only on events (a goal lands, the score changes, overtime); nothing loops; reduced motion shows the finished game.
- **#235 Team stats as a comparison.** Miguel, 27/11: "um abaixo do outro, com os stats de cada time para cada lado". One stat per row (shots, saves, assists, demos, points), the label in the centre, each side's value on its side (the leader in `--ink`, the other in `--sub`), a 4px bar split by share under the row in the two side colours. Player lines (G, A, Sv, Sh, Pts) as one compact table per team, side by side from `md`, stacked on the phone; the team's top scorer in Demi, goals in the side colour.
- **#236 The setting lives on Training, three levels, BETA.** Result only, Watch, Manage, as toggle buttons (`aria-pressed`), the BETA tag beside the card title (a real status: the matchday flags are staging-only). One marked line in `TrainingScreen.tsx`.
- **#237 Your players on the Event screen.** A fixed card at the top of the side rail: this event's totals or the last series, a row per player (name, games under it, G, A, Sv, rating). Empty state: "Numbers appear after your first series." Spoiler-safe: a series counts once it is revealed.
- **#238 The plan reads as a decision.** The matchup on top (crests, names, ratings as figures, the side colours), one line on the stakes and one on how they play, then three directives as rows (label, options, the selected option's trade-off in a few words), the coach's (or captain's) call preselected and tagged, one filled button. On the phone the buttons dock over the bottom bar; the live controls dock too (two rows: Timeout, Pause, a one-button speed step; skip game, skip series).
- **#239 The end shows the series, not a sentence.** The matchup with the series score in `--good`/`--bad`, one chip per game in the winner's colour (OT marked), the plan line from the engine's log, the player rows (side-colour marker, MVP tag, rating), Continue (focused, docked on the phone).

## 2026-11-28 - rc.9 DUEL-UI: team against team, the screens

- **#294 The old friend duel is gone.** rc.6's duel (same seed, standings compared) is replaced by the team-against-team duel (#225 to #229). `engine/duel.ts`, its test, `components/duel/Duel{Invite,LinkNotice,ResultsPanel,Standings}`, the results-screen panels, the Setup screen's "Challenge a friend", the run-share duel branch and the `DUEL_UI` copy are deleted. Its links (`1.` codes) read as "unsupported" with a clear screen. The run's old `duel` field stays in `RunState` as a deprecated `unknown` and is never written; a stored run carrying it is dropped when /play opens and `finishRun` refuses it, so it grants nothing. The old duel store had no persisted key (session-only notice): nothing in the persist contract moved.
- **#295 A duel's draft is a run with `duelMatch`.** So the game's own draft and review screens play it (no fork): `startDuelMatch` / `finishDuelDraft` in the run store, `pickCard` / `reroll` route to `duelPick` / `duelReroll` (the board is a function of seed, slot and board index), a duel never reaches a tournament. The stepper shows Draft and Review, a DUEL tag instead of a difficulty, and its back arrow goes to /duel. `run.showOverall` is the rule, so hidden overalls hold through the draft, the tooltips and the review (whose hidden line says "revealed when the match starts"). /duel keeps a duel draft in progress (AppShell exemption) so it can be resumed or dropped there or from the challenge link.
- **#296 /duel is one page, the state is in the hash.** A light router parses the link and explains a broken one before any data loads; the screens are one lazy chunk (sharedPath stays green). No code: the start (rules as cards to press: rerolls 0/3/7, overalls visible/hidden with "87"/"??" as the figures, Classic/Quick; region select; optional name; one button). A challenge: the challenger's name as the figure, the rules as a strip of figures, their team as the backs of its cards (sealed, so nobody drafts against it). The challenger's own challenge: the team as the game's cards with its overall (or ??), the link with Send (the share sheet, text and link, no image) and Copy, empty series pips and "waiting for your friend". A reply: face-off, live, end.
- **#297 Which side this browser is.** A plain localStorage key `rocket-draft:duels:v1` (outside the zustand persist contract, at most 20 link codes, no profile data; the game works without it) records the challenges this browser made or answered and the reply it made. So the same challenge link reads "send it" for the challenger and "answer it" for anyone else, a challenge already answered offers the series, and a reply opened by the challenger colours the challenger's side orange. The last name typed sits under `rocket-draft:duel-name:v1`. Event `duel_played` (created, answered, finished, rematch, invalid) replaces `friend_duel`.
- **#298 The match reuses MATCHDAY's live game.** Face-off: mark (the drafted org's logo, initials on card stock for Quick), name large, team overall as the figure (in a hidden duel this is the reveal, tagged once), the rosters as cards; Play the series or skip to the result. Live: `LiveGameView` unchanged, the series pips over it, games back to back with no stop, Pause, speed, Skip game, Skip series, docked on the phone. End: scoreline as the figure in the winner's colour, the winner line, a chip per game (OT marked), the series MVP; New match (focused), send it back / share, watch again. The viewer's side is orange, the other blue. Nothing is stored.
- **#299 New match is `duelRematch`.** Same rules, new seed, the asker becomes the challenger and drafts first; the reply link carries both teams, so the challenger watches the same series (checked by playing it in two origins).
- **#300 Exhibition, said once.** One faint line per screen ("Exhibition: a duel pays no XP, rating or cards."); the store grants nothing (mission event skipped, no tournament, `finishRun` refuses a duel run; `runStore.duel.test.ts`).
- **#288 The post is one of HQ's decisions.** The `post` kind renders `feed/PostDecision`: the moment's tag (gold for a title, green or red by result), the headline in the decision title style (the event for a title, a final or an exit; the opponent for an upset), the series under it, and the score as the block's figure between both crests. Then one line of ask and two answers (Write the post, outline; Not this time, text) with the last day in faint. It sits above the clock (inline), never replaces it.
- **#289 A post is a row, the same in the preview and in the feed.** `feed/FeedPostParts`: the author's mark (the club crest for the manager, the handle's initial in a hairline circle for a fan, never a face), the name in Demi mixed case, the manager's name and "Manager" in faint, the time on the right, the text (ink for the manager, sub for fans) and, under the manager's post, the moment as one strip after a hairline (crests, score, event, tag).
- **#290 The sheet shows the post as it will look.** One decision: the tone. Three cards in a row (each with its followers move; they stack under 360 px), the tone's line under them, the preview on the floor colour inside a hairline, then the figures.
- **#291 Implications are figures, not sentences.** Followers (absolute, with the percent beside it), morale per player, board confidence, each a signed figure in good or bad with its label under it, shown only when the game applies it on this save. A provocative post adds the receipt pair (a later loss −8%, a later win +6%) and one faint line on how it settles.
- **#292 The Fans tab.** A lead board with the followers as the figure and two quiet ones (your posts and receipts this season); the desk's slab names the tab, so no card title repeats it. The feed is one board of rows; the manager's post is a thread (a raised row with the replies indented under it after a hairline), a receipt carries its red tag and the old post it quotes. Empty: "No posts yet" and when they start.
- **#293 Publishing opens the feed.** Publish closes the sheet, posts, and opens News on Fans, where the post sits on top with its replies. The decision leaves HQ.

## 2026-11-28 - rc.10 layout and typography

- **#301** Figtree sets body text and Book-weight cosmetic titles. Industry stays on display roles, with Figtree available for missing Latin glyphs. Use 14px body, 12px secondary text and 16/18px panel insets.
- **#302** Play places selectors beside the run summary. The region and difficulty stay visible and the run follows the mode chosen on Home.
- **#303** The HQ's week and news sit above the day decision. The horizontal headlines move on scroll and open the corresponding story. Squad and the market use horizontal player cards. Saves use three desktop cards.
- **#304** Standard panel heads use the panel's inset and no negative margin. Established progression emphasizes facility levels, department staffing and the purchase action.

## 2026-11-28 - 2.1.0 release adjustments (Miguel's review of rc.10)

- **#305** Barlow is the text face again (supersedes the face in #301; the 14px body, 12px secondary and 16/18px insets stay). Figtree files removed.
- **#306** The week strip returns inside the HQ day card, with the rc.10 day cards; the card's header is the pre-rc.10 one (date, today's event badge, the season bar). Supersedes the week part of #303.
- **#307** The HQ headline strip is an endless marquee (two copies, transform only, paused on hover/focus, static and scrollable with reduced motion). The HQ newsroom lists up to 8 stories in a fixed order: picking one closes the open story and opens the new one in its own place. The open story is larger (display title, larger crests).
- **#308** The Fans tab shows only for a founded club; a taken-over org started at 0 followers.
- **#309** HQ filters (the transfer wire's regions, Chasing history's two filters) use the Road to Worlds card's Major / Worlds underline strip (`UNDERLINE_STRIP` / `underlineTab`, hub/hubShared).
- **#310** Finances' three blocks are Income / Still to pay / Wage bill and share one height. Market tiles get more inner room and no longer show the "+N over" team line.
- **#311** The "Found a club" door art uses navy and gold, the jaguar, and a sash on the finished crest with the symbol in the white trim.
- **#312** 2.1.0 ships the staging career flags in production (`RELEASE_BUILD`: every production export but the playtest). Dev and tests keep them off. The Pro player career and the type lab do not ship and are off on staging too.


## 2026-11-30 - 2.1.2 the career landing for 2.1

- **#313** The career landing (`/rocket-league-manager`, `/pt/manager-rocket-league`) leads with the wizard's two doors as its two buttons, "Found your club" and "Choose an existing org" (Miguel, 30/11), drawn as the door itself (the two solids, found on blue, take over on orange) so the page and the next screen read as one. Each opens its road: `/career/new?start=found|takeover`, and `&org=<orgId>` opens the pick on that organization (a bare route, so a player with a career and a free slot starts a new one). Search constraints kept on purpose: same URL, title tag, H1 and every heading that ranked; the FAQ stays visible and mirrors its JSON-LD; nothing is folded or client-only. A phone reorders the header (doors before the intro) with CSS order only, the HTML keeps the intro first. The org cards are a grid (a choice among teams is cards), the comparison with the PC mods is a table, the steps are rows. The pool is copied in `lib/takeoverOrgs` because the content pages may not reach `@/data` (#142); its test rebuilds it from the engine. Roster pages of a takeover org get one "Manage <team>" block; two filled buttons on those pages (it and the old draft CTA at the end) are accepted until the database pages get their own pass.

## 2026-11-30 - 2.2 French (docs/FRENCH-PLAN.md, approved by Miguel 30/11)

- **#314** The persisted `settings.lang` gains the value `"fr"` (`UiLocale = "en" | "pt" | "fr"`). Additive: the key `rocket-draft:settings:v1` and its version are unchanged, no migrate. 2.1.4 shipped the read-side guard first (`isKnownLang` in the settings `merge`, `?? EN` in `useCopy` / `useCareerCopy`), so a rollback to any build from 2.1.4 on reads a saved `fr` as the device default instead of breaking the page. New additive field `frenchOfferSeen`. Detection: the browser's first language `fr*` starts in French (`initialLang`), behind `FEATURES.frenchLocale` (on in every build but the external playtest, production included, Miguel 30/11; `NEXT_PUBLIC_FRENCH=0` is the kill switch). With the flag off a saved `fr` still works and stays in the toggles.
- **#315** French is a partial dictionary over English, loaded on demand. Fragments in `src/content/fr/` (`DeepPartial<Copy>` / `DeepPartial<CareerCopy>`, each owning whole top-level groups) are merged over English by `withFallback` when the `import()` chunk lands (`lazyDictionaries`); any key French lacks reads in English, so features ship in EN + PT first. EN and PT stay static imports; a static French import would have added about a Portuguese dictionary's weight to every page (the shared copy chunk was 70.6 KB gzip, the career chunk 141 KB). Until the chunk lands the screens show English, as every page already does before mount. The loader adds French spacing to French leaves only (no-break space before `:`, narrow before `; ! ? %` and inside « »). Two language types: `UiLocale` (what the player reads) and `PageLocale` (`en | pt`: URLs, content pages, hreflang, share links); a French player's links and shares are the English ones, and there are no `/fr` pages. News beats and sponsor flavours (data files) get French by id through the career chunk. `i18n.fr.test.ts` fails on a French key English lacks, a changed leaf kind, overlapping fragments, an untiered group, an em dash or a hand-typed no-break space; it reports coverage per tier and stale keys (`FR_BASELINE=1` records the English source of what was translated).
- **#316** The toggles: desktop header `EN · FR · PT` (segmented, as before); the phone header's 44px button opens a three-row menu (endonyms and codes, portal on `<body>`, Escape and outside tap close) instead of flipping, once there are three languages; Settings lists English / Français / Português. One quiet line under the header, once, for a French browser on English ("Rocket Draft est disponible en français · Passer en français · Non merci"), written in French in every dictionary; either answer hides it for good.
- **#317** French voice: "vous" everywhere (the broadcast desk / Football Manager register). Glossary in `src/content/fr/GLOSSARY.md` (structure, reprise, mercato, agent libre, effectif, QG, la direction / le mandat, collectif...; RL and esports terms unchanged). Numbers and money keep the one game-wide format, as in Portuguese. The Pro player career stays in English (off in every build).
- **#318** One French URL: `/fr/mode-carriere-rocket-league`, the French twin of the career landing (amends #315's "no `/fr` pages"; approved by Miguel 30/11). Why only this page: France is the first country in search clicks and the career landing is the page French searches ("mode carrière Rocket League", "jeu de manager") should land on; the guides, the draft articles and the database stay English for a French reader, and the French page's guide and related links point at the English pages, under their English titles (the guides' heading says "en anglais"). The route lives in `FR_ROUTES` (`pageRoutes.ts`) instead of a third column in `PAGE_ROUTES`, so no other page needs a French entry; `PageLocale` gains `fr`, `localePath(slug, "fr")` returns the French route where one exists and the English one elsewhere (the home menu and the career share link follow it), and `pageLocaleOf("fr")` stays `en`. Copy: `pages.fr.json`, the `manager` entry only, typed with plain spaces; `pages.ts` passes it through the dictionary's `frenchTypography`, so the JSON never carries a no-break space by hand. The EN and PT landings keep their title, H1 and headings; all three carry the hreflang trio (`en-US`, `pt-BR`, `fr-FR`, x-default EN) and the sitemap lists the French URL with it. How the static French HTML works: `localeOfPath` answers `fr` for the paths in `FR_PATHS` (exact URLs, as `PT_PATHS`; `/fr/<typo>` gets the English 404), so `LocaleRoot` exports `<html lang="fr">` and every `useCopy()` reads French before mount. French is lazy (#315), so before mount `LocaleRoot` suspends on the URL's dictionary when it is not loaded (`useUrlDictionary`: `use()` on the first `DICTS.ensure` promise, kept per language; a failed load settles and renders English): the build's render waits for the `import()`, the hydration for the same chunk, and both read French. A registration at module scope alone does not do it: a client component's module is evaluated when React first renders it, after the header (the first export had `lang="fr"` and English chrome, and the postexport chrome check missed it because the language codes in the header differed; it now compares the chrome without them). The route still renders `RegisterFrench` (imports `FR`, `DICTS.register("fr", FR)` at module scope): that puts French in the route's own chunk, the one the shared `import()` of `copy.fr` resolves to, so the page's HTML already loads it when the hydration waits, no other page's HTML does, and a client navigation into the page finds French registered. `SyncLocale locale="fr"` then makes French the player's language, as the PT pages do with PT, and the EN/PT/FR toggle translates the page in place (`LocaleContent` gets `fr`, `relatedFr`, `landingFr` from that route only, so the EN and PT pages' HTML carries no French). `scripts/postexport.mjs` checks the French page's `lang` and chrome like the PT pages' and deletes it with the career mode off. Captures: the English ones, as on the PT page (the capture script clicks English labels).

## 2026-12-01 - Organization buffs by identity

- **#319** Miguel approved the 01/12 organization-buff audit for `main`: one level per organization, independent of roster, era, source offer or regional ID. This supersedes the era-accurate override rule. The reviewed profiles and their sources live in `data-sources/org-buffs.json`; `teams.md` must agree and `build:data` rejects missing profiles / divergent symbols. G2/Stride, FUT NA/SSA, Pioneers OCE/SSA, KOI/Movistar KOI and Kaydop/Radosin Corp share profiles without merging game IDs, chemistry history, art or saves. National teams remain neutral. Unknown/unresolved small projects retain an explicit provisional zero. Numeric per-level effects stay unchanged; the changed catalogue intentionally lifts many earlier rosters. `BALANCE_VERSION` 59 invalidates balance-dependent caches. Career custom org/kit overrides are separate mechanics and remain available.

- **#320** The canonical org retune changes deterministic outcomes. Rebuild legal challenge/daily witnesses without relaxing objectives; preserve every daily seed through 2026-12-01, recalibrate only eight future dates where the existing-seed policy search found no win+bonus path. Four challenge seeds remain unchanged. Whole-save hashes were verified on the parent commit then refreshed for the intentional AI-rating changes. The early-Worlds audit uses production gameplay flags, the real classified fields/layouts and paired careers; its overall/region proposals are documented, not applied with this org release.

## 2026-12-01 - Search pass from the November Search Console export (2.2.10)

- **#321 The database pages link the career landing; the guide's search title answers "how to play"; `/profile` leaves the index.** Miguel shared an external audit of his Search Console export (2–29/11) and asked to act on what holds. Checked against v2.2.9, the live HTML and the export itself. Already done before the audit: the login calendar off content pages (v2.0.22), RLCS 2027 in team titles (#172), the takeover block on team pages (#313), the French landing with hreflang and sitemap (#318, shipped 30/11, after the export's window, which is why Search Console lists no `/fr` URL). Not taken: rich-result schema beyond what ships (FAQ rich results are limited to government and health sites; `VideoGame` is not a rich-result type; a `SoftwareApplication` result needs ratings the site does not have; `VideoObject` needs a real video, Miguel's call); a definition block on `/mena` and `/oce` (their titles already answer "what is MENA", so those searches end on the results page); a rewrite of the landing's title or of its "Does Rocket League have a career mode?" section (the landing converts 18.7 % at position 4.1, and #172 chose that neutral answer on purpose); the traffic projections, which the export does not support. Taken: (1) the takeover CTAs open `/career/new`, which is not indexed, so a sentence with the home's anchor now links the landing from every database page; (2) the guide's meta title keeps "Road to Worlds" near the front and does not contain "Rocket League Career Mode" (the #172 concern: it used to outrank the landing for the head query), but replaces "Career Tips", which matched no query, with "How to Play"; the H1 is unchanged; (3) `/profile` is `noindex, follow`, like `/missions` and `/duel`; (4) `data-nosnippet` on the home's per-player blocks.

- **#322 The home describes both games and leads its explainer with the career; roster titles say "teams & rosters".** Miguel (01/12) asked whether the home text was good. Its title, meta description and H1 were (brand queries convert above 80 %, the home 40.6 %), but `APP.description` and five of the six explainer sections predated the career mode, which brings most non-brand search visits. The description now names both ways to play (it is also the default description, the manifest's and the share card's); the explainer's heading and intro name both games; the Road to Worlds section comes first, ordered in `HomeSeoContent` so the translated arrays stay as they are, and carries an in-text link to the career landing in the page's language, a second anchor besides the "Explore" list. The home's title and meta description are unchanged: the title already pairs "RLCS Draft Game" with "Rocket League Manager", and putting "Career Mode" in it would compete with the landing (#172). Season and teams-index titles add "Teams" / "Rosters", the words of the roster searches in the export; the teams index links the newest season first. Not done, and why: a Spanish tree (the export holds one Spanish career query, one impression; Spanish and Brazilian players search in English), richer player pages (157 pages at position 11 behind Liquipedia; teammates and titles would not move them enough to justify the work now).

- **#323 Database pages: a single historical roster or season is not indexed; every page gains figures and linked people.** Supersedes #322's "not done: richer player pages". Miguel (01/12), after a Gemini note on scaled pages, approved both parts. Evidence: the team and player pages were 740 of 805 indexable URLs, with a median of 94 (players) and 110 (teams) words of main content, about 45 of them shared boilerplate, and 19 clicks in 28 days; 173 teams had one roster and 220 players one season. Google weighs a site's quality as a whole, so hundreds of near-empty template pages are a cost to the pages that earn traffic. Rule: a team or player page is indexed when it holds two or more rosters / seasons, or a roster in the newest season (current rosters are what people search); otherwise `noindex, follow`, out of the sitemap, still on the site and linked. One predicate (`isIndexedTeam` / `isIndexedPlayer`) feeds both the robots tag and the sitemap so they cannot drift; postexport keeps refusing a `noindex` page in the sitemap. Enrichment uses the dataset only: figures (DESIGN.md: numbers as numbers, three rows on a phone via `.stat-trio`), teammates per season, most frequent teammates, a team's longest-serving players and strongest roster. Special cards stay off these pages (WEB-01: discovery belongs to the game). Not done: merging thin pages into their season page (it would change URLs that are linked internally); removing them (players use them from the indexes).

- **#324 Language twins link each other in the page, quietly.** Miguel (01/12) asked whether a partner article should link the Portuguese or the English career landing, and approved "discreet" links between versions. The twins were tied only by `hreflang` (`<link rel="alternate">`), which is an annotation, not a link: authority earned by one version did not reach the others. Each content page now ends with one line of its versions in their own names (English · Português · Français), the current one plain, the others links with `hreflang`/`lang`, in the URL's language in the exported HTML. One line under the article, `--faint`, no flags (a flag is a country, not a language). Not changed: the header's language buttons, which switch the reader's language without leaving the page.

## 2026-12-02 - Specialist and Breakout rarities (the December 2026 special-card drop)

- **#325 Two new special rarities: Breakout above Rare, Specialist above Epic.** Miguel (02/12) asked for both with their own look. Value order is rare < breakout < epic < specialist < mythic < legendary: the roll order (`SPECIALS.rarityOrder`), the collection album and sort, the unlock XP (175 / 325) and the frames follow it. Breakout unlocks with Rare (Silver), Specialist with Epic (Gold), in `RANK_REWARDS` and the duel table. New card families `specialist`, `breakout` and `season_edition` (schema and types); a family that shares its rarity's name prints once on the card pill ("Specialist", not "Specialist · Specialist"). The labels stay in English in every language, like Wings. Specialist and Breakout cards do not count as a career potential peak (`CAREER_DEV.potentialSpecialTypes` unchanged).
- **#326 Look: Breakout is a strong yellow with rising streaks; Specialist is near-white platinum with a precision grid.** Miguel (02/12) picked the colours after a first copper/cyan pass: "breakout amarelo forte", "specialist prateado/silver elegante". The first silver (graphite body, grey chrome) "ficou um pouco apagada no meio das outras"; he compared a near-white platinum against a Wings-like orange and picked the white ("branca"). Orange was dropped because it read as the Wings easter egg and sat next to the legendary gold. Breakout is a lemon, hi-vis yellow on an olive-black body, so it reads apart from the national trophy gold (brown-gold) and the legendary white-gold. Specialist is a white platinum border on a lifted slate body, a white overall with a cold glow (the legendary treatment in platinum) and a slow glint that travels the border; it stays apart from the base Silver card, whose body is blue and has no halo, holo or glint. Each tier carries its own body texture (third background layer). Both get a halo pulse and holo sheen scaled between their neighbours, the field-slot glow and the share-art frame. Animations stop under reduced motion and Lite effects.
- **#327 Rates: Breakout 2.2 %, Specialist 1.8 % per eligible slot, below their neighbours on purpose.** The drop adds 135 cards (92 Specialist/Breakout). Measured analytically on the general pool (baseline rank, every rarity unlocked): the per-slot special rate was 1.95 %; the drop's moments/editions/coaches alone take it to 2.48 %, and with these rates to 3.42 %. Rates placed between the neighbours (4.0 / 3.3) would give 4.2 %. Tunable in `SPECIALS.rarityChance`; a decision for Miguel at the staging gate. Solar, Bibbaba and Reyyn's 2027 Breakouts ship although the package marked them "await the London debut" (Miguel: "include everything"); their overall and attribute are provisional.

## 2026-12-02 - Rosters v2 (Kick-Off Opens, historical cuts, Open names)

- **#328 Open names of existing 2027 trios change the display, not the ids; True Neutral is the exception.** The 02/12 package names seven 2027 trios already in the game by their Kick-Off Open identity. BIG (`nto`), Pirate Token (`gmt`), TheCollector (`blg-doran`), RMH EZ (`rmh`), Team Silenced (`rpc`) and Finishers Esports (`top-pombo-models`) existed only in 2027, so `ORG_ALIAS` maps the new name to the old org id: the lineup and org show the new name, and the org, lineup and card ids, takeover saves and special-card references stay as they were. BIG's and Team Silenced's logos are published under the existing ids (`nto.png`, `rpc.png`). True Neutral is a real org with 2019-2024 history and Novadrift keeps its 2026 roster, so the 2027 trio moves to the `true-neutral` org (canonical buff `+` instead of Novadrift's `~`): `novadrift-2027` became `true-neutral-2027`, and the three old player-card ids are lookup keys in `cardIdAliases.json` (`kns-novadrift-2027` → `kns-true-neutral-2027`, likewise kevinacho and rmn). There is no lineup-id alias: a run in progress holding the old lineup id loses that offer (the run store already tolerates a missing lineup). The takeover pool offers True Neutral instead of Novadrift.
- **#329 Kick-Off Open rosters enter region-only; historical LAN cuts enter the worldwide pool.** 26 new 2027 rosters from the Opens and qualifiers (NA 5, EU 6, SAM 7, MENA 8) and the CKA series cut (`cka-2027-geekay`) are `region-only`, per the audit rule (worldwide only with a LAN cut or an editorial reason). The 16 historical cuts are LAN rosters and enter the worldwide draft: new event identities (The Muffin Men S4, The Peeps S8, Savage! S7, GC Aura S8, Randy Gibbons' River Rats S8, XO Esports 2024, Nkosi Ballers 2024), new trios of existing orgs (Ghost Gaming S7, Evil Geniuses S7, mousesports S8, Team Queso 2021-22) and `recorte` cuts of an org-season already in the game (Dignitas `s5-na`, Spacestation `2122-gamers8` with Chrome as a player, G2 Stride and Twisted Minds `2024-ewc`, Spacestation `2025-worlds`). The `rare` flag was not used for the River Rats: a rare lineup in the worldwide pool would add an RNG roll to daily and worldwide draws. New identities get a provisional `~` profile in `org-buffs.json`; pure event mixes are recorded as such. Homonyms stay apart through a small `ORG_ID_OVERRIDE` map in the generator (name or name|region → id): `nokar-esport-eu` (not NOKAR Esport OCE), `dreamstation-sam` (not the APAC Dreamstation), `eon-esports` (the ΞØN name has no slug), `we-dont-know`, `randy-gibbons-river-rats`. NorthStar Esports (NA) is `northstar-esports`, separate from APAC `northstar`; BoDySplash is its own org, not Team BDS; MENA ghost. is `ghost-mena` (`PERSON_ID`). Kaydop Corp 2027 reuses the `kaydop-corp` id (its 2026 roster became Radosin Corp, which keeps its own id). No nationality was guessed for new players (no same-country chemistry until sourced). Gentle Mates 2027 gets coach Ferra 91 (`ferra-coach-gentle-mates-alpine-2027`, his existing person).
- **#330 The 2027 audit pins 98 trios.** `rlcs-2027-audit.json` records the 27 new lineups, the renamed ones and Ferra; `season2027.test.ts` asserts 98 trios (26 worldwide, 72 region-only), the stable ids of the six renamed trios and the True Neutral aliases. The worldwide 2027 count is unchanged; the challenge ceiling stays `rlcs-2026`.

## 2026-12-07 - rc.4: event days, one decision card, offers that take days, numbers that make sense

Fronts F1–F7 of v2.3.0-rc.4 (`docs/club-era/RC4-SPEC.md`, reports in `docs/club-era/rc4/`).

- **#331 The HQ event card has two shapes: a matchup for one series, a path for several.** A
  league or Challenger round or a Cup tie is one series, so the card puts the two crests face to
  face. The user is on the left, each side's name is in display type, and the line under it reads
  the tie: table place and record, or the rating. A thin rule separates the date and the stakes
  below. A day of several series keeps rc.3's single row (crest, date, record) and adds the next
  opponent once paired. The stage is a badge next to the tier chip, in plain words. A lead figure,
  not a text line ("clean is not bare").
- **#332 Partner marks at three sizes.** `EventBrand` gains `xs` (20 px) for the season results'
  icon slot. The calendar uses `sm` where the tier icon was. The HQ card uses `sm` beside the
  title. Events without a partner keep the tier icon.
- **#333 The Regional Cup bracket is drawn whole, compact and sideways.** Each round is a 160 px
  column of ties, two 28 px rows per tie (mark, name, winner's dot), with the champion's 144 px slot
  at the end, so a 32-club Cup fits the desktop column. The user's ties have the orange hairline, undrawn ties a dashed border, upsets a
  small orange tag. It scrolls sideways on a phone (`overflow-x-auto`) rather than shrinking the
  type. The round tabs with full rows stay below for detail.
- **#334 The spectator's evening card has three buttons.** "Watch Sunday" (secondary), "Straight
  to the results" and "Skip it" (ghost), then a faint hint line. Each one ends the evening stop.
  Skip keeps the user in HQ with auto-advance, which is the same path as before.
- **#335 Weekday words come from the calendar.** Buttons and lines that name a day ("Start
  Sunday", "Continue to Sunday", "Out on Saturday") read the weekday of the actual day
  (`dateOfDay(...).dow`) through a weekday table in each language. They are never typed into the
  copy.

- **#336 The room is the only surface of a managed series.** Before rc4, the series room showed the series and then the playback clock revealed the same round again: during the round gap the Match Center fell back to the user's previous series, then the finished series' banner lingered. From rc4, the room's Continue is one store write and everything it played is marked as revealed. In Manage, the Match Center never re-shows a series the room has shown, and the day's AI rounds are read in the results (ticker, bracket, digest) instead of being revealed one by one. Watch keeps the classic reveal.
- **#337 Each step anchors at the room's head.** The plan, live and end steps open with the room's head at the top of the viewport, under the sticky bars. On the phone, the live dock and the end's Continue share the bottom row, so the action stays in place. On desktop the primary button still sits at the bottom of the card, and the card's height differs from step to step (plan, end), so the button moves. A docked action bar would fix that; it is a question below. The coach's read chips also open at the head of the live dock at each whistle, which pushes the desktop buttons down one row for 3.5 s.
- **#338 A skip holds its result, then moves on.** #233 counts one click to skip. Landing on the series' end after a skip shows the player the score he skipped to, but waiting there for Continue would make a skip cost two clicks. So the end holds for `MATCH_LIVE.skipEndHoldMs` (3 s, the length of the classic linger on the user's series) and then the day moves on by itself; Continue moves on at once. A series watched to its end, and an end reopened by a reload, wait for Continue.

- **#339 The decision card.** Subject mark on the left (player face, or org / event mark), kicker
  (category icon + label, mood, tier, tags), caps title, one context line, the lead figure on the
  right (fee, prize pool, cash; inline under the context on a phone), options as a grid of whole
  tiles (2 → two columns, 3 → three, 4 → two on tablet and four on wide), the foot with the lapse
  line or "The clock waits for your answer." and the card's links. Matches the market's offer
  cards and the series room, not a list of buttons.
- **#340 Gains and costs.** A ringed plus in the good colour and a ringed minus in the bad colour
  before each line, the value in the side's colour, the explanation in `text-sub`; screen readers
  get "Gains" / "Costs". An option with neither says "Nothing changes". The neutral option carries a
  faint caps tag "If you do not answer".
- **#341 The inbox categories.** One map, twelve categories, icon and tone unique per category
  (tested), tones from the default palette next to the theme's own (`text-cyan`,
  `text-orange-bright`, `text-sky-300`, `text-blue-bright`, `text-teal-300`, `text-amber-300`,
  `text-pink-300`, `text-good`, `text-violet-300`, `text-lime-300`, `text-ink`, `text-sub`). Six
  glyphs come from the old `MailKindIcon`, six are new (person, trophy, flag, megaphone, columns,
  clipboard).
- **#342 The inbox row and reader.** Row: category icon, "Category · Sender", the state tag (orange
  "Reply needed", neutral "Answered" / "Lapsed"). Reader: the waiting line and a primary "Answer in
  HQ", or the outcome line once decided; no answer buttons in mail.
- **#343 Routing from Squad and the locker room.** The mood sheet shows the waiting request (title,
  last day) with "Answer in HQ"; HQ's locker strip keeps only promises at risk.

- **#344 The offer sheet opens on the fee.** For a player under contract, the sheet's first block is the fee to his club: the asking fee as a fact row, the offer in display type (30 px, bold) with its share, a range slider (60 to 120 % of the ask, 1 % notches, a 44 px touch target), the outlook in its tone (good, ink, orange, bad), the answer's day range, the tries left and "nothing is held", the balance after, one primary "Send offer". Once sent, the block becomes the offer's status with one primary action (accept the counter) and a ghost (withdraw, walk away). The negotiator appears only once the fee is agreed, on that fee.
- **#345 The market card leads with the fee.** Under contract, the footer's first line is the kicker "Fee" and the fee in display type (15 px, semibold), the wage at the right in sub ink; the second line is the club's mark and name, then the offer tag. Free agents keep rc.3's footer. No new card size. On a locked card under contract ("Just signed", a reputation or pull lock) the lock badge sits at the card's foot, at the end of the club's row, instead of its middle, so the fee and the club's mark stay readable under the dimming.
- **#346 Deals opens with "Your offers"; HQ gets a fee card.** The Deals tab's first panel lists the offers out (n of 3) in the deal-row layout (title, tag, club, the date or "your answer is due", the fee as the figure) with the one action each status allows. The Deals tab's count includes answered offers. HQ's decision block places `FeeOfferCard` in NowBid's layout: kicker and tag, the club's mark (lg), the player, the club with its stars, the status line, a primary action (accept the counter, or "Agree his terms" to Market › Deals) and "Walk away"; the block's own row below says the clock waits.
- **#347 The sale confirm says the overall at the buyer.** `SaleConsequences` adds one fact row, "His overall at M80: 84", for a squad player going to an org, read from the same delta the move writes.

- **#348 Followers are a level that seeks what the club is worth, not a count that compounds.**
  The fan feed's followers (R198: shown, and read by the likes and the media days) move toward a
  target built from the org's size (its identity level), its squad's rank in its region, its
  reputation, its recent titles and its region, between 100 and 1.5 million. Results and posts
  still move the number by the same percentages, inside a band around the target. A founded
  club's size grows with its titles toward the biggest real org's. Replaces rc.9's unbounded
  percentage moves (R411–R414).
- **#349 Morale's target remembers success and the manager.** The weekly pull (R211) now pulls
  toward a target that also carries a decaying success memory (titles, deep runs; the
  favourite's at 60 %) and each player's care memory (the manager's own answers, promises and
  posts). The favourite of its region gets no positive match effect from its mood (R217's
  dynasty rule, widened). Replaces R212's zero shares for favourites (R415–R418).
- **#350 Sponsor pay and the board's objectives read the squad.** Above its tier's reference
  rating (Tier 3 85, Tier 4 88), a founded club's sponsor offers grow along the wage ask curve,
  up to ×5, in the club era only; a board-funded org keeps the tier's value (R419–R420). The
  measured goal record per stature (`goalRates`) no longer shrinks the board's calibrated
  chance (R421): the record could not see the squad, so the same objectives came back every
  season.

- **#351 Last-era retirement window ends at 29.** `CAREER_ERA.longCareers` was 26–32; it is now 26–29 (8 / 20 / 45 / 100 %). Alternatives weighed: use `CAREER_AGE` for every world (rejected: it would retire 24–25-year-old stars of the 2027 elite, whose decline R180 starts at 24–27) and keep 32 with a cap on stars (rejected: Miguel's rule is no player at 30). A founded world and eras 1–5 are untouched. Ex-pro coaches arrive at 27–30 (was 26–31); the coach window 28–35 stays.
- **#352 International titles in the chasing history.** `HISTORICAL_INTERNATIONALS` (17 events) is shown when the event's dataset season is earlier than the career's first season; players are credited only for a trio the dataset records for that org and season and that is proven the winner in the repo (`majors-raw.json` roster or the audited Worlds field lineup). Three 2026 events are org only until Miguel confirms the trios.

- **#353 An available Operations upgrade is an orange button.** When the next facility level is one the board signs and the org can pay for today, HQ's Operations block reads in orange (a dot by the title, the next level's segment, an "Upgrade available" box with its effect and upkeep) and its Upgrade button is primary: a deliberate exception to one filled button per screen (DESIGN.md), at Miguel's request, so an available upgrade is seen at a glance. With nothing to build the block has no filled button. Levels are drawn one segment a level.
- **#354 The Industry webfonts carry a baseline fix.** Industry's TrueType hinting put a, b, d, u and their accented forms one pixel under the baseline at most UI sizes in Chrome on Windows (it anchored the bowl's inside, rounded down, then placed the bottom stroke under it). `scripts/fix-industry-baseline.py` swaps the two roles in those 21 glyphs a weight and moves the 4–6 unit overshoots onto the baseline (only `glyf`/`loca`/`head` change; idempotent, `--check`). Replacing the fonts means re-running it. Miguel's call (07/12), knowing it applies only if the webfont licence allows modification. Details: `docs/club-era/rc4/F7-REPORT.md`.
- **#355 Specialist uses indigo.** The frame, glow, overall and photo fade follow the approved indigo study. The same palette carries into the field display and share-image cards.

## 2026-12-08 - The match viewer in the career (2.3.0-rc.6, staging flag)

- **#356 The series room is built around the picture; the numbers and the calls sit beside it.** Miguel (08/12) asked for the viewer inside the series card, above the stats, horizontal on desktop and vertical on a phone, "not too small", the manage-mode look kept, and the room redesigned freely. Layout: the room takes the page's width (the bracket, "your players" and the field move below it); a scoreboard; then two columns on desktop, the picture with its timeline and controls on the left, the live numbers and the calls on the right. The picture keeps 16:9 on desktop: a taller stage was tried to fill the column (up to 4:3) and Miguel sent it back the same day, since the cameras are framed for 16:9 and a taller picture shows stands and cuts the scenery. The height left under the controls holds the moments list (goals and saves, newest first, with the clock and the player), which the timeline cannot name. On a phone the stage is 4:5 with the user's side at the bottom, the timeout and pause first in the controls. Rules kept from DESIGN.md: numbers as numbers (compare rows with a split bar, one box-score table for both sides), our side orange and theirs blue everywhere (the board, the timeline, the tables, the picture), no pills, controls of 44 px on a phone, reduced motion opens the tactical view. The viewer's own HUD (countdown, name tags, the goal band, the captions) takes the game's faces through the page (`--font-display`, `--font-sans`, read once when the viewer starts, because a canvas cannot read CSS variables). The match view choice uses the difficulty cards' shape (three cards, what you see, what you decide, how long a game takes), so the two choices read as one decision of the same weight.
- **#357 The picture takes the series card's width; the numbers, the calls and the moments sit below it (rc.8).** Miguel (08/12, after using #356): "estou achando muito pequeno". Beside a 22rem column the stage was about 674 px wide at 1440 px; it now spans the card (1046 x 588 there). It keeps 16:9 for the reason in #356 and its width is capped at (100svh - 11rem) x 16/9, so its height never passes the screen under the site header and the career bar (163 px together, sticky): a game is watched without scrolling to see its bottom (967 x 544 on a 1280 x 720 window). Below it, two columns on desktop: the live numbers (the tallest block, about 580 px) on the left, the calls and under them the moments list on the right, the list filling what is left of that height and scrolling inside, so the two columns end level. Three equal columns were tried first and left the calls (198 px) in a box stretched to 580. On a tablet the numbers and the calls sit side by side (the moments list stays desktop only, as before); the phone is unchanged.
- **#358 The end of a game is a card on the stage; a replay says REPLAY; the maps follow one order (rc.10).** Miguel (08/12): "ao terminar, deve aparecer no visualizador o placar final, o scoreboard e quem foi o MVP, antes de iniciar o próximo jogo", a replay must be written out "para não deixar dúvida", and one map order whatever the length of the series. The card sits on the stage, where the eye already is, and reuses the room's box score, so the numbers read the same in both places. The MVP is Rocket League's (the most points on the winning side, goals breaking a tie), not the game's own rating, because the card shows Rocket League's points. It moves on by itself after 15 s, the way the series moved on before, and the clock stops while the game is paused, so a player who wants to read it pauses; the button goes at once. The replay tag is top centre on the game's stage (the game draws its scoreboard outside the picture, so that place is free) and stays top left in the viewer's own page, beside its scoreboard. The map order is one list, Night Stadium, Temple, Arc Dome, Park, Downtown, Neon District, Grand Stadium, game n on the n-th (his words: "os mapas 1 a 5 são os mesmos da md7, na md5 e na md3"); the old rule, one arena an event and the Grand Stadium for a LAN, is gone. A map a game means new shaders each game, so the viewer compiles each arena behind the loading cover before its game shows. The 3-2-1 was measured, not guessed: on his machine the countdowns after goals were already clean, the first one of a game lost 130 ms of its "3" to the slow frames as the cover lifts, and a first visit froze for 5 s when the shader compile outran the warm-up's 6 s wait; the fixes are in the CHANGELOG.

## 2026-12-08 - Last adjustments before v2.3.0 (2.3.0-rc.11)

- **#359 The series plan is a board of drawn choices, not a form of sentences.** Miguel (08/12): "ruim, feia e confusa". Each call is a card (DESIGN.md's choice pattern: an orange hairline when chosen, the coach's call tagged) that shows what it changes instead of saying it: an edge-per-game bar out of the middle (green right, red left) from the engine's own figures, the squad's fit as a bar, the risk's swing as a bell curve (its spread drawn squared, since 0.85 against 1.15 does not read as a shape), and the approach's style wheel. The wheel is an SVG of five dots and five arrows, static, no motion. Alternatives weighed: a table of numbers (rejected: the ratings' scale means nothing to a player at a glance) and keeping the sentences beside the visuals (rejected: the board says the same thing twice).
- **#360 The career setup follows the classic Play page: choices left, a sticky summary right.** Miguel (08/12): "6 cards grandes, muita informação". Difficulty and match view become compact tiles (a name, one line), and what each pick means moves to the summary card, which also carries the org and the one filled button (hidden on a phone, where the action dock keeps it in reach). The match view tiles show a short muted clip of each view, played one at a time only while the row is on screen and not under reduced motion or "Reduce visual effects"; a hover or focus plays the tile's own. The clips are MP4 rather than GIF: a fraction of the weight for the same picture, and `preload="none"` with a poster until the row is in view (three clips, 480×270, about 4.5 s and 300 KB in all, recorded from the game by `scripts/record-match-view-clips.mjs`). On a phone the difficulty tiles drop their icon and line so the three names fit, and each match view becomes a row (the clip on the left), so the three views and the summary fit without a long scroll.
- **#361 One Skip ends every tutorial.** Miguel (08/12): "se a pessoa skipa um uma vez não devem aparecer os outros mais". A Skip on any tour (the first-run tutorial, the draft tour, a career chapter) writes one marker, `profile.tours["*"]`, that `tourSeen` reads for every tour id, the ones a later version adds too; the old one-shot flags are set as well. Finishing a tour closes only that tour. A notice (the career beta note) is not a tour and reads `noticeSeen`. The marker is a new key in an existing optional record: no persist contract change.
- **#362 The replay has its own camera and slows down on the shot; the kickoff camera starts framed (rc.12).** Miguel (08/12): the goal and the 3-2-1 were "lagado e travado"; the replay camera "podia ser diferente da normal, focando um pouco mais de perto e com o ângulo mais direcionada ao gol, seguindo um pouco melhor a jogada"; and slow motion "bem na hora do toque, como é no rocket league original". The lag was not the CPU (measured on the staging page: the main thread is 84 % idle through a game and no goal or countdown frame passes 50 ms) but the camera: its ball average spanned the kickoff reset and moved in steps through the countdown, so the fix is a camera that never averages across a reset. The replay camera sits behind the play on the line from the goal's back to the ball, blended toward the straight line out of the goal so it does not swing when the ball is near the posts, 2,650 to 4,350 units back (closer as the ball nears the goal), 46° tall: close enough to read the touch, far enough to keep the play around it ("um pouco mais de perto"; a 2,300-unit version read as too tight). Slow motion is a time warp inside the replay (a quarter of the pace from 0.3 s before the scorer's last touch to 0.4 s after), not a slower game: the playback clock runs at a replay rate during the goal pause (0.44 to 0.55 of normal in the games measured, never under 0.35), which is dead time, so nothing else moves. Only the scorer's own last touch slows down, even when a defender touched the ball after it. The change ships as a patch to the built bundle because the viewer's source repo is not on this machine; `scripts/patch-match-viewer.mjs` says what each replacement does so it can be ported.
- **#363 The replay starts earlier and keeps the unfinished upper arena out of frame (rc.13).** Miguel (08/12) wanted the replay clip "um pouco maior, começando um pouco de antes", without showing much of the top of the arena, which the 3D model does not finish yet (the stands start just above the goal, about 750 units). The build-up shown is 5 s (was 3.6 s), a scorer's touch up to 2 s earlier pulls it back (was 1.3 s), never past 7.5 s (was 6 s), and the replay clock may run at 0.28 of normal (was 0.35): about 1.4 s longer in the games measured. The replay camera sits higher (980 units plus 0.75 of the ball's height, up to 1,950) and tilts down until the top edge of the picture meets the far wall (or a side wall) below 950 units. Keeping the ball in the picture wins over the tilt, so a high lob still shows some stands. `scripts/patch-match-viewer.mjs` now rebuilds 0.7.3 from the 0.7.1 bundle in git history (rc.11), so it can be re-run for tuning.
- **#364 An 8-10 s replay, longer highlights at 1x, and a dip between clips (rc.14).** Miguel (08/12): the full goal replay should last 8 to 10 seconds; the highlights clips were "muito curtos e rápidos"; the cut from a goal replay to the next clip felt abrupt ("uma breve pausa antes, ou o kickoff depois do gol"). The replay's length is now set on screen, not in game time: the playback clock runs at (window) / (8-10 s) during a replay at 1.5x and slower, so the chosen speed no longer shortens it; above 1.5x it shortens in proportion (an explicit 2x or 4x is a request to go faster). Highlights open at 1x (`MATCH_VIEWER.highlightsSpeed`; the full game stays 1.5x) with longer windows (goal 10 s before, save 6 s before and 2.6 s after, opening kickoff 4.5 s, end 6 s). Both of Miguel's ideas are kept, in order: a goal clip runs through the whole replay (it used to end 0.2 s before it, cutting it short), the 3-2-1 with the new score and 1.3 s of the kickoff, then the picture dips to dark (0.32 s out, a 0.16 s hold, 0.5 s in) where it used to flash dark. Reduced motion keeps the plain cut. About 2 min 20 s a game in highlights at 1x.
- **#365 Every goal has a replay, and the game freezes when the ball touches the ground at 0:00 (rc.15).** Miguel (08/12): a goal scored at 0:00 (the last play) ended the game without a replay, in highlights and in the full game; and in Rocket League the game freezes and ends the moment the ball touches the ground at zero, while ours kept going a few seconds. The replay builder only built a replay when a kickoff followed the goal's pause, so the buzzer beater (scored after 0:00 with the ball in the air) and the overtime winner, which end the game instead, had none. A goal pause followed by the end of the game now gets its replay, up to the "end" event. Playback now ends at that event (the ball's ground touch at 0:00, or the end of the last goal's celebration) instead of the last recorded frame: the recording runs 2 s past it with the cars and ball still moving, and that used to play before the result. The picture holds on that frame through the existing short pause before the result.
- **#366 The match viewer's scoreboard is an RLCS broadcast graphic on the stage (v2.2.4).** Miguel (11/12) sent a frame of the RLCS broadcast and asked for the score, clock, series score, team names and crests inside the viewer, and each side's three players with their boost and their actions' icons at the sides. Deviation from DESIGN.md: the HUD uses solid blocks of the side colours, paper behind the clock and square corners, because it is a broadcast graphic over the picture, like the stage's own goal and replay tags, not a board of the career's chrome; it stays inside the stage and nowhere else. Blue is on the left (the 3D camera has the blue goal on the left), so the user's side (always orange) is on the right of the HUD; the numbers under the stage keep "ours first". Revised the same day after his feedback: no italics; the scoreboard is small (crest beside the score, clock, one row of series segments, about a fifth of the stage's width) because a bigger one covered the game; the team names and the event and round stay in a row above the stage, in the HUD's order (blue/opponent left), each name over a bar of its HUD colour. If the small board still covers too much, the fallback he named is to move the scoreboard back above the stage, styled per event.
- **#367 The broadcast look is per event: its season's, fixed for a stage (v2.2.4).** Miguel (11/12) sent the RLCS HUD of every season and asked for the official events to wear their season's (the unofficial ones keep our default blue and orange), with the arena in the classic colours except the 2026 Worlds and the league from the 2027 Kick-Off on (turquoise and orange). Revised 14/12: from 2027 the arena turns turquoise only at the events played in person (club `london` and `finale`, or a classic `major`/`worlds` tier; `viewerFieldColors(id, def)`); the online regionals (Opens, league rounds, Challenger League and its playoffs) keep the turquoise HUD on the classic arena. The rule is `viewerThemeOf(def)` over `MATCH_VIEWER.hudThemes`: `default` for invitationals, 1v1/2v2 side events, unofficial tiers and the club era's Regional Cup and Regional Series (community circuits, played before and around the Kick-Off); `k27` for every other Club Championship event and any official tier from 2027; otherwise the season's (2024: Worlds apart; 2025 and 2026: split 1, split 2 on, Worlds). Seasons with one frame (Season X, 2021-22, 2022-23) use it for their Worlds too; a split-3 Major takes the split-2 look. Colours were read off the frames by eye. The viewer (0.8.2) takes the arena's `teams` when the stage is made, so the card keys its stage on them. Only `k27` turns the card's blue numbers turquoise (`--blue-bright` on the card); the 2026 Worlds' gold stays on the stage, so the career's orange accent never changes. The counts use the game's display face (Industry where it is installed, the shipped fallback elsewhere).
- **#368 A live series locks the career bar (v2.2.4).** Miguel (11/12): during a game the event page must not offer the other career screens; today one could leave mid-game or mid-series and come back. While the series broadcast is mounted it holds a lock (`liveLock.ts`, a counter): the career bar shows "Live" and a line instead of its tabs, the club and exit links and Continue. The site header's own links (desktop) and the browser's back stay: they leave the career, and the series resumes where it was on the way back, as before. Skipping the series or watching it to its end releases the lock.

## 2026-12-14 - Leaderboard integrity after the first bot (2.2.5)

A bot operator ran a headless-Chrome autoplayer on four accounts from one IP (12-13/12). It played a run every 6-12 s for hours and ran the career on autopilot. Its "Champion only" mode simulated each draft before the tournament and reset every draft that did not end in a title, which gave 790 Legacy titles in a row on the main account. He came forward and gave Miguel the script. Miguel deleted the three secondary accounts and reset the main one (private backups in `moderation_backups`). The boards trusted every number a client sent. What changed, by layer:

- **#369 A begun tournament counts.** Once a round of the tournament has been played, leaving the run no longer discards it. That covers Reset, Home, and starting another run, a Daily, a challenge or a duel. The remaining series are fast-forwarded with the run's own RNG, and the run is recorded exactly as if the player had played on (`settleBegunTournament`, `run_completed.settled`). A reset during the draft or before the first round is still a free fresh draft. The reset dialog says so once the tournament has begun. Why: quitting a losing tournament cost nothing, so anyone could farm Legacy streaks and title counts, not only bots; legit heavy resetters showed it too. Fast-forwarding was chosen over counting the quit as an elimination: quitting then neither helps nor hurts compared with playing on.
- **#370 Career rewards are paid once per point of a career.** The profile keeps, per career (`careerSeed`), the furthest point (season, day, seq) whose Worlds and career XP were paid (`careerFrontier`, synced as a per-key max). A save write that starts behind that point plays normally but pays nothing to the profile. That covers an exported file loaded again, a copied slot and an older cloud copy. The career's own rules and saves are untouched; only what the profile and the boards count changes.
- **#371 A classic or quick tournament draws fresh randomness when it starts.** The RNG state at the end of the draft used to decide every series, so a script could simulate a finished draft and reset it for free unless it won. `startTournament` now mixes `crypto.getRandomValues` into the state, for classic and quick only. Challenges stay fixed puzzles and the Daily stays the same run for everyone, by design. The limit, stated plainly: a client that controls the page can still save-scum (copy its storage, look, restore). #369 and the server checks make that slow and visible; they do not make it impossible. Only a server that simulates results would.
- **#372 A moderation reset sticks.** A progress reset written on the server carries `durable.resetAt`. In the merge, the side with the newer stamp is the whole profile, and nothing from before the stamp is folded back. `hydrateDurable` rebuilds from a fresh profile, and the player's own reset keeps the stamp. The server ignores a write stamped before it. Without this, any device still holding the old progress would push it straight back through the max-merge. Additive optional field; persist keys and versions unchanged.
- **#373 The server checks every client write to `profiles`** (`docs/sql/v225-profile-guard.sql`, trigger `zz_guard_profile_write`, private table `profile_moderation`). Hard evidence hides the player from the public `leaderboard` view at once:
  - a bot or script user agent;
  - numbers that cannot be true together;
  - rating or XP gained without runs;
  - a 50+ Legacy title streak;
  - a jump of 300+ runs in one write;
  - 1.5M XP in a day.

  Pace only puts the player on the review list, still shown: 300 runs in an hour, 1,500 in a day, 6,000 rating or 400k XP in an hour, 15 Worlds in a day. The limits come from the live data on 13/12. The fastest legit bursts were 150-300 runs/hour over 25 runs. The busiest legit day was ~650-900 runs and ~500k XP, and the busiest legit hour ~185k XP. One run gives at most 115 rating, and career XP comes without runs (~20k a season). The rating limit started at 2,500 and went to 6,000 on 14/12: Yard, a strong player on a phone, gained 2,489 in 41 min over 93 runs. Nothing is deleted and the player keeps playing. Miguel clears a false positive with one update (`trusted`), and a ban ignores the account's writes. The checks are a fence, not proof: a careful script under these limits stays on the boards. That is why #369 and #371 remove what made a bot worth running. A grant-only title or badge (Creator, Staff, Pro) shows on the board only when the row's server-side grants hold it.

## 2026-12-14 - The game day stops trusting the device clock

Status: #374 approved by Miguel on 14/12 and shipped in 2.2.6; #375 decided and written on 14/12 (Miguel delegated the two decisions). The open item 2.2.5 left: the Daily, the quiz, missions and the login streak read the player's own clock, so changing the system date replays or inflates them.

What reads the device clock today (`new Date()` / `Date.now()` on the player's machine):

- `todayKey()` (`lib/dailyPlan.ts`) decides which Daily `startDailyRun` starts, which quiz day `guessQuiz` accepts, the day Home and the quiz show (`useUtcDay`), and which event specials a run offers (`eventSpecialsFor`).
- `periodKey` / `rollMissions` / `applyMissionEvent` (`engine/missions.ts`, called by the profile store) pick the daily and the weekly mission set.
- `recordLogin` (`engine/missions.ts`, called by `AppShell` on every app open) counts the login day and the streak.
- `selectDailyStreak` (`store/profileStore.ts`) computes the `daily_streak` board column when the profile is pushed.
- Bookkeeping stamps (`startedAt`, `completedAt`, achievement dates, `updated_at`) use it too but gate nothing.

What a clock change buys:

- Back or forward: every other day's Daily and quiz, once each. Once 90 quiz days are kept, a day older than all of them is pruned as soon as it is played, so it can be replayed without end (`quiz_solved` keeps growing).
- Switching between two days: a slot keeps only its own key, so going back to day A starts A's missions over and they pay again (390 XP per daily set, 1,350 per weekly set). Every switch also counts a login with its XP.
- Forward a day at a time: a login streak of any length in minutes (the `login_streak` board is `login.best`), and a Daily streak if those Dailies are won.
- A future `login.lastDay` that reached the cloud comes back with every merge (the latest day wins), so after that each reload counts a new login, even with the clock put back.

- **#374 One game day for the whole client: a trusted clock, and a day that never goes back.**
  - The trusted clock is our own host's `Date` header. On app start, and when the tab comes back or the connection returns, the client sends a HEAD request for `/clock.txt` on its own origin (`cache: "no-store"`, a cache-busting query). From that reading the clock runs on `performance.now()`, so a change of the system date after it moves nothing; the next check (tab back, connection back) corrects a laptop that slept. Same origin, so the page can read the header. Static-asset requests are free and never reach the Worker cap. There is no server code, it works signed out, and guests still load no Supabase. Checked on 14/12: on rocketdraft.app the header is the edge's current time even on a cache HIT, and the app has no service worker in between. Rejected: Supabase's `Date` header (not CORS-safelisted, so Supabase would have to expose it) and a `now()` RPC (signed-in only, a Supabase download for guests, a call per open, and SQL for Miguel to run).
  - `gameDay()` (new `lib/gameClock.ts`) is the trusted UTC day when the check succeeded. Without one it is the device day, but never earlier than the latest day the profile already holds (`login.lastDay`, the daily mission key, the latest Daily and quiz days). Every path above reads it; the engine stays pure (the store passes `now`).
  - Periods only move forward. `rollMissions` starts a new set only when the new key comes after the stored one, and `recordLogin` does not count while `lastDay` is after today. That alone stops the switching and the reload loop, even with no trusted reading.
  - The Daily button and the day's login count wait for the check (`CLOCK_SETTLE_TIMEOUT_MS`, 2.5 s at most), so a click in the first moment cannot start yesterday's Daily from the floor. The missions countdowns and Home's day follow the same clock (`useUtcDay` listens for each check).
  - No persisted change: the floor comes from fields that are already saved and already merged latest-wins (no new field, no key or version change). What a player already earned stays.
  - Trade-offs. A player who blocks the request (devtools) and moves the clock forward still gets future days on that device; those days are in the future, so #375 sees them at the next sync. Faking the header takes page tools, the same bar as editing localStorage: this closes "change the system date", not a modified client. A profile that already holds future days (an earlier clock change) gets today's Daily and quiz, but its missions and login wait until the real date passes those days. One extra HEAD request per app open and return to the tab.
- **#375 The server flags future and impossible days** (`docs/sql/v225-profile-guard.sql`, a new block in `guard_profile_write`, which Miguel runs). Both checks are skipped for `trusted` accounts, so clearing a false positive sticks.
  - `future_days`: this write adds a day after the server's UTC date + 1: a new `dailyResults` or `quiz.results` key, or a changed `login.lastDay` or `missions.daily.key`. Only days new in this write count, so old history does not flag forever.
  - `impossible_days`: `login.total` or `login.best` above the days since 12/11 (2.0.0, when they launched) + 2; more `dailyResults` days than days since the first Daily (15/06) + 2; `missions.completedTotal` above 3 a day + 3 a week since 12/11.
  - Decided: `impossible_days` is hard evidence (hidden from the boards until reviewed, like #373): the calendar cannot allow it. `future_days` only lists the player for review: an old tab still on the device clock, on a phone with the wrong date, can send one innocently. Missions are capped at 3 x (days + 2) + 3 x (weeks + 2) (three daily and three weekly per period).
  - Calibration on production, 14/12 (1,835 profiles): no profile tripped either check. Largest login streak and total 33 (limit 34), most Daily days 37 (limit 183), most missions 87 (limit 120), no future day anywhere. Tested on a local Postgres rebuilt from production's tables: a normal player, a future login day (listed), a 99-day streak (hidden), an old future day already in the row (not flagged again) and a malformed field (ignored) all behave.
- No extra merge rule for profiles stuck with future mission and login days: production holds none (14/12), and #374 stops new ones.
- **#376 Search, 14/12: the career landing answers the console question, and the database pages lead with today's roster.** Miguel's call after the 30/11–14/12 Search Console review: career and the home/draft come first, because organic visitors who land there start playing (PostHog, 30/11–13/12: career landing 50 %, home 62 %, French landing 61 %, the RLCS database pages under 8 %). The database pages stay as they are in scope; only what their titles and first lines say changes.
  - Landing (EN, PT, FR): consoles and phones in the meta description and the opening, and a "PS5, Xbox or Switch?" question. Evidence: queries with ps5, xbox and "geht das auch auf ps5", the AI Overview asking which platform the reader plays on, and the career mods running only on PC. The title stays (#172, #321: 25 % CTR at position 2.1, under the AI Overview and the videos, so a rewrite risks more than it can win).
  - The landing also names the 3D match viewer and the 2027 RLCS Club Championship (shipped in 2.2.0, absent from the page) in the matchday section, the calendar, the comparison table and the "player or manager" answer. No new section and no new heading: the search intent the page owns does not change.
  - Team pages: a team with a roster in the newest season (`teamNow`, the main lineup, never a region-only one when both exist) puts the three players in the title and opens the intro with them, the coach and the substitute. People search "<team> rocket league roster": the answer is now in the result itself. Most of those titles run past 60 characters (median 75 with the brand); Google cuts the end, which is the season and the brand, and the team and the players stay. The meta description is the intro, now up to ~200 characters: the roster comes first, so the cut drops the history line. Accepted.
  - Player pages: a player on a roster of the newest season (`playerLatest`) gets the team and the season in the title; the intro opens with the team, the teammates and the previous team. A player from an older season keeps the old title (a past team in a title reads as the current one) and opens with the most recent roster.
  - Miguel, 14/12: "the coolest thing we have" goes on the landing. The hero is a goal in the 3D viewer (it was the org picker, which the org cards right below already show), the matchday section gains a row of three viewer captures (kickoff, replay, box score; the match center capture leaves the page and stays in the VideoGame `screenshot` list), and the share image uses the goal. The viewer captures keep the stage's 16:9 (`careerShotSize`), not the other captures' 16:10, so the broadcast scoreboard and both teams' boards stay whole.
  - Not taken from the external report Miguel shared: "Rocket League Career Mode" in the guide's title (#172), a separate how-to page (it would split the landing's query), a landing title rewrite, special cards on player pages (#323), new region titles (#321), `noindex` on `/collection` and `/challenges` (real content pages). Its http→https, `/career` and Portuguese title findings were already true on the site.
  - Measure around 28/12 with the same filters: `/rlcs/teams/*` (0.5 % CTR, position 8.0), `/rlcs/players/*` (0.3 %, 9.4), the landing (position 3.5), "rocket league career mode" (2.1), and the console queries.
- **#377 Search, 15/12: the career landing's snippet says what the game is.** For "rocket league career mode" Google showed the answer to "Does Rocket League have a career mode?" instead of the meta description ("Rocket League has no career mode… Fan-made projects fill the gap"), which read as a no and sold no game. Root cause: the description said "manager career" and never the searched words, so Google took the passage that matched them. Miguel, 15/12: change only what shows, without risking the position.
  - The meta description (EN) now opens with "Rocket League career mode" and keeps the console line from #376 (155 characters). PT and FR already opened with the words in their language.
  - That answer's first sentence (EN, PT, FR) now says Road to Worlds is the free career mode, so the snippet reads well even if Google keeps picking it. The rest of the answer, the FAQ, the headings and the title are unchanged (#172, #321). No `data-nosnippet`: the passage also answers the question in the AI Overview and "People also ask".
  - A meta description is not a ranking signal, so the position should not move; the 28/12 check (#376) reads the click rate for "rocket league career mode" against this change.

## 2026-12-16 - Security review: what a script can send straight to the API (2.2.14)

The game is getting bigger and draws haters as well as fans. Miguel asked for a full review of what a cheater, a bot or someone trying to take the game down could do. Checked on 16/12: no new cheater in Supabase (no flag since 14/12, region titles never above the total, no bot user agent, no multi-account IP farm in the API logs) or PostHog (only the web library, no headless browser, no invented event names, top run pace ~100 an active hour on phones). Supabase's own setup is sound: row-level security on every table, no GraphQL, Realtime, Storage or Edge Functions to abuse, anon statements cut at 3 s.

- **#378 The guard closes the holes a REST script could walk through** (`docs/sql/v225-profile-guard.sql`, which Miguel runs; it also brings #375 live, which production never got). The file's header lists them. In short:
  - An "import" write (a burst bigger than play can make) skipped every pace check, so +300 runs and +37k rating every few seconds went unseen. One import per six hours now skips the hourly counters; every other write counts as play, and every same-season write counts in the day.
  - `season_id` only moves forward, one season at a time; a write that takes it back is ignored. Flipping it made every write a "new season" with no jump check.
  - Season totals are checked against what the game can pay, on every write including a new account's first: peak rating above 400 + 20 per run + 3,000, runs above 600 a day of the season + 1,500, or Worlds above 4 a day + 40 hide the row (review from 8 rating per run + 1,500, and titles above 0.8 per run + 25). Calibrated on 1,645 Season 1 profiles on 16/12: no one above any limit (the closest, 206 over 10 rating per run, against a limit of 3,000 over 20 per run).
  - A region's titles can never pass the season's titles (the client merges both as a max per device, so the rule holds for every honest row).
  - Rating per day is watched: review at 10,000 (Arc, the top of the board, gains ~2,500), hidden at 25,000. Extreme pace hides at once: 900 runs in an hour, 4,000 in a day, 40 Worlds in a day, 1.2M XP in an hour, 10 Worlds in one write. (The two Worlds limits only list the player since #455.)
  - Sizes: the durable blob is capped at 1 MB, title, frame and banner ids at 64 characters, badges at six. Every board visitor downloads these fields, so an unbounded one was a way to slow the boards for everyone.
  - Names: invisible and direction-control characters are stripped and spaces collapsed, on the server and in the client (the same list in `lib/supabase.ts`), and a short list of names is kept: Rocket Draft…, admin, moderator, mod, staff, support, system, official, developer, owner. A kept name on rename answers "taken" (no new copy); on a new account it becomes `player-xxxxxx`; on a sync it keeps the old name. "dev" stays free (real handles use it).
  - Least privilege: anon has no right on `profiles` (it reads the `leaderboard` view), and signed-in players cannot delete, truncate or add triggers.
- **#378 The client stops trusting what others type.** A duel link's name goes through the same cleaning as a typed one (`decodeName`), the name lookup escapes `%` and `_` (a name with them matched other names), JSON-LD escapes `<` so a database string can never close its script tag, and a board row shows a current-season rank reward only when its season XP reaches the rank (a forged `equipped_title` could show Grand Champion on a fresh account).
- **What this cannot do.** The game runs in the browser and the boards hold numbers the client computes. A patient script under every limit still climbs at the pace of a top player; the review list is how that is caught. The lasting fix is a server that replays runs: the engine is deterministic, so a run's seed and choices are enough to recompute its result. That needs an Edge Function and a call per run, and is proposed as its own project, not done here.
- **Account-side settings, done 16/12 with Miguel's go-ahead.** Supabase Data API: max rows 100 (the boards and the Hall of Fame ask for exactly 100, career saves for at most 3; a request for more now gets 100) and new tables are no longer exposed automatically (Supabase's own advice). From now on every SQL file grants what the client needs, as `v2.2-referrals.sql` already does; `create or replace` keeps the grants an object already has. Checked: table grants unchanged after the save, the board still answers anon. Left as they were: both Supabase and PostHog are on free plans with no card, so nothing can be billed (PostHog stops at 1M events a month; ~49k used on 16/12, ~690k projected); leaked-password protection does not apply (the game signs in with an email code, Google or Discord, never a password) and is Pro-only; sign-up already requires a confirmed email and anonymous sign-in is off; manual identity linking stays on (`linkIdentity` uses it). Not done: CAPTCHA. Turning it on in Supabase without the client sending a Turnstile token would break email sign-in. The project sends at most 30 emails an hour, and one IP may ask for 30 codes in 5 minutes, so a flood of code requests could block email sign-in (not Google or Discord) for an hour. Legit peak on 16/12: ~4 emails an hour. Turnstile on the email form is the fix, its own task. The referral SQL (`v2.2-referrals.sql`) is still not applied, so `referral_code` and `my_referral_count` answer 404 about 2,400 times a day each: harmless, but it should be applied or the calls dropped.

## 2026-12-17 - Special cards v8: Hall of Fame, Legacy Orgs and the new look (2.2.16-rc.1, staging)

Miguel asked for the special cards' new visual (his v8 design file), the Hall of Fame tiers, a Legacy Org card for the +3 organizations, and the MVP and season editions inside the normal rarities. The photos are his Figma catalog (CARTAS), exported at 512 px.

- **#379 Two Hall of Fame tiers above legendary.** `hall_of_fame` (white-gold: Kronovi, Turbopolsa, Kaydop, jstn, 99) and `hof_contender` (sapphire and gold: M0nkey M00n 99; GarrettG, Squishy, kuxir97, Fairy Peak, ViolentPanda, Ferra (coach) 98; JKnaps, Gibbs 97; Rizzo, Lethamyr 96). Each card copies its source card's stats shifted to the new overall; the effect is +5 (+4 for the 96–97 cards) on the two stats of Miguel's design. Musty has no player in the dataset, so his proposal waits.
  - They roll before every other rarity at 0.4 % and 0.7 % per eligible card, from a stream derived from the draft's state (read, never advanced). A miss leaves the draft's own sequence byte-identical.
  - They appear only in free classic and quick drafts, never in a daily, a challenge or a scripted draft, so every seeded day and challenge keeps its offers and its proven optimum. The AI never fields them, and a Legends side keeps each roster's own peak card.
  - Rank: Diamond and up (with legendary). XP for a first unlock: 1,200 and 900.
- **#380 Legacy Org cards.** Each of the 20 organizations with a +3 identity has a `legacy` special (`kind: "org"`, `cardType: "legacy_org"`, playerId and baseCardId are the org id). The org card of an offer shows as its Legacy card at 3 % × the special multiplier, from its own derived stream, in the same free drafts as #379. A Legacy org gives +5 instead of +3 (`SPECIALS.legacyOrg.buffValue`), in both the team rating and the stat buff. Rank: Gold and up. Validation refuses an org card for an org below +3.
- **#381 The v8 look and the editions.** Every special rarity takes its v8 skin (FIFAe = national, Wings, Community, Creator included). The edition skins (Worlds MVP, Major MVP for `major_mvp` and `tournament_mvp`, Season MVP, Season Edition) recolour a card inside its rarity: palette from the edition, shape and effects from the rarity tier. Weight rules: the background art is one static SVG per skin (`public/cards/skins/`, generated by `build:card-skins`), colours are CSS classes, effects animate transform and opacity only, and `lite` (dense grids, the collection) drops the blend layers, orbit, sway and glints. Base cards are unchanged.
  - How: `cardSkins.ts` maps rarity and card type to a palette and a tier; `SpecialFace.tsx` draws the face (left rail, photo, plate, pills); `build:card-skins` writes 50 SVGs (58 KB) and the generated `src/app/cards.css` (one `.sc-p-<palette>` class each), imported by `globals.css`. Tiers: legendary, Hall of Fame, Contender 6 (apex-sym); mythic, FIFAe, Wings, Creator 5 (apex); specialist and community 4; epic and legacy 3; breakout 2; rare 1 (foil only). A Legacy Org shows its crest and "+5" in the rail.
  - Dropped from the spec for weight: the specular layer (TiltCard's glare does it), the polychrome idle drift (it repainted every frame; poly follows the cursor only), the glints' drop-shadow (clip-path stars), the drop-shadow halo (a static box-shadow, so on apex shapes the glow follows a rounded rectangle). The aspect stays 3/4.3, not the spec's 3/4.35, so specials line up with base cards in an offer row. The trial font is not used.
  - rc.2, Miguel's first look: the border read too thick, the coloured line under the name made the card busy, and the flag and crest under the overall had no contrast. Now the border is ~40 % thinner (1–1.4 px by tier, ornament strokes at 55 %, halo 10 px), the line is a 1 px hairline at half opacity that fades at both ends, and the layout is the design file's option 2: overall and role top left, flag and crest stacked top right on a small dark plate.
  - rc.2: the 15 Hall of Fame and Contender photos are now the Figma frames (background, black 60 %, subject), not the transparent cutouts from the Downloads folder; with an opaque photo the HoF skins drop the cutout layering and the light (dark-ink) top.
  - rc.2, second look: the special card's information follows the base card (same overall size and position, same role tag and colours, same inner padding on every shape); only the photo, frame and title line are special.
  - rc.4: design v6's face focus (masked photo, rarity art around it) with a wider ellipse than the file (its ellipse dimmed faces) plus the rarity art over the photo, masked off the face (Miguel wanted more of the design, without cutting the photo), and v6's two-row name plate. The ghost photo is the same file without blur or blend mode, and lite mode skips it, so the full collection stays light.
  - Not yet: the share image (`canvasKit.ts`) draws its own card on a canvas; only its frame colours follow the new palettes.
  - Reclassified: rw9's Worlds 2026 Grand Final MVP is now `worlds_mvp` (was `moment`) and his Paris EWC MVP is `tournament_mvp`. Chicago's Offensive MVP stays a moment (an award inside a match, not an event MVP).
  - The duplicated photos were replaced on the lower-rarity card of each pair (beastmode, remkoe, rw9, atomic, nass, apparentlyjack, caard, 0verzer0), plus jstn This Is Rocket League and itachi Gentle Mates Structure for the safety area. Photos stay 512 px palette PNGs (45 MB of sources, 13 MB of WebP served).
## 2026-12-15 - Friends League (prototype, staging flag)

Status: #378 built on `feat/friends-league` as a prototype for Miguel to play; not approved, not shipped. Full design: `docs/FRIENDS-LEAGUE.md`.

- **#378 A league among friends is many duels on one seed, played as a show.**
  - Every team drafts the duel's boards for the league's seed (`duelDraft`), so the boards and the cards are the same for all and two friends can pick the same player. Each series is `playDuel` on its own seed stream (`league:<series id>`), group games as "swiss" and playoff games as "playoff", so the whole league is a pure function of the setup and the teams. The replay link (`#v=`) carries the setup and every team and plays the identical league anywhere.
  - Tables rank by series wins, game difference, goal difference, goals for, then a seeded lot. No head-to-head: with three-way ties it is not transitive.
  - The show reveals a matchday's results at its step (the group stage moves fast) but a playoff round's results only at the next step, so a series can be watched in the viewer before anyone knows who won (spoiler-free tabs, game by game).
  - Rooms are host-authoritative: the organizer's browser keeps the room in localStorage and sends it out; friends send messages. The wire was Supabase Realtime in the first cut and is the rooms Worker since #379. Without a wire the same flow works with entry links (`#e=`) and the league link.
  - League saves are plain localStorage (`rocket-draft:leagues:v1`, `rocket-draft:league-seat:v1`), outside the persist contract, like the duel's. Exhibition: no XP, rating or cards.
  - Deviation from GAME-DESIGN: none in the engine (it reuses the duel's simulation); the new tunables are `LEAGUE` in balance.ts.
  - **Redone after Miguel's first test (15/12/2026)**: "the matches should be drawn by themselves", "too many options", "the room fills as people arrive", up to 10 rerolls, no reset. (1) No format, seat count or clock to choose: the format follows the teams (`planLeague(n)`): 2 = the final; 3-5 = one group and a final; 6-12 = two groups, semifinals, final (Bo1, Bo3, Bo5 in `LEAGUE.format`). With few friends a group stage plus playoffs would be most of the evening for a final everyone reaches anyway. (2) No lobby phase: a friend who opens the invite drafts at once, inside the league page (`LeagueDraft`), under a strip of who is ready; the organizer's room no longer closes while they draft on /play. (3) Everyone ready starts a 10 s countdown and the league starts by itself; the organizer can hold it. (4) The show runs itself, driven by the organizer's screen (`stepDueAt`): each round everyone watches their own series in the viewer, the round ends when every connected friend has seen theirs, then its results and table. A round's results now come out at a results step after it (matchdays too), so nobody is spoiled while watching. (5) A league draft has no reset (RunStepper). Invite code `L2`, room state v2: older rooms do not open (prototype only).

- **#379 The live rooms run on a Worker of their own (rooms.rocketdraft.app), not on Supabase.** (15/12/2026, Miguel: "não posso nem deixar alguém não conseguir jogar, nem posso pagar por expansão agora".)
  - Why not Supabase Realtime: its Free quota is 2M messages a month, every receiver counts, and going over it repeatedly restricts the whole organization, so the accounts and the boards would go down with the rooms. A second free organization only for rooms pauses after a week without database activity.
  - Why a Durable Object: on Workers Free a message in costs 1/20 of a request and a message out is free, idle rooms hibernate at no cost, and the limits are daily. A league of 12 is ~30 requests out of 100k a day. Over a limit only the rooms stop until 00:00 UTC; the league falls back to links.
  - **An exception to "no Worker script", scoped**: the script lives in `workers/league-rooms` with its own `wrangler.jsonc`, on its own host. The site stays assets-only (its requests never invoke a script, so they never count against the 100k/day). Never move this code into the site's Worker, never route the site through it.
  - The Durable Object is a relay, not the room: the organizer's browser stays the authority (`leagueRoom.ts` unchanged). The relay binds a seat id to the browser that claimed it (`leagueSeatKey`), stamps the sender's id on every message, sends the friends' messages to the organizer alone (the teams are sealed from the other friends, not from the organizer), and announces who is online. A friend whose organizer is gone after the reveal can continue alone.
  - New localStorage key `rocket-draft:league-key:v1` (outside the persist contract, like the other league keys).

- **#380 A round's series are broadcasts on the room's clock.** (17/12/2026, Miguel's second test: "the game must happen at the same time for both players", "leaving the tab pauses the viewer", "1.5x by default with faster options", "skip replays, x/2", "everything Bo1 and a Bo3 final by default", "the same seed, in different orders", "whoever lost keeps watching".)
  - The time is the rooms Worker's (`_ok.now`, `src/lib/roomClock.ts`). A series' game 1 starts `introMs` into the round; game n+1 starts `nextGameMs` after game n's play ends. Where a game stands at a moment is a pure function (`leaguePlayhead.ts`) of its start, the series' events (speed changes, a skipped replay, skip-all, at room times) and the game's track (length, highlight clips, goal replays), which mirrors the viewer bundle's own playback. Every screen on the series computes it and seeks when it is more than `tolerance` seconds of game away, so a slow load, a slow device or a hidden tab (no animation frames) never holds a game back.
  - When a game's play ends is worked out by any screen on the series once the viewer's simulation is complete, and sent to the organizer (`ctl end`, counted only when the sender knew every event). An untimed game counts `gameCapMs`. The round ends `doneGraceMs` after the last game of its watched series (any series with a friend on screen, the one everyone without a series opens, any series a screen timed); series nobody watches come out with the results.
  - Only a series' own friends steer it: the speed is one press (it changes for both), a replay skip and skip-all need a vote from each of them who has the room open. Spectators see the state, not the buttons. On its own (no organizer, no live room) a screen steers every series.
  - In a live round there is no pause and no full-game view: a pause would split the screens. A decided series, or the replay link, still plays on one screen with its own speed, pause, replays switch and game tabs.
  - Series lengths are the organizer's again (one switch for every match, one for the final), because the time a league takes is the first complaint: Bo1 and a Bo3 final by default. The shape still follows the teams (#378).
  - Each seat drafts the same boards in its own order (`DuelRules.order` permutes the six pick streams by a seeded shuffle of the seat id): the same cards for everyone, met at different picks, so friends rarely build the same team. Bots order by `bot-<n>`.
  - The league draft has no tutorial (it opens straight from an invite, with a clock running for everyone).
  - A broadcast plays the series' own sides on every screen (A blue, B orange). The viewer script turns the pitch so the screen's own team is orange, and a turned script is another simulation with its own timing: two friends would each run their own game. Off a broadcast (a decided series, the replay link) the screen's own side is still orange.
  - The broadcast reads the viewer bundle's internals (0.9.0: `seek`, `clipsCache`, `renderer.replays`) through `MatchStageApi.track`/`seek`. If a later bundle drops them, `track()` returns null and the series plays on each screen with the cap per game, as before.

- **#381 The league's boards: its stages, groups, bracket, leaders and box scores; the speed is a vote.** (17/12/2026, Miguel's third test: "show the groups, the playoffs, a better champion and results screen, use the career's stats", "both must vote on the speed", "remove the score above the viewer".)
  - The stats are the duel's box score (`buildSeriesBoxScore`, the career's): goals, assists, saves, shots and the 0-10 rating per player and game. A league player is a seat's starter (`seat:index`), so two friends with the same card keep their own lines (`leagueStats.ts`).
  - The best player of the league is the best mean rating among those who played at least `LEAGUE.stats.mvpMinGamesShare` (60%) of the most games anyone played: a semifinal loser with two great games does not beat the champion's star over six. Top scorer, assists and saves are plain totals.
  - Stats, leaders and the players' table count only the series whose results are out at that step (no spoilers).
  - Final standings: the champion, the runner-up, then each playoff round's losers sharing a place (both semifinal losers third), then the teams left in the groups by group place, wins, game and goal difference.
  - The match header names the two teams with their overall and the series length, and carries no score: it counted games seen, and the viewer's scoreboard is the score (Miguel). Box scores sit under the goals: the game shown, and the series once it is over on that screen.
  - The speed follows #380's replay votes: one vote per friend of the series, a new pick replaces the last, and it changes when the voters reach `votesNeeded` (every friend of the series with the room open). Picking the speed on air withdraws an open vote. A spectator sees the votes, not the buttons.
  - Setup is one rules board (rows of label, one line, control) instead of option cards; the defaults make a short evening, so the screen leads with the names and the one orange action.
- **#382 The league: a lobby, one timed draft, the whole game behind a load gate, and setup in cards.** (18/12/2026, Miguel's fourth test: "the creator adds bots and starts once everyone is ready, the others only have ready", "everyone drafts at the same time, with a 5 minute timer", "the game was still loading while the simulation ran, it opened mid-game", "show the whole game", "highlights as a vote, like skip replay", "after removing the replays you cannot bring them back", "the setup is too much a list of options: hierarchy, cards where cards are needed", "the duel's and the league's setup in the same style", "the menu opens the league first".)
  - The room has three phases: `lobby` (friends take a seat and say ready; bots and the organizer need no switch), `draft` (one clock for everyone, `LEAGUE.draftMs` 5 min) and `live`. The organizer's start needs two teams and every friend ready, and says how many teams it starts with. A seat is taken only in the lobby: a latecomer sees that the league started. Room state v4 (v3 rooms are dropped).
  - At zero a friend's own screen finishes their draft with the best card left on each board (`bestPick`) and sends it; `draftGraceMs` (15 s) later the organizer's screen gives a seat still without a team a bot's (a friend who left) and reveals. Every team in reveals at once.
  - A game starts once every friend of the series with the room open has it loaded (simulated whole on their screen), `goMs` after the last one, never before its earliest start; `loadCapMs` after that it starts anyway (a stuck screen never holds a league). A screen still simulating a game on air holds its picture and joins the room's moment once it can.
  - The whole game by default (`LEAGUE.show.defaultHighlights` false, `gameCapMs` 7 min). Highlights and the replays are votes like the speed, each both ways: highlights on jumps to the clip the play is in (or the next), off goes on from there; replays off skips them, on brings them back. The vote count sits in the option's corner so the row keeps its width.
  - The match shows the career's numbers live: bars for points, shots, saves, demos and possession (blue left, orange right, as on the pitch), then each player's line, from the viewer as it plays. The per-game box score is gone (the series totals stay at the end).
  - Setup, league and duel: the draft first as cards with a small figure each (the slots a draft fills, a card with its overall or a question mark), rerolls as one big number and the region under them; the league's format (groups and semis, the final) with what it becomes at 2, 3-5 and 6-12 teams; the names and the one action in a side column. This reverses #381's one-board setup.
  - Your team is always on the field as the classic draft's results show it (Miguel: "the results screen's field, the whole card"): the three player cards whole on the pitch, the middle one raised, the coach, sub and org below; in the lobby once it is in (overalls as the league's rule), at the reveal and on the champion screen (overalls shown). A seat with no name shows its number (#2), as the league does. The coach, sub and org sit a size below the players (four fifths of the row: the players are the highlight), and the cards sit above the pitch's lines.
  - Opening someone's invite shows a dialog: the room's name, whose room it is and how many seats are taken, your name and Join. Closed, the lobby panel still joins (name and Ready).
  - The champion's column carries the road (each series: stage, opponent, W or L and the score), the final game by game, the three figures and the one orange action, Share the result. The share image is the run's renderer (`renderRunImage`, post and story) fed by `buildLeagueShare`: a friend shares their own place (with their banner), a screen with no seat the champion's; the link is the game's Home with `utm_campaign=league`.
  - The live numbers span the match screen: the bars on the left, the players on the right; the goals list goes under them. The reveal puts the groups on the left, wide, and the teams on the right; the results step puts the tables on the left.
  - The Home's friends card opens the league when the flag is on; `/league` and `/duel` list the league first. The rooms Worker relays the new `set` message.

- **#383 Rarity looks only, effects by rarity (v2.2.16-rc.5).** Miguel: the award skins made the set look alike and the rarest cards no longer stood out. The edition palettes of #381 are retired: palette and tier both come from the rarity, the award is the card's label. The effects step (`fxLevel`, 1 to 7, Hall of Fame = 7) drives holo, foil, sweep and a polychrome layer from Epic up; FIFAe / Wings / Creator keep polychrome as their whole look (`sc-fxpoly`). The collection gets an Orgs tab (Org Legacy cards) and per-rarity album pages.
- **#384 The reference round: emblem, veil and faces clear (v2.2.16-rc.6).** Miguel: nothing told a Specialist from a Breakout, and the rarest cards were not special. Explored in a lab page over five rounds (options with flooding colour, insignia and light, frame weight; his FIFA references). Kept: a rarity emblem in place of the ornament's diamond (one symbol that evolves); the original drawings recoloured in the references' colours (procedural art in the references' style was rejected); one even soft-light veil of the card's colour over the whole card (a veil masked off the face drew an oval and he lost the colour); a dark rim fall-off; every effect fully off the face (faces must never wash out); thin frames (thick ones read heavy). Rejected: light rays behind the player, colour that dyes the player, thick frames. The Legendary follows his reference (indigo and white gold with teal), so white gold is no longer the Hall's alone; the Hall is white first with dark-gold accents. All static layers and the same SVGs (~30 KB for the 26), no new animation and no download per card.
- **#385 No colour veil; the rim carries the colour (v2.2.16-rc.7).** Miguel asked to drop the overlay of the card's colour and keep only the rim gradient, stronger. Revises #384: the photo keeps its own colours (no layer over the face at all), and the rarity's colour lives in the frame, the art, the emblem and a rim fall-off that is strong only close to the border.
- **#386 The TOTY recipe from the top, the blank-canvas palettes for the middle (v2.2.16-rc.7).** After Miguel's FIFA TOTY reference: Hall of Fame Contender, Legendary and the editions get a vivid centre falling to near-black corners, a near-black rim and a black plate shadow. Epic, Mythic, Specialist and Breakout take his blank-canvas palettes back verbatim, with the dark rim in each card's own colour (purple, dark red, cyan); Rare and Breakout keep the softer rc.6 rim. Frames go up to 1.3-2 px so they read, still thin (thick ornate frames stay rejected). Hall of Fame keeps white and gold, its crown emblem now white gold.
- **#387 The league ends with its organizer, and closes to newcomers once it starts.** (18/12/2026, Miguel's fifth note: "closing the league's tab, it stays open, that must not happen. If the host leaves the league, it's over, closed. You can no longer enter a league in progress: it started, it's closed.")
  - The league lives in the organizer's tab: its state is in the tab's sessionStorage (`saveLeagueTab`), no longer in the browser's league record. A reload finds it; another tab of the organizer, or a later visit, finds it over ("A league lives in the tab it was created in"). The create page lost its list of past leagues for the same reason.
  - The rooms Worker decides the end, so every screen agrees: the page says `bye` when it closes or leaves the league (`pagehide`, the wire's `close`); once the organizer's last socket is gone the room waits 15 s after a bye (a reload is back sooner) or 3 min without one (a phone that put the page aside: the app switch to send the invite must not end the lobby), then sends `_closed` to everyone, closes the sockets (4010), and answers every later connection the same way until it is wiped. One Durable Object alarm carries both clocks (the grace and the two-day wipe).
  - A league that crowned its champion stays on screen when the room closes; anything before that shows "The league is over". "Continue on my own" (#380) is gone with it. While the organizer is away the friends read it on the lobby and the show ("If they do not come back soon, the league ends").
  - Opening the invite once the draft started, without a seat, says "This league has started" (the organizer's page already refused joins outside the lobby). A friend with a seat who reloads is back in.
  - The draft's clock is three minutes (`LEAGUE.draftMs`, BALANCE_VERSION 75).
  - Online joins the navigation beside the career when the league's flag is on (it opens /league; /duel lights it too). Seven destinations: the tablet header tightens its items (and hides the career's NEW tag below `lg`), the phone bar takes a seventh column (every label fits at 320 px).
  - The Home's league card is the title, the line and the button (Miguel: the seat pips "made no sense").
- **#388 Cards and subs added after the seeded calendars are free-draft only (v2.3.1).** Adding musty (an NRG sub in RLCS X and 2021-22, plus his Community and HoF Contender cards) moved 156 seeded results: his first special put a roll where his empty pool had none, and his sub filled a slot that was vacant. Regenerating the daily solutions and re-tuning the challenges would change today's daily and stars already earned. Instead, a special can carry `freeOnly: true` (it rolls only where the Hall of Fame tiers do: free classic and quick drafts) and a sub listed in `FREE_ONLY_SUBS` (`scripts/build-dataset.mjs`) is written as the lineup's `freeSubId`, offered only on those drafts; dailies, challenges, scripted drafts, AI teams and the career never see it. Every seeded sequence stays byte-identical (the full suite passes unchanged). New people added later should go the same way until the calendars are regenerated on purpose.
- **#389 Special odds after the 2.3 launch (v2.3.2).** Miguel: Legacy Orgs should be as common as rares, the Hall of Fame tiers rarer than legendary, and fewer specials overall. Legacy Org 3 % → 4.5 % (the rare rate) and it unlocks at Silver with Rare; Hall of Fame 0.4 % → 0.3 % and HoF Contender 0.7 % → 0.5 %, so both together sit below legendary (Diamond, per 1000 offers: legendary 3.5, Contender 1.9, Hall of Fame 1.1 before the global cut); every rank's `specialChance` ×0.8, which scales only free classic and quick drafts (dailies, challenges and duels keep their fixed mult, so no seed moves). The common ranks now sit at mult 0.8 against `rankBaselineChance`.
- **#390 A national team's org card is a special in play, not a collectible (v2.3.2).** Revises #153 (COL-02b, rc.33: visual only, its buff unchanged). Miguel: the FIFAe org card should look like the other org cards and give its buff, be pickable, and stay out of the collection. Each national org derives one special (`ntorg-<org id>`, kind org, rarity national, the national skin) worth `SPECIALS.legacyOrg.buffValue` on its identity stat, like a Legacy Org card. It shows on every draw of its national lineup (no roll, no RNG use). It resolves through `specialCardById` but is not in `specialCards` nor the light catalogue, so the album, the unlocks (`compileResults`) and the offer's NEW tag never see it.
- **#391 League boards of the same level, not the same boards (v2.3.6).** Miguel, 18/12: "os times estão ficando muito parecidos. drafts diferentes para cada um, mas mais ou menos no mesmo nível para todos". Every seat met the same six streams of boards in its own order, so with ten rerolls everyone mined the same ~60 lineups and took the same stars. The room's seed still draws each board's lineup (the anchor, so strong and weak boards fall at the same picks for everyone); each seat then gets a lineup from the 10 % of the pool ranked nearest the anchor by strength (half the best player's overall, half the three players' average), drawn on its own seat seed. Eggs and national teams stay the same for everyone. Measured (`leagueBoards.test.ts`, 40 rooms of 12 greedy drafters, 10 rerolls): pairs of teams sharing a player 90-94 % → 6-18 % (SAM 77 → 22 %), distinct players 17-19 % → 73-89 %, the overall spread in a room +0.5 to +0.8 (worldwide 3.8 → 4.6, EU 3.1 → 3.8, NA 3.4 → 3.9, SAM 6.2 → 7.3), the room's mean unchanged. A seat on its own seed with no level matching would spread 5.3-10.2. Invites `L4`; an `L3` room keeps the shared boards. The duel keeps identical boards (#225).
- **#392 The league's room chat (v2.3.6).** Miguel, 18/12: a text chat, only for the room being played. It rides the rooms Worker, not the room's state: a `say` from a seat in the organizer's last state goes straight to every screen (the sender's included, so the order is the relay's), so it works while the organizer's page sleeps. Lines are text (200 characters, control characters folded) or one of seven quick-chat keys, which each screen shows in its own language. The last 50 go to arrivals and are stored as one row written at most every 3 s (memory only lost them whenever an idle lobby hibernated). Friends without a seat read only, muting is local, a too-fast line is dropped rather than punished. No moderation beyond that: it is a private room of friends, the organizer can remove a seat, and the room is wiped two days later. Placement: one floating button on the right edge on every screen of the room (above the phone's bottom bar and docks), a board on desktop, a sheet on a phone; closed, it counts new lines and shows the newest one for a moment.
- **#393 A league seat always has a name (v2.3.7).** Miguel, 19/12: friends joined without a name, nobody knew who was who and the chat showed "?". The name field is required on Create, Join and Ready (the duel's stays optional). A signed-in player's field starts from the account's name and says so; a guest's says "Required". Old seats without a name, and old clients, read as `#N` everywhere, the chat included. No engine change: the room still accepts an empty name from a page made before.
- **#394 A finished series goes back to the round, which shows the live scores (v2.3.7).** Miguel, 19/12: whoever finished first waited on the series-over card; he asked for the results screen with the other game's live score, without the viewer. The series a screen opened by itself returns to the round 4 s after it ends (a button does it at once; a series the player opened by hand stays). Every series on air shows its score: the goals come from the match viewer's own timeline (`buildGameTimeline`, the same one the viewer plays), placed by share of the time between the game's start and the end a watching screen reported, so it runs a few seconds ahead of or behind the picture around the goal replays (a scoreboard, not a broadcast; the final score is exact). Bots against bots that no screen times run on a guessed length and their state (next, live, finished) follows that guess; they still come out with the results and never hold the round. A last series of the round moves the show on 3 s after its end, before the 4 s return.
- **#395 The teams already in show during the draft, cards included (v2.3.7).** Miguel, 19/12: after locking a team, see the others' teams and cards. A room on its own boards per seat (`L4`, #391) sends the teams already in during the draft (`publicRoom(s, teamsIn)`), and a friend whose own team is in sees them in the lobby; a row opens the team on the field. Before #391 this would have spoiled the shared boards (a friend still drafting could copy a pick); with each seat on its own lineups of the same level there is nothing to copy, so it stays off only for a shared-boards room. The reveal and the round's team list open the same way.
- **#396 The two teams face each other before a series' first game (v2.3.7).** Miguel, 19/12: "your team against theirs before the match". The 3 s countdown became 8 s with the two sides (crest, name, overall, the three players with overalls) over the viewer; the series' friends can skip it by the same vote as the gap between games (`go` for game 0, `sk[0]`). Rerolls start at 5 (was 10): measured on v2.3.6, 10 left most of them unused, so the choice of when to spend one was no choice. The chat paces a burst (5 in 6 s) instead of every line (0.7 s), so a quick back-and-forth goes through and a flood still stops.
- **#397 The reveal is every team on its field; the matchup shows both fields (v2.3.9).** Miguel, 19/12: in place of the table, all the players' teams in a grid with the field and the cards; the table where the teams were; and before the match each one's field with the cards. The reveal's wide column became the grid (the viewer's team first, framed in orange), the groups or the bracket the side column. The matchup over the stage shows each side's three players on the field from 1024 px (the staff left out for room); on smaller stages it keeps the names.
- **#398 The header keeps a gap before its icons (v2.3.9).** The six destinations fill most of the 1120 px header, so the signed-in chip beside them is the rank badge alone (name in the title, still shown on the 640-767 px bar without destinations), the language is one button below 1280 px, the Discord icon shows from 1024 px, and the tablet links are 13 px. Measured with the chip's width at 768, 1024, 1157 and 1280 px, the gap never goes under 35 px.
- **#399 A new account starts with no pre-season (v2.3.11).** The trigger that freezes the pre-season `xp` and `mmr` checked updates only: the first write of a new account could carry any value, and the public view shows them. The INSERT now sets the column defaults. Same file: the row policies read `auth.uid()` once per query, and two indexes nothing uses go. `docs/sql/v2311-profile-tidy.sql`, run by Miguel.
- **#400 Two tabs and a full disk no longer cost a career (v2.3.11).** Both were reproduced in the 21/12 review.
  - **Two tabs.** Every tab holds all the careers in memory and writes them as one key, so a tab left open put its old copy over what another had played, and the account sync could then send that copy up as new play. The career and Pro stores follow the other tab (the `storage` event, the return to the tab, and before each account step), keep their own career open, and never answer a write with a write. If a stale tab still writes, each slot is settled apart: a slot the other tab changed keeps the other tab's career, and the click made on the old copy is dropped. The key, the version and the bytes are the same.
  - **The profile** follows on the return to the tab only. Two tabs that follow each other live could keep each other busy, since the account sync writes the profile too.
  - **A full disk.** A refused write used to throw into the action that made it, or go unnoticed. It now stops at the storage (`quietWrites`), the game goes on in memory, and a notice says that progress is not being saved, with the way to export the careers. The first write that fits again also sends what the other stores still owe. While it lasts, what this tab agrees with the account is not recorded on the device: the next load then finds "unchanged here, moved on in the account" and brings the account copy back, where before the older local copy would have replaced it.
  - A career that does not fit when imported or downloaded is refused and the slot is left as it was.
- **#401 The account sync asks for the profile only when it moved (v2.3.11).** Every sync downloaded the whole profile (about 22 KB) before each upload: 529,000 reads since October, nearly all of them of the row the same tab had just written. The first read now carries the row's `updated_at` and reset stamp; the profile comes only when they are not the ones of this tab's last write. A ban or a reset still reaches the player at the next sync. An edit made by hand to `durable` in the dashboard must also touch `updated_at`, or an open tab will not see it before its next load.
- **#402 The league room is bounded (v2.3.11).** A hand-made client could send messages the rooms Worker did not count (binary, oversized, not JSON), open sockets without end, hold a full room's places without a seat, and grow the room's state with votes for replays that do not exist. Every message counts, a seat has at most four sockets (the oldest closes), a socket with no seat gives way in a full room after 10 s, and the room takes at most 300 play events and replays up to 60 per game. The page also leaves a connection that stopped answering (two pings) instead of waiting on it. The Worker part goes live with `npm run rooms:deploy`.
- **#403 Turnstile only where an email is sent (v2.3.12).** The widget runs when a player asks for a code (first send and resend), never on page load and never for Google or Discord. Its script and its site key are public; the secret lives in Supabase only. A challenge that cannot run sends the request without a token, so sign-in keeps working until the CAPTCHA setting is on, and after that the server refuses it with the usual "couldn't send the code". Order that matters: this version live first, then Supabase (Authentication, Attack Protection). The other way round breaks email sign-in, and so does going back to a version before this one with the setting on.
- **#404 The pages report how they feel (v2.3.13).** Google's phone numbers (layout jump 0.36, slow tap 303 ms) come from real visits and the lab does not reproduce them on a load. PostHog's own web-vitals capture stays off: it sends several events a page and no element. `quality_page_feel` is one event per page load, when the tab is first hidden, on the devices with `sampleBucket` < 25 (about 600 a day). An element is its tag and first CSS classes, never its text. Raise or lower the share in `ANALYTICS_PAGE_FEEL_PERCENT`; switch it off once the numbers pass.
- **#405 The organizer's one action is the invite until a friend is in (v2.3.13).** Three leagues in four started with bots only, and friends cannot join after the start. The start stays one tap away, in the secondary style, for who wants bots.
- **#406 OCE Legacy gets a stronger field, not a weaker guard or a smaller payout (v2.3.14).** Live, runs with two or three special cards won 37% and 64% of OCE Legacy titles (worldwide 9% and 18%). `boostDelta.OCE.legacy` 1.5 to 4.15 (effective boost 9.5). Measured with `difficulty.matrix.test.ts` (Legacy, final sample 480 sessions x 12; the old value 160 x 12): title 26.8% to 14.3%, against 12.2% worldwide; rating per run 24.6 to 14.1, against 13.7. Rejected: keeping half the lift at a wide gap (`floorKeep` 0.5: title 26.7%, no effect), and cutting the OCE rating row as well (11.5 per run, under worldwide). Cost: a draft shown 5 to 7 above its rival now wins 31% of those series (50% before), Swiss exits go from 19% to 24%, and a 90-91 team wins the title about 1% of the time (5% before).
- **#407 The career landing's doors come before the intro on every screen (v2.3.14).** Visual order only (CSS `order`): title, description, H1, intro, headings, FAQ, links and JSON-LD keep their text and their order in the HTML, because the page holds a search position.
- **#408 The league page leads with its one action on a phone (v2.3.14).** Names and the button first, settings after: the defaults are playable. From `lg` the panel stays on the right. In the HTML the panel now comes before the settings, so the keyboard reaches it first; the page is noindex.

## 2026-12-23 - Interface review (branch `redesign/from-main`, not released)

- **#419 One interface language for the whole game.** Miguel asked for a full review: less text, fewer boxes, clearer hierarchy, more personality. The rules live in `DESIGN.md`; the ones that change older decisions are these. (1) Colour comes from the club or the card, never from decoration: one field in the team's colours leads a screen, and orange is only the filled button. (2) A picked option is a lighter ground with a white ring, never an orange hairline. (3) No panel has a border and no panel sits in another. (4) No eyebrow labels and no "·" between words, on screen and in the share images; page `<title>`s keep it, because they hold search positions. (5) Explanations a player can act without go in `Hint` ("?"). (6) Tabs and filters live in the URL (`useUrlState`). Kept on purpose: the draft cards, the special-card skins, the cosmetics and the career headline pop-ups. Player Career (`FEATURES.proCareer`, off) is not part of this review.
- **#420 The RLCS palette is back, on fewer things (second round of the review).** Miguel found the first round too grey. The surfaces are night blue, progress and picked options blue, the action orange, titles on a paper slab. This changes point (1) of #419: colour also comes from the game's own palette, still never as decoration on a panel.
- **#421 The Home has two leads of the same weight.** Classic Draft (orange, the cards) and Road to Worlds (blue, the clubs' logos) each have a main button. The other modes are tiles with one picture each, not rows of text: they lost their pull when they were grouped.
- **#422 The game's screens keep their v2.3.15 layout (third round).** Miguel found the reviewed draft, tournament, results, league end, challenges, collection, album and profile too plain: they had lost what made them special. They went back to the current layout and copy, with the night-blue surfaces. This reverses #419 for those screens, points (2) and (4) included. Setup gains three sample cards inside the "Show overalls" board.
- **#423 Boards have a hairline again (third round).** This reverses point (3) of #419: 1px, never thicker, on boards and on the objects inside them, one level deep. Overalls in the career are 24px at most.
- **#424 Flat colour, no gradients (third round).** Miguel saw the metal card frames, the glowing notices and the blue sweeps as the usual AI look. Boards, bars, bands and notices are one flat colour each; in the career `.card-frame` is flat too. The metal frames stay in the draft and the collection, where the card is the object.
- **#425 A decision is answered on the club's own colour (fourth round).** Miguel did not want a second card inside HQ's lead. `.on-club` (globals.css) turns the shared text, line, tile and button colours to the field's ink. Green, red and orange cannot be read on every club, so there gains and costs keep their signs and lose their colour.
- **#426 A black club stays black (fourth round).** Its field is the pure colour with a thin edge, and its crest, its text and its small marks take the second colour, or white when that one cannot be read (`clubColorOf`, `crestColorsOnField`).

- **#427 The Home's pictures are the game's own objects (sixth round).** Miguel rejected drawn icons, then photos of players, then badges. What stands there: three special cards on Classic Draft (copied from the dataset by hand, `homeCards.test.ts`), club logos, the career's starters or the player's own card, and plain line icons where a link needs one. The career's door has no photos either: a player's career is one card at three moments (`ClimbCards`).
- **#428 A mail category is a bare icon in a full colour (fifth round).** The tile behind it made every letter a coloured block, and the pastel tones looked alike. This changes the avatar of the fourth round.
- **#429 The Home reads the career saves itself, read only (sixth round).** The career's card shows the club or the player, but the stores bring the dataset, which the Home stays off (#142). `lib/homeCareers.ts` parses the two saved keys after the page mounts, in a chunk that loads only when a career is stored, and leaves out what it cannot read. It never writes: Continue opens the slot through its store. The page has, on one grid: two leads; online over two columns on its own paper ground, beside the challenges and today's two games; the missions as quiet lines, daily or weekly by tab, beside the player's four pages.
- **#430 A style of play is shown as a play, not as an icon (career, R470, R472).** The Squad screen's game plan and the pre-match screen play one short attack on a field (`TacticBoard`), a scripted one for each of the nine plans (`tacticPlay.ts`). The start says the game style: all three high (pressure), around the halfway line (balanced), back (counter). The end says the plays: a man taken out, a pass, one man alone. Miguel turned down two versions first (a diagram, then cars with crossing curves): poor lines, too much on the field. What holds now: a plain floor with the halfway line, the circle and the boxes; at most three lines at a time, all lying on the floor, each from where the man or the ball starts to where he or it really ends (it stays there, pale behind whoever goes along it); no car stands in the way of a pass; a ball's way is straight and dotted, a run is one arrow that widens to its head; names without boxes. The options are plain cards with a proficiency bar; the picked one is `bg-picked`, the coach's pick a star.
- **#431 The training week is a row of five days with the choice open under the picked one (career, R471).** No modal and no wizard: the change is made where the day is read, and what the week gives sits beside it. On phones the days stack and the options open right under the picked day.
- **#432 The board's art is the match viewer's own (career, R472).** `src/components/career/plan/field/` holds pictures rendered once from the models of `rocket-draft-match-viewer`: the arena without floor paint (camera 56 degrees up from the -x side, 16,000 uu away; its numbers are in `tacticPlay.ts`), the car at 48 headings (paint and trim apart, so the paint takes the club's colour) and the ball in 24 steps of a roll, in the viewer's own light and materials. Miguel asked for that ball: do not redraw or recolour it. Bundled imports, about 270 KB in all, loaded only by the two screens that show the board.
- **#433 The match viewer's controls stay under the picture (career and league, R474).** One set (`ViewerControls`): actions on a row, then each choice under its name with all its options in view; the picked one is the picked blue with an ink ring. Docked to the bottom of the screen at every width (before, only on phones, and the card's hidden overflow broke it there). On phones the choices open over the actions, so the button that opens them never moves. The league's camera is each screen's own and never a vote: it does not change the game's timing. What to watch, speed and replays stay votes.
- **#434 No countdown of the Friends League's show runs over 3 s (Miguel, 25/12/2026).** Replaces the times of #382 on: teams 15 s, results 10 s, the teams before a series 8 s, between games 5 s, back to the round 4 s; the lead after everyone loaded goes from 2.5 s to 1 s. The load gate stays (his ask of 18/12: a game was running while a screen still loaded it); it is a wait, not a countdown, and the viewer now downloads during the draft to shorten it. `draftGraceMs` (15 s) stays too: it runs only when a friend's team did not arrive at the end of the draft, and cutting it could hand a slow friend's seat to a bot. A round still lasts as long as its longest series.

## 2026-12-22 - Player Career, a mode of its own (staging flag)

- **#409 The player career is a new mode, not a layer on the manager's (`FEATURES.playerCareer`).** The first attempt ("Pro", `proCareer`) ran a hidden manager save and was discarded by Miguel. The new one has its own engine, world and save: persist key `rocket-draft:player:v1` (version 1, three slots, added to the persist contract), route `/player` (a game route: it loads the dataset). On in dev, tests and staging; off in production and the playtest, where `postexport.mjs` removes the page (since v2.4.0-rc.19, 28/12, on in production too: Miguel asked for 2.4 to be ready to publish; `NEXT_PUBLIC_PLAYER_CAREER=0` is the kill switch). Its tunables are in `src/config/playerCareer.ts`, not `balance.ts`, because a change there marks every duel link stale. The mode's own decisions are PC1 onwards in `docs/PLAYER-CAREER.md`.
- **#410 The player career gets key plays, tryouts and goals (rc.2).** Miguel played rc.1 and found it working but too simple. The key plays bring back what its design guide (10) advised against, but optional and on a timer: unanswered ones go on instinct. The persist key and version do not change; `migrate` fills the new fields of an older save, so the contract test checks that nothing a save held is lost instead of exact equality. Details: `PLAYER-CAREER.md`, PC19 to PC27.
- **#409 (v2.3.16, 24/12/2026, Miguel): a Christmas gift on a dated login.** Title *North Pole MVP* and banner *Snow Day*, both epic, for any login counted from 24 to 26/12/2026. The window uses the game's UTC day (`dayKey`), like the login streak, so in Brazil it opens 23/12 at 21:00 and closes 26/12 at 20:59. A "login" is the day the game counts, signed in or not. The source (`login-window`) is kept once owned, and the two items are `exclusive`, so nobody sees a locked slot they can no longer earn. No new persisted key: the facts read `login.lastDay`. The title carries a `festive` style: a snow cap, a holly sprig and a snowflake drawn inside the chip, static.
- **#435 (v2.4.0-rc.16, 26/12/2026, Miguel): the phone answers one question per screen.** Miguel: too many screens, too much information, too much scroll on a phone. Under 640 px a long page is a strip of views (`PhoneTabs` + `usePhoneView`, kept in the URL as `?part=`), the page's job first. The boards stay mounted and nothing is removed; from 640 px every one shows and the strip is off, so the desktop did not change. Reading pages fold to their headings (`PhoneSection`, `PhoneMore`): the text stays in the HTML for search. Target: a screen people use is 1 to 2 phone screens (390 x 664). A strip never stands under another strip: a page that has views of its own merges them into one. Not done: a team's page in the RLCS database is still about 6 screens and the players' list about 8, because they are reference lists.
- **#436 (v2.4.0-rc.20, 28/12/2026, Miguel): Career means the save played last.** The navbar's Career opens the last played save of either kind (`lib/openCareer.ts`); inside a career it goes to that career's front page. The link's address stays `/career`, so a new tab still works. The Home lists every save, finished ones too (`readAllCareers`). The player's card there shows his car with the rank under the overall; without WebGL it keeps the rank as the picture.
- **#437 (v2.4.0-rc.20, 28/12/2026, Miguel): the account has a garage, and nothing in it is for sale.** `config/onlineGarage.ts` gives each item one feat from the draft, the challenges, the quiz, the login, the missions or a career; `engine/onlineGarage.ts` reads them from facts the profile already keeps, so what a player did before counts. Career feats travel as marks in `careerMarks`: `car-*` (manager), `pc-*` (player), `org-<id>` (Worlds with that team, or a Hard or Legacy draft won with a past one). The profile gains one optional field, `garage` (`car`, `seen`), with no new version: an older build ignores it. The cloud copy merges `seen` and keeps this device's car. In the league only the owner sees it: his three cars are dressed on his own screen and the room's protocol did not change.
- **#438 (v2.4.0-rc.20, 28/12/2026, Miguel): the profile's season is two columns.** The track (shorter) over the rating history, and the account's car beside them with the way into its garage.
- **#439 (v2.4.0-rc.21, 28/12/2026, Miguel): a garage is one screen, and every mode opens something in it.** `GarageFrame` keeps the car in view and scrolls only the items; team decals are a tab apart. `config/onlineGarage.ts` starts with 17 open items (the three cars) and shares the rest among draft, challenges, both careers and daily play; `onlineGarage.test.ts` keeps the shares fair. A team's decal comes from a Worlds with it in either career, or a Hard or Legacy draft title with it. Facts of the Player Career reach the account as `careerMarks` (`ACCOUNT_MOMENTS`).
- **#440 (v2.4.0-rc.21, 28/12/2026, Miguel): a league seat carries its car.** Ends "each one sees only his own" of #437. The car is a short text (`lib/garage/code.ts`) on the seat, sent inside the existing `set` message with the current ready state, so the rooms Worker did not change and was not deployed. The organizer checks it item by item and takes it until the league begins. A page from before this keeps working: its seat gets a car dealt from its name. The league's link carries no cars.
- **#441 (v2.4.0-rc.21, 28/12/2026, Miguel): the Home's two leads never differ in height.** The career's card lost its rows at the foot: continue, "choose a save" and "new career" are its actions.

- **#442 The Season 2 rating table (v2.3.17, 28/12 review).** On the real placements since v2.3.14 a run nets Normal 1.7, Hard 2.9, Legacy 3.8. Normal's title goes 4 to 5, Hard's title 10 to 12 and its lost final 5 to 6, which nets 2.0 / 3.6 / 3.8. Legacy is unchanged: 70 people play 65% of Classic runs, so its share is volume, not a payout everyone chases. It is gated by the season (`SEASON_RATING.nextTable.fromSeason` 2) and starts by itself when `SEASON.id` moves; `retuneTable` stays frozen.
- **#443 A lost Legacy run says what wins there (v2.3.17).** Worldwide Classic Legacy, 1 to 28/12: under 95 overall 1 title in 5,268 runs, 95 1.3%, 96 8%, 97 21%, 98 44%; 96% of the titles went to 96 or more. One line under the team overall on the results. Not on the review: Legacy always hides the overall there, and a note would give it away. Region-only runs get none: their odds move by region.
- **#444 A heavy tap paints before it computes (v2.3.17).** `Button heavy` shows the press, then runs the click after that frame (`afterNextPaint`), and drops taps while it waits. The save is still written in the same step as the round, so closing the tab loses nothing that was shown.
- **#445 Cloud save recoveries are counted (v2.3.17).** `career_cloud_failed` counts the first failure of a session, not lost progress. `career_cloud_recovered` fires once per page load when an upload lands after a failed one. A "saved on this device only" notice waits for that number: only if under 90% recover.
- **#446 (v2.4.0-rc.24, 29/12/2026, Miguel): the garage is one board, and its pictures are the menu.** `GarageFrame` holds the car and, beside it, what is on it (`Loadout`): six pictures that open car, colours, decals, wheels, boost and goal. Team decals are shelves of Decals (`KINDS`), no tab of their own (replaces #439's). Colours are one tab with everything that takes one (`Targets`), an item showing its picture while it keeps its own colour. Lists stand in groups, and an item that is not his is as bright as the rest and says its price or its feat.
- **#447 (v2.4.0-rc.27, 29/12/2026, Miguel): rarity says how few players have the item.** Measured on 29/12 over the 1,040 accounts with 10 or more runs. Cosmetics: under 2% Legendary, 2 to 8% Epic, 8 to 20% Rare, 20 to 50% Uncommon. Achievements have no Uncommon, so Rare starts at 8% and has no fixed ceiling. Quiz items are read over the 229 accounts that solved a quiz and Daily ones over the 575 that played one: few players there means few tried, not that it is hard. Judgement over the number: the login streak spreads as 5 Uncommon, 7 and 10 Rare, 14 to 25 Epic, 30 Legendary, because Season 1 was only 47 days old. The same requirement always gives the same rarity, and a higher count never a lower one (`cosmetics.test.ts`). The pre-season 2nd and 3rd places are Legendary and keep their gold, so white gold stays with the champion. Achievement XP follows the tier. This pass only raised rarities: items that many players already own and wear were not lowered.
- **#448 (v2.4.0-rc.28, 29/12/2026, Miguel): Legendary is only for the very hard; anything else is Epic at most.** Corrects #447, where under 2% was enough. Being scarce is not being hard: a 30-day login or 50 quizzes ask for presence, so they are Epic. Legendary needs about 2% of players or fewer AND a feat of skill or 1,000 wins. Three exceptions stay: Supersonic Legend (the top rank), the pre-season podium and the Insomniac grant. The list of Legendary cosmetics is pinned in `cosmetics.test.ts`: adding one is a decision. It applies to the old ones too (Hypernova 4.5%, World Tour 3%, 10 Legacy titles 10%, the first Worlds of a career about 59%).
- **#449 (v2.4.0-rc.29, 29/12/2026, Miguel): on a phone a screen says each thing once.** Second round of #435, under 640 px only. A line under a title that only repeats it is off (`SectionTitle kickerWide`), a section under a tab of the same name has no title, and links the bottom bar already has are one compact row on the Home. Its reading links fold under "About the game" but stay in the HTML. A page that ends with the footer leaves the bottom bar's room under it, not twice. The draft's playoffs show one half at a time, the player's as far as it is revealed.
- **#450 (v2.4.0-rc.31, 29/12/2026, Miguel): the phone's bar has five items, and "More" is one part.** Seven did not fit 320 px. Home, Play, Career and Online stay; the rest is one tap away in `MoreSheet` (`components/ui`), which the two careers use too: tiles three to a row, at the bottom of the screen, what leaves the screen in the foot. The rankings and the settings left the phone's header (`.header-more`), except in an open career, which has no such bar. The cost: Challenges and Collection are a tap further, with a dot on "More" when something new is there; the Home links both. One function, one icon: training is a dumbbell everywhere, the target is Challenges.
- **#451 (v2.4.0-rc.32, 29/12/2026, Miguel): "New career" always makes a new one.** The way in opens the creation screen whatever saves exist (`lib/openCareer.ts`); going back to a save is "Continue" or the list. Account boosts follow the career's rarities: Encore Epic, Boreal Legendary.
- **#452 (v2.4.0-rc.33, 29/12/2026, Miguel): the Player Career has its own search pages, and each search has one page.** `/rocket-league-manager` keeps "career mode" and "manager" (title, description and H1 untouched: it holds the best positions, #172, #321, #376). The new landing owns "player career" and "career simulator", its guide "how to go pro". A test keeps the exact "Rocket League Career Mode" out of the new titles. `/player` stays `noindex`: the landing is what Google shows. French has the landing only, and says there that the mode's screens are in English and Portuguese. The page says early that nobody drives the car, so the visit starts with the right idea. Search Console, 30/11 to 27/12: "rocket league career mode" 8,489 impressions at 2.0 and "rl career mode" 4,390 at 2.0, both on the manager landing; "rocket league player career mode" 29, the career simulator queries about 110 together. So most of the player mode's visits will come through the manager landing, which is why its row stands right under the two doors, and the new pages are for a search that is still small. Many people type "RL", so the pages say it. Next by the same report: Spanish ("modo carrera", Spain 913 clicks at 24.6%) and German ("karrieremodus", Germany 931).
- **#453 (v2.4.2, 29/12/2026, Miguel: "a lp precisa ser bonita, como a de manager é"): the Player Career landing shows the career in the mode's own art.** One lead board holds the promise in two pictures (first home, last home) and the page's one orange button, above the fold at 1440 x 900. Boards below differ in shape: chapter cards, a row of ranks, a trophy board, a grid of homes, captures beside text. The art is `public/room` and the rank emblems, already served by the game, so the page adds no new files but its captures. In the HTML the intro still follows the H1.
  - The guide `/road-to-worlds-guide` had 8,538 impressions at 2.16% (30/11 to 27/12), and the "how to play / what is / how to get" career queries about 2,500 with 97 clicks. Its search title is now "How to Play Career Mode in Rocket League: Guide" and its first section answers that question. The exact words "Rocket League Career Mode" stay out of that title (#172), and the manager landing's title, description and H1 stay as they are.
  - To read at the end of January, by page and query: the guide's click rate, and whether the manager landing keeps its position for "how to play rocket league career mode".
- **#454 (v2.4.10, 29/12/2026, Miguel): the SEO and speed report, item by item.** What was chosen where there was a choice:
  - **Spanish and German landings, landings only.** `/es/modo-carrera-rocket-league` and `/de/rocket-league-karrieremodus` (`LANDING_ROUTES`) are twins of `/rocket-league-manager`. The game has neither language, so the page says so in its text and its FAQ, the bar stays in English and every link goes to an English page. `PageLocale` stays the game's three languages. Replaces the advice of 17/12 against them.
  - **The landing's order**: "Does it have a career mode?" and "How to play" come first, in every language. Title, description and H1 did not change (#453).
  - **The career guide does not compete with the landing** (Miguel, same day, after v2.4.10 was live: the landing "precisa ser a primeira"). v2.4.10 had given the guide the H1 "How to Play Rocket League Career Mode"; its H1 and intro are back to v2.4.9's, without the numbered steps. `landings.test.ts` holds the H1.
  - **`lastmod` is each page's own day.** `src/generated/page-dates.json` holds a hash of each page's text and the day it changed; `postexport.mjs` updates it on a production build and must be committed with the change. The first dates came from the git history.
  - **On a phone the site's bar is `fixed`** and its room is a transparent border on `<main>`, so hiding it for a career moves nothing.
  - **The training report's row stands under the squad on a phone** (it stood over it): it comes and goes as the days pass.
  - **Not done, with the reason.** One stylesheet per kind of page: measured at 9.6 KB less on the public pages for a second full sheet (about 33 KB) on every career entry, and the order of the utilities would depend on the route. Portuguese as a lazy dictionary: 39 KB less for the others, but every Portuguese player would see English first on each load. `script-src` in the CSP: a static export needs `'unsafe-inline'`, which protects nothing (`public/_headers`).
- **#455 (SQL, 29/12/2026, Miguel): the pace of Worlds never hides a player, it lists them.** Parzival wrote that nothing they did reached the boards. The guard had hidden them since about 19/12 (`extreme_pace`, over 40 Worlds in a day or 10 in one write, #378), the only player hidden at the time. Nothing else pointed to a cheat: 0.45 Worlds a career season (12 of 83 players are above), a median of 42 s between runs, no other account on their IPs. It is not proof: an edited career file, or a script at a human pace, would look the same.
  - Why the limits were wrong: a career skips its days, so a long day can pass 40 (Parzival won 11 in 2 h 10 on 29/12); and the client writes 4.5 s after the last change, or when a failed sync goes through, so one honest write can carry many.
  - Now `worlds_per_day_high` (over 40 in a day) and `worlds_jump` (over 10 in one write) go on the review list. The season total (`impossible_worlds`, 4 a day + 40) still hides, and so do the other extremes (runs, rating, XP).
  - `flag_detail` kept only the first flag, so which write hid Parzival is unknown. Every new reason now adds the numbers of its write to `flag_detail.later`, once per reason.
  - Parzival's flags are cleared and `trusted` is off: visible, and checked like everyone. Hiding still tells the player nothing: the review query in the SQL file is the only notice.

## 2026-12-29 — both careers on every device (v2.4.12)

- **#456 (Miguel, 29/12: "deve aparecer sempre automaticamente a de player e a de manager em todos os dispositivos, sem precisar ficar perguntando"; then "o save não pode ser por slot fixo, e sim até preencher os 4 slots").** Amends #165, #166, #168, #170 and #185.
  - **The player career has an account copy.** One store for both kinds (`store/cloudSlotStore.ts`), one adapter each. Its stamp is `savedAt` / `seq`, new optional fields. A page lives the time away only after the account had its say, and that anchor moving alone is not a write.
  - **A career is matched by its id, never by its slot** (`planSync`, `lib/careerCloud.ts`). `SAVE_PLACES` (4) is shared: any career takes any free place, in the store and on the screen. Each store holds four (was three; the persist keys and versions do not move, a shorter list is padded). The account has rows 0 to 3 for the manager and 4 to 7 for the player (the slot check widened to 0..7). `CAREER_SAVE.maxSlots` stays unread in `balance.ts` so BALANCE_VERSION does not move.
  - **No question at all.** "Two different" now means two careers side by side. The same career played on both sides keeps the copy further along (over, then season, then day; a tie goes to the one played last). A career deleted elsewhere is removed here when untouched since the last sync, and goes back up when played since.
  - **With no free place, nothing is replaced.** The account career waits (said on the Careers screen) and comes down when a career is deleted. Whoever already had more than four keeps them all here; only what the account has a row for is copied.
  - **The loss this accepts:** when both devices played the same career apart, the shorter branch is dropped. The last copy replaced or removed with play the account never saw stays in `rocket-draft:career-cloud-backup:v1` (one copy, no screen).
  - **Rows of `career_saves` must never be pruned by hand** (BACKLOG: its size): a missing row now reads as "deleted on another device".
  - **Records from before this version are read with care** (`bySlot`): a row that now holds another career may only mean that the player had answered "keep this device's", so the career here is kept, not removed.

## 2026-12-30 — a champion's paper, a team without an org (v2.4.17)

- **#457 (Miguel, 30/12: "os majors e worlds que você joga devem ser bonitos e especiais").** Paper falls once on the champion of a Major or a Worlds in the Player Career (`.paper`, `BigStage`), the only place in the mode that has it. Transform and opacity only, over in three seconds, and none with reduced motion or the lite effects.
- **#458 (Miguel, 30/12).** In the Player Career a team without an org wears the draft's standard Octane instead of an invented crest, so a crest or a logo always means an org that pays, or one he drew himself. The rest of the design is in `PLAYER-CAREER.md`, PC125 to PC139.

## 2026-12-30 — Continue is the career played last (v2.4.19)

- **#459 (Miguel, 30/12: "se a pessoa já tem 4 saves, podemos avisar. o continuar da home, tanto no mobile como no desk, deve puxar sempre o último save jogado").**
  - **Played, not seen.** A player career is ordered by `savedAt`; the manager's already was by `lastPlayedAt`.
  - **The account speaks first** wherever "the last one" is opened: the Home asks on load and when the tab returns, "Continue" and the Career tab wait up to 6 s, and with nothing on the device the career screens wait before offering a new career.
  - **No free place is said, not solved.** The Home and the Careers screen say how many careers were left out; the player chooses what to delete.
  - **90 s is the longest a change waits** (`CLOUD_MAX_WAIT_MS`, `store/cloudSlotStore.ts`; the 30 s quiet period stands). Not in `balance.ts`, which would move BALANCE_VERSION.

