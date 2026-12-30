/**
 * BALANCE CONFIG — every tunable number in the game lives here.
 *
 * Designers: edit values, run `npm run test` (the sanity suite asserts the
 * design targets from the base document still hold), then playtest.
 * See docs/BALANCE-GUIDE.md for what each knob does and its safe range.
 */

import { SEASON } from "./season";
import type { BuffLevel, Difficulty, EventLayout, HistoricalStrength, Placement, Region, StatKey } from "@/engine/types";

/**
 * OBS-01 (DESIGN-DECISIONS #145): the tuning generation of this file, sent as
 * `balanceVersion` with every analytics event so data splits across retunes
 * inside one release. HAND-BUMPED: any commit that changes a value (or a
 * function) exported here adds 1. `balanceVersion.test.ts` holds a fingerprint
 * of every export except FEATURES, STAGING_BUILD and RELEASE_BUILD and fails until the bump is made.
 */
export const BALANCE_VERSION = 85; // v2.4.0-rc.22: the opening knockout of a taken-over club (CAREER_CLUB.pyramid.series.opening, R480), the Season 2 rating table (SEASON_RATING.nextTable, #442), the Legacy results note (LEGACY_RESULT_NOTE, #443). 84: v2.4.0-rc.14: no countdown of the Friends League's show over 3 s (LEAGUE.show). 83: v2.4.0-rc.11: the career's game plan on two axes (CAREER_GAME_PLAN, R470) and the training week (CAREER_WEEK, R471); club prep's focus and sharpen gone. 82: v2.3.14: OCE Legacy rivals back to the worldwide title rate (#406). 81: v2.3.7: Friends League rerolls 5 by default, the teams facing each other before game 1 (introMs 8 s, skippable), the chat's burst (LEAGUE.chat.burst, burstWindowMs). 80 (unreleased): back to the round after a screen's own series (LEAGUE.show.backToRoundMs) and the live scores' replay guess (replayGuessMs). 79: v2.3.6: Friends League boards of the same level per seat (LEAGUE.matchedBoards) and the room chat (LEAGUE.chat). 78: v2.3.5: Friends League 5 s between games (LEAGUE.show.nextGameMs) and the skip votes (skipGoMs). 77: v2.3.2: Hall of Fame tiers rarer (0.3 % / 0.5 %), Legacy Orgs at the rare rate and from Silver, every rank's special chance ×0.8. 76: v2.3.0 (main): the Friends League and the v8 special cards. 76: v2.3 Friends League round 5 (the three-minute draft, LEAGUE.draftMs) on top of 75. 75: v2.3 Friends League round 4 (LEAGUE.draftMs, draftGraceMs; LEAGUE.show goMs, loadCapMs, defaultHighlights, gameCapMs 7 min; no start countdown) on top of 74: v2.2.16 Hall of Fame + Legacy Org tiers (#379-#380) on top of the v2.3 Friends League LEAGUE blocks (73); main's 72 was v2.2.11: post-Kick-Off 2027 ratings and tournament MVP specials. 71: R451: org-mode calibration (the club board goals and their calibration, the grant on the running bill, the owners' share, the notice, retained league seats, the pyramid prize lift, the favourite pressure). 70: v2.2.4: the broadcast HUD per season and the action icons' time (MATCH_VIEWER.hudThemes, leagueColoursFrom, k27UiBlue, actionShowMs), presentation only. 69: v2.3.0-rc.14: highlights open at 1x (MATCH_VIEWER.highlightsSpeed). 68: v2.3.0-rc.11: the skip plays its days (CAREER_PLAYBACK.skipDayMs, skipNoticeGraceMs) and the plan board (CAREER_MATCHDAY.planBoard). 67: v2.3.0-rc.6: the match viewer (MATCH_VIEWER). 66: v2.3.0-rc.5: the Regional Cup's fixed bracket (R438). 65: v2.3.0-rc.4: club era fixes (R361-R436): fee offers answered in days, the 2027 off-season moves, ages 26-29 and coaches who retire, fan bases, mood, the sponsor level premium, skip pacing. 64: v2.3.0-rc.3: club era regional pyramid and preparation (CAREER_CLUB.pyramid, CAREER_CLUB_PREP, R317-R360). 63: Specialist and Breakout rarities (#325-#327). 62: club era R295: club prize lift and leaderboard curve (61: CAREER_CLUB, storyEndSeasonIndex).

// ---------------------------------------------------------------------------
// Card rarity (visual only — does not affect simulation)
// ---------------------------------------------------------------------------

export const RARITY = {
  /** overall >= blueMin → blue card. */
  blueMin: 90,
  /** overall >= goldMin → gold card. */
  goldMin: 80,
  /** overall >= silverMin → silver card. Below → common (no rarity). */
  silverMin: 70,
} as const;

// ---------------------------------------------------------------------------
// Org / coach buff symbols → numeric levels
// ---------------------------------------------------------------------------

export const BUFF_LEVEL_VALUE: Record<BuffLevel, number> = {
  "~": 0,
  "+": 1,
  "++": 2,
  "+++": 3,
};

// ---------------------------------------------------------------------------
// Team rating — design target weighting (base doc §18):
// players ~75%, coach ~8%, sub ~4%, org ~5%, chemistry ~5%, specials ~3%.
// Implemented as: rating = avg player overall + bounded additive modifiers.
// ---------------------------------------------------------------------------

export const TEAM_RATING = {
  /**
   * Superteam compression (v0.5): rating above the pivot counts at the slope.
   * The champion-heavy dataset produces historical rosters at 98-102 total
   * (elite players + 100% lineup chemistry + maxed buffs) — an unbeatable
   * wall in a Bo7. Compressing BOTH sides (AI lineups and dream drafts alike)
   * keeps the hierarchy while making the title reachable. Applied before the
   * difficulty shift.
   */
  superteamPivot: 94,
  superteamSlope: 0.55,
  coach: {
    /** Modifier = (overall - baseline) * scale + bonusLevel * perBonusLevel */
    baseline: 75,
    scale: 0.1,
    perBonusLevel: 0.25,
    max: 2.5,
  },
  sub: {
    baseline: 75,
    scale: 0.05,
    max: 1.2,
    /** Player cards drafted into the sub slot use the same formula. */
    /**
     * Situational stat bonus the sub lends as squad DEPTH (v1.3.3): consistency
     * (a steady bench) and experience (a veteran presence), scaling with the sub's
     * overall so a strong — or special — sub matters more than a token bench piece.
     * bonus = clamp(1 + (overall - depthBaseline) * depthScale, depthMin, depthMax).
     */
    depthBaseline: 80,
    depthScale: 0.12,
    depthMin: 0.5,
    depthMax: 2.5,
  },
  org: {
    perBuffLevel: 0.6, // "+" 0.6 · "++" 1.2 · "+++" 1.8
  },
  special: {
    /** Passive rating per special card on the roster (situational effects are separate). */
    perCard: 0.4,
    max: 1.2,
  },
} as const;

// ---------------------------------------------------------------------------
// Chemistry (base doc §22). Raw points → percent of maxRaw → tier.
// The rating impact of chemistry is per-difficulty (chemistryMaxBonus).
// ---------------------------------------------------------------------------

export const CHEMISTRY = {
  // v1.4 ADDITIVE model (Miguel's call): chemistry should reward EVERY factor the
  // player weighed when building, not just the single strongest link. Per player pair,
  // raw = CONNECTION + HERITAGE — two INDEPENDENT axes, summed. WITHIN each axis only
  // the strongest form counts, because the alternatives describe the SAME underlying
  // fact (being ex-teammates already implies a shared lineup/org), so stacking them
  // would double-count one relationship and explode the bar. ACROSS the two axes they
  // DO stack: a same-country pair who also shared an org now scores country + org, not
  // just country — which is the whole point (shared-org history finally counts on top).
  weights: {
    // CONNECTION axis — how their teams/orgs overlap (strongest form wins):
    connLineup: 4, //     drafted from the SAME lineup (rare for players)
    connTeammates: 3, //  were on a real lineup together in their careers (ex-teammates)
    connOrg: 2.5, //      share an org — current cards same org, OR a shared career org
    // HERITAGE axis — shared origin (strongest form wins):
    herCountry: 2.5,
    herRegion: 1.5, //    the floor that lifts a mixed-nationality regional roster
    /** Per player whose drafted card org matches the drafted org (org loyalty). */
    orgLinkPerPlayer: 2,
    /**
     * Coach/sub connect by lineup, org or nationality (same country, or region at
     * half), each capped. These are additive supplements on top of the pair axes.
     */
    coachLink: 2,
    coachLinkMax: 3,
    subLink: 2,
    subLinkMax: 2,
    /** Staff NATIONALITY is a soft bonus, below a full org/lineup link. */
    staffCountryBonus: 0.5,
    /** Fraction of the country bonus granted for a region-only (not country) match. */
    staffRegionFactor: 0.5,
  },
  /**
   * Ceiling (v1.4, additive). maxRaw 10: **3 same-country players land Great**
   * (3 pairs × 2.5 = 7.5 → 75%) and **any real connection completes the bar** —
   * shared org/teammates (+2.5/pair), org loyalty (+2/player) or matching staff. A
   * pure country stack never reaches Perfect on its own. Real historical lineups
   * saturate (a true trio is ~19+ → capped 100%), so the AI field is not inflated.
   */
  maxRaw: 10,
  /**
   * Percent thresholds (inclusive lower bound) → tier. Perfect is **100% only**
   * (a full bar). A 3-player country stack lands Great; a real connection completes it.
   */
  tiers: [
    { min: 100, tier: "Perfect" },
    { min: 70, tier: "Great" },
    { min: 40, tier: "Good" },
    { min: 18, tier: "Okay" },
    { min: 0, tier: "Poor" },
  ] as const,
} as const;

// ---------------------------------------------------------------------------
// Difficulty profiles (base doc §7, §25, §26).
// IMPORTANT DESIGN RULE: difficulty never touches the draft lineup pool.
// ---------------------------------------------------------------------------

export interface DifficultyProfile {
  label: string;
  tagline: string;
  rerolls: number;
  /** When true the run is always played with hidden overalls. */
  overallLockedHidden: boolean;
  /** User-team per-game random roll range [min, max]. */
  userRollRange: [number, number];
  /** AI per-game roll range (both sides in AI vs AI). */
  aiRollRange: [number, number];
  /** Scales the USER team's chemistry rating bonus: percent/100 * chemistryMaxBonus. */
  chemistryMaxBonus: number;
  /**
   * Same, but for AI opponents. AI lineups are real rosters (~100% chemistry),
   * so a shared cap handed the whole field a near-flat buff the player (low
   * chemistry) couldn't match. Splitting it lets chemistry be the PLAYER's edge:
   * Hard/Legacy set this to 0 (opponents earn their strength from overall + the
   * rating shift + a stronger field, not from chemistry). See DESIGN-DECISIONS #54.
   */
  opponentChemistryMaxBonus: number;
  /** Flat rating shift applied to every opponent. */
  opponentRatingShift: number;
  /** Chance per opponent team of upgrading one card to its special version. */
  opponentSpecialChance: number;
  /** Sampling weights for opponent lineups by historical strength. */
  opponentTierWeights: Record<HistoricalStrength, number>;
  /** XP multiplier for run rewards. */
  xpMultiplier: number;
  /** Requires a Hard tournament win to play. */
  requiresLegacyUnlock?: boolean;
}

/*
 * v0.5 playtest pass: the live MVP played too hard — good rosters were
 * missing playoffs on Normal. Two structural causes:
 *  1. Every AI lineup is a real historical roster → 100% chemistry, while a
 *     drafted all-star mix sits near ~20%. chemistryMaxBonus was effectively
 *     a flat buff to the WHOLE FIELD, so it was lowered across the board.
 *  2. Per-series form swing (±6) drowned out rating gaps → lowered to ±4.5
 *     (see SIMULATION.seriesFormRange).
 */
export const DIFFICULTY: Record<Difficulty, DifficultyProfile> = {
  easy: {
    label: "Easy",
    tagline: "Learn the loop. Forgiving variance, friendlier bracket.",
    rerolls: 3,
    overallLockedHidden: false,
    userRollRange: [-3, 5],
    aiRollRange: [-4, 4],
    chemistryMaxBonus: 1.3,
    opponentChemistryMaxBonus: 1.3,
    // C3: restore the MAIN-calibrated WW Easy curve after expansion.
    // All challenge stars have legal replays; two solution paths were renewed.
    opponentRatingShift: -2.4,
    opponentSpecialChance: 0.02,
    opponentTierWeights: { elite: 0.4, strong: 0.9, solid: 1.8, underdog: 2.0 },
    xpMultiplier: 0.75,
  },
  normal: {
    label: "Normal",
    tagline: "The standard RLCS experience. Balanced field.",
    rerolls: 1,
    overallLockedHidden: false,
    userRollRange: [-3, 4],
    aiRollRange: [-4, 4],
    chemistryMaxBonus: 2.0,
    opponentChemistryMaxBonus: 2.0,
    // v1.3.1: Normal is the "you can win with a good team" mode. A -1.0 field
    // shift makes a 90-overall team a real (if modest ~3%) title threat and a
    // 92 elite a strong one (~13%), per Miguel's targets.
    // rc.25 (#140): -1.3 → -1.05 — the v2.0 pool made typical Normal play a little
    // easier (live-calibrated model: 36.3% vs the live 34.5%); this restores it.
    opponentRatingShift: -1.05,
    opponentSpecialChance: 0.05,
    opponentTierWeights: { elite: 0.7, strong: 1.0, solid: 1.25, underdog: 1.3 },
    xpMultiplier: 1.0,
  },
  hard: {
    label: "Hard",
    tagline: "Hidden overalls. Stronger field. Knowledge wins.",
    rerolls: 0,
    overallLockedHidden: true,
    // v0.3: was [-5,4] / +1.0 / elite 1.8 — playtesting showed good rosters
    // missing playoffs too often (the champion-heavy dataset compounds it).
    // v0.5: user roll moves toward Normal's — Hard's identity is the stronger
    // field and hidden overalls, not a punitive dice range.
    userRollRange: [-3.5, 4],
    aiRollRange: [-4, 4],
    // v1.3: chemistry is the PLAYER's asymmetric edge here (AI cap = 0), so a
    // small bump rewards a coherent draft without inflating the field.
    chemistryMaxBonus: 2.4,
    opponentChemistryMaxBonus: 0,
    // v1.3.1 targets, eased v1.4: a 90 team shouldn't win Hard, a 92 elite a real
    // shot, a 95 dream comfortably. The field is fewer-superteams (low elite weight)
    // but still stronger than Normal and played with overalls HIDDEN — the real
    // difficulty is drafting blind. v1.4: -0.2 -> -0.7 nudges the blended total
    // toward ~15% (Miguel's target; faithful sim showed ~12.5% at -0.2). The curve
    // is flat (weak teams dominate the blend), so this is a measured, not drastic,
    // move; the §25 anchors are about rating DIFFS, untouched.
    // rc.25 (#140): -0.7 → -0.5 restores the live rates on the v2.0 pool — typical
    // play 22% (live 22.3%) and runs reset 12+ times 54% (live 54.3%).
    opponentRatingShift: -0.5,
    opponentSpecialChance: 0.12,
    opponentTierWeights: { elite: 1.0, strong: 1.1, solid: 1.0, underdog: 0.7 },
    xpMultiplier: 1.5,
  },
  legacy: {
    label: "Legacy",
    tagline: "An all-time gauntlet of championship rosters.",
    rerolls: 0,
    overallLockedHidden: true,
    userRollRange: [-5, 5],
    aiRollRange: [-4, 4],
    // v1.3: legacy was near-unwinnable even with a strong draft (live feedback:
    // a 2h session, zero titles). Two levers, both keeping it the hardest mode:
    //  · opponentRatingShift 1.2 → 0.9 — the gauntlet still hits harder than Hard,
    //    but a genuinely great draft can now break through.
    //  · chemistryMaxBonus 2.6 → 2.9 — the player's edge (AI cap = 0); a committed,
    //    coherent roster is rewarded. The bigger structural help is the org-unique
    //    field (engine/opponents) — you no longer face the same superteam 3×.
    chemistryMaxBonus: 3,
    opponentChemistryMaxBonus: 0,
    // v1.4 retune (#79.1) anchored on the REALISTIC-draft win-rate CURVE
    // (`difficulty.sim.test.ts`: real synergy-aware drafts + the reset behaviour,
    // measured by final overall — not a hardcoded team). Target: the elite TIER has a
    // real, satisfying shot (no "never win"), while non-elite ≈ 0.
    // v1.4 "World Stage" final pass (#94): shift 1.2 → 1.3 to make Legacy a touch
    // harder (Miguel: "1-2% harder, sem exagero"). Worldwide curve at 1.3: a ~92 team
    // ≈ 0%, 94-95 ≈ 2.5%, 96-97 ≈ 15% (holds), a 98+ pinnacle ≈ 42% — tightened from
    // ~49% at 1.2, so the all-time wall is a touch higher at the very top while still
    // rewarding (no "never win"). The earlier 1.35 → 1.70 → 1.2 sweep had lifted the
    // whole elite tier; this +0.1 nudges it back down a hair, concentrated at 98+.
    // SAM lives on its own flatter scale via REGION_LOCK.legacy and is hardened
    // SEPARATELY this pass (boost 1.5 → 1.65, NOT lockstep) so both scales toughen.
    // rc.25 (#140): 1.3 → 1.6. The v2.0 pool raised the ceiling (97-98 mythics,
    // national teams at 95-96): a run reset 12+ times won 16% (live: 12.3%) while
    // typical play stayed near the live 4.1%. Miguel's rule — Legacy must not get
    // easy for players who reset until a good run — caps grinders back at the live
    // level; typical Legacy lands ≈3%. 1.3 keeps typical ≈3.7% if he prefers.
    opponentRatingShift: 1.6,
    opponentSpecialChance: 0.18,
    opponentTierWeights: { elite: 1.8, strong: 1.1, solid: 0.3, underdog: 0.15 },
    xpMultiplier: 2.5,
    requiresLegacyUnlock: true,
  },
};

/**
 * Region-locked normalisation (v1.3.1, per-difficulty since v1.3.3). A regional
 * pool (SAM) tops out far below the worldwide field — best rosters ~89, best
 * players ~91 vs ~95/98 worldwide — so without help the same difficulty would be
 * trivially easy. This flat boost is added to every region-locked OPPONENT's
 * rating so the regional curve mirrors the worldwide one with adapted overalls.
 * Only applies when a run is region-locked; worldwide runs use 0.
 */
export const REGION_LOCK = {
  // Per-difficulty (v1.3.3) so each mode's regional field can be tuned on its own.
  //  · easy/normal/hard keep the v1.3.2 value (2). SAM there stays the accessible,
  //    region-pride mode — Hard SAM is still easy at the top (a strong draft wins
  //    most runs); Hard has its own rate and was left untouched this pass.
  //  · legacy 4.0 (v1.4.3, #99; was 2.8 in #98, 1.65 in #94): SAM lives on a LOWER, FLATTER
  //    overall scale (weaker pool, but very high chemistry), so it gets its OWN curve, not
  //    the worldwide one. The SAM effective shift = legacy.opponentRatingShift (1.3) +
  //    this boost = 5.30. The achievable SAM ceiling is ~95 (the strongest roster ever
  //    built). At 2.8 the TITLE rate looked fine, but the REACH-THE-FINAL rate exposed the
  //    ease (Miguel's #99 feedback — winning/reaching the final with weak teams): a "not so
  //    strong" 90-91 reached the grand final in 32% of runs and a 92-93 in 68%. Raised
  //    2.8 → 4.0 to wall out non-elite while the 95 ceiling stays rewarding. Measured
  //    (`difficulty.sim.test.ts`, SAM — title / reach-final): 88-89 ≈ 0.6% / 2%, 90-91 ≈
  //    3% / 14%, 92-93 ≈ 13% / 48%, the 94-95 ceiling ≈ 32% / 87%, blended ≈ 10% / 34%.
  //    The flat SAM curve means hardening the top also hardens the middle.
  // v2.0 (#136 → #140): the boost is per REGION × difficulty — every region's pool
  // has its own ceiling, depth and Legacy field — read it through
  // regionOpponentBoost(). rc.25 calibrates on LIVE play: a reset model fitted so
  // `main` worldwide reproduces PostHog (Oct 13–26: Easy 64.6 · Normal 34.5 ·
  // Hard 22.3 · Legacy 4.1 % win rate; players reset ≈0.6× per finished run on
  // Easy, ≈2× on Normal/Hard/Legacy). Rule, the same for every pool (worldwide
  // too): typical play wins as often as live worldwide, and on Hard/Legacy a run
  // reset 12+ times never wins more often than it does live (Hard ≈54 %, Legacy
  // ≈12 %) — the stricter of the two sets the value. Fitted from a 4-point sweep
  // per cell (`difficulty.matrix.test.ts`, SIM_RESET_SET). Effects: SAM Easy and
  // Normal are no longer harder than worldwide (live SAM Easy ≈30 %), the old
  // Normal-harder-than-Hard inversion is gone (Hard zeroes the AI's chemistry),
  // and OCE/MENA Legacy no longer reward grinding (OCE grinders won ≈32 %).
  // A negative value lets the regional field play below its nominal rating.
  opponentRatingBoost: {
    // C3: reset policy fitted on MAIN v1.4.8 + the October report, then
    // transferred unchanged to rc.45. See C3-difficulty-matrix.md. Each Easy
    // boost first offsets the -0.4 shared shift, then applies its own retune.
    SAM: { easy: -1.85, normal: -0.55, hard: 1.45, legacy: 3.95 },
    // v2.0.9 (launch day, 12/11): EU Normal won 41-43% live against 32.5% worldwide
    // (EU drafts average 94.5, worldwide 92.9). With the live reset profile the sim
    // gives EU 33.9% and worldwide 28.3%; +0.4 brings EU to 29.2%.
    EU: { easy: 0.55, normal: 0.85, hard: 1.1, legacy: 1.5 },
    NA: { easy: 0.8, normal: 1.15, hard: 2.55, legacy: 2.15 },
    // v2.0.10: Normal 1.45 -> 0.95 and Hard 2.9 -> 2.4 because the field is now
    // deepened (`fieldDepth`), which is where the difficulty moved to.
    // rc9 LEGACY: with DRAFT_UPSET_GUARD on, regionOpponentBoost adds its boostDelta (#221).
    MENA: { easy: -0.15, normal: 0.95, hard: 2.4, legacy: 4.05 },
    OCE: { easy: 0.45, normal: 1.35, hard: 3.5, legacy: 5.35 },
  } as Partial<Record<Region, Record<Difficulty, number>>>,
  /**
   * FIELD DEPTH (v2.0.9, DESIGN-DECISIONS #156): share of each opponent's gap to the
   * strongest team in the field that is closed. A flat boost cannot fix a shallow
   * pool: MENA Legacy has one or two elite teams and a weak rest, so a good draft
   * walked to the top 4 (live: 46 of 55 runs by one player, 1 title; sim: top 4
   * 62.7%, Swiss exit 9.1%, title 2.9%, against 21.9 / 45.8 / 2.9 worldwide) and
   * the top 4 pays Season Rating. At 0.5 MENA Legacy reads 23.8 / 47.6 / 2.1.
   * Absent = 0 = the field as drawn.
   * v2.0.10: the same shallow field in MENA Normal and Hard (sim, live reset
   * profile, title / final / top 4 / Swiss exit): Normal 31.4 / 63.9 / 93.9 / 0.7
   * against 28.3 / 52.8 / 76.3 / 5.8 worldwide, Hard 19.8 / 53.5 / 88.5 / 2.6 against
   * 19.1 / 37.2 / 64.2 / 11.9. With depth 0.5 and the lower boosts above: Normal
   * 30.4 / 54.6 / 79.4 / 8.8, Hard 20.5 / 40.0 / 67.7 / 16.2. Sim only: MENA Normal
   * and Hard had 14 live runs on launch day.
   */
  fieldDepth: { MENA: { normal: 0.5, hard: 0.5, legacy: 0.5 } } as Partial<Record<Region, Partial<Record<Difficulty, number>>>>,
  /**
   * Regions that offer a Region-only mode (v2.0; SAM only before). APAC and SSA
   * stay "Coming soon" — too few rosters for a 16-team regional event — and their
   * region-only rosters stay dormant until they open (#138).
   */
  regions: ["NA", "EU", "SAM", "MENA", "OCE"] as readonly Region[],
} as const;

// rc9 LEGACY
/**
 * UPSET GUARD (rc.9, DESIGN-DECISIONS #220). In a Region-only Draft run every
 * opponent plays above the overall the screens show (REGION_LOCK boost + field
 * depth; up to +12 in MENA Legacy, where a team shown 10-14 below the player
 * took 27% of its series). The guard fades that hidden part out of the
 * player's series as the SHOWN gap grows: full below `startGap`, gone at
 * `fullGap` and beyond, linear between. So a team shown `fullGap`+ below you
 * plays exactly at its number (plus the difficulty's own shift, as worldwide).
 * AI-vs-AI series, worldwide runs, Daily, challenges and the career never
 * carry the hidden part (TournamentTeam.regionLift), so they are untouched.
 * `enabled: false` = no field stamped, bit-identical to rc.8.
 */
export const DRAFT_UPSET_GUARD = {
  enabled: true,
  startGap: 5,
  fullGap: 10,
  /** Share of the hidden lift kept however large the shown gap (0 = all of it fades). */
  floorKeep: 0,
  /**
   * Added to REGION_LOCK.opponentRatingBoost while the guard is on (#221). The
   * weak-looking rivals stop winning, so the title rate comes back through the
   * strong ones. Paired sweep, 2,880 tournaments per cell, live reset profile:
   * title rate guard off / guard on without delta / with delta. Every other
   * cell moved by less than its noise (about one point) and keeps its boost.
   */
  boostDelta: {
    MENA: { hard: 0.3, legacy: 0.5 },
    // v2.3.14 (#406): 1.5 -> 4.15. Live, two or three specials won 37-64% of OCE Legacy runs (worldwide 9-18%).
    OCE: { hard: 0.1, legacy: 4.15 },
  } as Partial<Record<Region, Partial<Record<Difficulty, number>>>>,
  /**
   * MENA compensation (#221; Miguel 27/11: MENA was made harder on purpose
   * because it paid too much Season Rating, the guard must not give that back).
   * The guard keeps the title rate but makes the weak-looking rivals beatable,
   * so the top 4 and the final come more often (MENA Legacy top 4 36% to 64%)
   * and a run pays more. Those Swiss exits WERE the absurd losses, so no
   * rating change brings them back without the tail (see LEGACY.md, "MENA
   * compensation"). Instead, a CLASSIC Region-only run in these cells pays this
   * row instead of SEASON_RATING.delta while the guard is on: the title keeps
   * its value, the placements that became easier pay less, so a run pays what
   * it did in rc.8 on average. `enabled: false` = the plain table.
   * Fitted on 5,760 tournaments per cell (960 sessions, live reset profile,
   * hidden-overall bonus on Hard / Legacy): rating points per run rc.8 / guard
   * with the plain table / guard with the row. MENA Legacy 5.66 / 9.53 / 5.72,
   * MENA Hard 4.19 / 4.44 / 4.18, MENA Normal 2.27 / 2.37 / 2.27, SAM Legacy
   * 12.09 / 13.68 / 12.22, OCE Legacy 8.93 / 10.05 / 8.93, EU Legacy 6.28 /
   * 6.55 / 6.30. Every other cell drifts under 2% and keeps the table.
   */
  ratingRows: {
    MENA: {
      normal: { champion: 4, runner_up: 2, third: 1, fourth: 1, playoffs: 0, swiss_exit: -7 },
      hard: { champion: 10, runner_up: 4, third: 0, fourth: 0, playoffs: 0, swiss_exit: -4 },
      legacy: { champion: 70, runner_up: 9, third: 3, fourth: 3, playoffs: 0, swiss_exit: -6 },
    },
    SAM: { legacy: { champion: 70, runner_up: 16, third: 6, fourth: 6, playoffs: 0, swiss_exit: -4 } },
    OCE: { legacy: { champion: 70, runner_up: 15, third: 5, fourth: 5, playoffs: 0, swiss_exit: -4 } },
    EU: { legacy: { champion: 70, runner_up: 17, third: 6, fourth: 6, playoffs: 0, swiss_exit: -3 } },
  } as Partial<Record<Region, Partial<Record<Difficulty, SeasonRatingRow>>>>,
};

/** Region-only field depth for a run (0 = none; see REGION_LOCK.fieldDepth). */
export function regionFieldDepth(region: Region, difficulty: Difficulty): number {
  return REGION_LOCK.fieldDepth[region]?.[difficulty] ?? 0;
}

/** Region-only opponent boost for a run (0 when the region has no mode). */
export function regionOpponentBoost(region: Region, difficulty: Difficulty): number {
  const base = REGION_LOCK.opponentRatingBoost[region]?.[difficulty] ?? 0;
  // rc9 LEGACY: the guard's retune rides on top, only while the guard is on (#221).
  return DRAFT_UPSET_GUARD.enabled ? base + (DRAFT_UPSET_GUARD.boostDelta[region]?.[difficulty] ?? 0) : base;
}

// ---------------------------------------------------------------------------
// Draft
// ---------------------------------------------------------------------------

export const DRAFT = {
  /** Lineups are drawn without replacement; pool resets if exhausted. */
  withoutReplacement: true,
  /**
   * Anti-frustration tilt (v1.3; overall-based since v1.3.3). The draft stays
   * mostly random — weak rosters MUST keep showing up — but offers are softly
   * weighted toward higher-OVERALL lineups so a long session is less likely to be
   * a parade of teams that could never win. A lineup's roster overall is
   * normalised within the draw pool (0 = pool's weakest, 1 = strongest), mapped to
   * a raw weight in [draftWeight.min, .max], then scaled by the bias:
   * `weight = 1 + (raw - 1) * bias`.
   *
   * Why overall, not historicalStrength (the v1.3 axis): placement-tier tracks
   * roster overall worldwide (elite teams ARE high-overall) but NOT in the
   * compressed SAM pool — there the "strong" teams averaged LOWER overall than the
   * "solid" ones and there is no elite tier, so the tilt did nothing regionally.
   * Overall is the metric the tilt actually cares about, and it self-adapts to any
   * pool. See DESIGN-DECISIONS #76.
   *
   * `regionTierBias` is a FIRMER nudge for region-locked pools (SAM): that pool is
   * bottom-heavy (most teams are low-overall), so it needs more push to surface its
   * few good rosters as often as the worldwide tilt does. Mode-gated: NEVER the
   * daily (byte-identical seed); classic/quick only. Never filters the pool, so the
   * hard rule "difficulty never shapes the draft" holds.
   */
  tierBias: 0.35,
  regionTierBias: 0.6,
  draftWeight: { min: 0.7, max: 2.0 },
  /**
   * When the only open slots are coach/sub, the draw favors lineups that can
   * still fill them (weight ramps from 1 → this as the lineup covers more of
   * the missing kinds). Soft bias — blanks still appear, just rarely.
   */
  staffScarcityBoost: 5,
  /**
   * Easter-egg lineups (Lineup.rareSpawn) are EXCLUDED from the normal draw and
   * instead force-injected into one offer at this per-offer chance — only in a
   * region-locked pool that contains one (Wings, SAM). ~1% per offer ≈ 8-10%
   * over a classic run / 3-6% over a quick run. When it appears the creator's
   * card is guaranteed to be the Creator special. Tune to taste; 0 disables.
   * (v1.2.0)
   */
  easterEggChance: 0.01,
  /**
   * National teams (v2.0, FIFAe lineups): never in the normal draw — injected
   * into one offer at this per-offer chance, classic/quick only (never the daily
   * or a challenge). 2.5% ≈ one national team every ~6 classic runs (~7-8 offers
   * a run) and ~10 quick runs: rare, but findable — 2.5× the Wings egg, which
   * stays the true secret. Worldwide runs draw from the national teams that are
   * not region-only; a Region-only run from its own region's.
   */
  nationalTeamChance: 0.025,
  /**
   * Which national team shows: uniform, except that a team the player has NOT
   * completed yet (some card not owned — never found, or found and still being
   * collected) weighs this much more, so a full album stays reachable without
   * making the next find predictable. rc.33: finding a team only reveals its
   * album page and each card is collected by drafting it, so a team stays
   * favoured until its last card is owned (same semantics, the key keeps its
   * pre-rc.33 name).
   */
  nationalUndiscoveredWeight: 3,
} as const;

// ---------------------------------------------------------------------------
// Special cards (v0.5: specials belong to the PLAYER, not one base card —
// any Kronovi card can roll any Kronovi special).
// ---------------------------------------------------------------------------

export const SPECIALS = {
  /**
   * v1.4 rarity rework — ABSOLUTE per-rarity appearance rates.
   *
   * `rarityChance[r]` is the chance a given offer card shows a special of rarity
   * `r`, at the baseline rank (mult 1.0). Each rarity the person OWNS is rolled
   * independently, **rarest first**; the first tier to proc supplies the card
   * (chosen uniformly within that tier). This decouples a rarity's appearance
   * rate from how many cards a player has of it — the old model normalised a
   * single weighted pick across the person's pool, so a lone-legendary player
   * (kronovi, m0nkeym00n, violentpanda) showed their legendary EVERY time a
   * special procced (~4%). Now a legendary appears at its own low rate (~1%)
   * regardless of pool size. Calibrated with `scripts/calibrate-rarity.mjs`:
   * the overall special rate stays ~unchanged (~1.6% per offer slot) while
   * legendaries are ~4x rarer. Coaches roll their own pool with the same table.
   */
  rarityChance: {
    rare: 0.045,
    // v2.3 (#325): the two December 2026 tiers. Their VALUE sits between their
    // neighbours (rare < breakout < epic < specialist < mythic: frame, XP, roll
    // order, album), but their rates are kept low because they cover 92 new
    // cards: at 2.2 % / 1.8 % the general pool's per-slot special rate goes
    // 1.95 % → 3.42 % (2.48 % from the drop's new moments/editions alone);
    // rates placed between the neighbours (4.0 / 3.3) would give 4.2 %.
    breakout: 0.022,
    epic: 0.036,
    specialist: 0.018,
    mythic: 0.03,
    legendary: 0.01,
    // v2.4 (#379): the Hall of Fame tiers sit above legendary. Each owner has
    // at most one of each, so these are per-person rates like legendary's.
    // v2.3.2: lowered so the two tiers TOGETHER show less than legendary
    // (Diamond, per 1000 offers: legendary 3.5, HoF Contender ~1.9, HoF ~1.0).
    hall_of_fame: 0.003,
    hof_contender: 0.005,
    // v2.4 (#380): Legacy Org cards roll on the ORG card of an offer, from
    // their own seeded stream (legacyOrg below), not this table's loop.
    // v2.3.2: the rare rate (Miguel: Legacy Orgs are as common as rares).
    legacy: 0.045,
    // Easter-egg rarities (creator/wings) bypass this — assigned via the rareSpawn
    // path and excluded from normal rolls — so their chance here is nominal only.
    creator: 0.006,
    wings: 0.006,
    // Content-creator cards (v1.4): sit at the RARE tier (same rate), a fun find
    // when their (coach) card is drawn, without flooding the special economy.
    community: 0.045,
    // National cards are never rolled: they show only on a national lineup,
    // drawn at DRAFT.nationalTeamChance — nominal 0 here.
    national: 0,
  } as Record<string, number>,
  /** Roll order — rarest first. The first tier the person owns that procs wins. */
  rarityOrder: ["creator", "wings", "legendary", "mythic", "specialist", "epic", "breakout", "rare", "community"] as const,
  /**
   * National-team cards (v2.0) — derived for every card of a national lineup
   * (@/data). The card keeps the national roster's overall (+ overallDelta) and
   * carries one shared buff: +teamBoost to every team attribute (the shirt).
   * ~0.1-0.2 rating — the card's real value is its overall and its rarity.
   */
  national: {
    overallDelta: 0,
    teamBoost: 2,
  },
  /**
   * Legacy Org cards (v2.4, DESIGN-DECISIONS #380). An offer's org card from an
   * organization with a +3 identity shows as its Legacy card at
   * `rarityChance.legacy × mult`, rolled from a stream seeded by the offer
   * (lineup + pick number), so the draft's own RNG sequence (dailies,
   * challenges, goldens) is untouched. The Legacy card's buff is `buffValue`.
   */
  /** Seed salt of the Hall of Fame tiers' derived stream (v2.4, #379). */
  hofSalt: 0x4a11f0,
  legacyOrg: {
    buffValue: 5,
    salt: 0x1e9ac7,
  },
  /**
   * Baseline rank special chance (Bronze–Platinum). `specialChanceMult` is
   * `rewards.specialChance / this`, so the common ranks sit at mult 1.0 and the
   * top ranks ramp — v1.4: Diamond ×1.5 / Champion ×2.25 / GC ×3 / SSL ×4. The
   * mult scales every per-rarity rate together.
   */
  rankBaselineChance: 0.04,
  /**
   * Event-exclusive cards (v2.0, DESIGN-DECISIONS #113). A special card with an
   * `event` window is only ever offered between `from` and `to` (UTC dates,
   * inclusive), at its rarity's normal rate, and it BYPASSES the rank rarity gate
   * (everyone can hunt it). Special Hunt: once the player has finished
   * `huntRuns` runs inside the window (per card; `defaultHuntRuns` when the card
   * does not say), the card's chance is multiplied by `huntMultiplier`.
   */
  event: {
    huntMultiplier: 3,
    defaultHuntRuns: 6,
  },
} as const;

// ---------------------------------------------------------------------------
// Match simulation (base doc §25). Overall must remain the strongest factor.
// Design anchors (asserted by tests/match.sanity):
//   ~equal ratings → ~50/50 series · +2 → ~62-72% · +6 → ≥90% · +12 → ≥98%
// ---------------------------------------------------------------------------

export const SIMULATION = {
  /**
   * Per-series "form" swing (±). Rolled once per team per series, so it does
   * not average out across a best-of like per-game noise does — this is the
   * main upset engine. Consistency/defense_stability dampen its bad side.
   * v0.5: 6 → 4.5 — at ±6 a +3 rating edge was close to a coin flip, which
   * read as "my good team keeps losing" in playtests.
   */
  seriesFormRange: 4.5,
  /** Stat baseline for situational modifiers: (stat - baseline) / divisor. */
  statBaseline: 82,
  statDivisor: 18,
  /**
   * v2.0 (DESIGN-DECISIONS #117 / career R28): offense and defense now weigh
   * on EVERY game (they were cosmetic): score += w × norm(stat). Capped by
   * norm's ±1.2 so overall stays dominant (balance anchors re-verified).
   */
  offenseWeight: 0.5,
  defenseWeight: 0.5,
  /** Deciding-game clutch weight. */
  clutchWeight: 1.2,
  /** Playoff experience weight (applies every playoff game). */
  experienceWeight: 0.8,
  /** Negative-roll dampening from consistency: roll *= 1 - factor*norm. */
  consistencyDampen: 0.35,
  /** Mechanics "high roll" proc: chance scales with stat, flat bonus. */
  mechProcBaseChance: 0.12,
  mechProcBonus: 2.0,
  /** Effective-score gap under which a game goes to overtime. */
  overtimeThreshold: 0.9,
  /** Extra clutch weight applied to the OT winner check. */
  overtimeClutchWeight: 0.8,
  /** defense_stability special: extra negative-variance dampening per value point. */
  defenseStabilityDampenPerPoint: 0.08,
  /** upset_boost activates when own rating is below opponent's by this margin. */
  upsetActivationGap: 2,
  /**
   * Momentum (v2.0, DESIGN-DECISIONS #114): the side that LOST the previous game
   * of the series gets this bounce in the next game. Series between similar teams
   * alternate more (fewer 4–0 sweeps, real comebacks); a clear favourite still
   * sweeps often because the bounce is small next to a 3+ rating edge. The §25
   * anchors (+2 → 62–72 %, +6 ≥ 90 %, +12 ≥ 98 %) still hold (balance.test.ts).
   */
  momentumBounce: 1.5,
  /** A win after trailing by this many games is flagged `comeback` (narration). */
  comebackDeficit: 2,
  /**
   * Scoreline flavour (v2.0). Goals are narrative only (series logic uses game
   * winners). v1 produced 7–0s whenever the rating gap was big, and the same
   * score four games running; the re-tune keeps blowouts possible but rare and
   * spreads the totals.
   */
  goals: {
    winnerBase: 1.3,
    winnerPerMargin: 0.35,
    winnerSpread: 2.2,
    loserPerMargin: 0.3,
    loserSpread: 1.3,
    max: 7,
    /**
     * v2.0.34 (player survey, 18/11): Road to Worlds sides only (a team with
     * `careerScoreline`). The linear curve above saturates on a career's wide
     * gaps (a 100+ side vs a 75 one): every game read 7–0 or 7–1. Here the
     * margin's effect levels off (`cap × (1 − e^(−margin / marginScale))`):
     * close games score as above, a mismatch reads 4–0, 5–1, 6–2 or 5–0.
     * Same two draws per game, so results and seeds are unchanged. The Draft
     * keeps the curve above: challenge goal stars are tuned on it.
     */
    career: {
      winnerBase: 1.3,
      winnerCap: 2.6,
      marginScale: 7,
      winnerSpread: 2.2,
      loserCap: 2.6,
      loserSpread: 1.3,
      max: 7,
    },
  },
} as const;

// ---------------------------------------------------------------------------
// Tournament structure (base doc §24)
// ---------------------------------------------------------------------------

export const TOURNAMENT = {
  swiss: {
    teams: 16,
    bestOf: 5,
    winsToAdvance: 3,
    lossesToEliminate: 3,
  },
  playoffs: {
    teams: 8,
    bestOf: 7,
  },
  /** Quick Draft: straight 8-team single-elimination, shorter series. */
  quick: {
    teams: 8,
    bestOf: 5,
  },
} as const;

// ---------------------------------------------------------------------------
// Progression (base doc §30)
// ---------------------------------------------------------------------------

export const XP = {
  completeRun: 50,
  swissWin: 20,
  qualifyPlayoffs: 75,
  /** Per playoff series won (double elimination has up to 5 for the user). */
  playoffSeriesWin: 40,
  /** Final placement bonuses. */
  placementBonus: {
    champion: 200,
    runner_up: 100,
    third: 60,
    fourth: 40,
  } as Record<string, number>,
  /** Bonus multiplier when the run was played with hidden overalls. */
  hiddenOverallBonus: 0.25,
  /** Run-XP multiplier per game mode. */
  modeMultiplier: {
    classic: 1.0,
    quick: 0.5,
    daily: 1.5,
  } as Record<string, number>,
  /**
   * Flat XP for unlocking a NEW special card, by rarity (v0.7.0). Kept modest
   * by direction — it's a collection reward, not run performance, so it is
   * added AFTER the difficulty multiplier (like achievement XP) and never
   * scaled. Reference: a run completion is 50 XP.
   */
  // v2.0.6: ten times the v0.7 figures (a Season 1 run pays about 500 XP, so 10 XP
  // for a new card read as nothing), and every rarity pays: community, wings and
  // national cards used to pay 0.
  specialUnlock: {
    rare: 100,
    community: 100,
    national: 50,
    breakout: 175,
    epic: 250,
    specialist: 325,
    wings: 250,
    mythic: 400,
    legendary: 750,
    hof_contender: 900,
    hall_of_fame: 1200,
    legacy: 250,
    creator: 1000,
  } as Record<string, number>,
} as const;

/**
 * MMR (v1.4 rework) — a COSMETIC "skill rating" parallel to XP, à la Rocket League.
 * Starts at `start` (1000), rises ONLY on a real tournament TITLE (or a Legacy grand
 * final), never spent or lost (cloud merge takes MAX). Surfaces on the profile card,
 * the results screen, and as the headline leaderboard category. Does NOT touch gameplay.
 *
 * PHILOSOPHY (v1.4): MMR is hard to earn and reads like a badge of real achievement.
 *   - WINS ONLY. A mediocre run is worth nothing; only a championship moves the bar,
 *     and only by a few points. The flat per-title `award` table below is the WHOLE
 *     economy — no placement curve, no per-Swiss-win, no difficulty multiplier, no
 *     regional bonus. Easy is a token +1 and Normal +2; the prestige sits in Hard (+5),
 *     the Legacy grand final (+4) and the Legacy title (+9). (Re-tuned v1.4.4.)
 *   - Live gains are LINEAR and tiny, so climbing well past 1500 takes a real grind.
 *   - BACKFILL is capped at `backfillCap` (1600): the retroactive value for a profile
 *     created before this rework is a SATURATING curve of its title history, so the best
 *     current players land NEAR 1600 (never above) and a fresh/mediocre account stays at
 *     ~`start`. Above the elite band is only reachable by playing forward. `backfillScale`
 *     (K) is
 *     the single tuning knob — smaller K pushes histories toward the cap faster.
 *
 * Daily counts (it's a real tournament + a title); Challenge mode never reaches the MMR
 * path (it grants XP via `completeChallenge`, no placement), so it stays 0 — by design.
 */
export const MMR = {
  /** Everyone starts here. ~1500 is the elite band; above it is a forward-play grind. */
  start: 1000,
  /** Retroactive (backfill) values are clamped here — nobody is seeded above 1600. */
  backfillCap: 1600,
  /** Saturation constant for the backfill curve (K). Lower = histories approach the cap
   *  faster. K=120 puts raw 100→~1339, 200→~1487, 300→~1551, 500→~1591 (cap 1600). */
  backfillScale: 120,
  /** Flat MMR per QUALIFYING outcome. Everything not listed here is worth 0.
   *  Re-tuned v1.4.4 (Hard now reads as real prestige; Normal a small step up). */
  award: {
    easyTitle: 1,
    normalTitle: 2,
    hardTitle: 5,
    legacyFinalist: 4, // Legacy grand finalist (runner-up)
    legacyTitle: 9,
  },
} as const;

/** Flat MMR a finished run is worth (v1.4): wins only, by difficulty; Legacy also
 *  credits the grand finalist. Every other placement/outcome is worth 0. */
export function mmrRawGain(difficulty: Difficulty, placement: Placement): number {
  if (placement === "champion") {
    if (difficulty === "legacy") return MMR.award.legacyTitle;
    if (difficulty === "hard") return MMR.award.hardTitle;
    if (difficulty === "normal") return MMR.award.normalTitle;
    if (difficulty === "easy") return MMR.award.easyTitle;
  }
  if (placement === "runner_up" && difficulty === "legacy") return MMR.award.legacyFinalist;
  return 0;
}

/** MMR total after one finished run — a plain, linear add of the flat award (no damping,
 *  no cap on live play, so a determined grinder can climb past 1500 slowly). */
export function mmrAfterRun(mmr: number, difficulty: Difficulty, placement: Placement): number {
  return mmr + mmrRawGain(difficulty, placement);
}

/**
 * Retroactive MMR from a profile's aggregate title history (`wins` per difficulty), for
 * accounts created before this rework or a fresh device. We only have champion counts
 * (no per-difficulty runner-up counter), so Legacy grand finals are not reconstructable
 * here — a small, accepted undercount. The summed raw value is mapped through a
 * SATURATING curve and CLAMPED at `backfillCap` (1500): elite histories cluster just
 * under 1500, a no-title account stays at `start`. Monotone in the counts; no reset of
 * ranks/achievements needed.
 */
export function mmrBackfillFloor(wins: Record<Difficulty, number>): number {
  const raw =
    wins.easy * MMR.award.easyTitle +
    wins.normal * MMR.award.normalTitle +
    wins.hard * MMR.award.hardTitle +
    wins.legacy * MMR.award.legacyTitle;
  const span = MMR.backfillCap - MMR.start;
  return Math.min(
    MMR.backfillCap,
    Math.round(MMR.start + span * (1 - Math.exp(-raw / MMR.backfillScale))),
  );
}

/**
 * SEASON RATING (v2.0, DESIGN-DECISIONS #111) — the competitive number behind the
 * Season leaderboard. It REPLACES the title-only MMR economy above for live play
 * (`MMR` stays for the pre-season backfill in old-save migrations). The profile
 * field is still called `mmr` so every reader keeps working; the season reset puts
 * everyone at `start`.
 *
 * PHILOSOPHY: results, not volume. Every finished tournament run moves the rating by
 * a placement × difficulty delta. Only a top-4 finish pays; a bracket exit below
 * that is worth 0 and a Swiss exit COSTS points (floor `floor`), most of all in
 * Legacy. v2.0 retune (C2): the first table paid the average player +4.5 a run on
 * Easy and +2 on Legacy (measured title rates: Easy 65%, Normal 31%, Hard 18%,
 * Legacy 5%; Legacy Swiss exits 43%), so volume on Easy out-climbed results on
 * Legacy. Now the average player nets ~+1.5 a run on Easy / Normal / Hard and
 * ~+1 on Legacy, while the best fifth of Legacy players net ~+7: the top of the
 * season board lands around 7-9k from the 400 start. No per-difficulty ceiling. The first `placementRuns` runs of a season
 * never lose rating (a soft landing after the reset). Daily and Quick scale by
 * `modeMultiplier`; hidden overalls add `hiddenOverallBonus` to GAINS only.
 * Challenge runs and Road to Worlds never touch it (Season XP only).
 */
export const SEASON_RATING = {
  /** Everyone starts each season here (the reset value). */
  start: 400,
  /** Rating never drops below this. */
  floor: 0,
  /** Runs of a season during which a negative delta is clamped to 0. */
  placementRuns: 5,
  /** Placement deltas per difficulty. `playoffs` = top 8/6/4 exits (made the bracket). */
  delta: {
    easy: { champion: 2, runner_up: 1, third: 0, fourth: 0, playoffs: 0, swiss_exit: -2 },
    normal: { champion: 4, runner_up: 2, third: 1, fourth: 1, playoffs: 0, swiss_exit: -4 },
    // v2.0.5 (first live day): Classic netted Easy +1.7, Normal +2.1, Hard +1.0 and
    // Legacy -1.0 a run (Legacy: 52% Swiss exits, 2% titles, measured on 351 runs),
    // so the top of the board went to Normal volume and Legacy-only players sank.
    // Legacy must punish and still be the most rewarding: titles 36 -> 80, final
    // 18 -> 40, semis 8 -> 18, MAKING THE BRACKET now pays 5 (was 0), a Swiss exit
    // costs 6 (was 7). On the same results the average Legacy run nets about +4,
    // twice Normal's. Hard moves above Normal: 10 / 5 / 2 / 2, Swiss exit -4.
    // v2.0.23 (Miguel, 16/11): Hard pays the title and the final only (third / fourth
    // 2 -> 0). On the v2.0.12 table Hard had become the best climb per run: +3.1 on
    // 744 worldwide runs (title 17.6%, lost final 13.9%, third / fourth 30.8%, Swiss
    // exit 14.4%) against Normal +1.7 and Legacy +1.1. Without the third / fourth
    // points the same results net about +2.4. Future runs only (`retuneTable`).
    hard: { champion: 10, runner_up: 5, third: 0, fourth: 0, playoffs: 0, swiss_exit: -4 },
    // v2.0.6 (Miguel, same day): a top 8 / top 6 exit pays nothing in Legacy either;
    // only the top 4 does. The average Legacy run nets about +2.3 on the day's results.
    // v2.0.9 (Miguel, 13/11): a little lower at the top, the same for the average
    // player. Launch day: the average Legacy run netted about +2.1 (212 runs, without
    // the MENA top-4 farm) but a strong, reset-heavy player nets about +23 a run in
    // the sim (title 12%, final 26%, top 4 57%), ten times the best Normal volume.
    // 80 / 40 / 18 -> 70 / 35 / 17 and a Swiss exit costs 5 (was 6): on the first
    // day's shares the average run still nets about +2.2, the strong one about +21.
    // Nothing already earned is re-priced (`retuneTable` keeps the 2.0.6 rows).
    // v2.0.11 (Miguel, 13/11): Legacy paid for reaching the top 4, not for winning.
    // Among the ten biggest Legacy climbers (PostHog, 12-13/11) titles were 20% of the
    // points gained, lost finals 26% and third / fourth places 53%; a player with 11
    // titles sat above one with 288. The title stays 70; a lost final 35 -> 20, third /
    // fourth 17 -> 6, and a Swiss exit costs 3 (was 5) so the ordinary Legacy player
    // is not sunk (the 36 / 18 / 8 / -7 table of launch day put him at about -2 a
    // run). On those players' own results: a strong one +8.5 -> +5.0 a run, the MENA
    // top-4 farm +16 -> +7.3, an ordinary one +1.1 -> +0.7, and the title becomes the
    // largest single source. Future runs only (`retuneTable` keeps the 2.0.6 rows).
    legacy: { champion: 70, runner_up: 20, third: 6, fourth: 6, playoffs: 0, swiss_exit: -3 },
  } as Record<
    Difficulty,
    Record<"champion" | "runner_up" | "third" | "fourth" | "playoffs" | "swiss_exit", number>
  >,
  /**
   * v2.3.17 (28/12 review): from Season 2 a Normal title pays 5 (was 4) and Hard
   * pays 12 / 6 (was 10 / 5). On the real placements since v2.3.14 a run nets
   * Normal 1.7 -> 2.0, Hard 2.9 -> 3.6, Legacy 3.8 (unchanged): the step from one
   * difficulty to the next stays, and Hard stops being the worst use of a run's
   * time. Season 1 ends on the table it was played on; nothing earned is re-priced.
   */
  nextTable: {
    fromSeason: 2,
    delta: {
      normal: { champion: 5, runner_up: 2, third: 1, fourth: 1, playoffs: 0, swiss_exit: -4 },
      hard: { champion: 12, runner_up: 6, third: 0, fourth: 0, playoffs: 0, swiss_exit: -4 },
    } as Partial<Record<Difficulty, Record<"champion" | "runner_up" | "third" | "fourth" | "playoffs" | "swiss_exit", number>>>,
    /** The regional rows that differ (DRAFT_UPSET_GUARD.ratingRows): same title as everywhere, the final in proportion. */
    regions: {
      MENA: {
        normal: { champion: 5, runner_up: 2, third: 1, fourth: 1, playoffs: 0, swiss_exit: -7 },
        hard: { champion: 12, runner_up: 5, third: 0, fourth: 0, playoffs: 0, swiss_exit: -4 },
      },
    } as Partial<Record<Region, Partial<Record<Difficulty, Record<"champion" | "runner_up" | "third" | "fourth" | "playoffs" | "swiss_exit", number>>>>>,
  },
  /** Per game mode. Quick is a short single-elim; Daily is the shared puzzle. */
  modeMultiplier: { classic: 1, quick: 0.5, daily: 1.25 } as Record<string, number>,
  /** Added to positive deltas when the run was played with hidden overalls. */
  hiddenOverallBonus: 0.15,
  /**
   * SOFT CEILING (v2.0.9, DESIGN-DECISIONS #157). On launch day two accounts reached
   * 1,630 on 511 and 720 Normal runs (about +2.3 a run), above every result-driven
   * climb but one. Each difficulty has steps (ascending `above`): from a step on, a
   * GAIN on that difficulty is multiplied by its `factor` and never drops below 1:
   * the run always pays, a little less. Losses are untouched. Rating already
   * earned is never re-priced by this.
   * Easy title 2 -> 1 from 500. Normal title 4 -> 3 from 800, -> 2 from 1500.
   * Hard title 10 -> 8 from 1300, -> 5 from 2200.
   * v2.0.10: Legacy has steps too (title 70 -> 53 from 1500, -> 35 from 2500).
   * Miguel asked for lower Legacy points and a Swiss exit of -7 or -8. On the
   * launch day's shares (764 runs without the MENA farm: Swiss exit 49.7%, top-8/6
   * exit 32.9%, third/fourth 13.4%, final 1.7%, title 1.0%) the average Legacy run
   * nets +1.7 with the 2.0.9 table, already below Normal's +2.1; a Swiss exit of -7
   * makes it +0.7 and -8 makes it +0.2, and it barely touches a strong player (9%
   * Swiss exits in the sim). What is high is the top, so the ceiling takes it there.
   */
  softCeiling: {
    easy: [{ above: 500, factor: 0.5 }],
    normal: [
      { above: 800, factor: 0.75 },
      { above: 1500, factor: 0.5 },
    ],
    hard: [
      { above: 1300, factor: 0.75 },
      { above: 2200, factor: 0.5 },
    ],
    legacy: [
      { above: 1500, factor: 0.75 },
      { above: 2500, factor: 0.5 },
    ],
  } as Partial<Record<Difficulty, { above: number; factor: number }[]>>,
  /** Entries kept in `season.ratingHistory` (profile rating graph). */
  historyLimit: 40,
  /** v2.0.5: the difficulties whose table changed on the first live day. Runs still
   *  in a profile's rating history are re-priced once (`retuneRatingHistory`). */
  retune1: ["hard", "legacy"] as Difficulty[],
  /** The rows that re-price uses, FROZEN at v2.0.6. A profile that first loads after
   *  a later retune must land where everyone else did: later tables never reach back. */
  retuneTable: {
    hard: { champion: 10, runner_up: 5, third: 2, fourth: 2, playoffs: 0, swiss_exit: -4 },
    legacy: { champion: 80, runner_up: 40, third: 18, fourth: 18, playoffs: 0, swiss_exit: -6 },
  } as Partial<Record<Difficulty, Record<"champion" | "runner_up" | "third" | "fourth" | "playoffs" | "swiss_exit", number>>>,
} as const;

/**
 * v2.3.17: the results screen's note after a worldwide Classic Legacy run
 * without a title. Between 1/12 and 28/12, 96 % of those titles went to teams
 * of 96 overall or more. Legacy hides the overall until the results, so the
 * note cannot come earlier. Region-only runs are left out: their odds move by
 * region. Presentation only.
 */
export const LEGACY_RESULT_NOTE = { titlesFrom: 96 } as const;

/** One difficulty's placement deltas (SEASON_RATING.delta). */
export type SeasonRatingRow = Record<"champion" | "runner_up" | "third" | "fourth" | "playoffs" | "swiss_exit", number>;

/** Season Rating delta for one finished run (signed). Pure; see `SEASON_RATING`. */
export function seasonRatingDelta(input: {
  difficulty: Difficulty;
  placement: Placement;
  mode: string;
  /** rc9 LEGACY: the run's region lock (null / omitted = worldwide). Reads DRAFT_UPSET_GUARD.ratingRows. */
  region?: Region | null;
  hiddenOverall: boolean;
  /** Runs finished in this season BEFORE this one (placement protection). */
  seasonRunsBefore: number;
  /** Rating before the run: applies `softCeiling`. Omitted = the plain table. */
  ratingBefore?: number;
  /** The v2.0.5 / v2.0.6 history re-price only: use the frozen `retuneTable` rows. */
  frozenRetune?: boolean;
  /** The season the run counts for (default: the build's). Picks `nextTable` from its season on. */
  seasonId?: number;
}): number {
  const next = !input.frozenRetune && (input.seasonId ?? SEASON.id) >= SEASON_RATING.nextTable.fromSeason;
  // rc9 LEGACY: a classic Region-only run in a compensated cell, guard on only (#221).
  const regionRow =
    !input.frozenRetune && input.region && input.mode === "classic" && DRAFT_UPSET_GUARD.enabled
      ? ((next ? SEASON_RATING.nextTable.regions[input.region]?.[input.difficulty] : undefined) ??
        DRAFT_UPSET_GUARD.ratingRows[input.region]?.[input.difficulty])
      : undefined;
  const row =
    regionRow ??
    (input.frozenRetune ? SEASON_RATING.retuneTable[input.difficulty] : undefined) ??
    (next ? SEASON_RATING.nextTable.delta[input.difficulty] : undefined) ??
    SEASON_RATING.delta[input.difficulty];
  const bucket =
    input.placement === "champion" ||
    input.placement === "runner_up" ||
    input.placement === "third" ||
    input.placement === "fourth" ||
    input.placement === "swiss_exit"
      ? input.placement
      : "playoffs";
  let delta = row[bucket] * (SEASON_RATING.modeMultiplier[input.mode] ?? 1);
  if (delta > 0 && input.hiddenOverall) delta *= 1 + SEASON_RATING.hiddenOverallBonus;
  if (delta < 0 && input.seasonRunsBefore < SEASON_RATING.placementRuns) delta = 0;
  if (delta > 0 && input.ratingBefore != null) {
    const rating = input.ratingBefore;
    // The highest step reached (steps ascend).
    const step = (SEASON_RATING.softCeiling[input.difficulty] ?? []).filter((s) => rating >= s.above).pop();
    if (step) return Math.max(1, Math.round(delta * step.factor));
  }
  return Math.round(delta);
}

/** Rating after one run: the signed delta applied with the floor. */
export function seasonRatingAfter(mmr: number, delta: number): number {
  return Math.max(SEASON_RATING.floor, mmr + delta);
}

/**
 * Rank ladder (v2.0 Season curve). The pre-season curve closed at 60k and 39% of
 * the registered players finished it in Supersonic Legend (163 of 423, median
 * 34.6k XP, ~500 XP per run). The Season curve is ~11x longer at the top:
 * a casual player (~7.5k XP a week) ends a 9-week season in Platinum, a regular
 * one (~21k) in Champion, and a hardcore one (~75k) reaches Supersonic Legend in
 * the last week. Weekly rates are estimates (lifetime XP / account age): the
 * profile stores no weekly series. Recalibrate with Season 1 data.
 * Bronze stays at 200 so a first run opens the Collection and Challenges.
 */
export const RANKS = [
  { id: "unranked", label: "Unranked", minXp: 0 },
  { id: "bronze", label: "Bronze", minXp: 200 },
  { id: "silver", label: "Silver", minXp: 5000 },
  { id: "gold", label: "Gold", minXp: 15000 },
  { id: "platinum", label: "Platinum", minXp: 35000 },
  { id: "diamond", label: "Diamond", minXp: 75000 },
  { id: "champion", label: "Champion", minXp: 150000 },
  { id: "grand-champion", label: "Grand Champion", minXp: 320000 },
  { id: "supersonic-legend", label: "Supersonic Legend", minXp: 675000 },
] as const;

/**
 * The pre-season ladder (v1.3.5), FROZEN. Only the pre-season snapshot reads it
 * (`src/engine/season.ts`): the rank a player finished the pre-season in is
 * judged by the curve they played on, so a 60k Supersonic Legend keeps the
 * legacy badge and title after the Season curve stretched. Never retune.
 */
export const PRESEASON_RANKS = [
  { id: "unranked", minXp: 0 },
  { id: "bronze", minXp: 200 },
  { id: "silver", minXp: 1500 },
  { id: "gold", minXp: 4000 },
  { id: "platinum", minXp: 8500 },
  { id: "diamond", minXp: 15000 },
  { id: "champion", minXp: 24000 },
  { id: "grand-champion", minXp: 38000 },
  { id: "supersonic-legend", minXp: 60000 },
] as const;

/**
 * Rank-gated rewards (v1.3) — progression now UNLOCKS content, giving the ladder
 * real stakes:
 *  · `rarities`  — special-card rarities that can appear in YOUR draft (and thus
 *    your collection). Lower ranks unlock tiers in turn; Diamond+ have them all.
 *  · `specialChance` — the player's special-appearance chance per offer card. The
 *    chase quickens at the very top (Champion 8% / GC 12% / SSL 16%).
 *  · `collection` — whether the Collection screen is open.
 *  · `hardMode` — kept for structure but ALWAYS true (v1.3.2): gating Hard behind a
 *    rank broke the experience in playtest, so every difficulty is open from the
 *    start (Legacy still needs a Hard win, as always).
 * NEVER touches opponents, the draft POOL, or the daily — only the player's
 * own special-card rewards and Collection access.
 */
export const RANK_REWARDS: Record<
  string,
  { rarities: string[]; specialChance: number; collection: boolean; hardMode: boolean }
> = {
  // v2.0 Season curve (C2): Bronze opens the Collection and Challenges and
  // nothing else; the special-card curve STARTS at Silver and each rank up to
  // Diamond adds one visible rarity (rare → epic → mythic → legendary). The
  // FIFAe national teams ride the same list as `national`: from Gold they can
  // show in a classic / quick draft (`runStore` reads it; challenges and events
  // that carry a national team are not gated). From Diamond on nothing new
  // unlocks and the appearance chance ramps to the 16% of Supersonic Legend.
  // `creator` (the secret dev card), `wings` and `community` (content-creator
  // cards) become eligible with the first rarity, at their own rates, and are
  // never surfaced as an "unlocks at" message.
  unranked: { rarities: [], specialChance: 0, collection: false, hardMode: true },
  bronze: { rarities: [], specialChance: 0, collection: true, hardMode: true },
  // v2.3.2: every rank's specialChance ×0.8 (Miguel: too many specials). It
  // only scales free classic/quick drafts (runStore folds it into the mult);
  // dailies, challenges and duels keep their own fixed mult.
  // v2.3 (#325): Breakout unlocks with Rare (Silver), Specialist with Epic (Gold).
  // v2.3.2: Legacy Orgs unlock with Rare too (they roll at the rare rate).
  silver: { rarities: ["rare", "breakout", "legacy", "creator", "wings", "community"], specialChance: 0.032, collection: true, hardMode: true },
  gold: { rarities: ["rare", "breakout", "epic", "specialist", "legacy", "national", "creator", "wings", "community"], specialChance: 0.032, collection: true, hardMode: true },
  platinum: { rarities: ["rare", "breakout", "epic", "specialist", "mythic", "legacy", "national", "creator", "wings", "community"], specialChance: 0.032, collection: true, hardMode: true },
  diamond: { rarities: ["rare", "breakout", "epic", "specialist", "mythic", "legendary", "hof_contender", "hall_of_fame", "legacy", "national", "creator", "wings", "community"], specialChance: 0.04, collection: true, hardMode: true },
  champion: { rarities: ["rare", "breakout", "epic", "specialist", "mythic", "legendary", "hof_contender", "hall_of_fame", "legacy", "national", "creator", "wings", "community"], specialChance: 0.064, collection: true, hardMode: true },
  "grand-champion": { rarities: ["rare", "breakout", "epic", "specialist", "mythic", "legendary", "hof_contender", "hall_of_fame", "legacy", "national", "creator", "wings", "community"], specialChance: 0.096, collection: true, hardMode: true },
  "supersonic-legend": { rarities: ["rare", "breakout", "epic", "specialist", "mythic", "legendary", "hof_contender", "hall_of_fame", "legacy", "national", "creator", "wings", "community"], specialChance: 0.128, collection: true, hardMode: true },
};

export const HISTORY_LIMIT = 25;

/**
 * Challenges (v1.4). Authored puzzles play a constrained draft then a single Bo7
 * vs a fixed boss.
 *
 * Rerolls now scale with the challenge's sim DIFFICULTY (v1.4 retune): the easier
 * tiers are forgiving (assemble freely), the brutal ones make every pick count.
 * The per-challenge `sim.opponentShift` boss handicap is the other knob that keeps
 * each authored seed winnable. The named tiers map onto the game's difficulty enum:
 *   very-easy → easy (8), normal → normal (5), hard → hard (3), very-hard → legacy (0).
 */
export const CHALLENGE = {
  rerollsByDifficulty: { easy: 8, normal: 5, hard: 3, legacy: 0 } as Record<Difficulty, number>,
  /**
   * v2.0 stars. Star 1 (the clear) pays `reward.xp` once; stars 2 and 3 each pay
   * `starXp[tier]` the first time they are earned. Repeating a challenge never
   * re-pays — it is for the missing stars (DESIGN-DECISIONS #116).
   */
  // v2.0.6: 40 / 70 / 110 / 160 read as nothing next to a run (about 500 XP); an extra
  // star is harder than the clear and now pays more than it.
  starXp: { common: 150, rare: 250, epic: 400, legend: 600 } as Record<string, number>,
  /** Star-track milestones (cosmetics in src/data/cosmetics.ts read the same counts). */
  starMilestones: [10, 25, 45],
  /**
   * v2.0 (G2): the boss series plays on the Road to Worlds running-clock board
   * (CAREER_MATCH_CLOCK pacing ÷ this factor). 2× keeps a full Bo7 near 20 s;
   * the Skip link is always there.
   */
  seriesClockSpeed: 2,
} as const;

/**
 * Missions (v2.0, DESIGN-DECISIONS #112): three daily + three weekly objectives,
 * one per tier, picked deterministically from the date among the missions the
 * player can actually do (rank / unlock gated). Rewards auto-grant on completion;
 * finishing all three of a period pays the bonus. Reference: a run is ~150–300 XP.
 */
export const MISSIONS = {
  daily: {
    xp: { easy: 40, mid: 80, hard: 150 } as Record<"easy" | "mid" | "hard", number>,
    allBonus: 120,
  },
  weekly: {
    xp: { easy: 150, mid: 300, hard: 500 } as Record<"easy" | "mid" | "hard", number>,
    allBonus: 400,
  },
} as const;

/**
 * Daily Quiz — "Guess the Player" (v2.0). One player per UTC day, five attempts,
 * ONE clue at a time: the first clue is open, every miss opens the next. XP by
 * the attempt that solved it; five misses reveal the answer and pay nothing
 * (the mission "play the quiz" still counts). Players need at least
 * `minLineups` lineups to be a fair answer.
 */
export const QUIZ = {
  attempts: 5,
  /** The limit before the five-guess rule. A stored day without its own `max`
   *  was played under it, so a day lost on three misses stays finished. */
  legacyAttempts: 3,
  xpByAttempt: { 1: 120, 2: 95, 3: 75, 4: 55, 5: 40 } as Record<number, number>,
  minLineups: 2,
  /** Daily results kept on the profile (older days are pruned). */
  historyDays: 90,
} as const;

/** Field calibration only for versioned shared dailies: one fixed draft and
 * one official result. Classic, Quick, authored Challenges and career do not
 * read these values. */
export const DAILY_CHALLENGE = {
  opponentShift: { normal: -2, hard: -4, legacy: -8 },
  underdogOpponentShift: -6,
} as const;

/**
 * Friend duel (v2.1, O2 — DESIGN-DECISIONS #184, `engine/duel.ts`): a Classic or
 * Quick draft played from a seed carried in a link. The draft uses the player's
 * setup minus everything that depends on the profile or the date, so both sides
 * see the same offers: one special-card table for everyone (no rank gate, no
 * event window, no national teams). Exhibition: no XP, no Season Rating, no
 * collection, achievements or missions, since a seed known in advance can be
 * replayed until it is perfect (the authored challenges pay once for the same
 * reason).
 */
export const DUEL = {
  /** Special rarities a duel can draw: the Diamond table without national teams. */
  specialRarities: ["rare", "breakout", "epic", "specialist", "mythic", "legendary", "hof_contender", "hall_of_fame", "creator", "wings", "community"],
  /** On the per-rarity rates; 1 = the baseline rank's odds (SPECIALS.rankBaselineChance). */
  specialChanceMult: 1,
  /** Runs a link carries: the first one and the latest replies. */
  maxEntries: 6,
} as const;

// rc9 duel: team against team (DESIGN-DECISIONS #225-#229). The draft keeps the
// DUEL special table above; these are the rules the challenger sets and the
// match both friends watch.
export const DUEL_MATCH = {
  /** Rerolls for the whole draft: what the challenger can pick, and the default. */
  rerollPresets: [0, 3, 7] as readonly number[],
  defaultRerolls: 7,
  /** Hard cap a link may carry (a hand-built link cannot ask for more). */
  maxRerolls: 15,
  defaultShowOverall: true,
  /** The series is a best of 7, played as a playoff series (experience counts, for both). */
  bestOf: 7,
  /** Difficulty profile the series reads: the same for both sides, no opponent shift. */
  matchDifficulty: "normal",
  /** Longest name a link carries (UTF-16 units after trimming). */
  maxNameLength: 16,
  /** Longest link code `parseDuelCode` reads (worst case built from the longest ids is far below). */
  maxCodeLength: 1600,
  /** An offer with no pickable card is skipped on its own; this stops a pool that can never fill. */
  maxBlockedSkips: 400,
} as const;

/**
 * v2.3 friends league (docs/FRIENDS-LEAGUE.md): a private league among friends
 * on the duel's draft. Everyone drafts the same boards (the duel's rules), the
 * teams are revealed together, then a group stage and playoffs are played with
 * the duel's series engine. Nothing in it pays (the duel's exhibition rule).
 */
export const LEAGUE = {
  /** Seats in a league, bots included. The room fills as friends arrive, up to the cap. */
  minTeams: 2,
  maxTeams: 12,
  /** Rerolls an organizer can give (Miguel, 15/12: up to ten; 19/12: five by default, ten left slack). */
  maxRerolls: 10,
  defaultRerolls: 5,
  /**
   * The shape follows the teams (Miguel, 15/12): two teams play the final; three to five one group and its top
   * two the final; from `twoGroupsFrom` two groups and the top two of each the semifinals. The organizer picks
   * only the lengths (17/12): every match (groups, semifinals) and the final, Bo1 and Bo3 by default.
   */
  format: { twoGroupsFrom: 6, bestOfs: [1, 3] as const, finalBestOfs: [1, 3, 5, 7] as const, defaultBestOf: 1, defaultFinalBestOf: 3 },
  /** Longest league name (UTF-16 units after trimming). */
  maxNameLength: 24,
  /** A bot takes the card it rates best this often, otherwise any card it can take. */
  botSharpness: [0.55, 0.85] as readonly [number, number],
  /** A bot rates each card its overall plus up to this many points either way (its own taste). */
  botTaste: 8,
  /**
   * Boards of the same level, not the same boards (Miguel, 18/12: "drafts diferentes para cada um, mas mais ou
   * menos no mesmo nível"). The room's seed still draws each board's lineup (the anchor), so every seat meets
   * strong and weak boards at the same picks; each seat then gets its own lineup from the `window` share of the
   * pool ranked nearest the anchor by strength (the best player's overall and the three players' average,
   * blended by `bestWeight`). Invites from v2.3.5 on (`L4`); older invites keep the shared boards.
   */
  matchedBoards: { window: 0.1, bestWeight: 0.5 },
  /**
   * The room's chat (v2.3.5): a line's length, the lines a screen keeps, the gap a screen waits between two
   * lines of its own (the rooms Worker drops faster ones: `CHAT_GAP_MS`, 20 a minute), and how long the newest
   * line peeks beside the closed chat (ms).
   */
  /** v2.3.7: a burst of `burst` lines, then wait until `burstWindowMs` has passed since its first (the rooms Worker mirrors it). */
  chat: { maxLength: 200, keep: 80, burst: 5, burstWindowMs: 6_000, peekMs: 4500 },
  /** Longest code `parseLeagueCode` reads (twelve teams of the longest ids stay under it). */
  maxCodeLength: 6000,
  /** How long a guest waits for the organizer's answer before it says the room is quiet (ms). */
  hostWaitMs: 6000,
  /**
   * The draft (Miguel, 18/12): the organizer starts it once every friend is ready, and everyone drafts at once
   * against this clock (ms; three minutes since the second note of 18/12, five before). At zero a friend's own screen finishes their draft (the best card left on each
   * board); `draftGraceMs` later a seat still without a team (a friend who left) gets a bot's.
   */
  draftMs: 180_000,
  draftGraceMs: 15_000,
  /**
   * The show runs itself, on the room's clock (Miguel, 15/12, 17/12 and 18/12). The teams stay `revealMs`. A
   * round's series are broadcasts: every screen on a series shows the same moment, the whole game unless its
   * friends vote highlights (`defaultHighlights`). A game starts once its friends' screens have it loaded,
   * `goMs` after the last one, and never before `introMs` into the round (the first game) or `nextGameMs` after
   * the game before ended (the final score on screen); `loadCapMs` after that it starts anyway. The round ends
   * `doneGraceMs` after its last watched series; a game nobody could time counts `gameCapMs`. The results and
   * the table stay `tableMs`. `speeds`: what the two friends of a series can set (the career's);
   * `tolerance`: how far (s of game) a screen may drift before it jumps back to the room's moment.
   * v2.3.5 (Miguel, 18/12): 5 s between games (was 7), and every fixed wait can be skipped by a vote: the teams
   * and the results (a majority of the friends with the room open), the gap before a series' next game (its
   * friends, like a replay skip), which then starts `skipGoMs` later. Presentation only (the results do not
   * change); BALANCE_VERSION 78 all the same (#145), so a league made before it shows the lobby's version note.
   * v2.4.0-rc.14 (Miguel, 25/12, #434): no countdown between the show's steps runs over 3 s. The load gate is no
   * countdown and stays (a game waits for its friends' screens); once they have it, it goes `goMs` later.
   * `doneGraceMs` stays under `backToRoundMs`, so the round does not flash before its results.
   */
  show: {
    revealMs: 3_000,
    tableMs: 3_000,
    /** v2.3.7: before a series' first game, the two teams face each other (the friends can start it sooner). */
    introMs: 3_000,
    nextGameMs: 3_000,
    goMs: 1_000,
    loadCapMs: 25_000,
    skipGoMs: 1_000,
    gameCapMs: 420_000,
    defaultHighlights: false,
    doneGraceMs: 2_500,
    /** v2.3.7: a screen's own series over, the round comes back after this (the other series play on as scores). */
    backToRoundMs: 3_000,
    /** v2.3.7: a goal replay's length in a game no screen times (bots against bots), for its live score. */
    replayGuessMs: 6_000,
    speeds: [1, 1.5, 2, 4] as const,
    defaultSpeed: 1.5,
    tolerance: 0.6,
  },
  /**
   * The league's leaders (leagueStats.ts): the best player is the best average rating among the players with
   * at least this share of the most games anyone played (a team knocked out early cannot win it on two games).
   */
  stats: { mvpMinGamesShare: 0.6 },
} as const;

/**
 * Login streak (v2.0; rc.20: the 30-day calendar). The first open of a UTC day
 * counts (no run needed). XP per day grows with the streak up to `perDayMax`;
 * past day 30 the calendar shows complete and the day pays the flat max. A gap
 * resets the streak to 1 but never removes earned rewards: on a new cycle a
 * milestone whose cosmetic is already owned pays its XP bonus instead. The eight
 * milestone days (3 / 5 / 7 / 10 / 14 / 21 / 25 / 30) pay a flat bonus and
 * unlock the cosmetics in `src/data/cosmetics.ts` (login-streak sources); the
 * other 22 days are XP only.
 */
export const LOGIN_STREAK = {
  perDayBase: 25,
  perDayStep: 5,
  perDayMax: 75,
  /** Days in one calendar cycle (the modal's grid). */
  cycleDays: 30,
  milestoneBonus: { 3: 50, 5: 75, 7: 100, 10: 125, 14: 200, 21: 250, 25: 300, 30: 400 } as Record<number, number>,
} as const;

// ===========================================================================
// ROAD TO WORLDS (v1.5) — career-mode tunables.
// Design source: docs/ROAD-TO-WORLDS-DESIGN.md. Every number here is an
// initial value; the career pacing harness owns the final calibration.
// All groups are consumed ONLY by src/engine/career/* + careerStore — nothing
// below touches the existing modes.
// ===========================================================================

/**
 * The historical timeline: seasonIndex 0..5. Infinite era clones the last entry.
 * `startDate` is the season's day 1 (always a MONDAY — the day grid depends on
 * it); the v0.2 day clock derives every calendar date from it.
 */
export const CAREER_SEASONS = [
  { seasonId: "rlcs-x", label: "RLCS Season X", shortLabel: "Season X", year: "2020-21", order: 10, startDate: "2020-10-05" },
  { seasonId: "rlcs-2021-22", label: "RLCS 2021-22", shortLabel: "2021-22", year: "2021-22", order: 11, startDate: "2021-10-11" },
  { seasonId: "rlcs-2022-23", label: "RLCS 2022-23", shortLabel: "2022-23", year: "2022-23", order: 12, startDate: "2022-10-10" },
  { seasonId: "rlcs-2024", label: "RLCS 2024", shortLabel: "2024", year: "2024", order: 13, startDate: "2024-01-08" },
  { seasonId: "rlcs-2025", label: "RLCS 2025", shortLabel: "2025", year: "2025", order: 14, startDate: "2025-01-06" },
  { seasonId: "rlcs-2026", label: "RLCS 2026", shortLabel: "2026", year: "2026", order: 15, startDate: "2026-01-05" },
] as const;

/**
 * v2.0 (C1): the seasons whose World Championship was never played. Season X
 * (2020-21, index 0): cancelled over the pandemic. The season still runs its
 * three splits and Majors; W32 has no event, the news says so early in split
 * 3 (`announceWeek`), and the season review opens on the season's last day.
 */
export const CAREER_CANCELLED_WORLDS = {
  seasonIndexes: [0] as readonly number[],
  /** The Monday the cancellation is announced: the second week of split 3 (W23 opens it). */
  announceWeek: 24,
} as const;

/**
 * v2.2 ORGMODE-2027 (front ERA, R173–R176): a career can start at any era.
 * `seasonIndex` stays the absolute era (0 = Season X … 6 = RLCS 2027, the late
 * wave); a save's optional `startSeasonIndex` is where it began, and progress
 * reads `seasonIndex − startSeasonIndex` (engine/career/era). A founded club
 * starts at 0 and is unchanged; a takeover defaults to the last era.
 */
export const CAREER_ERA = {
  /** The era a takeover starts at when the pick screen names none (6 = RLCS 2027). */
  takeoverDefaultStart: 6,
  /** A founded club's era (the timeline from Season X). */
  foundedDefaultStart: 0,
  /**
   * R275 (FEATURES.clubEra only): a founded career's story ends with this
   * season (2027, the first Club Finale) instead of the dataset's last (2026).
   */
  storyEndSeasonIndex: 6,
  /**
   * E3's rules for a world built at the last era (projected potential, long
   * careers, every real player developing past his last card). false = the
   * dataset rules there too (the measurement's "before").
   */
  lastEraRules: true as boolean,
  /** Real orgs whose last lineup is this many seasons before the start may return to complete a region (newest first). */
  returningOrgSeasons: 2,
  /** Real players whose last club card is this many seasons before the start, with no seat, start as free agents. */
  freeAgentSeasons: 3,
  /**
   * E3, only for a career that starts at the last era (no dataset season
   * after it): a real player this age or younger at the start gets
   * max(dataset potential, overall at the start + headroom), the headroom
   * drawn per career seed from his age row (most draws low, a few high),
   * the result capped at `cap`.
   */
  projectedPotential: {
    maxAge: 21,
    cap: 96,
    headroomByAge: [
      { maxAge: 17, weights: { 4: 0.25, 7: 0.3, 10: 0.25, 14: 0.15, 18: 0.05 } },
      { maxAge: 19, weights: { 3: 0.3, 5: 0.3, 8: 0.25, 11: 0.12, 14: 0.03 } },
      { maxAge: 21, weights: { 2: 0.35, 4: 0.35, 6: 0.2, 9: 0.1 } },
    ] as readonly { maxAge: number; weights: Record<number, number> }[],
  },
  /**
   * E3: the retirement window of a career that starts at the last era
   * (CAREER_AGE's shape: nobody retires before `retireMinAge` nor before his
   * peak; the season at `retireMaxAge` is always the last). rc4 F6: 26-29.
   */
  longCareers: {
    // rc4 F6 (R427): was 26..32 with 5 % ... 100 % at 32. Miguel (07/12): "nenhum jogador de Rocket League hoje tem 30
    // anos". A last-era world (the 2027 takeover) let 30 to 32-year-olds play (48 active players over 29 by the 8th
    // season, stars at 91-93 among them). The window now ends where CAREER_AGE's does: the season at 29 is the last.
    // It still opens later (26, not 24) and is gentler at 27-28 than CAREER_AGE, so the 2027 elite stays in the game
    // through its decline instead of leaving at 24.
    retireMinAge: 26,
    retireMaxAge: 29,
    retirementByAge: { 26: 0.08, 27: 0.2, 28: 0.45, 29: 1 } as Record<number, number>,
    /**
     * R180 (integration, rc.7): in such a world a real player's decline never
     * starts before an age drawn per career seed from these weights. His real
     * arc dates his peak by his best card, so with the dataset ending at the
     * start 19 of the 36 real players rated 88+ began RLCS 2027 already past
     * their plateau (Vatira and Daniel at 21, Firstkiller at 23). His peak age
     * moves to (this age − his plateau) when that is later; the top value
     * minus the shortest plateau stays inside CAREER_DEV.realPeakAgeRange.
     */
    declineFromAgeWeights: { 24: 0.2, 25: 0.3, 26: 0.3, 27: 0.2 } as Record<number, number>,
  },
} as const;

/**
 * v2.2 event formats (docs/handoff-2.2/FORMATS-SPEC.md, Miguel's document of
 * 27/11): the shape of each season's three Majors and its Worlds. Row k is
 * dataset season k (0 = Season X ... 5 = 2026); from the first infinite
 * season (RLCS 2027, calendar's INFINITE_FROM) the seasons cycle through the rows in order, so
 * 2027 plays Season X's row (its Worlds included) and 2033 starts again.
 * Season X's Worlds stays cancelled (CAREER_CANCELLED_WORLDS). Read only when
 * FEATURES.eventFormats is on; off = every official event is the classic
 * Swiss into an 8-team double elimination.
 */
export const CAREER_EVENT_LAYOUTS = {
  seasons: [
    // Season X: Swiss into a top-8 single elimination | 4 groups of 4 into the 8-team hybrid.
    { major: { stage: "swiss", bracket: "single8" }, worlds: { stage: "groups4", bracket: "hybrid8" } },
    // 2021-22: 16-team double elimination | 2 double-elimination groups of 8 into a top-8 single elimination.
    { major: { stage: "none", bracket: "double16" }, worlds: { stage: "gsl8", bracket: "single8" } },
    // 2022-23: 4 groups of 4 into a 12-team single elimination (group winners to the quarters) | as 2021-22.
    { major: { stage: "groups4", bracket: "single12" }, worlds: { stage: "gsl8", bracket: "single8" } },
    // 2024: Swiss into a top-8 single elimination | Swiss into the 8-team hybrid.
    { major: { stage: "swiss", bracket: "single8" }, worlds: { stage: "swiss", bracket: "hybrid8" } },
    // 2025: Swiss into the 8-team hybrid | 2 groups of 8 into the 8-team hybrid (2-0 upper, 2-1 lower).
    { major: { stage: "swiss", bracket: "hybrid8" }, worlds: { stage: "gsl8", bracket: "hybrid8" } },
    // 2026: 4 groups of 4 into the 8-team hybrid | 4 groups of 4 into the 12-team hybrid.
    { major: { stage: "groups4", bracket: "hybrid8" }, worlds: { stage: "groups4", bracket: "hybrid12" } },
  ] as readonly { major: EventLayout; worlds: EventLayout }[],
  /**
   * FORMATS-SPEC §4: an event pays the same points and prize total as the
   * classic one. Where a bracket separates 9th-12th from 13th-16th, 9th-12th
   * get (1 + lift) and 13th-16th (1 - lift) of the classic 9th-16th value
   * (points 60 -> 70 / 50).
   */
  nineToTwelveLift: 1 / 6,
} as const;

/**
 * Season shape: 32 weeks — W1-2 preseason (window), 3 × [8-week split:
 * open, R1, open, R2, open, R3, open, Major] with 2-week windows after
 * splits 1 & 2, then the 1-week Worlds window (W31) and Worlds (W32).
 *
 * v0.2 DAY CLOCK: the playable clock is the DAY (1..weeksPerSeason×7,
 * Monday-start weeks). The week grid above stays the scheduling skeleton —
 * seed streams and event ids remain week-keyed — but the player advances one
 * day at a time: weekly world processing lands on Mondays, training runs
 * Mon-Fri, and the weekend is matchday.
 *
 * v2.0 (R40) THE WEEKEND: Saturday (`eventDayOfWeek`) hosts the unofficial
 * cups, the regional week's qualifier (CAREER_QUALIFIER.dayOfWeek) and the
 * Major/Worlds Swiss stage; Sunday hosts the regional (`regionalDayOfWeek`)
 * and the Major/Worlds playoffs (`playoffsDayOfWeek`, "Championship Sunday").
 * Open weeks keep Sunday as the rest day. Invariants (calendar.test.ts):
 * training days < qualifier day < regional day ≤ 7 and Swiss day <
 * playoffs day ≤ 7.
 */
export const CAREER_CALENDAR = {
  weeksPerSeason: 32,
  preseasonWeeks: 2,
  splitWeeks: 8,
  windowWeeks: 2,
  /** Regionals land on the 2nd/4th/6th week of a split; the Major on the 8th. */
  regionalOffsets: [2, 4, 6],
  majorOffset: 8,
  worldsWindowWeek: 31,
  worldsWeek: 32,
  /** Training-efficiency bonus on a week spent without an event ("Training Week"). */
  trainingWeekBonus: 0.25,
  /** Day grid: 7-day weeks starting Monday (dow 1 = Mon .. 7 = Sun). */
  daysPerWeek: 7,
  /**
   * Saturday — the default matchday: unofficial cups, and the day a Major or
   * Worlds opens (lobby + Swiss stage). `CareerEventDef.day` of those events.
   */
  eventDayOfWeek: 6,
  /** v2.0 (R40): Sunday — the regional (direct 8 + Saturday's qualified 8). */
  regionalDayOfWeek: 7,
  /** v2.0 (R40): Sunday — the Major/Worlds playoffs ("Championship Sunday"). */
  playoffsDayOfWeek: 7,
} as const;

/**
 * Club era (R268–R276, docs/club-era/SPEC-ENGINE.md): from 2027 the RLCS Club
 * Championship replaces regionals, Majors, Worlds and Season Points. The
 * season keeps 32 weeks; only the week template changes (classic ≤ 2026,
 * club from `fromSeasonIndex`). Gated by FEATURES.clubEra. Real facts come
 * from the rulebook (PROPOSTA §1); the dates the rulebook does not give (League
 * Opens, league, Finale) are tunable here.
 */
export const CAREER_CLUB = {
  /** The first seasonIndex of the club model (RLCS 2027). */
  fromSeasonIndex: 6,
  /** Day 1 of the first club season: Monday 12/10/2026 (R269, R276). Later club seasons +364 days. */
  firstStartDate: "2026-10-12",
  calendar: {
    /** W1–3 off-season (window 0 open). */
    preseasonWeeks: 3,
    /** W1 day 1: the Worlds recap; day 3: the announcement; W3 Monday: partners and invites revealed. */
    recapDay: 1,
    announceDay: 3,
    invitesWeek: 3,
    /** Kick-Off Opens: the Swiss weekend and the finals weekend per region (real: 5–22/11/2026). */
    kickoffSwissWeek: { NA: 4, SAM: 4, MENA: 4, EU: 5 } as Record<string, number>,
    kickoffFinalsWeek: { NA: 5, SAM: 5, MENA: 5, EU: 6 } as Record<string, number>,
    /** London (real: Wed 9 – Sun 13/12/2026). */
    londonWeek: 9,
    /** Winter window W10–12 (window 1). */
    winterWindow: [10, 12] as readonly [number, number],
    /** Club League Opens, all seven regions: Swiss weekend, then the finals weekend. */
    leagueOpenSwissWeek: 13,
    leagueOpenFinalsWeek: 14,
    /** Club League + Challenger League: one round a week from here (EU/NA 11 rounds, the others 7). */
    leagueFirstWeek: 15,
    /** R273: the in-season window around the league's middle (window 2). */
    midWindow: [20, 21] as readonly [number, number],
    /** Challenger League playoffs (top 4, single elimination). */
    challengerPlayoffsWeek: 26,
    /** The last window before the Finale (window 3). */
    finalWindowWeek: 31,
    /** The Club Finale. */
    finaleWeek: 32,
    /** League / Challenger rounds and Opens play on Saturday; London / Finale open Saturday, finish Sunday. */
    matchdayDow: 6,
    /** The Finale field is announced on this week's Monday (every league is over by then). */
    finaleFieldWeek: 26,
  },
  /** The four Kick-Off Open regions (the best four of 2026). */
  kickoffRegions: ["NA", "EU", "SAM", "MENA"] as readonly string[],
  /**
   * R451 (C1): in a club season an AI side facing the user's side raises its game by `share` × the
   * rating gap past `gap`, at most `max` (Easy: none). A series was decided by the gap (Normal: +2 to
   * +6 won 98 %, +6 or more 100 %), so an elite org won 94 % of its official series and one went 79-1.
   * Only a side well above its opponent feels it; a weak org's series are untouched.
   */
  favouritePressure: {
    normal: { gap: 1.5, share: 0.6, max: 3 },
    hard: { gap: 1, share: 0.7, max: 3.5 },
  } as Record<string, { gap: number; share: number; max: number } | undefined>,
  /** Club League size per region (64 in all). The Challenger League (R270) uses the same sizes. */
  leagueSize: { NA: 12, EU: 12, SAM: 8, MENA: 8, OCE: 8, APAC: 8, SSA: 8 } as Record<string, number>,
  /** Partner (invited club) quota per region — also R271's invite quota for a founded club. */
  partnerQuota: { NA: 5, EU: 7, SAM: 2, MENA: 2, OCE: 2, APAC: 1, SSA: 1 } as Record<string, number>,
  /** Club Finale base slots per region (15) + one for London's winning region. */
  finaleSlots: { NA: 4, EU: 4, SAM: 2, MENA: 2, OCE: 1, APAC: 1, SSA: 1 } as Record<string, number>,
  finaleLondonBonus: 1,
  /** The 20 real partners of 2027 (world org refs, PROPOSTA §1). */
  partners2027: {
    NA: ["nrg-esports", "spacestation-gaming", "gen-g-mobil1-racing", "shopify-rebellion", "fut-esports-na"],
    EU: [
      "gentle-mates-alpine", "team-vitality", "karmine-corp", "ninjas-in-pyjamas", "team-heretics",
      "all-gamers-global", "manchester-city-esports",
    ],
    SAM: ["furia", "faze-clan"],
    MENA: ["team-falcons", "twisted-minds"],
    OCE: ["pwr", "wildcard"],
    APAC: ["wolves-esports"],
    SSA: ["pioneers-ssa"],
  } as Record<string, readonly string[]>,
  /**
   * Stage B (day-1 recap card): the real Worlds 2026 (Fort Worth, 15–20 Sep),
   * the final and both semifinals as [winner, loser, winner's games, loser's games].
   */
  worlds2026: {
    final: ["team-falcons", "spacestation-gaming", 4, 0],
    semis: [
      ["spacestation-gaming", "fut-esports-na", 4, 2],
      ["team-falcons", "karmine-corp", 4, 2],
    ],
  } as { final: readonly [string, string, number, number]; semis: readonly (readonly [string, string, number, number])[] },
  /** The real Kick-Off Open champions (R276: favourites, never scripted). */
  realKickoffChampions: { MENA: "not", NA: "m80", SAM: "pcs-stride", EU: "geekay-esports" } as Record<string, string>,
  /**
   * London 2027, the real BLAST bracket: the eight teams waiting in round 2
   * (bracket order) and the round-1 pairs, pair k feeding waiting team k.
   * A Kick-Off champion slot is named by its region ("@NA").
   */
  london2027: {
    waiting: [
      "team-falcons", "fut-esports-na", "gentle-mates-alpine", "gen-g-mobil1-racing",
      "team-vitality", "shopify-rebellion", "all-gamers-global", "ninjas-in-pyjamas",
    ],
    round1: [
      ["wolves-esports", "pioneers-ssa"], ["spacestation-gaming", "@EU"], ["faze-clan", "@MENA"],
      ["manchester-city-esports", "karmine-corp"], ["nrg-esports", "@SAM"], ["furia", "wildcard"],
      ["pwr", "team-heretics"], ["twisted-minds", "@NA"],
    ],
  } as { waiting: readonly string[]; round1: readonly (readonly [string, string])[] },
  /** Opens: the field size after the abstract open phase, and the user's open phase (Bo5 series vs local sides). */
  openEntrants: 32,
  openGate: { series: 3, lossesOut: 2, bestOf: 5 },
  /** League and Challenger rounds are Bo5; London's early rounds Bo5, these rounds Bo7. */
  leagueBestOf: 5,
  londonBestOf: 5,
  londonBo7Rounds: ["ub_semifinal", "ub_final", "lb_semifinal", "lb_final", "grand_final"] as readonly string[],
  /** Challenger League playoffs: the table's top this many, single elimination, Bo7. */
  challengerPlayoffTeams: 4,
  /**
   * Club Points (rulebook Attachment C: London up to 80, the league up to 25,
   * the Finale up to 120). Per placement; the league's by final table rank.
   */
  clubPoints: {
    london: { champion: 80, runner_up: 64, third: 52, fourth: 44, top6: 36, top8: 28, top12: 20, swiss_exit: 10 } as Record<string, number>,
    league12: [25, 22, 19, 17, 15, 13, 11, 9, 7, 5, 3, 1] as readonly number[],
    league8: [25, 21, 17, 14, 11, 8, 5, 2] as readonly number[],
    finale: { champion: 120, runner_up: 96, top4: 76, top6: 60, top8: 48, swiss_exit: 30 } as Record<string, number>,
  },
  /**
   * Prize money in REAL US dollars (rulebook Attachment D proportions), turned
   * into game money by `realToGame` × the prize money index × the difficulty's
   * prize multiplier. Opens and the Challenger League are the game's own.
   */
  prizes: {
    /** Calibrated so a mid/top club season pays within ±20 % of a classic 2026 season (ENGINE-REPORT). */
    realToGame: 0.55,
    /**
     * R295 (Miguel 02/12: "o importante é manter o jogo balanceado"): every
     * placement prize (London, the Finale, league and Challenger tables, the
     * Opens' finals, the Challenger playoffs) pays this × its rulebook value,
     * and the leaderboard below is the game's own, steeper than Attachment D.
     * With the rulebook tables a top partner earned 0.60× a classic 2026
     * season and a mid partner 1.49× (the leaderboard's flat floor); with
     * these, top 0.95×, upper-mid 1.03×, mid 1.01× (ENGINE-REPORT §3).
     */
    eventLift: 2,
    london: { champion: 39_000, runner_up: 30_000, third: 24_000, fourth: 20_000, top6: 16_000, top8: 13_000, top12: 10_500, swiss_exit: 7_250 } as Record<string, number>,
    finale: { champion: 130_000, runner_up: 80_000, top4: 50_000, top6: 35_000, top8: 25_000, swiss_exit: 10_000 } as Record<string, number>,
    /**
     * The league tables, by final rank. R313: the game's own, steep at the top. The
     * league takes the classic season's nine regionals, where a side that keeps winning
     * earned ~250k; the rulebook's table (6k down to 1.8k) left the season's core
     * unpaid and a strong side earned under half its classic money (ENGINE-REPORT §3).
     */
    league12: [125_000, 95_000, 72_000, 56_000, 44_000, 35_000, 27_000, 22_000, 17_000, 14_000, 11_000, 9_000] as readonly number[],
    league8: [110_000, 80_000, 58_000, 42_000, 31_000, 23_000, 17_000, 12_000] as readonly number[],
    /**
     * The Club Points leaderboard, paid to the org at season end: ranks 1–12,
     * then 13–24 each. R295: the game's own curve (the rulebook pays 150k down
     * to a 50k floor, which made a weak partner's season mostly floor).
     */
    leaderboard: [150_000, 135_000, 125_000, 115_000, 90_000, 60_000, 35_000, 20_000, 19_000, 18_000, 17_500, 17_000] as readonly number[],
    leaderboardRest: 10_000,
    leaderboardPaidRanks: 24,
    /** The game's own: an Open's finals and the Challenger League (table and playoffs). */
    open: { champion: 12_000, runner_up: 7_000, top4: 4_500, top6: 3_000, top8: 2_000 } as Record<string, number>,
    challengerTableShare: 0.25,
    challengerPlayoffs: { champion: 15_000, runner_up: 8_000, top4: 4_000 } as Record<string, number>,
  },
  /**
   * rc.3 (docs/club-era/SPEC-PYRAMID.md §2, R317–R334): the regional pyramid —
   * the Regional Cup and the Regional Series (the game's own competitions),
   * the 8-team league spread and the cash flow. A save inside an rc.2 club
   * season keeps the rc.2 template until its next season turn
   * (`CareerSave.clubPyramidFrom`). Money is REAL dollars like `prizes`
   * (clubMoney: realToGame × the prize index × the difficulty), not lifted.
   */
  pyramid: {
    /**
     * R451 (E4): the Regional Cup and the Regional Series pay this × their tables (R295's lift for
     * the real events left them out). A side without a seat earned 20-80k a season here, so a well-run
     * weak org's income stayed at 0.85-1.0x its wage bill and only sales paid for growth.
     */
    prizeLift: 2,
    /**
     * R451 (P2): a non-partner that finishes its league in the top `retainRankShare` of the table
     * (the top half) keeps its seat next season and skips the League Open, inside the seats left
     * after the partners, the Kick-Off champion and the Challenger champion. A seat had to be won
     * again every season, so a weak org went league, open, open: progress never stayed.
     * 0 = the rulebook (every non-partner back through the Open).
     */
    retainRankShare: 0.5,
    /** §2.1: the 8-team regions' seven League / Challenger rounds; every league ends in W25 (12-team: W15–25). */
    league8Weeks: [15, 17, 18, 20, 22, 23, 25] as readonly number[],
    cup: {
      /** Field per region: 32 in EU and NA, 16 elsewhere. */
      fieldSize: { NA: 32, EU: 32, SAM: 16, MENA: 16, OCE: 16, APAC: 16, SSA: 16 } as Record<string, number>,
      /** The last seats go to the Regional Series points leaders after `circuitAfterStop`. */
      circuitSeats: { NA: 8, EU: 8, SAM: 4, MENA: 4, OCE: 4, APAC: 4, SSA: 4 } as Record<string, number>,
      circuitAfterStop: 2,
      /** The round-1 draw is Monday of this week (a news item); later rounds are drawn the Monday after the round before. */
      drawWeek: 5,
      /**
       * rc.5 (R438, Miguel 07/12: "você joga sabendo qual o chaveamento completo"):
       * a fixed bracket. Round 1 is drawn, then the winner of tie 1 meets the
       * winner of tie 2 and so on, so the whole path is known from the draw.
       * false = rc.3's open draw each round (FA Cup style).
       */
      fixedBracket: true,
      /** Round weeks per field size (the last is the final). */
      roundWeeks: { 32: [6, 10, 13, 18, 28], 16: [6, 13, 18, 28] } as Record<number, readonly number[]>,
      /** Ties on Wednesday (Bo5, the league matchday's `leagueBestOf`); the final is a Saturday showpiece, Bo7. */
      dow: 3,
      finalDow: 6,
      finalBestOf: 7,
      /**
       * Prize per tie won, keyed by the teams left in that round (2 = the final:
       * the champion's prize). Paid at once; AI orgs record none (R286).
       * R334: tuned by the income probe (partners 0.95–1.10× classic); the final
       * (W28, after the W1–W25 cash window) took most of the cut.
       */
      prizes: { 32: 2_000, 16: 3_000, 8: 4_500, 4: 6_500, 2: 12_000 } as Record<number, number>,
    },
    series: {
      /** The ten Sunday stops (stop n = index + 1) and the Finals (W29, the points top 8). */
      stopWeeks: [2, 3, 7, 8, 10, 16, 19, 22, 24, 27] as readonly number[],
      finalsWeek: 29,
      dow: 7,
      fieldSize: 16,
      finalsSize: 8,
      /** Stops partners are invited to (as seeds: prize and form, no points, no seat). */
      partnerStops: [1, 2, 3, 4, 10] as readonly number[],
      /** An AI partner takes an invitation with this chance (seeded per partner and stop). */
      aiPartnerAccept: 0.5,
      /** The user's entry or invitation can change until this weekday of the stop's week (5 = Friday). */
      choiceDeadlineDow: 5,
      /**
       * R480: the first stop of a career that takes a club over is an 8-team
       * knockout (three series at most) instead of the 16-team weekend, which
       * took 7 to 9 series whatever the club. One of each pair of the stop's
       * field, by strength, so it is as strong as the 16 were on average.
       */
      opening: { stop: 1, fieldSize: 8 },
      /** Points per stop placement (non-partners only), the region's table. */
      points: { champion: 20, runner_up: 16, third: 13, fourth: 11, top6: 8, top8: 6, swiss_exit: 2 } as Record<string, number>,
      /** League / Challenger clubs are not eligible in these weeks (their season is the table). */
      leagueBusy: [15, 25] as readonly [number, number],
      /** The W12 cut: the top this many (not already seated) skip the League Opens' open phase (R280). */
      opensSeedWeek: 12,
      opensSeeds: 4,
      /** Prize per stop placement and at the Finals. */
      stopPrizes: { champion: 6_000, runner_up: 3_500, third: 2_500, fourth: 2_000, top6: 1_400, top8: 1_000, swiss_exit: 500 } as Record<string, number>,
      finalsPrizes: { champion: 20_000, runner_up: 11_000, top4: 7_000, top6: 4_500, top8: 3_000 } as Record<string, number>,
      /** Reputation: a stop's result pays at most this many awards a split (like t3RepCapPerSplit). */
      repCapPerSplit: 1,
    },
    /**
     * §2.4: League and Challenger tables pay `feeShare` of their prize pool
     * per series during the season (a win = `winUnits`, a loss = `lossUnits`);
     * the end-of-table prize pays the rest. Fees + end prizes = the table's prizes.
     * R350 (integration): 0.50, not the spec's 0.35 — at 0.35 a title contender's
     * lowest W1–W25 balance stayed ~0.9× its classic 2026 one (the end prize
     * lands in W25); the season total is unchanged, only its timing moves.
     */
    fees: { feeShare: 0.5, winUnits: 2, lossUnits: 1 },
    /** §2.4: a partner's leaderboard floor (prizes.leaderboardRest) advanced in installments from W1, every `everyWeeks`. */
    partnerShare: { installments: 8, everyWeeks: 4, firstWeek: 1 },
  },
} as const;

/** Placement → Season Points (regionals; Majors pay ×2; Worlds pays none). */
export const CAREER_POINTS = {
  regional: {
    champion: 400, runner_up: 320, third: 260, fourth: 210,
    top4: 210, top6: 160, top8: 120, swiss_exit: 60,
  } as Record<string, number>,
  majorMultiplier: 2,
} as const;

/** Major/Worlds slots per region (sums to 16 — the engine field size). */
export const CAREER_SLOTS = {
  major: { NA: 4, EU: 4, SAM: 2, MENA: 2, OCE: 2, APAC: 1, SSA: 1 } as Record<string, number>,
  worlds: { NA: 4, EU: 4, SAM: 2, MENA: 2, OCE: 2, APAC: 1, SSA: 1 } as Record<string, number>,
} as const;

/**
 * Prize tables (in-game USD, "close to real, simplified"). 16-team events pay
 * every placement; 9-16th flat. 8-team single-elim uses the `single8` shape.
 */
/**
 * v2.0 REGIONAL QUALIFIER (R30, re-timed by R40): every regional week opens
 * with a 16-team Swiss on SATURDAY for everyone outside the split's direct
 * top 8 — the eight non-direct orgs, the user when not direct, and local
 * amateur sides (R23) filling the rest. It is a Swiss stage ONLY (no
 * playoffs, no champion): the eight that reach 3 wins qualify and join the
 * direct 8 at Sunday's regional.
 */
export const CAREER_QUALIFIER = {
  directSlots: 8,
  advanceSlots: 8,
  /** v2.0 (R40): the qualifier's matchday — Saturday of the regional week (the regional is Sunday). */
  dayOfWeek: 6,
} as const;

/**
 * v2.0 WEEKLY INSERTS (R33): a mid-week decision card (Tue–Thu) with two
 * clear options — the rhythm breaker between tournaments.
 */
export const CAREER_INSERTS = {
  /** rc.2: ~1.5 inserts per split (10–11 weeks), not one every third week. */
  chancePerWeek: 0.14,
  /** Weekdays an insert can land on (1 = Monday). */
  days: [2, 3, 4] as const,
  /** Ids seen in the last N inserts are not re-rolled. */
  recentWindow: 4,
} as const;

export const CAREER_PRIZES = {
  /**
   * rc.43 (R115, Miguel 10/11: "the champion earns most, every place earns in
   * proportion"): qualifier 6,000 -> 8,000 and regional 40,000 -> 50,000, the
   * tables unchanged, so a regional placement is +25 % ($14k ... $625 at a
   * season-one regional). Mid-career sits 5th-16th in its region, where a
   * regional paid $500-2,600 against a $17-30k split payroll. Major and
   * Worlds stay. +50 % measured no better on NA/EU/SAM and doubled the
   * season-five cash of the easy regions.
   */
  pools: { t3: 2_000, t2: 10_000, qualifier: 8_000, regional: 50_000, major: 150_000, worlds: 600_000 },
  /** Seasonal prize budgets and payouts use readable steps, independent of wage rounding. */
  poolQuantum: { t3: 250, t2: 1_000, qualifier: 400, regional: 5_000, major: 10_000, worlds: 50_000 },
  payoutQuantum: { t3: 50, t2: 100, qualifier: 50, regional: 100, major: 500, worlds: 1_000 },
  /**
   * v0.3: pools grow ×this^seasonIndex (esports money arrives as the scene
   * matures) — the income-side counterweight to salary inflation 1.08^N.
   * Read only in CAREER_ECONOMY.indexMode "rc31" (M1 puts prizes on the one
   * season index).
   */
  growthPerSeason: 1.12,
  /**
   * PROVISIONAL (30/10) — ECONOMY-CONTRACT §6 decision 6, option B (M5):
   * tables that pay exactly the pool. "contract": Swiss-16 28 / 18 / 12 / 9 /
   * 6.5 each 5–6th / 5 each 7–8th / 1.25 each 9–16th and single-elimination
   * 40 / 20 / 10 each 3–4th / 5 each 5–8th — both 100 %, round season-0
   * values ($11.2k … $500 at a regional). The qualifier's swissOnlyPct and
   * every pool are unchanged; lobbies keep showing the paid total (R44).
   * "rc31" restores rc.31's tables (swiss16PctRc31 paid 102 %).
   */
  tables: "contract" as "contract" | "rc31",
  /** Percent per placement for swiss16 events (champion → swiss_exit-flat ×8). */
  swiss16Pct: {
    champion: 28, runner_up: 18, third: 12, fourth: 9,
    top6: 6.5, top8: 5, swiss_exit: 1.25,
  } as Record<string, number>,
  single8Pct: { champion: 40, runner_up: 20, top4: 10, top8: 5 } as Record<string, number>,
  /** rc.31's tables, read when `tables` is "rc31". */
  swiss16PctRc31: {
    champion: 30, runner_up: 20, third: 13, fourth: 10,
    top6: 6.5, top8: 4, swiss_exit: 1,
  } as Record<string, number>,
  single8PctRc31: { champion: 40, runner_up: 22, top4: 11, top8: 4 } as Record<string, number>,
  /**
   * PROVISIONAL (30/10) — ECONOMY-CONTRACT §6 decision 5, option B (M6 lever
   * 2): the players' share of a podium prize — 1st to 4th of a regional, a
   * Major or Worlds (never a qualifier or an unofficial cup) — booked as its
   * own ledger line ("playerShare") right after the prize; the Backer's
   * garnish reads the org's part. rc.31: no share (`enabled: false`).
   */
  playerShare: { enabled: true, regional: 0.2, major: 0.35, worlds: 0.5 },
  /**
   * v2.0 (R40): Swiss-only events (the regional qualifier) pay flat by
   * outcome. rc.29 (CAR-08): the 8 qualified 10% each, the 8 eliminated 2.5%
   * each — exactly the advertised pool at season 0 ($600 / $150 of $6k; the
   * 9% / 3% split paid $5.2k after the $50 rounding). Lobbies show the real
   * paid total (economy.prizePoolPaidFor). Provisional: ECO-01 recalibrates.
   */
  swissOnlyPct: { qualified: 10, eliminated: 2.5 },
} as const;

/** Unofficial tournaments (t3 Community Cup · t2 Invitational; t1 LAN = v1.1). */
/**
 * v2.0.34 (player survey, 18/11: "Kimchi II", "always Noun Nouns"): the name
 * bank a NEW career reads (world.nameBankVersion 4). Every change maps a name
 * one-to-one in place, so no bank slice shifts. Older careers keep version 3.
 */
export const CAREER_NAMES = {
  /** The version a new world is created with. */
  bankVersion: 4,
  /**
   * The share of a region's approved org names (two words, "Waffle Mafia")
   * shown in another real-scene shape, from the first word: "Team Waffle",
   * "Waffle Gaming", "Waffle Esports", "Waffle". Seeded per career; a shape
   * that would repeat a name keeps the approved one.
   */
  orgShapes: { team: 0.12, gaming: 0.12, esports: 0.12, single: 0.08 },
  /** Approved names that already read like a real org keep their shape. */
  orgShapeKeepWords: ["Gaming", "Esports", "Club", "Racing", "United", "Team", "FC"],
} as const;

/** v2.0.34: the one-off HQ card about several careers and the account copy (lib/careerSavesNotice). */
export const CAREER_SAVES_NOTICE = {
  /** A season-0 career shows it from this calendar day (week 4): the opening weeks keep the tour alone. */
  minDay: 22,
} as const;

export const CAREER_UNOFFICIAL = {
  smallTeamChance: 0.16,
  smallTeamSizes: [1, 2] as const,
  t3RatingBand: 4,
  /** t3 offers stop above this team rating ("outgrown the community circuit"). */
  t3RatingCeiling: 85,
  t3MaxEntriesPerSplit: 2,
  t3RepCapPerSplit: 1,
  /**
   * v2.0 (R23): a Community Cup fields at most this many orgs rated ABOVE the
   * user team (closest-first); the rest are the closest weaker orgs. Early
   * cups stop being a wall of stronger locals.
   */
  t3MaxStrongerTeams: 2,
  /**
   * v2.0 (R23) local amateur scene: when the region has fewer weaker orgs
   * than the cup needs (every season-0 org out-rates a starter roster), the
   * remaining slots are procedurally generated local teams rated within
   * `localSceneBand` of the user team — the "garage scene" a new org actually
   * plays against. `localScenePool` teams exist per region per season.
   */
  // rc.36.3: the local circuit is competition, rather than seven near-free wins.
  // Frozen at W4 as before; development can overtake it within the season.
  localSceneBand: [-1, 4] as const,
  /** Local clubs develop from their original level, rather than matching every roster upgrade. null = full annual rebase. */
  localSceneGrowthPerSeason: 1.5 as number | null,
  localScenePool: 8,
  t2RepGate: 30,
  t2OfferChance: 0.6,
  /** Auto-enter only fields whose median is within ± this of the user rating. */
  autoEnterBand: 3,
} as const;

/** Roster Stability (the 2/3 rule, tiered): counted on FIELDED new faces per split. */
export const CAREER_STABILITY = {
  freeNewFaces: 1,
  secondFacePenaltyPct: 25,
  thirdFacePenaltyPct: 60,
  preseasonExempt: true,
} as const;

/**
 * Career chemistry (v0.1 adjustment): chemistry is EARNED over time together,
 * not granted. A brand-new squad starts near the floor (heritage only); a core
 * kept 2+ splits together climbs to High. Per pair: connection (time together)
 * + heritage (country/region). Swapping a starter drops it (the new pair has 0
 * tenure). Replaces the leaky "same career org" chemistry for the user team.
 */
export const CAREER_CHEMISTRY = {
  connPerSplitTogether: 2.0,
  connMaxPerPair: 4.0,
  herCountry: 2.5,
  herRegion: 1.5,
  /** Per-pair denominator (≤ conn cap + country makes Perfect reachable). */
  maxRawPerPair: 6.0,
  /**
   * v0.2 swap softening: a newcomer's pairs inherit partial tenure from the
   * incumbent core (an established structure absorbs one new face). Pair
   * tenure = max(actual, incumbent-avg-tenure × this). Swapping a starter now
   * dents chemistry (~85% → ~60%) instead of halving it.
   */
  newcomerGraceFactor: 0.35,
  /**
   * rc.39 F6 (R102, Miguel 09/11: "chemistry grows with time AND official
   * matches together up to 100 %; nationality only sets a newcomer's base").
   * Until rc.38 a pair's connection stopped at connMaxPerPair, so a trio from
   * three regions sat at 67 % for ever and only shared heritage reached
   * Perfect. Past the fast phase (connMaxPerPair, two splits) each further
   * split-unit together adds `bondPerSplitTogether`, until heritage +
   * connection fills the pair (maxRawPerPair): heritage is where a pair
   * starts, time is where it ends. 0 = rc.38 (no late phase, no pair cap).
   * Time together runs about five split-units a season (scrims and packages
   * count). Measured on Normal against the battery (seed 17019, 147 careers
   * an arm; staging: Worlds titles 22 %, the youth path 76 %, buying 0 %):
   * no late phase 17 % / 52 % / 5 %; 0.10 21 % / 62 % / 7 %; 0.15 25 % / 74 %
   * / 10 % (the youth path keeps a mixed trio for years, so it gains most).
   * 0.10 ships: the package's overall difficulty back at staging's with the
   * youth path still cut. A no-heritage trio is Perfect about four seasons
   * in, a same-region trio within its first.
   */
  // rc.43 (R116, Miguel 10/11: "100 % in about two seasons"): 0.10 -> 0.20, a no-heritage trio Perfect a little past two seasons.
  bondPerSplitTogether: 0.2,
  /**
   * ...and every official series (qualifier, regional, Major, Worlds) the
   * fielded players play adds this to their time together (splitsTogether),
   * beside the split boundary's +1: a team that plays deep bonds sooner.
   * 0 = rc.38 (events add nothing).
   */
  officialSeriesCredit: 0.02,
} as const;

/**
 * Scrims (v0.2 day clock): optional weekday blocks between events. A scrim
 * simulates one Bo5 vs a nearby-strength org from the user's region — small
 * chemistry credit + light match XP. No money, no points; capped per week.
 */
export const CAREER_SCRIM = {
  weekdays: [2, 3] as readonly number[],
  maxPerWeek: 2,
  /** Automatic picks prefer new weekly opponents; a rematch remains possible. */
  weeklyRematchChance: 0.15,
  /** splitsTogether credit per scrim (chemistry accrual convention). */
  chemistryCredit: 0.05,
  /** Match-XP weeks granted, before the field-quality ramp of the opponent. */
  xpWeeks: 0.5,
  /** Opponent pick: closest orgs by rating within this band, seeded. */
  ratingBand: 6,
  /** v0.3 scheduling: opponent shortlist size on the Training screen. */
  shortlistSize: 6,
  /** How many days ahead a scrim can be booked (within the season). */
  scheduleHorizonDays: 14,
  /**
   * rc.34 (DEV-03 T3): a package's scrims — practice, never official points,
   * prizes, reputation or win achievements. Three levels by the opponent's
   * rating gap to the squad (picked from the region's orgs, nearest to the
   * level's band first): XP in training-week equivalents per scrim × the
   * opponent's field quality, chemistry credit (splitsTogether), wear points,
   * and the easy scrim's "confidence" (decision 4-A: the consistency offset).
   * Contract candidates, each ±50 %: easy 0.25 / 0.03 / −1 / +0.1, even
   * 0.40 / 0.06 / 0, hard 0.60 / 0.03 / +2.
   * rc.36 (front T2, Miguel: "Heavy and Hard raise the wear risk again,
   * modestly"): hard 2 → 0.5 wear a scrim and easy −1 → −0.25, so each of
   * Heavy (+1 wear a week) and Hard scrims adds about +2 points of absence
   * risk to a 28-day cycle, both together reach the +4 cap, and easy scrims
   * no longer cancel a Heavy load (rc.35: Hard alone hit the cap, Heavy +
   * Easy read no risk at all).
   */
  levels: {
    easy: { gap: [-8, -3] as const, xpWeeks: 0.25, chemistry: 0.03, wear: -0.25, consistency: 0.1 },
    even: { gap: [-3, 3] as const, xpWeeks: 0.4, chemistry: 0.06, wear: 0, consistency: 0 },
    hard: { gap: [3, 8] as const, xpWeeks: 0.6, chemistry: 0.03, wear: 0.5, consistency: 0 },
  },
  /**
   * rc.34 (T3): a package's scrims a week (0..maxPerWeek) and their weekdays
   * (2 = Tue, 3 = Wed — never a matchday); the k-th scrim of a week
   * pays weekShare[k] of its XP and chemistry (contract: 100 / 60 / 30 %).
   */
  package: {
    maxPerWeek: 2,
    days: { 1: [2], 2: [2, 3] } as Record<number, readonly number[]>,
    weekShare: [1, 0.6, 0.3] as readonly number[],
  },
} as const;

/**
 * rc.33 (ECO-11, ROAD-TO-WORLDS-DECISIONS — the wage talk): ONE model for a
 * signing and a renewal, two levers — the weekly wage and the prize share
 * (ECO-10, CAREER_PRIZE_SHARE) — with the contract length repricing the ask
 * as before. The player signs any offer worth at least his flexibility × his
 * ask (`contract.negotiationAnswerFor`): the zone is shown, the answer is
 * deterministic (seeded per player and window, so a reload changes nothing),
 * and below the zone his counter is the nearest deal he signs — it only ever
 * moves toward agreement. Replaces v0.3's hidden reserve (0.88–1), the +4 %
 * hardening per refusal and the 0.85 stepper floor: the stepper offered 0 %
 * deals, the odds shown ignored what a refusal had revealed, and a $50
 * per-split step often left the weekly wage shown unchanged.
 */
export const CAREER_NEGOTIATION = {
  /**
   * ECO-11 (rc.33): the lowest share of his ask (in wage value) a player ever
   * signs for; his own flexibility is a seeded draw in [flexFloor, 1], fixed
   * per window and shown as the zone. 0.94: a 3 % saving on average, 6 % at
   * best (rc.32's hidden reserve ran 0.88–1, but a refusal hardened it).
   */
  flexFloor: 0.94,
  /**
   * ECO-11 (rc.33): one press of the wage stepper moves this share of his
   * weekly ask, rounded to the weekly quantum and never under it ($10), so
   * every press moves the wage shown.
   */
  wageStepPct: 0.02,
  /**
   * rc.34 (front I; Miguel 31/10: "sometimes you just can't move anything"):
   * the zone where he signs is always at least this many wage-stepper
   * presses wide (`contract.negotiationAnswerFor`), never under the least a
   * contract pays. rc.33's zone was only (1 − flex) × his ask, its floor
   * rounded up to the $10 weekly grid: every ask under ~$170 a week, and any
   * ask under $1,000 a week with a flexibility of 0.99 or more, collapsed to
   * his ask — 85 % of the founders' renewals and 63 % of the rookies on the
   * market could not move the wage at all. 1: a firm player still gives one
   * press (2 % of his ask, or $10); the average saving moves from 3 % to
   * 3.3 %. 0 restores rc.33's zone.
   */
  minZoneSteps: 1,
  /**
   * rc.35 (front N, Miguel on rc.34: "I can offer below his zone, he is just
   * less likely to accept"): under the zone's floor his odds fall smoothly
   * (smoothstep) from 100 % at the floor to 0 % this share of his weekly ask
   * further down. Whether he signs is a seeded roll per player and window
   * (`contract.negotiationRollFor`): he signs when his odds beat it, so a
   * reload changes nothing and more money never turns a yes into a no.
   */
  oddsFallPct: 0.25,
  /**
   * rc.35 (front N): each season of contract past the first lowers what he
   * needs (the zone's floor) by this share of his weekly ask — a longer deal
   * is security, so he takes less wage, bonus and share for it.
   */
  lengthReliefPerSeason: 0.03,
  /**
   * rc.35 (front N): the signing bonus (luvas) is a lever. Each $1 of bonus
   * over his ask is worth bonusWeight / (contract weeks) a week of wage to
   * him (cash up front is worth more than the same money spread), each $1
   * under it costs the same. The slider runs from 0 to bonusMaxMult × the
   * standard bonus (`economy.signingBonusFor`) in bonusSteps steps.
   */
  bonusWeight: 1.25,
  bonusMaxMult: 2,
  bonusSteps: 8,
  /**
   * rc.36 (front S2, Miguel on rc.35: "he answers only after you send the
   * offer, and a refusal raises his requirements"; his question rc.35-(e),
   * "count attempts?"): each offer he turns down in a window raises what he
   * needs for sure (the zone's floor, in the offer's whole worth — wage,
   * share and bonus) by this share of his weekly ask, counted at most
   * `refusalsCounted` times, never above his ask (paying it always signs).
   * The count lives in the save per player and window (`negotiationTries`),
   * so a reload cannot reset it; the window's close and the rollover clear
   * it. 0.03 × 3: three refusals cost up to 9 % of his ask, about what his
   * flexibility and a longer deal take off (the zone is 2–12 % wide). His
   * roll stays fixed per window, so the same offer is never answered twice
   * differently. 0 restores rc.35 (nothing hardens).
   */
  refusalRaisePct: 0.03,
  refusalsCounted: 3,
  /**
   * rc.36 (front S2, settling rc.35-(d)): the empty seat's waiver (RTW-05,
   * `careerFlow.emptySeatPriceFor`) covers a signing no dearer than the
   * cheapest free agent the org may sign. true (rc.35, kept): its up-front
   * cost counts the signing bonus OFFERED — a bonus over that seat's price
   * is the org's own money, so a broke org offering it loses the waiver
   * (the sheet names the most the waiver pays). false: the waiver reads the
   * bonus he asks, so a broke org could pay any bonus into the overdraft.
   */
  emptySeatCountsOfferedBonus: true,
} as const;

/**
 * rc.33 (ECO-10): the share of a podium prize each contract lets its player
 * keep — asked by the player, shown and negotiable in the offer, the renewal
 * and the contract, booked out of a regional / Major / Worlds top-four prize
 * for each player who played the event (`contract.prizeShareOfPodium`).
 * Replaces M6's fixed team share (20 / 35 / 50 % by tier, rc.32). The master
 * switch stays `CAREER_PRIZES.playerShare.enabled` (false = rc.31, no share
 * at all), and its tier rates are now only the default of a contract signed
 * before rc.33 (÷ `legacySeats`). A star asks a bigger share, so the share
 * stays a snowball brake (contract e2: a dominant season's kept prizes ÷ a
 * three-85 squad's wages ≤ 1.5). rc.34 (front I; Miguel 31/10: "starting
 * players and lower-overall players shouldn't get any percentage"): only a
 * player above `shareThresholdOverall` asks a share, and the founders'
 * founding deals carry none (`squadFromOffer`); a deal already signed keeps
 * its share.
 */
export const CAREER_PRIZE_SHARE = {
  /**
   * rc.34 (front I, Miguel 31/10): at or under this overall a player asks no
   * prize share (0 %, and the talk hides the share lever); above it the ask
   * starts from 0 and grows `askPerPoint` a point, so the first player who
   * asks one is an 80 — a gold card. Measured at season 0: every founder
   * (65–74), every free agent (the best is a 79, in EU) and most of the
   * orgs' starters in MENA / APAC / SSA (81–96 %) ask none; 87 % of EU's and
   * 75 % of NA's ask one. rc.33 had no threshold (a 70 asked 3 %, a 75 6 %).
   */
  shareThresholdOverall: 79,
  /**
   * ECO-10 (rc.33): share points per overall point. rc.34 (front I): from 0
   * at the threshold, 1.2 a point — an 80 asks 1 %, an 85 7 %, a 90 13 %
   * (rc.33's figure for a 90) and a 94 or more the cap. The e2 guard holds
   * at the lowest share the talk allows an 85 (7 − maxBelowAsk = 4 %): a
   * dominant season keeps 1.38 × three 85s' wages (rc.33: 1.19 at 8 %; 1.0 a
   * point would leave 1.42, 0.5 — rc.33's slope — 1.52, over the guard).
   */
  askPerPoint: 1.2,
  /** ECO-10 (rc.33): at this age or younger a player asks `youngDiscount` points less (a prospect sells his upside on the wage). */
  youngAge: 18,
  /** ECO-10 (rc.33): see youngAge. */
  youngDiscount: 1,
  /**
   * ECO-10 (rc.33): no contract keeps less than this share of a podium prize
   * (percent). rc.34 (front I): 0 — a player under the threshold asks none,
   * and the talk can take one who asks a little down to none (rc.33: 2).
   */
  minPct: 0,
  /** ECO-10 (rc.33): no contract keeps more than this share (percent). */
  maxPct: 18,
  /** ECO-10 (rc.33): the talk can raise the share this many points over his ask… */
  maxAboveAsk: 4,
  /** ECO-10 (rc.33): …and lower it this many points under it (the bound that keeps e2 ≤ 1.5 for a dominant squad). */
  maxBelowAsk: 3,
  /**
   * ECO-10 (rc.33): the exchange rate between the two levers — each share
   * point over his ask lowers the wage he signs for by this share of his
   * asking wage, each point under it raises it (−8 % … +6 % at the bounds).
   * About neutral for a contender's podium money, so the choice is a bet on
   * the team's results. rc.33 review: priced in weekly money — this share of
   * his WEEKLY ask, whole weekly quanta, never under one
   * (`contract.sharePointWeeklyFor`), so every press moves the wage shown.
   */
  wagePerPoint: 0.02,
  /**
   * ECO-10 (rc.33): a contract signed before rc.33 carries no share; it keeps
   * the rc.32 rule — CAREER_PRIZES.playerShare by tier ÷ this many seats for
   * each player who played, so three old deals pay exactly the old team share.
   */
  legacySeats: 3,
} as const;

/**
 * v2.2 Pro, the player career (docs/PRO-SPEC.md §4, R150). Slice 1: creation
 * and training growth. Every number is a starting point for the slice 7
 * battery; the calibration targets are in PRO-SPEC §4.1 (peak overall 96-99
 * for a top talent run well, 90-93 for a median one, 82-86 run carelessly).
 */
export const CAREER_PRO = {
  /** Save slots of the Pro store (beside the manager's three). */
  slots: 3,
  /** The ages a career may start at (the RLCS minimum is 13 since 2024). */
  startAges: [13, 14] as const,
  /** Overall at creation (the mean of the six attributes) by start age. */
  startOverall: { 13: 50, 14: 54 } as Record<number, number>,
  /** Seeded noise per attribute at creation, ± this. */
  startJitter: 1.5,
  /**
   * The style (archetype) shapes the start: +bonus on its two attributes,
   * −penalty on the other four (2 × 4 − 4 × 2 = 0, so the overall holds).
   * "allround" has no lean.
   */
  styleBonus: 4,
  stylePenalty: 2,
  styleAttrs: {
    mechanical: ["mechanics", "offense"],
    anchor: ["defense", "consistency"],
    playmaker: ["offense", "experience"],
    icecold: ["clutch", "consistency"],
    veteranmind: ["experience", "defense"],
    allround: [],
  } as Record<string, readonly StatKey[]>,
  /** Attribute bounds: 99 is the one ceiling of every Pro (no fixed potential). */
  attrMax: 99,
  attrMin: 30,
  /** The hidden talent (×XP): the mean of two seeded uniforms over this range. */
  talentRange: [0.78, 1.25] as const,
  /** The age of the peak (whole years, seeded), then the decline (slice 6). */
  peakAgeRange: [20, 24] as const,
  declineRateWeights: { slow: 0.3, normal: 0.5, fast: 0.2 } as Record<string, number>,
  growth: {
    /**
     * Attribute points one focused training block adds at gap factor 1, age
     * ≤ 17, talent 1, no coach, full energy. A week has three blocks.
     */
    perBlock: 0.5,
    /** "Balanced" spreads a block over the six attributes at this total. */
    balancedShare: 0.9,
    /** Age multiplier: the first band whose maxAge ≥ age; past the bands, `beforePeak` until the peak age, `afterPeak` after it. */
    ageBands: [
      { maxAge: 17, mult: 1 },
      { maxAge: 19, mult: 0.3 },
      { maxAge: 21, mult: 0.1 },
    ],
    beforePeak: 0.05,
    // PROSPINE battery (real flow): 0.03 → 0.01. Seventy series a season at the top tiers kept a high talent growing to 27-28; now the decline wins after the seed's peak.
    afterPeak: 0.01,
    /** Distance to the ceiling: ((attrMax − attr) / gapRef) ^ gapExponent, never under gapFloor (99 stays reachable). */
    gapRef: 49,
    gapExponent: 0.92,
    gapFloor: 0.03,
    /** A coach of overall ≥ coachFull adds coachMax (linear from coachZero). Amateur sides have none. */
    coachZero: 60,
    coachFull: 95,
    coachMax: 0.2,
    /** Training tired: full rate from energyFull up; linear down to energyFloorMult at 0. */
    energyFull: 50,
    energyFloorMult: 0.6,
    /** The least a positive gain is worth (attributes keep two decimals). */
    minGain: 0.01,
  },
  /** Starting values of the meters the week (slice 2) moves. */
  startEnergy: 100,
  startMmr: 1000,
  /** Explained overall changes kept on the save (ring buffer). */
  growthLogCap: 40,
  nameMin: 2,
  nameMax: 16,
} as const;

/**
 * v2.2 Pro spine (PROSPINE, slice 3): the Pro in the calendar before an org.
 * Starting points for the slice 7 battery; each comment says what it moves.
 */
export const CAREER_PRO_TEAM = {
  /**
   * A Pro without a side hears from an amateur side once ranked opens the
   * cups (Grand Champion, CAREER_PRO_RANKED.cupsRankId) or, for one who skips
   * ranked, once his overall reaches this.
   */
  inviteOverall: 50.8, // QA (rc.2 hand play): 54 → 50.8, the first invite in weeks 6-10 of season 1 for a Pro who trains
  /**
   * Battery (R-PROSPINE-10): a Pro still without a side after this many weeks of
   * career hears from one anyway (a local team short of a player). Without
   * it a careless Pro (no training, no rest) never reached a team at all.
   */
  inviteAfterWeeks: 20, // inside season 1 for a careless Pro too
  /**
   * QA (rc.2): the local scene a Pro's region meets is centred on its own
   * level. The manager's localSceneBand is [-1, +4] around the frozen anchor
   * (a new org meets a slightly stronger garage scene: a side won ~33% of its
   * first-season cups); the Pro's world lowers its anchor by this once a
   * season (target 35-50%). Manager careers are untouched.
   */
  localAnchorEdge: 1.5,
  /** No amateur invite before this week of the first season (the ranked prologue). */
  firstInviteWeek: 6, // QA: 3 → 6 (a few weeks of ranked first)
  /** The teammates' level when a side calls: the Pro's overall plus this (slightly under him: he is the side's best). */
  teammateOffset: -1,
  /** ± seeded spread of each teammate around that level. */
  teammateSpread: 1.5,
  /** Teammates' headroom (their potential = level + this); their growth is the host squad's training. */
  teammateHeadroom: 5,
  /** A better side calls when the Pro's overall is this far above his side's level. */
  betterSideGap: 3,
  /** Weeks between two calls from amateur sides (a declined call does not repeat every Monday). */
  inviteEveryWeeks: 4,
  /** Days an amateur invite stays open (QA: at least two weeks). */
  inviteDays: 14,
  /** Continue stops this many days before an open offer expires (once per offer). */
  expiryWarnDays: 2,
  /**
   * His own match rating = the box score's rating + (his overall − the side's
   * average) × this, within ± ratingEdgeCap. An 80 on a 90 side reads about
   * one point under his mates (carried, visible); a star on a weak side stands out.
   */
  ratingEdgePerPoint: 0.12,
  ratingEdgeCap: 1.5,
  /** Battery (R-PROSPINE-11): a season's series teach at full rate up to this many, then at full / n (proFlow.matchXpScaleAt). */
  matchXpFullSeries: 25,
  /** ... times talent to this power above 1 (1.2 → ×1.44; below 1 it is linear, 0.82 → ×0.82): without it a busy season flattened the talent profiles to 2 points apart (3 put the low talent at 82). */
  matchXpTalentExp: 2,
  /** Series kept in the match log (offers and the lineup read the recent ones). */
  matchLogCap: 30,
  /** The "recent form" window (series). */
  formWindow: 8,
  /** Inbox length. */
  newsCap: 60,
  /** The host's balance never falls under this (the hidden manager never goes broke; nothing in the world reads it). */
  hostFloor: 50_000_000,
} as const;

/**
 * v2.2 Pro spine (PROSPINE, slice 4): orgs, contracts, the starting spot.
 * Starting points for the slice 7 battery (target: first org at 15-16 on
 * Normal for a sensibly trained Pro).
 */
export const CAREER_PRO_ORG = {
  /** No org offer before this age; at minAge+1 (15) and up, the full chance. `youngChance` scales it at minAge. */
  minAge: 14,
  youngChance: 0.12,
  /**
   * The Pro's market value = overall + formWeight × (recent average − 6) +
   * fameWeight × log10(1 + fans) + youthWeight × max(0, 20 − age).
   */
  formWeight: 1.5,
  fameWeight: 0.6,
  youthWeight: 0.4,
  /** An org calls when his value reaches its weakest starter's overall minus this (rotation) ... */
  rotationMargin: 6,
  /** ... and promises a start when it reaches the weakest starter minus this. */
  starterMargin: 1,
  /** A top-half org of the region promises a start only when his value beats its weakest starter by this (R-PROSPINE-7). */
  topStarterMargin: 2,
  /** Up to this age, a Pro good enough for a bottom-half org's weakest starter is offered at least one start in a window. */
  youthStarterAge: 16,
  /** Per interested org, per window: the base chance, + perPoint per point of value over its bar, capped at maxChance. Easy ×1.2, Hard ×0.8. */
  baseChance: 0.35,
  perPoint: 0.06,
  maxChance: 0.85,
  difficultyChance: { easy: 1.2, normal: 1, hard: 0.8 } as Record<string, number>,
  /** Offers per window at most. */
  maxOffers: 3,
  /** Salary per split = salaryBase + salaryPerValue × (value − 60) + salaryPerPrestige × prestige (whole hundreds). */
  salaryBase: 2_000,
  salaryPerValue: 450,
  salaryPerPrestige: 1_500,
  /** Splits per season (the salary is paid weekly: per split ÷ weeksPerSplit). */
  weeksPerSplit: 10,
  /** The counter-offer: +raise on the salary; the shown risk = counterRisk + counterRiskPerPrestige × prestige (a big org walks away more easily). */
  counterRaise: 0.2,
  counterRisk: 0.25,
  counterRiskPerPrestige: 0.08,
  /** Coach trust (0-100): at signing (a promised start adds trustPromised). */
  trustStart: 50,
  trustPromised: 10,
  /** Per series: a rating ≥ goodRating adds trustGood, ≤ badRating takes trustBad. */
  goodRating: 7.5,
  badRating: 5,
  trustGood: 3,
  trustBad: 2,
  /**
   * Rotation ("the bench plays a little"): on a Monday on the bench, when his
   * lineup score is within rotationGap of the weakest starter, the coach
   * starts him for the week with this seeded chance (swapped back the next
   * Monday unless the split's lineup keeps him).
   */
  rotationGap: 6,
  rotationShare: 0.4,
  /**
   * QA round: a rotation player on the seat starts one event in this many
   * (the offer and the Team tab say it), and the coach reviews the role after
   * reviewAfter series he played: an average of promoteRating or better makes
   * him a starter.
   */
  rotationEvery: 3,
  /**
   * Battery (R-PROSPINE-12): the fight for a spot by difficulty (Hard is a harder
   * fight, never a weaker player): the promise of a start needs his value this
   * close to the weakest starter, and a rotation player starts one event in this many.
   */
  byDifficulty: {
    easy: { starterMargin: 0, rotationEvery: 2 },
    normal: { starterMargin: 1, rotationEvery: 3 },
    hard: { starterMargin: 3, rotationEvery: 4 },
  } as Record<string, { starterMargin: number; rotationEvery: number }>,
  reviewAfter: 6,
  promoteRating: 6.8,
  /** A week on the bench training (doing what the coach asks) earns this back: the bench is recoverable. */
  trustBenchWeek: 1,
  /** Asking for a transfer costs this much trust. */
  trustRequestCost: 10,
  /** The lineup score: overall + formLineup × (recent average − 6) + trustLineup × (trust − 50) / 50. */
  formLineup: 1,
  trustLineup: 2,
  /** A renewal is offered in the deal's last season (week renewalWeek) when trust ≥ renewTrust or he starts. */
  renewalWeek: 23,
  renewTrust: 40,
  /** The renewal's raise over the current salary when his value grew. */
  renewalRaise: 0.15,
} as const;

/**
 * v2.2 Pro slice 2 (PRO-SPEC §4.3, §5): the week. Three blocks (Mon-Tue,
 * Wed-Thu, Fri), energy, burnout, confidence. Starting points for the slice 7
 * battery; each line says what it moves.
 */
export const CAREER_PRO_WEEK = {
  /** Days from the week's first day to each block (Mon, Wed, Fri). Stamps the growth log. */
  blockDays: [0, 2, 4] as const,
  energyMax: 100,
  /** Energy an activity costs. Moves how many blocks a week can train before the player is tired. */
  cost: { train: 20, ranked: 15, scrim: 15, content: 10 } as const,
  /** Energy a rest block gives back. Two trainings and one rest (−40 +35) nearly hold the line. */
  restGain: 35,
  /** Energy back when the week closes (the weekend's sleep). With the rest block it makes T-T-R a slow gain, T-T-T a fast drain. */
  weekEndRecovery: 15,
  /** Under this a block is a tired block: training at its rate (growth.energyFactorFor) and ranked skill drop; the burnout window opens. */
  lowEnergy: 30,
  /** A week that closes under this shows the burnout warning (a week before burnout can happen). */
  warnBelow: 45,
  /** The warning clears once the week closes at or above this. */
  warnClear: 60,
  /** At a week's close under lowEnergy, with the warning already shown a week earlier: chance = base + (lowEnergy − energy) × perPoint, capped. */
  burnoutBase: 0.3,
  burnoutPerPoint: 0.02,
  burnoutMax: 0.85,
  /** Weeks out (one or two, seeded) and the energy he comes back with. A burnout week plays as rest and trains nothing. */
  burnoutWeeks: [1, 2] as const,
  burnoutReturnEnergy: 60,
  /** Ranked gives this share of a balanced training block (a little XP); a scrim, this share of a block on experience. */
  rankedXpShare: 0.25,
  scrimXpShare: 0.5,
  /** Scrim chemistry with the team, per scrim (0-chemistryMax). Slices 3-4 feed it to the lineup. */
  scrimChemistry: 6,
  chemistryMax: 100,
  /**
   * Content (live, video): money and fame per block. Fame grows the next
   * block's take by famePerFame (a bigger audience pays more), and the
   * fameCap keeps the loop from running away.
   */
  content: { money: 150, moneyPerFame: 0.02, fame: 60, famePerFame: 0.04, fameCap: 250_000 },
  /** Confidence: the mean of the last `window` match ratings, centred on `center`, one point per `perPoint` rating points, ±2. */
  confidence: { window: 5, center: 6, perPoint: 1, max: 2 },
  /** Confidence adds this much to the Pro's own match rating, per point (±0.3 at the extremes). */
  ratingBonusPerConfidence: 0.15,
  /** Ranked skill lost per energy point under lowEnergy (a tired player queues worse). */
  tiredFormPerPoint: 0.1,
  /** The coach's plan: rests first when the week starts under this, and rests the block before a LAN. */
  coachRestBelow: 45,
  lanRestDays: 7,
  /**
   * Match XP (growth.applyMatchXp): points per game = base × tier × rating ×
   * opponent, spread over the six attributes by weight. Moves how much an
   * official series is worth beside a week of training (a Worlds game with a
   * 9 rating against a stronger team is worth roughly two training blocks).
   */
  matchXp: {
    base: 1.0,
    tier: { t3: 0.5, t2: 0.7, qualifier: 0.8, regional: 1.2, major: 1.7, worlds: 2.2 } as Record<string, number>,
    tierDefault: 0.8,
    /** 1 at a 6 rating, ±ratingPerPoint per point, bounded. */
    ratingCenter: 6,
    ratingPerPoint: 0.15,
    ratingBounds: [0.4, 1.6] as const,
    /** Playing up: +1 per opponentPerPoint overall points of the opponent above his own, bounded. */
    opponentPerPoint: 40,
    opponentBounds: [0.6, 1.6] as const,
    /** Experience grows most from matches; the rest evenly. */
    weights: { offense: 1, defense: 1, mechanics: 1, consistency: 1, experience: 2, clutch: 1 } as Record<string, number>,
  },
} as const;

/**
 * v2.2 Pro slice 2 (PRO-SPEC §7.1): the ranked ladder. A player has a MMR; his
 * game is decided by the gap between the MMR his overall deserves
 * (`skillTable`) and the MMR he holds. Moves how long Bronze to Grand
 * Champion takes (calibrated with the bot in pro.test.ts).
 */
export const CAREER_PRO_RANKED = {
  /** Games in one ranked block. */
  gamesPerSession: 6,
  /** MMR per game won or lost (no streak bonus: the table below is the pace). */
  step: 10,
  /** Logistic scale of a game: 200 MMR below the skill MMR = ~73% to win. Smaller = a steeper, more deterministic ladder. */
  spread: 200,
  /** The MMR a given overall deserves: linear between rows, flat beyond. A Pro starts at ~50 overall = ~1000 MMR (Silver). */
  skillTable: [
    [40, 500],
    [50, 1000],
    [53, 1500],
    [55, 2000],
    [57, 2400],
    // QA round (PROSPINE): SSL (2750) at about overall 75, pro level; it sat at 65. Bronze to GC unchanged.
    [65, 2550],
    [78, 2800],
    [99, 3100],
  ] as readonly (readonly [number, number])[],
  /** Confidence adds this many overall points of effective skill per point (a player in form queues better). */
  confidenceSkill: 0.8,
  mmrMin: 0,
  mmrMax: 3200,
  /** Rank thresholds in MMR; the tier splits into `divisions` (I to III) except the last. */
  tiers: [
    { id: "bronze", min: 0 },
    { id: "silver", min: 850 },
    { id: "gold", min: 1150 },
    { id: "platinum", min: 1450 },
    { id: "diamond", min: 1750 },
    { id: "champion", min: 2050 },
    { id: "grand-champion", min: 2350 },
    { id: "supersonic-legend", min: 2750 },
  ] as readonly { id: string; min: number }[],
  divisions: 3,
  /** Grand Champion (and above) opens the community cup invitations (PRO-SPEC §7.1). */
  cupsRankId: "grand-champion",
  /** Sessions kept for the panel. */
  logCap: 8,
} as const;

/**
 * v2.2 Pro slice 5 (PRO-SPEC §4.2, §6): signature mechanics and the one
 * decision per game. The bounds are the spec's table; the rest says what each
 * number moves.
 */
export const CAREER_PRO_MOMENTS = {
  /**
   * Signature mechanics, unlocked in this order by mechanics training: each
   * needs `blocks` mechanics blocks done and the Mechanics attribute at
   * `mechanics`. Moves how soon the extra option shows in a match.
   */
  mechanics: [
    { id: "wavedash", mechanics: 55, blocks: 4 },
    { id: "speedflip", mechanics: 60, blocks: 10 },
    { id: "airDribble", mechanics: 66, blocks: 18 },
    { id: "ceilingShot", mechanics: 72, blocks: 28 },
    { id: "doubleTap", mechanics: 78, blocks: 40 },
    { id: "mustyFlick", mechanics: 84, blocks: 54 },
    { id: "flipReset", mechanics: 90, blocks: 70 },
  ] as readonly { id: string; mechanics: number; blocks: number }[],
  /** The spec's limits: a decision moves the team's rating in that game by at most teamPerGame, all of a series' decisions by at most teamPerSeries, and the Pro's own rating by at most ratingPerGame. */
  bounds: { teamPerGame: 0.5, teamPerSeries: 1.0, ratingPerGame: 1.5 },
  /**
   * The chance a call comes off: base of the option + (attribute − attrCenter)
   * × perAttr + confidence × perConfidence − tiredness, kept in floor..ceil.
   * Moves how much the Pro's attribute decides the call.
   */
  chance: { attrCenter: 70, perAttr: 0.008, perConfidence: 0.04, tiredBelow: 50, perTiredPoint: 0.002, floor: 0.12, ceil: 0.9 },
  /**
   * The options. `base` = chance at the centre attribute; `up` / `down` = the
   * team rating (per game) and own rating a success adds and a miss takes.
   * The safe call has low variance and about zero EV; the bold one pays when
   * the attribute is high and costs when it is not; a mechanic's call pays most
   * and its base rises with how advanced the mechanic is (`perTier` per step).
   */
  options: {
    safe: { base: 0.62, up: { team: 0.12, rating: 0.4 }, down: { team: 0.18, rating: 0.5 } },
    bold: { base: 0.42, up: { team: 0.5, rating: 1.3 }, down: { team: 0.25, rating: 0.9 } },
    mechanic: { base: 0.34, perTier: 0.02, up: { team: 0.5, rating: 1.5 }, down: { team: 0.2, rating: 0.8 } },
  },
  /** Hint words from the chance: under risky = "risky", under uncertain = "uncertain", under likely = "likely", else "mastered". */
  hints: { risky: 0.35, uncertain: 0.55, likely: 0.75 },
  /** "On instinct" picks this kind of call by style; the rest ("allround") picks one of the available at random. */
  instinct: {
    mechanical: "mechanic",
    anchor: "safe",
    playmaker: "safe",
    icecold: "bold",
    veteranmind: "safe",
    allround: "any",
  } as Record<string, string>,
} as const;

/**
 * v2.2 Pro slice 6 (PRO-SPEC §4.1, §7.6, §9): the decline, the end and the
 * card. Nobody falls off a cliff: a season costs 0.5 to 1.5 overall at most.
 */
export const CAREER_PRO_AGING = {
  /** Seasons after his peak age before the decline starts (the plateau). */
  graceYears: 1,
  /** Overall points lost in the first season of decline, by his hidden decline rate. */
  declineBase: { slow: 0.5, normal: 0.8, fast: 1.1 } as Record<string, number>,
  /** The loss grows by this share of the base for each further season. */
  perYear: 0.12,
  /** The spec's range for one season's overall loss, and the seeded wobble around the curve (±). */
  min: 0.5,
  max: 1.5,
  jitter: 0.08,
  /** Who carries the loss: the physical attributes more, the read of the game least. */
  weights: { mechanics: 1.3, offense: 1.1, defense: 1.0, consistency: 1.0, clutch: 0.35, experience: 0.15 } as Record<string, number>,
  /** Extra seasons before the attribute starts to fall: experience and clutch hold longer. */
  holdYears: { experience: 3, clutch: 2 } as Record<string, number>,
  /** No single attribute loses more than this in a season. */
  maxPerStat: 3,
  /** The copy key that says why each attribute fell. */
  reasons: {
    mechanics: "reflexes",
    offense: "pace",
    defense: "reactions",
    consistency: "stamina",
    clutch: "nerve",
    experience: "reads",
  } as Record<string, string>,
  /** Retirement: the yearly chance by age (the rest 0), and the age after which it is certain. */
  retireChance: { 28: 0.1, 29: 0.2, 30: 0.35, 31: 0.55 } as Record<number, number>,
  retireForcedAge: 32,
  /** By choice from this age on (so a misclick at 14 cannot end a career). */
  choiceMinAge: 18,
  /** A year without a contract OFFERS the end (never forces it) from this age. */
  noContractSeasons: 1,
  noContractMinAge: 20,
  /** The card: caps on the lists it carries, so a payload stays small. */
  card: { maxList: 10, maxText: 40, legendsEachSide: 2 },
} as const;

/**
 * v2.2 Pro slice 7 (PRO-SPEC §8): the end-of-season gala and the scene
 * nicknames. Scores only rank candidates; an award needs the data that
 * supports it (a floor on games, a gain, a rating).
 */
export const CAREER_PRO_GALA = {
  /** Players named per award (the winner plus the nominees behind him). */
  nominees: 3,
  /** The team of the season has this many players (a 3v3 side). */
  teamSize: 3,
  /** MVP score = overall × overallW + team result (0-1) × resultW + (average rating − 6) × ratingW when a box score exists. */
  mvp: { overallW: 1, resultW: 25, ratingW: 3, minOverall: 70 },
  /** Breakout: age at most maxAge in at most maxSeasonsPro seasons, with an overall gain of at least minGain; score = gain × gainW + overall × overallW + result × resultW. */
  breakout: { maxAge: 20, maxSeasonsPro: 2, minGain: 2, gainW: 3, overallW: 0.3, resultW: 8 },
  /** Most decisive needs a box-score line: at least minGames, and (series MVPs + deciding moments) per game of at least minShare. */
  decisive: { minGames: 10, minShare: 0.3, mvpW: 10, momentW: 10, ratingW: 2 },
} as const;

/**
 * Nickname milestones (verifiable totals the save keeps). At most one is
 * active; the first earned in this order is chosen, and an earned one is kept
 * until a better-ranked one is earned.
 */
export const CAREER_PRO_NICKNAMES = [
  { id: "theWall", fact: "saves", min: 400 },
  { id: "mrLan", fact: "lanTitles", min: 2 },
  { id: "theCloser", fact: "decidingWins", min: 5 },
  { id: "iceCold", fact: "clutchGames", min: 15 },
  { id: "theChamp", fact: "worldsTitles", min: 1 },
  { id: "oneClub", fact: "seasonsAtOrg", min: 5 },
  { id: "theMaestro", fact: "assists", min: 300 },
  { id: "theFinisher", fact: "goals", min: 400 },
  { id: "theBulldozer", fact: "demos", min: 250 },
  { id: "comebackKid", fact: "comebackWins", min: 4 },
  { id: "mrSteady", fact: "steadySeasons", min: 3 },
  { id: "theProdigy", fact: "prodigy", min: 1 },
] as const;

/** Player derivation (ages are RL-realistic: debut 13-15; careers end 24-29, DEV-02 R48). */
export const CAREER_DEV = {
  attrOffsetCap: 6,
  potentialJitter: [-1, 2] as const,
  endedCareerHeadroom: 2,
  peakAgeRange: [18, 22] as const,
  debutAgeWeights: { 13: 0.1, 14: 0.2, 15: 0.3, 16: 0.25, 17: 0.15 } as Record<number, number>,
  archetypeWeights: {
    allround: 0.3, mechanical: 0.18, playmaker: 0.16,
    anchor: 0.14, icecold: 0.11, veteranmind: 0.11,
  } as Record<string, number>,
  /**
   * DEV-01 (rc.32, R55–R57): the growth contract. The development model a NEW
   * career starts on (stored once on its world, `world.growthModel`): 2 =
   * DEV-01 (individual peaks, potential as the expected peak, no split cap,
   * nested scouting bands, the world growing week by week); 1 = rc.31's
   * model. A save keeps the model it was created with — an rc.31 save stays
   * on 1 for life. Set 1 to start new careers on rc.31's model again.
   */
  growthModel: 2,
  /**
   * DEV-01b: the maturation profile of a generated player — when he reaches
   * his top (`peakAgeOf`). Weighted pick, then an age inside the range.
   */
  maturity: {
    early: { weight: 0.3, peakAge: [18, 20] },
    standard: { weight: 0.45, peakAge: [20, 22] },
    late: { weight: 0.25, peakAge: [22, 24] },
  },
  /**
   * rc.36 (POL-04, Miguel 31/10: "slower growth, a later peak — the same
   * peak, reached later"): years added to a generated player's drawn peak
   * age (`developmentProfileOf`; the draw and its maturity label are
   * unchanged). A filler's fixed ceiling still reads the years to the
   * unshifted peak (the same potential), so only the timing moves. A real
   * player keeps the age of his real moment. 0 = rc.35.
   */
  peakAgeShift: 1,
  /**
   * DEV-01b: a REAL player peaks at the age of his best moment (the club card
   * or eligible special his potential comes from), held inside this range —
   * signing him never moves his real peak.
   */
  realPeakAgeRange: [17, 26] as const,
  /** DEV-01b: the maintenance phase — whole years at the top before the decline (weights). */
  plateauYearsWeights: { 1: 0.2, 2: 0.35, 3: 0.3, 4: 0.15 } as Record<number, number>,
  /**
   * DEV-01b: the gradual decline — overall lost per year after the plateau, by
   * whole years past it (last value repeats), × CAREER_AGE.declineRateMult;
   * the user's squad also × CAREER_AGE.trainingDeclineDampen. Applied day by
   * day (no step at the rollover).
   */
  declinePerYear: [0.5, 1.5, 2, 2.5, 3] as const,
  /**
   * DEV-01b: potential is the EXPECTED peak, not a wall — the real peak sits
   * `peakTolerance` points under or over it at most, rolled once per player
   * and career (offset → weight).
   */
  peakTolerance: 2,
  peakOffsetWeights: [
    { offset: -2, weight: 0.1 },
    { offset: -1, weight: 0.2 },
    { offset: 0, weight: 0.4 },
    { offset: 1, weight: 0.2 },
    { offset: 2, weight: 0.1 },
  ] as const,
  /**
   * DEV-01d: the growth pace (points per year) toward the real peak:
   * `paceCurvature` × gap ÷ years left to the peak age (never under
   * `paceMinYears`), never below `paceFloorPerYear` while a gap remains — so
   * it is steep when young, slows near the peak and never stops short of it.
   * Training multipliers (coach, gear, focus, intensity, drill) scale it.
   * rc.36 (POL-04, Miguel 31/10: "slow the base pace"): 2 → 1.5 — less
   * front-loaded, still closing the gap by the peak age. 2 = rc.35.
   */
  paceCurvature: 1.5,
  paceMinYears: 0.5,
  paceFloorPerYear: 0.6,
  /**
   * DEV-01d: training-week equivalents a starter banks in a season (his
   * training days plus the series he plays, ≈ 25 + 20, at the no-coach 0.85)
   * — the unit that turns the yearly pace into a day's or a series' gain, so
   * the default setup runs the base pace (a coach and gear run ahead of it).
   * rc.36 POL-04: 40 → 50.25 slows user sessions and match XP uniformly,
   * preserving package ratios. The world has its own weekly pace; slowing
   * global curvature alone also weakened opposition. Potential is unchanged.
   * rc.36.3: 50.25 → 60, a 16.25% reduction in the base session/match rate;
   * packages still accelerate the same individual peak, without a split stop.
   */
  trainingWeeksPerYear: 60,
  /**
   * DEV-01b: a generated player is never promised a peak sooner than his gap
   * needs — peak age ≥ his age + ceil(gap ÷ seasonGainCap) + this slack.
   */
  peakRoomSlackYears: 1,
  /** DEV-01d: the season cap on growth (model 2 has no split cap; rc.31: 3 a split, 7 a season). */
  seasonGainCap: 7,
  /**
   * rc.35 (front T): the season cap spreads instead of stopping dead — a tick
   * may take this × (its weeks ÷ the calendar weeks left) of the room left,
   * so a fast prospect slows near the cap but never reads flat for weeks.
   * rc.36 (POL-04): 2 → 1 — with the ceiling at 8.5 a strong package reaches
   * it sooner, and at 2 the room ran out in the season's last two weeks
   * (the flat stretch back: `development.flatline.test.ts`); at 1 each tick
   * takes its own share of the weeks left, so the pace tapers evenly to the
   * rollover. 2 = rc.35.
   */
  seasonCapSpread: 1,
  /**
   * rc.35 (front T): the season's hard ceiling on growth. The pace stays
   * capped at seasonGainCap a year (so the base never front-loads); this
   * leaves room for a package, gear and the Training Weeks to run ahead of
   * it — they only speed the road to the peak, which still bounds it.
   * rc.36 (POL-04, Miguel 31/10: "bring the season ceiling down, about
   * 8–9"): 13 → 8.5 — a strong package still runs ahead of the base (7) and
   * the spread keeps every week moving (no flat weeks). 13 = rc.35.
   */
  seasonGainHardCap: 8.5,
  /**
   * DEV-01 base growth: match XP per series a player actually plays, in
   * training-week equivalents × field quality. A reserve who does not play
   * keeps his training days (no starter XP; rc.31 paid the registered sub
   * 0.7 of a starter's event XP).
   */
  xpWeeksPerSeries: 0.4,
  /**
   * rc.44 (R119, playtest 10/11: "a sub never improves"): the share of the
   * team's series XP a registered reserve banks from the bench (scrims, the
   * event week with the squad). On 0 a 17-year-old reserve with 15 points of
   * room grew 2.0 a season against a starter's 3.9 and aged out of his
   * window on the bench. 0 = rc.43 (training days only).
   */
  benchXpShare: 0.6,
  /** DEV-01: the AI world's training multiplier for its weekly growth (1 = a default setup). */
  worldTrainingMult: 1,
  /**
   * DEV-01e: a non-wonderkid filler's FIXED potential = his base overall +
   * years to his peak × a rate in this range (rc.31: the current overall + 2,
   * which moved with him every season).
   */
  fillerHeadroomPerYear: [0.8, 2.2] as const,
  /**
   * DEV-01c: the special cards that set a real player's potential — his own
   * (by playerId), at the card's printed overall (no effect, boost or
   * chemistry): real RLCS moments only. National-team cards (a derived boost),
   * the community vote, the Creator and the Wings tributes never count, nor
   * do coach cards. Potential = max(best club card + jitter, best such special).
   */
  potentialSpecialTypes: ["legend", "moment", "worlds_mvp", "season_mvp", "major_mvp", "tournament_mvp"] as readonly string[],
  potentialSpecialRarities: ["rare", "epic", "legendary", "mythic"] as readonly string[],
  /**
   * DEV-01c: only a moment inside the career's own seasons (RLCS X on) counts —
   * a legend card of an earlier era is a peak the career never replays (a
   * 2016 legend still in the 2020 free-agent pool would read 95+ forever).
   */
  potentialSpecialCareerEraOnly: true,
} as const;

export const CAREER_TRAINING = {
  /** v0.3 pacing pass: 0.1 → 0.13 (players read as stagnant at 0.1). */
  weeklyBase: 0.13,
  /**
   * v0.3: 4 → 2.5 — the h/(h+K) collapse near potential was the visible
   * "stagnation": at K=4 a player 2 pts short trained at 1/3 speed forever.
   */
  headroomSoftK: 2.5,
  /**
   * coachMult = clamp(1 + (coachOVR - 75) × perPoint, min, max); no coach = min.
   * v2.0 (R22): 0.01/1.2 → 0.015/1.3 — an 85 coach now reads +15% and a 92
   * coach +25%, so "better coaches, better benefits" is visible on the card.
   * rc.34 (DEV-03, decision 7-A): no longer read by a training tick — the
   * coach's training effect acts only through the package (CAREER_PLAN).
   * Kept for `coachMultFor` (rc.33's figure, quoted by old tests and tools).
   */
  coachMult: { perPoint: 0.015, min: 0.85, max: 1.3 },
  /**
   * rc.34 (DEV-03, TRAINING-CONTRACT decision 7-A — "no coach = DEV-01's
   * base", the 0.85 floor dropped as a malus): every training tick runs at
   * this share of DEV-01's pace unit, coach or not. 0.85 is rc.33's no-coach
   * floor, so the base growth DEV-01 measured (R55e: the default setup had no
   * coach; `CAREER_DEV.trainingWeeksPerYear` was calibrated on it) is
   * unchanged to the decimal — a coached squad without a package now grows
   * at that base, and the coach's effect lands through the package
   * (`training.packageEffectFor`). The per-player focus / intensity and the
   * weekly drill no longer scale the base either (they retired into the
   * package, contract §8 step 2).
   */
  baseRateMult: 0.85,
  /** Training days per week (Mon-Fri); the daily tick is weeklyBase ÷ this. */
  trainingDaysPerWeek: 5,
  /**
   * v0.3: committed-event weeks train at this share instead of freezing —
   * playing weak unofficials must never be a development trap.
   */
  matchPrepShare: 0.5,
  /**
   * v0.2 focus rebalance (design: balanced must not dominate). Shares of the
   * base overall rate per focus mode: single-attribute focus now grows overall
   * at 0.9 AND its attribute offset (a real specialize-vs-grow tradeoff);
   * auto with a coach is near-optimal (that's what the coach is paid for);
   * auto without a coach falls back to balanced at the no-coach multiplier.
   */
  balancedShare: 1.0,
  autoShare: 0.95,
  focusOffsetPerWeek: 0.35,
  focusOverallShare: 0.9,
  /**
   * Session intensity (per player): heavier training develops faster but adds
   * telegraphed fatigue risk (added to the pre-event unavailability roll).
   */
  intensityMult: { light: 0.6, normal: 1.0, heavy: 1.35 } as Record<string, number>,
  heavyUnavailabilityAdd: 0.01,
  /** Match XP: bonus training weeks = base × fieldQuality (weak → stacked field). */
  matchXpWeeks: 2,
  fieldQualityMin: 0.25,
  fieldQualityMax: 1.5,
  /** Field quality ramps with avg field rating between these anchors. */
  fieldQualityAnchor: [72, 92] as const,
  subXpFactor: 0.7,
  /** v0.3: 6/2.5 → 7/3 — headroom for the faster pacing to breathe. */
  maxSeasonGain: 7,
  maxSplitGain: 3,
  /**
   * v2.0 WEEKLY DRILL (R27): the one training decision per week. A drill is
   * team-wide — every squad player grows the drill's attribute(s) by
   * drillOffsetPerWeek (on top of any personal focus, inside the offset cap)
   * and overall training runs ×drillOverallMult that week. "Delegate to
   * coach" auto-picks the drill that matches the coach's buff (or rotates).
   */
  drills: [
    { id: "mechanics-lab", attrs: ["mechanics"] },
    { id: "rotations", attrs: ["defense"] },
    { id: "set-plays", attrs: ["offense"] },
    { id: "film-room", attrs: ["consistency", "experience"] },
    { id: "clutch-sets", attrs: ["clutch"] },
  ] as const,
  drillOffsetPerWeek: 0.25,
  drillOverallMult: 1.05,
} as const;

/**
 * rc.34 — DEV-03, training packages per period (TRAINING-CONTRACT.md, Gate 3a
 * approved 30/10: decisions 1–7 A). One training decision per period, none
 * per week: a package (objective, one squad focus, a workload, scrims,
 * optional per-player tweaks) runs Monday–Friday around the calendar, and a
 * summary is filed at the boundary. The base (no package) is DEV-01's growth
 * (CAREER_TRAINING.baseRateMult). Every value Miguel did not fix is Claude's
 * call, measured in the rc.34 report and tested at Gate 3b.
 */
export const CAREER_PLAN = {
  /**
   * Decision 1-A: a fixed 28-day grid from each season's day 1 (8 periods;
   * a season is exactly 8 × 28 days). "split" = decision 1-B, the playtest's
   * comparison: one period per split with its window (W1–12, W13–22,
   * W23–32). A period never crosses a season.
   */
  periodMode: "grid" as "grid" | "split",
  /** rc.36 (front T2, Miguel): back to a 28-day cycle (8 a season); rc.35: 14. */
  periodDays: 28,
  /** The Monday weeks that open a period in "split" mode (1-B). */
  splitStartWeeks: [1, 13, 23] as readonly number[],
  /**
   * T2 objectives (decision 2-A: a package moves speed and attributes only —
   * the peak stays DEV-01's). Each main effect is scaled by the coach effect
   * (T4's focus efficiency; CAREER_PLAN.coach) and +specialtyBoost when the
   * coach's specialty matches:
   *  - development: the session rate × (1 + boost);
   *  - preparation: the session rate × (1 + boost), scrim XP and chemistry
   *    × (1 + scrimBonus);
   *  - recovery: no boost; wear × (1 − wearCut); for a player past his peak,
   *    DEV-01's decline × (1 − declineCut) while it runs.
   * Contract candidates: 0.20 (0.10–0.30), 0.05 / ×1.5 (1.25–2.0), −50 %
   * (30–70 %), ×0.75 (0.6–0.9).
   */
  objectives: {
    development: { boost: 0.2, scrimBonus: 0, wearCut: 0, declineCut: 0 },
    preparation: { boost: 0.05, scrimBonus: 0.5, wearCut: 0, declineCut: 0 },
    recovery: { boost: 0, scrimBonus: 0, wearCut: 0.5, declineCut: 0.25 },
  },
  /**
   * T2 workload (squad, or a per-player tweak): scales the objective's boost
   * and the wear. Heavy adds `wearPerWeek` wear points a week (contract: +1).
   */
  workloads: {
    light: { boostScale: 0.5, wearCut: 0.4, wearPerWeek: 0 },
    normal: { boostScale: 1, wearCut: 0, wearPerWeek: 0 },
    heavy: { boostScale: 1.3, wearCut: 0, wearPerWeek: 1 },
  },
  /**
   * T2 the squad focus: one of the five drill themes grows its attribute
   * offset(s) for every player who follows it, at today's drill rate per
   * training-week (rc.33's drill also ran ×1.05 overall; the objective
   * carries the overall effect now, so a focus costs no overall).
   */
  focusOffsetPerWeek: 0.25,
  /**
   * T2 a per-player focus tweak (rc.33's personal focus): +offsetPerWeek on
   * his attribute instead of the squad focus, at overallShare of his package
   * rate — never below the base (×1.00).
   */
  tweakFocus: { offsetPerWeek: 0.35, overallShare: 0.9 },
  /**
   * T4 the coach's three attributes, each with one printed effect:
   *  - quality → focus efficiency, the share of a package's effect that
   *    lands: efficiencyAt60 at quality 60, + efficiencyPerPoint a point
   *    (1.0 at 90), inside efficiencyRange; no coach = coachless (contract:
   *    "a package without a coach runs at 0.5");
   *  - experience → plan quality, the share of the effect his own plan lands
   *    when he runs it alone (mode "coach"; 0.85 at 0, +0.015 a season, at
   *    most 1 — t5: ≥ 0.85 new, ≥ 0.95 from 7 seasons), and recovery: wear
   *    × (1 − wearCutPerExperience × experience), at most wearCutMax;
   *  - specialty → its objective's main effect × (1 + specialtyBoost).
   */
  coach: {
    efficiencyAt60: 0.6,
    efficiencyPerPoint: 0.4 / 30,
    efficiencyRange: [0.5, 1.1] as const,
    coachless: 0.5,
    specialtyBoost: 0.25,
    planQualityBase: 0.85,
    planQualityPerExperience: 0.015,
    wearCutPerExperience: 0.03,
    wearCutMax: 0.3,
    /**
     * v2.0 (C1, DEV-03: "a coach rated 65 or below trains like no coach").
     * The share of a package a HIRED coach lands is never below this,
     * whatever his quality and whether he supervises or runs the plan alone
     * (efficiency × plan quality): a quality-60 rookie running his own plan
     * landed 0.6 × 0.85 = 0.51 against the coachless 0.5. 0.62 keeps the
     * cheapest hire a visible step over none (+24 % of the package's effect).
     */
    hiredFloor: 0.62,
    /**
     * v2.0 (C1): what a coach's background adds to his focus efficiency, on
     * top of his quality — a former pro and a career professional (the
     * dataset's real coaches) teach more than a generic hire of the same
     * rating. Added before the range's cap (1.1).
     */
    sourceEfficiency: { generated: 0, real: 0.04, dataset: 0.07 } as Record<string, number>,
  },
  /**
   * T3 / decision 6-A: wear feeds today's pre-event unavailability roll — no
   * new fatigue meter. The squad's projected wear for the period (shown
   * before approval) adds chancePerPoint per point, at most chanceMax (t6:
   * ≤ +4 points per event), normalised to a nominalDays period (so a split
   * period in mode 1-B reads per 28 days).
   */
  wear: { coachRiskMult: 0.8, chancePerPoint: 0.005, chanceMax: 0.04, nominalDays: 28 },
  /**
   * T3: a period's package-scrim XP is capped at this share of the period's
   * gain (sessions + scrims; contract 25 %, range 15–35 %) — t4 by
   * construction.
   */
  scrimCapShare: 0.25,
  /** T6: the history ring — two seasons of grid periods. */
  historySize: 16,
  /**
   * rc.35 (front T, Miguel): the preset's training mode while no coach is
   * hired. rc.36 (front T2, Miguel: "nothing runs until you pick"): it only
   * decides the RECOMMENDED tag — Easy ("auto") and Normal ("recommend") tag
   * the best plan, Hard ("manual") tags nothing; no preset starts a plan by
   * itself any more (rc.35's Easy applied it). The ids are kept (no migration).
   */
  modeByPreset: { easy: "auto", normal: "recommend", hard: "manual" } as Record<string, "auto" | "recommend" | "manual">,
  /** "Keep my plan next cycle" — rc.36: retired (a finished cycle is started again by hand); the save field stays. */
  repeatByMode: { auto: true, recommend: true, manual: true } as Record<string, boolean>,
  /**
   * rc.35 (front T): the simplified package picks a scrim LEVEL (or none);
   * a level runs this many scrims a week (on CAREER_SCRIM.package.days).
   */
  scrimsPerWeekOnLevel: 2,
  /**
   * rc.36 (front T2, Miguel: "the promised gain is paid in full only at the
   * cycle's end — you climb to 8–9 of 10 along the way, the rest lands on
   * completion"). Each session and package scrim pays `alongShare` of the
   * plan's gain now — never less than the base rate, so a plan never slows
   * anyone below not picking — and holds the rest; the held part lands on
   * the cycle's last day (the next period's arrival, or the rollover). An
   * adjustment keeps what is held; a cycle stopped early, or a player who
   * leaves, forfeits it.
   */
  // R471: the week repeats and nothing has to be finished, so everything is paid on the day.
  payout: { alongShare: 1 },
  /**
   * rc.36 (front T2): a hired coach plans and starts every cycle while this
   * is on (the manager can switch it off on Training — then he only tags his
   * plan Recommended). Without a coach a finished cycle is started by hand.
   */
  coachPlansByDefault: true,
  /**
   * rc.36 (front T2, Miguel: "an unknown phase is revealed after a few
   * training days"): a signing whose phase reads "?" (no report bought) shows
   * it after this many training days (Mon–Fri) with the squad.
   */
  phaseRevealDays: 5,
  /**
   * rc.36 (front T2): the focus the RECOMMENDED tag marks without a coach —
   * "need": the drill theme of the fielded trio's weakest stat (a focus costs
   * no overall, so "balanced" is never the best pick); "balanced": rc.35's.
   * A coach always recommends the theme of his buff stat.
   */
  recommendedFocus: "need" as "need" | "balanced",
  /**
   * rc.36 (front T2): the batched Advance stops once on the day a cycle
   * completes with nothing started after it (no coach planning it), so the
   * manager sees the report and can start the next one. Never a hold: a
   * second press goes on, and not picking is the base.
   */
  stopOnCycleEnd: true,
  /**
   * T5 the coach's proposal: development by default, preparation for a
   * period with a Major or Worlds, recovery when the last period's squad wear
   * reached recoveryWearAt. Each objective's workload and scrims (count,
   * level); the focus is the theme of his buff stat.
   */
  proposal: {
    recoveryWearAt: 8,
    development: { workload: "normal", scrimsPerWeek: 2, scrimLevel: "even" },
    preparation: { workload: "normal", scrimsPerWeek: 3, scrimLevel: "even" },
    recovery: { workload: "light", scrimsPerWeek: 1, scrimLevel: "easy" },
  } as const,
} as const;

/**
 * R471: the training week (engine/career/trainingWeek.ts). Five sessions,
 * Monday to Friday, that repeat until they are changed. The standard week
 * grows a player as fast as the development package it replaces (0.2 × the
 * coach's strength over the base, two develop days of 0.5), so the career's
 * growth curve does not move; what a manager can now do is trade growth for
 * proficiency in the game plan, or the other way round.
 */
export const CAREER_WEEK = {
  default: ["develop", "style", "scrim", "plays", "develop"] as const,
  /** The k-th session of a kind in the week lands this share: a week of one thing is never the best one. */
  repeatShare: [1, 0.9, 0.6, 0.4, 0.3] as readonly number[],
  /** Develop: the day's growth × (1 + boost × the coach's strength × the load), and the player's own attribute. */
  developBoost: 0.52,
  /** ... which grows at this weekly rate on a develop day (a fifth of it a day). */
  developOffsetPerWeek: 0.65,
  /** Study and rest: the day's growth is this share of a plain day. */
  studyGrowth: 0.7,
  restGrowth: 0.4,
  /** Rest: wear points that day, and DEV-01's decline × this for a player past his peak. */
  restWear: -0.6,
  restDecline: 0.5,
  /** What the coach (or the suggestion) looks at: under `learnAt` the weaker half gets a second day, over `fluentAt` one day goes back to growth. */
  coach: { learnAt: 0.68, fluentAt: 0.88 },
  /** R472: the week each focus repeats when nobody plans it (a coach builds his own inside it: trainingWeek.coachWeekFor). */
  focus: {
    growth: ["develop", "style", "scrim", "develop", "develop"],
    balanced: ["develop", "style", "scrim", "plays", "develop"],
    plan: ["style", "plays", "scrim", "style", "plays"],
  } as Record<string, readonly string[]>,
  /** A plan saved before R471, by what it was for. */
  fromObjective: {
    development: ["develop", "scrim", "style", "develop", "plays"],
    preparation: ["style", "scrim", "plays", "develop", "scrim"],
    recovery: ["style", "rest", "plays", "develop", "rest"],
  } as Record<string, readonly string[]>,
} as const;

/** Age curve (young scene): growth to ~20, decline lands at season rollover. */
export const CAREER_AGE = {
  /**
   * v0.3: 21-24 lifted (0.6/0.3 → 0.7/0.35) — veterans trained at ~zero.
   * v2.0 (R29): 21+ lifted again (0.8/0.45/0.2) — "sometimes impossible to
   * raise a player" was the journeyman roster at 23-24.
   */
  growthMult: { u16: 1.5, a17_18: 1.25, a19_20: 1.0, a21_22: 0.8, a23_24: 0.45, a25plus: 0.2 },
  declineByAge: { a22: 0.5, a23_24: 1.5, a25_26: 2.0, a27plus: 3.0 },
  declineRateDist: { slow: 0.2, normal: 0.6, fast: 0.2 } as Record<string, number>,
  declineRateMult: { slow: 0.6, normal: 1.0, fast: 1.4 } as Record<string, number>,
  // rc.44 (R119): 0.7 -> 0.55. The user's starters lost 0.85 a season at 24-25 and 1.4 from 26, so a squad
  // built by season three was already fading by the 2027-2028 title window. The world's decline is unchanged.
  trainingDeclineDampen: 0.55,
  mechanicsDeclineOffset: 0.5,
  expGrowthPerSeason: 0.5,
  /**
   * DEV-02 (ROADMAP Etapa 2, decided 29/10 — R48): the competitive window.
   * Signable and playable from `minCompetitiveAge` (the RLCS minimum). Nobody
   * retires before `retireMinAge` (nor before his peak, `peakAgeOf`), and
   * everyone has retired by the end of `retireMaxAge`.
   */
  minCompetitiveAge: 13,
  retireMinAge: 24,
  retireMaxAge: 29,
  /**
   * DEV-02 (R48): the chance that the season a player plays at this age is
   * his LAST — the user's squad announces it at the rollover into that
   * season (one season ahead, never an abrupt exit); the world retires him at
   * the rollover after it. 29 always ends it (a season at 30 is never
   * played). rc.32: the age clock steps exactly +1 a season
   * (`development.seasonYear` reads the year a season ends: 2020-21 → 2021,
   * 2022-23 → 2023, then 2024 …), so no calendar gap forces it early any
   * more (rc.31's clock jumped 2022 → 2024 and made 28 the last).
   * Was (rc.30): 23 → 5 % … 28+ → 70 % per rollover, with no cap.
   */
  retirementByAge: { 24: 0.1, 25: 0.2, 26: 0.3, 27: 0.45, 28: 0.6, 29: 1 } as Record<number, number>,
  /** Stars linger: their chance is multiplied by this — inside the window only. */
  retirementStarMult: 0.5,
  /**
   * DEV-02 (R48): who counts as a star for retirementStarMult — the bar
   * differs by caller. The user's squad: overall 85 (design §8,
   * contract-pinned). The world: overall 90 (the blue-card bar today, kept as
   * a career number so a Draft rarity retune cannot move the career).
   */
  retirementStarOverallSquad: 85,
  retirementStarOverallWorld: 90,
  /**
   * DEV-02 (R48): share of retiring REAL ex-pros who move into coaching (they
   * feed the coach market); the rest leave the game. Decided per (career,
   * player) from the seed — no save state. Generic players always leave.
   */
  retireCoachConvertRate: 0.6,
} as const;

export const CAREER_SCOUT = {
  /** rc.31's half-widths (the band is twice as wide); rc.32's model-2 band reads them too, and DEV-04 nests inside it. */
  bandWidthByLevel: { 0: 5, 1: 3, 2: 1, 3: 0 } as Record<number, number>,
  /**
   * DEV-04 (rc.33): model 2's band width (max − min) at each report level —
   * at most 5 points wide (Miguel 30/10: 5–6); rc.32 showed 10 / 6 / 2.
   */
  honestWidthByLevel: { 0: 5, 1: 3, 2: 1, 3: 0 } as Record<number, number>,
  /**
   * DEV-04 (rc.33): the band's top sits 0 to this many points above the true
   * potential (a seeded draw per player and level) — never a "99" for a 91
   * (rc.32: up to 10 above).
   */
  bandMaxAbove: 2,
  /**
   * DEV-04 (rc.33): the report level that reveals a player's phase
   * (developing / at his peak / declining); below it the tag reads "?". A
   * founder starts at 1, a signing at the level bought, the squad gains one a
   * split.
   */
  phaseRevealLevel: 1,
  /** Own-squad levels auto-narrow once per completed split (max 3). */
  autoRevealPerSplit: 1,
  reportCost: 2_500,
  /** A paid report caps at L2 — exact potential is earned by playing together. */
  reportMaxLevel: 2,
} as const;

/**
 * v0.2 ECONOMY RESCALE — a brand-new org is a garage org. Start budgets drop
 * ~8×, entry salaries land in the hundreds (steeper growth curve keeps stars
 * expensive), prizes/sponsors/fees rescale in proportion. Progression is the
 * product: money pressure must be real in seasons 1-2.
 */
export const CAREER_ECONOMY = {
  roundQuantum: 50,
  startingBudget: { easy: 20_000, normal: 12_000, hard: 8_000 } as Record<string, number>,
  /**
   * rc.34 — BAL-05 (Miguel, 31/10: "I created a career with the older team and went
   * broke in the first split"): the start budget is at least this many weeks
   * of the founding wage bill (the three founders' weekly wages at their
   * founding asks), by difficulty — `startingBudget` stays the floor
   * (economy.startingBudgetFor). The flat budget gave every roster the same
   * money while the founding payroll runs ×3 from the prospects to the
   * journeymen (Normal: $200–$320 a week for the prospects, $480–$650 the
   * balanced, $740–$1,150 the journeymen, by region), so the older team had
   * 10–16 weeks of runway on Normal (6–9 on Hard) against the balanced
   * roster's 25: with the first sponsor late in a strong region, it broke
   * inside the first split. These weeks are the balanced roster's runway in
   * a median region (Easy 44 × $450, Normal 24 × $500, Hard 13 × $590), so
   * it and the prospects keep their flat budget there, and every roster in
   * every region starts with at least that runway in weeks (the dearer
   * journeymen, and the balanced in NA and APAC, get more). null = rc.33
   * (the flat budget only).
   * rc.36 (POL-04, Miguel on rc.35: "the start budget is the same for every
   * roster; only the difficulty changes it"): BAL-05 reversed — all null,
   * so every roster starts on `startingBudget`; the founders' wages fit it
   * instead (CAREER_SALARY.foundingFitWeeks). 44 / 24 / 13 = rc.35.
   */
  startingBudgetWeeks: { easy: null, normal: null, hard: null } as Record<string, number | null>,
  prizeMult: { easy: 1.15, normal: 1.0, hard: 0.9 } as Record<string, number>,
  salaryAskMult: { easy: 0.9, normal: 1.0, hard: 1.15 } as Record<string, number>,
  sponsorMult: { easy: 1.15, normal: 1.0, hard: 0.9 } as Record<string, number>,
  /**
   * Fanbase trickle per split = reputation × this (season-0 money, on the
   * money index). rc.33 — M7 (decision 9-B, "after M1–M3 are measured";
   * Miguel, 30/10: Claude decides, Miguel tests): 40 → 60, the contract's
   * candidate — the guaranteed floor that grows with reputation, so a
   * newcomer without a founding partner (ECO-07) still has a base.
   * rc.36 (POL-04, Miguel on rc.35: remove "Merch & streams"): 60 → 0 — the
   * income is gone and Finances no longer has its line (an rc.35 save's
   * booked lines still read). 60 = rc.35 (restoring it needs the line back).
   */
  passivePerRepPoint: 0,
  /**
   * ECONOMY-CONTRACT M1 (rc.32, decision 1-A): ONE season money index, read
   * through `economy.moneyIndex`. "single": every stream grows
   * ×indexPerSeason^seasonIndex — wages, fees and coach asks, prizes, new
   * sponsor deals, the fanbase, the bank's limits, the minimum fee and
   * salary, the stand-in, scouting, gear (costs and upkeep), the founding
   * partner and the inserts' money. Signed contracts keep their figure. The
   * Backer is sized in weeks of payroll (M4), so it is not indexed again.
   * "rc31" restores rc.31 exactly: wages and fees
   * ×CAREER_SALARY.inflationPerSeason (1.08), prizes
   * ×CAREER_PRIZES.growthPerSeason (1.12), new sponsor deals
   * ×CAREER_SPONSOR.growthPerSeason (1.10), every other amount flat.
   */
  indexMode: "single" as "single" | "rc31",
  /**
   * rc.33 — ECO-09 (Miguel, 30/10, revisits 1-A: "the old 12 % felt
   * better"): the one index at 12 % a season (rc.32: 1.08). Every stream
   * still moves together, so no ratio drifts (b1 ±2 %); money just grows
   * faster (×2.21 by season 7 instead of ×1.71).
   */
  // rc.36.2 playtest: more visible season-to-season money growth; all streams still move together.
  indexPerSeason: 1.15,
} as const;

export const CAREER_SALARY = {
  basePerSplit: 1_500,
  /**
   * rc.39 F6 (R100): 1.20 → 1.17. A flatter ask curve above the anchor (an 85
   * asks −31 %, a 90 −40 %; a 65 +13 %): on 1.20 a star cost more than any
   * S1–S10 income, so nobody bought and only "raise your own" won the Worlds
   * (battery 06/11). Paired triage: `ambitious` 0 % → 24–33 % Worlds titles,
   * bankruptcies down. Coaches keep their own curve.
   */
  growthPerPoint: 1.17,
  anchorOverall: 70,
  /**
   * rc.33 — ECO-09 (Miguel, 30/10: "wages feel too low, or should grow more
   * steeply"): a steeper ask above a strong-player line. Each overall point
   * above `starCurveFrom` multiplies the ask by `starGrowthPerPoint` on top
   * of growthPerPoint, so the curve bends upward for strong players and
   * leaves every ask at or under the line untouched (the founding rosters,
   * the 60s–70s market). Market value and fees follow (value = ask ×
   * valueMultiple); coaches stay on the plain curve. 1.03: an 85 asks ×1.16,
   * a 90 ×1.34 and a 95 ×1.56 rc.32's figure, so a 90's wage is about 1.1×
   * the T4-contender income (P8; rc.32 0.85) — a star is a franchise
   * decision. 1.02 would make it ≈1.0; 1 = rc.32's curve.
   */
  starCurveFrom: 80,
  starGrowthPerPoint: 1.03,
  minSalary: 250,
  /** Age factors (young scene: primes 19-22 cost the most). */
  ageFactor: { u18: 0.9, a19_22: 1.1, a23_24: 0.9, a25plus: 0.75 },
  potentialPerPoint: 0.02,
  potentialCap: 1.3,
  repComfortBase: 62,
  repComfortSlope: 0.35,
  /**
   * PROVISIONAL (30/10) — ECONOMY-CONTRACT §6 decision 5, option B (M6 lever
   * 1): the comfort level (repComfortBase + repComfortSlope × rep) stops
   * here, so a star always carries a premium — at rep 100 a 90 pays ×1.16
   * and a 95 ×1.36 (P2b). rc.31: no cap (`null`; comfort reached 97 at rep
   * 100, so nobody below 97 paid a premium there).
   */
  repComfortMax: 86 as number | null,
  repPremiumPerPoint: 0.04,
  repPremiumCap: 2.0,
  askJitterPct: 0.08,
  // ECO-03 (R47): `subRoleFactor` 0.4 (the "signed as a sub" discount) is
  // gone — the lineup slot never prices a contract.
  coachFactor: 0.35,
  /** Wage and fee inflation — read only in CAREER_ECONOMY.indexMode "rc31" (M1: the one index). */
  inflationPerSeason: 1.08,
  /** "Ambitious" renewal premium when player prestige > org rep tier 2+ splits. */
  ambitionRenewalMult: 1.25,
  /** Overall from which a player reads "ambitious" at a sub-tier-3 org. */
  ambitiousOverall: 88,
  blockbusterRefusalRenewalMult: 1.1,
  lengthDiscountPerSeason: 0.95,
  /**
   * rc.35 (front N, Miguel on rc.34: "starting wages feel too high"; on
   * Normal the veterans went broke right after hiring a coach): the
   * founders' founding deals pay this share of their market ask
   * (`careerFlow.squadFromOffer` — they sign for the project). The starting
   * budget still reads the full ask (CAREER_ECONOMY.startingBudgetWeeks), so
   * every roster starts with more weeks of runway. Renewals reprice at the
   * normal ask (the raise cap spreads it). 1 = rc.34.
   */
  foundingWageMult: 0.85,
  /**
   * rc.36 (POL-04, Miguel on rc.35: one start budget for every roster — so
   * "the veterans' founding wages must fit it"): an offer's founding weekly
   * bill (after foundingWageMult) is at most the start budget ÷ these weeks;
   * above it the three founding wages are scaled down together
   * (`economy.foundingWagesFor`, never under minSalary). The weeks are
   * BAL-05's runway (the balanced roster's in a median region), so every
   * roster still starts with at least that runway on the flat budget: on
   * Normal the journeymen's ~$770 a week (up to $970) fits $500, the
   * balanced (p50 $430) only trims in its dearest regions, the prospects
   * never. null = rc.35 (no fit).
   */
  // rc.36.3: a founding squad can survive a season of slow sporting progress.
  // Only NEW founding contracts; existing signed wages remain frozen.
  foundingFitWeeks: { easy: 44, normal: 32, hard: 18 } as Record<string, number | null>,
  /**
   * PROVISIONAL (30/10) — ECONOMY-CONTRACT §6 decision 2, option B (M2,
   * ROAD-TO-WORLDS-DECISIONS R58): renewing a player you already have.
   * "capFloor": ask = min(fresh ask, max(current wage × renewalRaiseCap,
   * fresh ask × renewalMarketFloor)), then the ambition premium and the
   * Blockbuster-refusal surcharge on top; a declining veteran renews at his
   * lower fresh ask. rc.31 priced the plain fresh ask (renewalAskFor):
   * switch back with "fresh" (a refused Blockbuster's surcharge stays — the
   * rc.32 fix of a surcharge that was never applied, R54/R58).
   */
  renewalRule: "capFloor" as "capFloor" | "fresh",
  /** M2, PROVISIONAL (30/10, decision 2-B): the raise cap — a renewal asks at most this × his current wage (contract range 1.3–2.0). */
  // rc.36.2: a firmer raise for developed players, keeping the breakout jump guard.
  renewalRaiseCap: 1.75,
  /** M2, PROVISIONAL (30/10, decision 2-B): the market floor — never under this share of his fresh ask (contract range 0.4–0.65). */
  renewalMarketFloor: 0.6,
  /**
   * rc.33 (2-B, Claude's call — tested at Gate 2): the most one renewal
   * multiplies his current wage, the market floor included. A breakout
   * prospect climbs to his value over two renewals, not one: rc.33's first
   * re-measure had the prospects' renewals at ×3.9 p50 / ×12 p90 (up to
   * ×25), which broke every hands-off prospects career in EU/NA on Normal.
   * rc.39 F6 (R100): 2.5 → 4.0 (with CAREER_RENEWAL_TENURE.jumpMax 5.0). On
   * ×2.5 a developed wonderkid renewed at 2–5 % of his market ask and the
   * youth path won 52 % of Normal careers against 0–5 % for every other
   * style; the flatter curve above (growthPerPoint 1.17) is what keeps the
   * hands-off payroll whole at the larger step.
   */
  renewalMaxJump: 4.0,
  /**
   * rc.33 (ECONOMY-CONTRACT M6 lever 3, the title raise; Claude's call —
   * tested at Gate 2): a player renews dearer for the titles the user won
   * while he was in the squad over the last `windowSeasons` seasons (this one
   * included): +perMajorOrWorlds for a Major or Worlds title, +perRegional
   * for a regional title, at most +max, on top of the renewal rule. Winning
   * carries its own costs (contract e): the brake on the snowball that
   * renewalMaxJump's development dividend would otherwise feed.
   */
  titleRenewalPremium: { perMajorOrWorlds: 0.1, perRegional: 0.05, max: 0.3, windowSeasons: 2 },
} as const;

export const CAREER_CONTRACT = {
  /**
   * ECO-03 (R47): squad slots (R3: three starters + one reserve). A signing
   * that would exceed it names who leaves, in the same operation.
   */
  squadCap: 4,
  maxSeasons: 3,
  releaseFeeFactor: 0.5,
  /** Exclusive re-sign window for the user's own expiring players: split 3. */
  resignPrioritySplit: 3,
} as const;

export const CAREER_TRANSFER = {
  feePerRemainingSplit: 1.4,
  minFee: 2_500,
  signingBonusPct: 0.15,
  /**
   * v0.3 unified market value: value = salary-curve ask (rep/jitter-neutral)
   * × valueMultiple. EVERY fee derives from it — AI↔AI fee fiction, AI bids
   * for user players, user buys — so same-OVR players stop pricing 6× apart
   * (the old ask × synthetic-splits-remaining formula).
   */
  valueMultiple: 3.2,
  /** AI↔AI fee fiction band around value (news numbers stay plausible). */
  aiFeeBand: [0.85, 1.15] as const,
  /** User buys under-contract: fee = value × (base + perSplit × remaining). */
  contractLoadBase: 0.7,
  contractLoadPerSplit: 0.15,
  /**
   * v0.3 incoming-bid pressure — bids can land on ANY window day:
   * daily chance = base + perStar × |squad OVR ≥ starOverall|
   *              + perProspect × |age ≤ prospectAgeMax && upside ≥ prospectUpside|,
   * capped; at most maxBidsPerWindow per window, bidCooldownDays apart.
   * AI GMs hunt developing prospects too, not only the best player.
   */
  poachDailyBase: 0.055,
  poachPerStar: 0.03,
  poachPerProspect: 0.02,
  poachDailyCap: 0.18,
  starOverall: 82,
  prospectAgeMax: 18,
  prospectUpside: 6,
  maxBidsPerWindow: 2,
  bidCooldownDays: 2,
  /**
   * ECO-03b (ROADMAP Etapa 2, decided 29/10 — R47): the career's FIRST
   * transfer window (season 0's preseason window, windowIdx 0 = weeks 1–2 of
   * "Season 1" in the UI) is bid-free for the user's players: no AI bid
   * (`incomingBidForDay`) and no scripted Blockbuster bid (the beat degrade in
   * `processDayArrival`). From the next window on, bids arrive as before. The
   * guard is `market.userBidsBlocked`.
   */
  firstWindowBidFree: true,
  /** AI bid fee = marketValue × this band (selling should tempt). */
  aiBidRange: [1.0, 1.35] as const,
  blockbusterFeeMult: 1.5,
  // rc.33 — ECO-12 (Miguel, 30/10; withdraws decision 8-B): rc.32's "List
  // for sale" (`listingEnabled`, `listingOfferRange`, `listingOfferDays`) and
  // the late signing (`lateSigningDays`) are gone; random AI bids stay. A
  // future update rethinks selling (ECO-06).
  /**
   * R135 (ECO-06): a player the user sold or traded away does not sign for
   * him again before this many seasons have passed (`CareerSave.soldOn`,
   * `transferList.buyBackLocked`). Without it, selling at a buyer's ceiling
   * and buying him back in the next window, on a day his new contract makes
   * the fee cheap, pays the difference every time.
   */
  buyBackLockSeasons: 1,
  /**
   * R135 (ECO-06, 17/11/2026): the transfer list. The user lists a squad
   * player with an asking fee inside `askRange` × his market value; after
   * `answerDays` window days one org of his region that would field him
   * answers. Its ceiling is market value × `buyerRange` (one draw per player
   * and window, so re-listing never re-rolls it) plus `premiumShare` of the
   * youth / reach premium an unsolicited bid pays (CAREER_TALENT.bidPremium):
   * on average selling on request pays less than being poached, and it never
   * reaches a poach's top (`aiBidRange`); the two bands overlap. An ask at
   * or under the ceiling is paid in full; up to `counterReach` above it draws
   * a counter-offer at the ceiling; higher, nobody answers. Window rules
   * apply: the first window is closed (`firstWindowBidFree`) and the resale
   * lock holds (`CAREER_VALUATION.resaleLockWindows`). The late signing does
   * not come back. `engine/career/transferList.ts`.
   */
  listing: {
    enabled: true,
    maxListed: 2,
    askRange: [0.7, 1.6] as const,
    /** The ask slider's step, as a share of his market value. */
    askStep: 0.05,
    answerDays: [1, 3] as const,
    buyerRange: [0.85, 1.15] as const,
    premiumShare: 0.5,
    counterReach: 0.25,
    /**
     * A player who arrived less than `shortTenureSeasons` ago is worth only
     * `shortTenureShare` of the ceiling to a buyer, and of a trade's credit.
     * A free agent costs no fee, so signing one to sell him on a few weeks
     * later would print money; a season at the club is what makes him worth
     * his value to someone else. Founders (no signing day) are never
     * discounted. `transferList.shortTenure`.
     */
    shortTenureSeasons: 1,
    shortTenureShare: 0.6,
  },
  /**
   * R135 (ECO-06): a player-for-player trade with an AI org, answered after
   * `answerDays` days. The org credits the user's player at market value ×
   * `creditRange` (one draw per pair and window) plus `premiumShare` of the
   * bid premium, against the fee a plain buy of its player would cost. The
   * user's cash covers a shortfall; the org never pays a difference (decision
   * 7-A: no AI money). It refuses a player more than `maxDowngrade` overall
   * below the one it gives up, and a proposal short by more than
   * `counterMaxShare` of the fee; a smaller gap comes back as a counter in
   * cash. The incoming player passes every signing gate and signs at his ask.
   * The listing's short-tenure discount applies to the credit too.
   */
  trade: {
    enabled: true,
    maxPending: 1,
    answerDays: [1, 3] as const,
    creditRange: [0.85, 1.05] as const,
    premiumShare: 0.5,
    maxDowngrade: 8,
    counterMaxShare: 0.6,
  },
  /**
   * rc4 F4 (R397–R403): every purchase of a player under contract is a fee
   * offer his org answers in days (`transferList.feeOffer*`); `enabled` false
   * = rc.3's instant buy. The org's floor is drawn per player and window in
   * `reserve` (a share of his asking fee): at or above it the org agrees; up
   * to `counterReach` under it, it counters at the floor plus `counterShare`
   * of the way to the ask; lower, it refuses. The answer takes `answerDays`
   * by the share offered (`full` from 100 %, `fast` from `fastFrom`, else
   * `slow`), never past the window's close; an offer made on the last day is
   * answered when the day turns. `maxOpen` offers at once, `maxTries` per
   * player and window; `range` is the slider's share of the ask, `step` its
   * notch (a share of the ask).
   */
  feeOffer: {
    enabled: true,
    range: [0.6, 1.2] as const,
    step: 0.01,
    reserve: [0.8, 1.0] as const,
    counterReach: 0.12,
    counterShare: 0.5,
    answerDays: { full: [1, 1] as const, fast: [1, 2] as const, slow: [1, 3] as const },
    fastFrom: 0.9,
    maxOpen: 3,
    maxTries: 3,
  },
  /**
   * rc4 F4 (R405–R406): the real moves into the opening season of the club
   * era (2026 → 2027 cards) sit in its first window's history, and the
   * players who moved carry "Just signed" (no user offer, no AI move) until
   * window `lockUntilWindow` opens (1 = the winter window).
   */
  openingMoves: { enabled: true, lockUntilWindow: 1 },
} as const;

// rc.37 F1 — market, valuation and renewals (ROADMAP-NEXT-2026-11-05 §3 F1).
// Every new F1 tunable lives here; the integration bumps BALANCE_VERSION.
export const CAREER_VALUATION = {
  /**
   * The resale lock (F1 package 2): a player the user signed takes no sale —
   * no AI bid, no Blockbuster bid — in the window he signed in nor in the
   * next this many windows (the Worlds window's next is the next season's
   * preseason). Signed between windows, the next window is locked.
   * `market.resaleLocked`; 0 = rc.35's rule (the signing window only).
   */
  resaleLockWindows: 1,
} as const;

/**
 * Valuation by talent (F1 package 2). ONE helper (economy.talentFactorsFor)
 * feeds marketValueFor, computeSalaryAsk and the salaryAskFactors readout, so
 * a fee, an AI bid, a free agent's wage and a renewal read the same factors;
 * market.valueInputOf / askInputOf build every input. The defaults reproduce
 * rc.36 exactly for any price without an arc at age 19+ (and an u18 with a gap
 * ≤ 3), and for any price with an arc at age 19+ whose reach gap equals his
 * raw gap and is ≤ 10. rc.36's keys stay and are still read:
 * CAREER_SALARY.ageFactor, potentialPerPoint / potentialCap (the no-arc
 * fallback; tier 1 equals potentialPerPoint), CAREER_TRANSFER.prospect* /
 * poach* (the bid chance).
 */
export const CAREER_TALENT = {
  /**
   * The upside factor, in tiers, on his REACH gap: the potential the age clock
   * still lets him close, min(potential − overall, CAREER_DEV.seasonGainCap ×
   * ceil(peakAge + plateauYears − age)), 0 once past his plateau, never his
   * hidden peakOffset. Each tier adds perPoint per point of reach gap up to
   * upTo: ×1.20 at 10 (= rc.36), ×1.40 at 15, ×1.70 at 20, ×2.34 at 28 (a 60/99
   * tops at ×3.22). rc.36 stopped at ×1.30 from gap 15, so a 70/98 priced like
   * a 70/85 (now 1.67×). The first slope must equal
   * CAREER_SALARY.potentialPerPoint (the bulk stays bit-identical; a test pins it).
   */
  /**
   * rc.46 (R121, Miguel's playtest 11/11: "I signed nass very early and won
   * Worlds in 2025"): a young player who can still reach the elite. In the
   * rc.45 runs nass (87 at 18, potential 97) cost a $145k fee and $41k a
   * split, grew to 95 in one season and kept that wage for three, against
   * $530k and $160k for a ready 93. From a reachable top of `fromPotential`
   * his value and wage ask are multiplied by 1 + `valuePerPoint` a point of
   * that top above `fromPotential` - 1, in full from a reach gap of
   * `valueFullGap` (a 92 who can reach 93 pays a fifth of it), never above
   * `valueMax`: an 87 who reaches 97 pays x2.0. `gateShare` can also make him
   * sign later (the reputation gate would read his overall + that share of
   * the gap to his potential while he is still growing); rc.48 (R129) turned
   * it off, 0.4 in rc.46 asked too much reputation, so the gate reads the
   * overall alone again. Everyone under `fromPotential` is priced as before.
   * valuePerPoint 0 and gateShare 0 = rc.45.
   */
  elite: { fromPotential: 93, valuePerPoint: 0.2, valueFullGap: 5, valueMax: 2.2, gateShare: 0 },
  upsideTiers: [
    { upTo: 10, perPoint: 0.02 }, // "promising" from CAREER_TRANSFER.prospectUpside (6)
    { upTo: 15, perPoint: 0.04 }, // "high potential"
    { upTo: 20, perPoint: 0.06 }, // "exceptional"
    { upTo: 99, perPoint: 0.08 }, // "generational"
  ] as readonly { upTo: number; perPoint: number }[],
  /**
   * Young age never makes a talent cheaper: an u18 keeps
   * CAREER_SALARY.ageFactor.u18 (0.9) up to this reach gap...
   */
  u18TalentRampFrom: 3,
  /**
   * ...and prices at the 19–22 factor (1.1) from this reach gap
   * (= CAREER_TRANSFER.prospectUpside), linear between (gap 4 ×0.967, 5
   * ×1.033). Both 0 = no u18 discount for anyone.
   */
  u18TalentRampTo: 6,
  /**
   * AI bid weight (market.incomingBidForDay): a talent — reach gap ≥
   * CAREER_TRANSFER.prospectUpside, at any age — adds talentBidPerGap × his
   * reach gap, at least talentBidMin (rc.36's inline +8 for an u18 prospect)
   * and at most talentBidMax: a 70/98 at 17 weighs 29 (rc.36 9), an 85/95 at
   * 19 31 (rc.36 21). The daily chance keeps rc.36's formula, counted over the
   * players a bid may target.
   */
  talentBidMin: 8,
  talentBidPerGap: 1,
  talentBidMax: 30,
  /**
   * rc.43 (R114, Miguel's playtest 10/11: "the bids for young players with a
   * high overall are still very low, and potential is not valued in a bid").
   * R100's flatter ask curve (1.20 → 1.17 a point) cut an 85's market value by
   * about 30 %, and every AI bid with it. An AI bid for a user player
   * (market.incomingBidForDay only — never his ask, his renewal or a fee the
   * user pays) is multiplied by 1 + `young` (age ≤ `youngAgeMax`) + `perGap` ×
   * his reach gap, the sum at most `max`: an 85/92 at 20 draws ×1.48, an
   * 85/85 at 27 ×1. All 0 = rc.41.
   */
  bidPremium: { young: 0.2, youngAgeMax: 21, perGap: 0.04, max: 0.6 },
} as const;

/**
 * Renewal convergence (F1 package 3, renewal.renewalTermsFor). A player's
 * FIRST renewal at the club (SquadPlayer.renewalCount 0) and every renewal
 * while he has at most protectedTenure seasons there keep rc.36's rule
 * exactly — the initial protection (CAREER_SALARY.renewalMarketFloor 0.6,
 * renewalMaxJump ×2.5). From then on each season with the club lifts the jump
 * a step (×2.75, then ×3.0), so a developed player — a formed prospect whose
 * value outgrew his wage, bound by the jump — renews ever closer to his market
 * ask instead of a fraction of it (the spec's promising player: 58 % → 71 % of
 * market at his second 3-season renewal; a wonderkid on 1-season deals 28 % →
 * 88 % by season 6); the floor stays rc.36's (floorPerSeason below); the top
 * stays bounded.
 */
export const CAREER_RENEWAL_TENURE = {
  /** Seasons with the club (seasonIndex − joinedSeason at pricing) that renew on rc.36's rule. */
  protectedTenure: 2,
  /**
   * Each season past it lifts the market floor by this share of his core
   * fresh ask, up to floorMax. 0 / 0.6 = rc.36's floor, measured (career-arc
   * bot, 7 regions × Normal/Hard): a 0.1-a-season floor up to 0.9 (the design
   * panel's default) reprices ORDINARY players whose wage lagged the money
   * index, +33–50 % at their third renewal, and sent the median hands-off
   * career (autopilot, balanced) to the Backer (Normal 0 → 1 of 7, Hard end
   * balance p50 $63k → $5k); 0.05 up to 0.7 still did on Normal. A developed
   * player is jump-bound — the jump ladder below converges him — so the floor
   * stays. Raise these to bring a floor ladder back.
   */
  floorPerSeason: 0,
  floorMax: 0.6,
  /** Each season past it lets one renewal multiply his wage by this much more than renewalMaxJump (×2.75, then ×3.0)... */
  jumpPerSeason: 0.25,
  /**
   * ...up to this: one notch above the first renewal (rc.33 broke hands-off
   * prospects careers at ×3.9 p50). With premiumMax no renewal multiplies a
   * wage by more than 3.0 × 1.45 = ×4.35 (rc.36 ×4.47). Fallback if the
   * battery's hands-off prospects payroll breaks: 2.75. rc.39 F6 (R100):
   * 3.0 → 5.0 (×4.0, ×4.25 … ×5.0 by tenure; measured p90 ×6.2 a renewal).
   */
  jumpMax: 5.0,
  /**
   * rc.39 F6 (R100): the jump by difficulty — the ladder above (first jump
   * and jumpMax alike) times this. The larger step fits Normal's and Easy's
   * income; on Hard it broke the careers that renew everyone (battery-paired,
   * 77 careers: insolvency 18 % → 27 %, hands-off prospects 64 %, Worlds
   * titles 9 % → 1 %). 1 = the same ladder on every difficulty. Hard 0.625 =
   * rc.37's ladder (×2.5 first, ×3.125 at most): paired arms on Hard put the
   * insolvency at 23 % (×4.0), 18 % (×3.25) and 11–14 % (×2.5; staging 14 %).
   */
  // rc.43 (R117): Normal 1 -> 0.625, Hard's ladder (first jump x2.5, at most x3.125; rc.37's). On x4.0 the youth careers' payroll rose
  // 5-30 % from season four with no income to match and their top quartile stopped at 88-90 by season seven (rc.38: 93-96).
  // x3.25 was measured too: it left the titles by 2027 where x4.0 had them (1 in 63), x2.5 gave 4.
  jumpScaleByDifficulty: { easy: 1, normal: 0.625, hard: 0.625 } as Record<string, number>,
  /**
   * The top's extremes: ambition × refused-Blockbuster surcharge × (1 + title
   * premium) on a renewal never above this (rc.36 up to ×1.79). 1.45 keeps
   * the dominant team's title brake whole (Blockbuster + 3 titles = 1.43); a
   * stack under the cap keeps rc.36's path verbatim.
   */
  premiumMax: 1.45,
  /**
   * ...and repPremium × that stack never above this × his rep-neutral price
   * (rc.36 reached ×3.40 for a 95 at rep 30): the applied cap is
   * min(premiumMax, premiumStackCap / repPremium).
   */
  premiumStackCap: 2.2,
  /**
   * rc.37 F6 (experiment lever, off): a VALUE floor the jump never caps — a
   * renewal never prices below this share of his core fresh ask, by his
   * renewalCount at the club (index 0 = his first renewal, the last entry for
   * every later one). The rc.37 floor above (renewalMarketFloor 0.6) is held
   * at maxJump × his wage, so a developed wonderkid renews at 2–5 % of his
   * market ask (battery 06/11, RELATORIO-COMPLETO Parte 7). 0 everywhere =
   * rc.37's rule exactly.
   */
  valueFloorByRenewal: [0, 0, 0] as readonly number[],
} as const;

/**
 * rc.37 F6 (experiment levers, off): a region's scene strength for the user's
 * climb, with the Worlds slots untouched (Miguel, 09/11: the slots stay, the
 * deepest pools stay the hardest). The battery (06/11) sent Normal careers
 * to the Worlds by S10 in 100 % (SSA, median S1) down to 4 % (EU).
 *  - `shift`: rating added to the AI sides of the regional-level events
 *    (`tiers`) of that region, beside the difficulty's opponentRatingShift
 *    (`rating.difficultyShift` carries both, so seeding and field quality,
 *    which read the intrinsic rating, are unchanged). Major and Worlds never
 *    read it.
 *  - `starterOvrOffset`: added to the overall AND potential of the three
 *    founding roster offers in that region (the user's day-one strength).
 * 0 everywhere = rc.37 exactly.
 */
export const CAREER_REGION_FIELD = {
  tiers: ["qualifier", "regional"] as readonly string[],
  // rc.39 F6 (R101): the easy regions start slower. Paired triage (P2): the
  // first Worlds of SSA and APAC moves from S2 to S3, APAC's reach by S10
  // 100 % → 67 %; EU, NA, SAM and MENA untouched.
  shift: { NA: 0, EU: 0, SAM: 0, MENA: 0, OCE: 0.5, APAC: 1.5, SSA: 2 } as Record<Region, number>,
  /**
   * ...times this by the career's difficulty. The doses above were measured
   * on Normal; on Hard (AI sides already 0.4 stronger) the same scene sent
   * APAC's Worlds reach from 100 % to 0–14 % and SSA's from 71–75 % to
   * 25–29 % (paired arms PK-H, HX0). Hard keeps the slower start (the
   * founders' offset cannot read the difficulty: the wizard shows the roster
   * before the difficulty is picked) without the stronger scene.
   */
  shiftScaleByDifficulty: { easy: 1, normal: 1, hard: 0 } as Record<string, number>,
  starterOvrOffset: { NA: 0, EU: 0, SAM: 0, MENA: 0, OCE: -2, APAC: -3, SSA: -4 } as Record<Region, number>,
  /**
   * rc.39 F6 (R102): the counterpart of chemistry by time together. A stable
   * squad now reaches 100 % (rc.38: 67–75 % for most, worth about +0.5 rating
   * on Normal), which is felt where titles are decided. Rating added to every
   * AI side of these tiers, in every region, beside the difficulty's shift
   * (carried in difficultyShift like `shift`). The climb — qualifiers and
   * regionals — is untouched. 0 = rc.38.
   */
  tierShift: { major: 0, worlds: 0 } as Record<string, number>,
  /**
   * v2.1 Mundo vivo M3 (R143, FEATURES.worldLife only): the early regional
   * ramp. The real EU field sits 95–96 from the first season (SAM 87 → 93)
   * while every region starts with the same budget and founders, so a new
   * club in EU never reaches the first result that pays for its growth
   * (docs/MUNDO-VIVO-M3.md). Rating added to the AI sides of the `tiers`
   * events of that region, like `shift` (carried in difficultyShift: the
   * players' ratings and the seeding never change; Major and Worlds never
   * read it), times the difficulty's scale, at full strength through
   * `fade.fullThrough` (seasonIndex) and linearly gone at `fade.goneAt`.
   * Hard stays as it is (Miguel, 20/11).
   */
  earlyShift: { NA: -1.5, EU: -5, SAM: 0, MENA: 0, OCE: 0, APAC: 0, SSA: 0 } as Record<Region, number>,
  earlyShiftScaleByDifficulty: { easy: 1, normal: 1, hard: 0 } as Record<string, number>,
  earlyShiftFade: { fullThrough: 4, goneAt: 9 },
  /**
   * v2.1 Etapa 1 close (R146, FEATURES.worldLife only): the Worlds spread of
   * the early seasons. The dataset seasons hand EU the deepest top of the
   * field, so the AI Worlds went EU in 79 % of seasons 1–8 (NA 16, the rest
   * 5; 10 careers, WORLDTOP=1). Rating added to each AI side of a WORLDS by
   * its own region (carried in difficultyShift: the players' ratings, the
   * seeding and every other event never read it; the user's side never
   * moves), every difficulty, full through `fade.fullThrough` (seasonIndex)
   * and linearly gone at `fade.goneAt`, where M2.1's renewal already keeps
   * the spread (seasons 10+: EU 49, NA 36, the rest 15). The others are lifted
   * rather than EU cut, so the top of the field (the user's Worlds) stays as
   * hard: EU −1.25 alone doubled a 97 side's early title odds. Measured
   * (AI-only replay, seasons 1–8): EU 57, NA 30, MENA 10, SAM 3; a 97 user
   * side's title odds 14.2 % → 14.4 %; the world's players unchanged.
   * v2.2.9: with explicit annual anchors and intact trios, keeping the old
   * fullThrough=5/goneAt=8 overcompensated NA/MENA in 2024–26. Keep the
   * initial values through 2022–23, then fade in 2024–25 to zero in 2026.
   * Paired production-flag measurements: docs/balance/2026-12-01-rtw-retune.md.
   */
  worldsRegionShift: { NA: 1, EU: -0.5, SAM: 1.5, MENA: 1, OCE: 0.5, APAC: 0.5, SSA: 0.5 } as Record<Region, number>,
  worldsRegionShiftFade: { fullThrough: 2, goneAt: 5 },
} as const;

/**
 * rc.37 F6 (experiment lever, off): the title defence. The battery's paired
 * test raised the opponents of the user's FIRST Worlds (+0.5: −19 % titles);
 * this raises them only once the user holds a Worlds title — rating added to
 * the AI sides of the user's Worlds per title held (stats.titlesWorlds), up
 * to maxTitles, carried in difficultyShift. 0 = rc.37.
 */
export const CAREER_TITLE_DEFENSE = {
  worldsShiftPerTitle: 0,
  maxTitles: 1,
} as const;

/**
 * rc.39 F6 (R106 — a lever, OFF until Miguel approves a dose): rivals rise
 * against a dynasty. In the endless a champion wins the Worlds in 54 % of the
 * following seasons (squad ~96 against AI sides at 90–93), and lifting every
 * Worlds opponent (CAREER_TITLE_DEFENSE, measured +0.5 / +1.0) brakes little
 * and bankrupts champions through early exits. This lifts only the
 * `rivals` strongest AI sides of the user's Major and Worlds fields, by
 * `shiftPerTitle` per Worlds title the user won in the last `windowSeasons`
 * finished seasons, up to `maxShift`: the early rounds (and their prize) stay
 * as they are, the semi-finals and the final become a contest, and when the
 * dynasty stops winning the rivals come back down. Carried in difficultyShift
 * like every other field shift. shiftPerTitle 0 = off (rc.38 exactly).
 */
export const CAREER_DYNASTY = {
  tiers: ["major", "worlds"] as readonly string[],
  windowSeasons: 3,
  rivals: 3,
  shiftPerTitle: 0,
  maxShift: 3,
} as const;

export const CAREER_SPONSOR = {
  /**
   * v0.2: tiers rescaled to the garage-org economy and each carries PERKS —
   * gear discounts and free bootcamps — so a better sponsor visibly upgrades
   * the org's toolbox, not just the bank line.
   */
  /**
   * rc.33 — M7 (decision 9-B, "tune after M1–M3 are measured"; Miguel,
   * 30/10: Claude decides, Miguel tests): the tier bases per split, season-0
   * money (rc.32: $1.5k / $6k / $18k / $45k). Sized so that, with no
   * founding partner (ECO-07), a newcomer playing normally pays its way and
   * payroll ÷ guaranteed income (b3) moves toward 1.0–2.0, while a spender
   * still breaks on Normal and Hard. The money goes where the newcomer is:
   * T1 at the top of the contract's range ($3–5k) carries a founding roster
   * (b3 ≈ 0.9–1.2 at the first offer), T2 doubles. The top tiers stay below
   * the contract's candidates ($30–40k / $55–65k): measured, T3 and T4
   * holders already sat at b3 1.5 / 1.1 with $26k / $50k, and the snowball
   * (e1) is the binding limit there — a reputation-90 org on a cheap squad
   * took ~6× its payroll in guaranteed money at $35k / $60k. So T3 +22 %,
   * T4 as rc.32. Bonuses, gates and perks unchanged.
   */
  tiers: [
    { tier: 1, repGate: 0, base: 5_000, bonus: 750, objective: "enterEvents", gearDiscountPct: 0, freeBootcampsPerSeason: 0 },
    { tier: 2, repGate: 25, base: 12_000, bonus: 3_000, objective: "regionalTop8", gearDiscountPct: 20, freeBootcampsPerSeason: 0 },
    { tier: 3, repGate: 50, base: 22_000, bonus: 9_000, objective: "majorQualify", gearDiscountPct: 35, freeBootcampsPerSeason: 1 },
    { tier: 4, repGate: 75, base: 45_000, bonus: 25_000, objective: "majorTop4", gearDiscountPct: 50, freeBootcampsPerSeason: 2 },
  ] as const,
  signingBonusSplits: 1,
  /**
   * v0.3: tier base/bonus grow ×this^seasonIndex at offer time (new deals).
   * Read only in CAREER_ECONOMY.indexMode "rc31" (M1: the one index).
   */
  growthPerSeason: 1.1,
  /**
   * ECONOMY-CONTRACT M3 (rc.32, decision 3-A) — the founding partner, a
   * day-one tier-0 deal. Base per split = payrollShare × the founding wage
   * bill (fixed at creation, then on the money index), objective "enter
   * events", no signing bonus. It runs until the first real deal or the end
   * of season index `throughSeasonIndex`, whichever is later — alongside a
   * real deal signed earlier.
   * rc.33 — ECO-07 (Miguel, 30/10: "no day-one founding partner"):
   * `enabled: false` grants none — not on a new career, not to an older save
   * at load. `honourRunning: true`: a deal an rc.32 career already holds is
   * paid to its own end condition (a signed deal is honoured; nothing new is
   * granted). `enabled: true` restores rc.32 (the backfill included).
   */
  founding: {
    enabled: false,
    honourRunning: true,
    payrollShare: 0.7,
    throughSeasonIndex: 1,
    /**
     * rc.34 — SPONSOR-CONTRACT S6 (decision 5-A, as Miguel adjusted it to
     * ECO-07/08: no day-one partner any more, so this only touches an rc.32
     * career still running one, `honourRunning`): the handover tapers instead
     * of a cliff. Through season index `throughSeasonIndex` the partner pays
     * in full whatever deal is held; from then, starting with the first real
     * deal (or at that season's first Monday when one is already held), it
     * pays these shares of its base, one split each (each split boundary
     * moves a step), then ends. [] restores rc.33's cliff (it ends at once).
     */
    taper: [2 / 3, 1 / 3] as readonly number[],
  },
  /**
   * Misses within a deal before the renewal drops one tier. Never clawbacks.
   * rc.34 (decision 7-A): the meter stays on Steady deals (and deals from
   * before rc.34); fines replace it on Balanced and Bold deals — one
   * consequence per miss.
   */
  patienceMisses: 3,
  /**
   * rc.34 — ECO-04, SPONSOR-CONTRACT S1 (Gate 3a, 30/10: decisions 2-A, 3-A).
   * Each decision offers three deals at the best tier the reputation allows
   * (a Steady deal that missed `patienceMisses` goals renews one tier lower),
   * one per profile. A profile shares its own ceiling between weekly pay, a
   * fixed part (paid on signing, or — Bold — the day its first goal is
   * reached) and a bonus per goal, sets every split's goal at its word, and
   * runs for `lengthSplits` splits (6 = two seasons, 3 = one season, 1 = one
   * split). Each ceiling is sized so the deal's expected value at its first
   * goal's chance equals the tier's value for the Mondays it pays (s1).
   * Claude's values (Miguel fixed the decisions, not the shares): the
   * contract's candidates for Steady and Balanced with 5 points moved from
   * the weekly pay to the signing payment (measured: at 0.8 / 0.65 the
   * weekly part outgrew rc.33's base — payroll ÷ guaranteed 0.7 at S2–S3,
   * under band b3, and fewer tight Mondays, e3), and Balanced's fine 0.15
   * of a bonus, not 0.25 (0.25 put 14–24 % of the seasons over two weeks of
   * payroll in fines, s3 ≤ 10 %); Bold's weekly share 0.35 and
   * bonus 0.45 sit outside the candidate ranges (50–85 % / 10–35 %) because
   * Bold's goals are Stretch goals — at the candidates (0.5 / 0.3), the
   * ceiling that keeps its expected value level makes Bold's weekly pay the
   * HIGHEST of the three, the opposite of the profile.
   *
   * rc.34 review (P3): the weekly pay is no longer a share of that ceiling.
   * Sized at the goal's chance, the ceiling grew as the chance fell, so a
   * Stretch goal near its floor (`wordMin.stretch`) still lifted Bold's
   * weekly pay above Balanced's, at times above Steady's (1 decision in 6
   * of the review's grid). `weeklyOfValue` is now the weekly pay as a share
   * of the tier's value a Monday — the same whatever the goal, so it reads
   * Steady ≥ Balanced ≥ Bold in every decision. The goal's chance moves only
   * the rest of the deal's value, shared between the fixed part and the
   * bonuses in the ratio `fixedShare` : `bonusShare` (unchanged) and sized so
   * the expected value still equals the tier's value (s1). Claude's values:
   * what the old shares paid at the profile's own word — Steady 0.75–0.78,
   * Balanced 0.67–0.73 — and Bold below Balanced (0.61–0.82 there, 0.72 at
   * its word's chance): 0.65, a tenth less sure money than before at its
   * word, the rest moved to its milestone and bonus.
   */
  /*
   * rc.35 — front S (Miguel, playtesting rc.34: "Steady pays more than
   * Balanced, which pays more than Bold — makes no sense"). The profiles are
   * priced by RISK now, not at equal expected value: each pays a share of
   * the tier's value for its Mondays — `ceilingOfValue`, the most it pays —
   * Bold the most, Steady the least; `weeklyOfCeiling` of that ceiling is the
   * weekly pay (so weekly pay also reads Bold ≥ Balanced ≥ Steady), the rest
   * is the fixed part and the bonuses in the `fixedShare` : `bonusShare`
   * ratio. The price of Bold's money is its goal (the hardest of the three)
   * and its fine: `fineShare` × a bonus, at most `fineCapWeeks` weeks of the
   * deal's weekly pay a miss (Steady none, Balanced 1, Bold 2), and never
   * more than `fines.seasonCapWeeks` weeks in a season. Claude's values,
   * measured on the probe's C10 / C11 (insolvency bands kept).
   */
  profiles: {
    steady: { ceilingOfValue: 0.95, weeklyOfCeiling: 0.82, fixedShare: 0.15, fixedKind: "signing", bonusShare: 0.1, fineShare: 0, fineCapWeeks: 0, word: "likely", lengthSplits: 3 },
    balanced: { ceilingOfValue: 1.2, weeklyOfCeiling: 0.72, fixedShare: 0.15, fixedKind: "signing", bonusShare: 0.25, fineShare: 0.3, fineCapWeeks: 1, word: "even", lengthSplits: 3 },
    bold: { ceilingOfValue: 1.5, weeklyOfCeiling: 0.66, fixedShare: 0.2, fixedKind: "milestone", bonusShare: 0.45, fineShare: 0.6, fineCapWeeks: 2, word: "stretch", lengthSplits: 3 },
  } as const,
  /**
   * rc.35 — front S: the sponsor side of the progression ladder
   * (`sponsorDeals.sponsorAccessFor(level)`; front P's unlock ladder calls
   * it — until then the level is the reputation tier, economy.repTierOf).
   * Each row holds from `minLevel`: how many offers a decision brings (2 =
   * Steady and Balanced, no Bold), the best tier a brand may be, and whether
   * its brands are "global" (`valueMult` more money, and `globalBootcamps`
   * free bootcamps a season, at least the tier's). Early sides see two safe
   * offers; "better sponsors" add Bold and pay more (a bootcamp's worth);
   * global sponsors pay the most.
   */
  access: {
    levels: [
      // rc.35 integration: before the "local sponsors" rung (rep 10, with the
      // generic coach) only the smallest local deals; the rung opens tier 2.
      { minLevel: 0, offers: 2, boldAllowed: false, tierCap: 1, global: false, valueMult: 1 },
      { minLevel: 1, offers: 2, boldAllowed: false, tierCap: 2, global: false, valueMult: 1 },
      { minLevel: 2, offers: 3, boldAllowed: true, tierCap: 4, global: false, valueMult: 1.05 },
      { minLevel: 3, offers: 3, boldAllowed: true, tierCap: 4, global: true, valueMult: 1.1 },
    ],
    globalBootcamps: 2,
  },
  /**
   * rc.34 — ECO-04 (s1): the tier's value per season, at season-0 money
   * before the difficulty and the index: base × (splits + the signing
   * payment's splits) + bonus × splits × this share — what a tier paid in
   * rc.33 with its objective hit one split in two (an "Even" objective, the
   * contract's S1 yardstick). M7's bases and bonuses stay the money.
   */
  valueBonusShare: 0.5,
  /**
   * rc.34 — ECO-04, "deals scaled to the team's level" (the snowball lever at
   * the top; Miguel, 30/10: not too easy, not punitive). Tier 1 pays in
   * full; a Tier 2 brand pays a regional top-8 side in full (its margin over
   * the region's 8th org), a Tier 3 brand a side that holds its own at a
   * Major (over the expected Major field's 8th), a Tier 4 brand a world
   * contender (over the field's 4th). Below it, `perPoint` less per rating
   * point, never under the tier's `floor`. T2's floor 0.7: measured, rc.33's
   * meter dropped a weak EU/NA side's T2 deal to T1 every other season (a
   * regional top 8 it never reached); without it the median Normal career
   * banked 2–2.6 seasons of payroll at S2–S3 (band b2 0.25–1.5) and a tight
   * Monday in 16 % of S3–S5 seasons (e3 ≥ 20 %).
   * Why: rc.33's patience meter demoted the top tiers every season
   * (objectives a regional king never reaches — a Major top 4 for an APAC
   * side), which kept their money near T2–T3; with fines replacing the
   * meter (7-A), a rep-90 side on a cheap squad drew full T4 money, 3–4× its
   * payroll (the harness: APAC/SSA sponsor income ×2–3 of rc.33). A
   * Major's 8th for T3 (not the region's cut, which an APAC or SSA king
   * always clears): the measured top careers bank 10–20 seasons of payroll,
   * so the brake reaches T3 too. 0.08 a point, floors 0.5 / 0.4: at 0.06 /
   * 0.6 / 0.5 the snowball p90 only fell 12.9 → 11.0 seasons of payroll.
   * Measured: the probe's C10 / C11.
   */
  levelValue: { perPoint: 0.08, floor: { 2: 0.7, 3: 0.5, 4: 0.4 } as Record<number, number> },
  /**
   * rc4 F5 (R419): the level premium, the other side of `levelValue`. A
   * Tier 3 or 4 brand pays a squad rated above the tier's reference (`ref`,
   * the squad's own rating, no difficulty edge) more, on the curve a
   * player's wage ask follows (CAREER_SALARY.growthPerPoint, the star bend
   * and the reputation premium at `repAt`), at most ×`cap`. Community: "sponsor
   * pay doesn't scale quite as fast as the pay expectations of players":
   * an ask grows about ×1.2 a rating point above 80, a tier's value stopped
   * at T4, so a top squad's wage bill outgrew every sponsor. `on` false = rc.3.
   */
  levelPremium: { on: true, ref: { 3: 85, 4: 88 } as Record<number, number>, repAt: 100, cap: 5 },
  /**
   * rc.34 — ECO-04, decision 4-A: the chance each word stands for. A goal is
   * picked as close as possible to its profile's `wordChance`; the ceilings
   * are sized on it. A word shows for an estimate in its band: Likely from
   * `wordMin.likely`, Even from `wordMin.even`, Stretch from
   * `wordMin.stretch` (below it a goal is never offered: never unreachable).
   * Calibrated on the harness (the probe's "deals by profile": s2 wants
   * Likely ≥ 65 %, Even 35–65 %, Stretch 15–35 %).
   */
  wordChance: { likely: 0.8, even: 0.5, stretch: 0.25 } as const,
  // rc.35 (front S): Stretch never under 0.2 (Miguel: goals must be reachable).
  wordMin: { likely: 0.66, even: 0.38, stretch: 0.2 } as const,
  /**
   * rc.34 — ECO-04 (S2): a goal comes from the team's level — its seed
   * rating (the R45 seeding's) against its region's teams — after this
   * difficulty edge in rating points (the match engine's AI shift: at an
   * equal rating the user wins 81 / 65 / 56 % of series on Easy / Normal /
   * Hard, R68), so a word means the same chance on every difficulty. Hard's
   * −1.1 is fitted on the harness (its sides reach Normal's curves about a
   * point lower); Easy's +1.5 is read off the series rates (the harness
   * does not measure Easy).
   */
  levelEdge: { easy: 1.5, normal: 0, hard: -1.1 } as Record<string, number>,
  /**
   * rc.34 — ECO-04 (S2, s2): the engine's chance model. Each curve is a
   * logistic in a rating margin (the user's rating plus `levelEdge` minus
   * the team that decides it), centred on `mid`, `scale` points wide:
   * one regional week — playing its Sunday regional at all (direct, or
   * through the Saturday qualifier) against the region's 12th org, a top 8
   * against its 8th, a top 4 against its 4th, a title against its best (K
   * of a split's three: the binomial tail); the Major against the region's
   * last Major seat; a Major top 4 or title, once qualified, against the
   * expected Major field's 4th and best. A margin reads dominance where a
   * rank cannot (a rank-1 side in a weak region). `enterEvents`: the
   * split's three regional weeks (the qualifier counts).
   * Fitted on the harness by maximum likelihood (the probe's C11 dumps:
   * about 900 splits of EU, NA, APAC and SSA, Normal and Hard, five
   * policies). No harness team reached a Major within six points of the
   * field's 4th, so the Major's top 4 and title keep a prior, steeper than
   * a regional's.
   */
  goalModel: {
    regionalReach: { mid: -4.6, scale: 2.05 },
    regionalTop8: { mid: -0.1, scale: 1.55 },
    // A top 6 sits between the top 8 and the top 4 (against the region's 6th org).
    regionalTop6: { mid: 0.1, scale: 1.55 },
    regionalTop4: { mid: 0.3, scale: 1.6 },
    regionalWin: { mid: 3.1, scale: 1.95 },
    majorQualify: { mid: 1.9, scale: 1.55 },
    majorTop4: { mid: 2, scale: 1.5 },
    majorWin: { mid: 4, scale: 1.5 },
    enterEvents: { count: 3, p: 0.95 },
  },
  /**
   * rc.34 — ECO-04, S3 (decision 1-A: fines on Balanced and Bold deals
   * only, never on Steady deals or on Easy). A missed goal's fine is the
   * profile's `fineShare` × the goal's bonus × the shortfall, at most
   * `capWeeks` weeks of the deal's weekly pay (contract range 1–4; the
   * bottom of it, for s3: a season of misses stays near two weeks of
   * payroll), booked as its own line over the next `spreadMondays` Mondays (2–6),
   * never a lump sum. `neverBreaches`: an instalment never takes the books
   * below the bank's floor — what would is waived (s4: a fine never
   * triggers a rescue). rc.34 review: the instalments book after the
   * emergency loan's deadline check, so one never decides that check.
   */
  // rc.35 (front S): capWeeks is now per profile (profiles.*.fineCapWeeks); seasonCapWeeks bounds a season's fines.
  // rc.36 (front S2, rc.34's open decision 3): `seasonCapScope` "season" carries the season's tally from the
  // deal that ended into the next decision's offers, so a run of one-split Bold deals shares one cap (rc.35
  // kept it on each deal: three Bold deals a season fined up to three caps); "deal" restores rc.35.
  fines: { capWeeks: 1, spreadMondays: 4, neverBreaches: true, seasonCapWeeks: 2, seasonCapScope: "season" as "season" | "deal" },
  /**
   * rc.36 (front S2, Miguel on rc.35: only "Decide later", no "No deal for
   * now"): what a sponsor decision's deadline does when nobody picked.
   * "hold" (Claude's pick): the deadline day holds the clock until a card is
   * signed, like every other needed decision (R71) — a Steady deal has no
   * fine, so no offer is worse than none. "signSafest": the deadline day
   * does not hold; the day after it the safest offer (the smallest fine,
   * then the most weekly pay: the Steady deal) is signed for the manager and
   * the inbox says so.
   */
  deadlineRule: "hold" as "hold" | "signSafest",
  /**
   * rc.34 — ECO-05, S7 (decision 6-B: today's money inserts stay random
   * inserts, indexed and counted against the cap). Other income — an
   * insert's fee (a showmatch, a partner's content day, a jersey shoot) —
   * at most `perSplitCap` a split (range 1–3) and `seasonShare` (5–15 %) of
   * the season's earned income (at least the season's guaranteed income, so
   * the cap is known before the prizes land). Beyond it such an insert does
   * not come. Never guaranteed: outside the statement and band b3.
   */
  otherIncome: { perSplitCap: 2, seasonShare: 0.1 },
  enterEventsTarget: 2,
  /**
   * No sponsor offers until the org has earned a little standing (v0.1
   * adjustment: no day-1 sponsorship). A couple of decent results clears this.
   */
  firstOfferRepGate: 10,
} as const;

export const CAREER_REP = {
  start: 5,
  /**
   * v0.3 early floor: modest results now pay a little rep — a swiss exit at a
   * regional and an unofficial final each grant +1 (season 1 can no longer
   * soft-lock at rep 5 with nothing unlockable). t3 gains stay capped per
   * split via t3RepCapPerSplit.
   */
  gains: {
    t3Win: 1, t3Final: 1, t2Win: 2, t2Final: 1,
    regionalSwissExit: 0, regionalTop8: 1, regionalTop4: 2, regionalWin: 4,
    /**
     * v2.0 (R30): getting through the qualifier is standing too. R40: the
     * qualifier is Swiss-only (no champion), so `qualifierWin` is gone.
     */
    qualifierAdvance: 1,
    majorQualify: 2, majorTop4: 4, majorWin: 7, worldsQualify: 8, worldsTop4: 10,
    /**
     * rc.33 (RTW-02): the newcomer's path (`engine/career/reputation.ts`,
     * the rules in `newcomer` below) — a Community Cup semi-final as an
     * underdog, and a qualifier decider seeded outside the qualifying eight.
     */
    t3Semi: 1,
    qualifierDeepRun: 1,
  },
  /**
   * rc.33 (RTW-02, Miguel 30/10: "playing EU, the reputation did not rise").
   * Placements paid every point, and EU's and NA's pools out-rate a starter
   * roster: the cup seats the two closest stronger orgs (10+ up), so the
   * rating-seeded bracket ends every cup in the semi-final against seed 2,
   * and the qualifier's eight orgs end every Saturday in the Swiss — EU sat at
   * reputation 5 for two seasons (ECONOMY-CONTRACT §9). These results now pay
   * `gains.t3Semi` / `gains.qualifierDeepRun`, judged against the user's SEED:
   *  - repCeiling: only below this reputation (the org is still making its
   *    name; sponsor tier 2's gate). APAC and SSA pass it in their first
   *    season, so the easy regions gain a couple of points at most;
   *  - t3SemiMinSeed: a cup semi-final pays from this seed down (two stronger
   *    sides in the bracket); it shares CAREER_UNOFFICIAL.t3RepCapPerSplit;
   *  - deepRunWins: the qualifier's decider — this many Swiss wins, then out —
   *    pays when seeded outside CAREER_QUALIFIER.advanceSlots;
   *  - deepRunsPerSplit: at most this many deciders pay in a split (an EU
   *    starter, seed 9 over seven weaker local sides, reaches one in most
   *    qualifiers — uncapped, EU passed SAM's and NA's first season).
   * rc.32: none (repCeiling 0 turns the path off).
   */
  newcomer: { repCeiling: 25, t3SemiMinSeed: 3, deepRunWins: 1, deepRunsPerSplit: 1 },
  softCapAt: 60,
  softCapFactor: 0.5,
  /**
   * rc.39 F6 (R104, Miguel 09/11: "reputation in proportion: a small org
   * earns from qualifiers and regionals, a big one needs bigger results; a
   * title never pays zero"). Replaces the flat soft cap above (every gain
   * halved from 60, so a Worlds berth paid a contender half and a qualifier
   * Saturday still paid an elite org +1). The org's tier is the number of
   * `tierAt` gates its reputation has passed (0 newcomer, 1 established,
   * 2 contender, 3 elite); each result has a `level`. A result at or above
   * the org's tier pays in full; one level below pays `belowFactor` (rounded
   * UP: it still counts); further below, nothing. A title (`titles`) never
   * pays less than `titleFloor`. Measured (F3, 10/11): rounding down stalled
   * mid orgs at ~50 (reputation at S10 67 → 46, Worlds reach 49 % → 39 %), so
   * a contender keeps rc.38's +1 for getting through and for a regional top
   * 8 / top 4 and gains the Major and Worlds results whole; only an elite org
   * (75+) stops earning from them. `enabled: false` = rc.38's soft cap.
   */
  proportional: {
    enabled: true,
    tierAt: [25, 50, 75] as readonly number[],
    level: {
      t3Win: 0, t3Final: 0, t3Semi: 0, qualifierDeepRun: 0, regionalSwissExit: 0,
      qualifierAdvance: 1, regionalTop8: 1, regionalTop4: 1, t2Final: 1, t2Win: 1,
      regionalWin: 2, majorQualify: 2,
      majorTop4: 3, majorWin: 3, worldsQualify: 3, worldsTop4: 3,
    } as Record<string, number>,
    belowFactor: 0.5,
    titles: ["t3Win", "t2Win", "regionalWin", "majorWin"] as readonly string[],
    titleFloor: 1,
    /** The season's Worlds champion never loses reputation to a missed season goal. */
    championKeepsGoalRep: true,
  },
  /** Reputation FALLS on missed telegraphed expectations (v0.1 adjustment). */
  lossMajorMissAtRep: 40,
  lossMajorMiss: 2,
  lossWorldsMissAtRep: 60,
  lossWorldsMiss: 4,
  lossSeasonGoalMiss: 1,
  /** Floor: never below (highest sponsor gate earned − 5). */
  lossFloorSlack: 5,
} as const;

/** Non-gear unlock gates (gear/staff gates live on the CAREER_GEAR ladder). */
export const CAREER_UNLOCKS = {
  contractedRep: 20,
  t2InvitationalRep: 30,
  relocationRep: 70,
  /** v0.3: hiring a coach is earned early (between peripherals and monitors). */
  coachRep: 10,
  /**
   * v0.3 visible signing gate (Miguel: high-OVR free agents were trivial to
   * land day 1): NEW signings accept only up to
   * cap(rep) = signableCapBase + signableCapPerRep × rep (rc.36.3: 71 + 0.4 × rep), at most 99
   * (reached at rep 70). Renewals and the current squad are always exempt.
   * Locked market rows stay visible with the rep they need.
   * rc.37 (F1): `signableCapFreeAt` (84, "uncapped from") is removed — the
   * line already reads 99 from rep 70, so it never changed a cap.
   */
  // Less of a day-one jump; strong signings still open as the club earns standing.
  signableCapBase: 71,
  signableCapPerRep: 0.4,
} as const;

/**
 * rc.35 — THE PROGRESSION LADDER (Miguel, rc.34 feedback). One ordered
 * staircase of reputation gates mixing gear, staff, coaches and sponsor
 * access: peripherals (8) → coach hiring (CAREER_UNLOCKS.coachRep) → monitors
 * (14) → local sponsors (sponsorRep[0], rc.35 integration: 10, with the generic coach — Miguel) → tournament PCs (20) → ex-pro
 * coaches (exProCoachRep) → bootcamp (26) → challenger sponsors
 * (sponsorRep[1]) → structured bootcamp (38) → psychologist (46) → global
 * sponsors (sponsorRep[2]) → performance centre (55) → headline sponsors
 * (sponsorRep[3]). The gear/staff gates stay on CAREER_GEAR; the engine reads
 * the order in career/ladder.ts. `sponsorRep[i]` is the reputation that opens
 * sponsor ladder level i + 1 (engine/career/ladder.sponsorLadderLevelFor) —
 * the sponsor desk reads that level (front S, sponsorAccessFor).
 */
export const CAREER_LADDER = {
  /** Retired real pros on the coach shortlist are hireable from here (generic coaches from CAREER_UNLOCKS.coachRep). */
  exProCoachRep: 23,
  /** Sponsor ladder levels 1–4: local, challenger, global, headline. */
  sponsorRep: [10, 30, 50, 75] as const,
} as const;

/**
 * v0.2 GEAR & STAFF LADDER (replaces the generic 3-level facilities). The
 * org's toolbox grows step by step — peripherals → monitors → PCs → simple
 * bootcamp → structured bootcamp → sports psychologist → performance center —
 * each unlocked by reputation and bought (in order) with career money.
 * Effects map onto existing engine channels: trainingBonus feeds the training
 * multiplier, buffLevels feed the org-buff level (cap 3), psychologist keeps
 * the flat stat bonus, bootcamps stay consumables (chemistry + Sharp rating).
 */
export const CAREER_GEAR = {
  /** Permanent installations, purchasable strictly in list order. */
  items: [
    { id: "peripherals", repGate: 8, cost: 1_500, upkeepPerSplit: 0, trainingBonus: 0.05, buffLevels: 0, ratingBonus: 0 },
    { id: "monitors", repGate: 14, cost: 4_000, upkeepPerSplit: 0, trainingBonus: 0.05, buffLevels: 0, ratingBonus: 0 },
    { id: "pcs", repGate: 20, cost: 10_000, upkeepPerSplit: 250, trainingBonus: 0.1, buffLevels: 1, ratingBonus: 0 },
    // Late competitive infrastructure: an explicit benefit after the shared org-buff cap.
    { id: "perfCenter", repGate: 55, cost: 60_000, upkeepPerSplit: 2_500, trainingBonus: 0.15, buffLevels: 2, ratingBonus: 1.5 },
  ] as const,
  /** Bootcamp tiers (consumable, 1/split): unlock the tier, pay per run. */
  bootcamp: [
    { tier: 1, repGate: 26, cost: 4_000, chemistryCredit: 0.25, sharpRating: 0.5 },
    { tier: 2, repGate: 38, cost: 10_000, chemistryCredit: 0.5, sharpRating: 1.75 },
  ] as const,
  /**
   * rc.34 — UX-01f, HQ-CONTRACT decision 5-A (Gate 3a, 30/10): how long a
   * bootcamp's rating edge lasts. "split": from the purchase to the next split
   * boundary (the Mondays of W11, W21 and W31, which also reset the
   * one-a-split allowance) or the season's end — every official event in
   * between plays with it, so a split's Major is its last event
   * (`FinanceState.bootcampUntil`, shown on HQ and in Finances). "event":
   * rc.33's rule, spent by the next official event. Why: Miguel asked for a
   * bootcamp that lasts a split and shows its end (ROADMAP UX-01f).
   */
  bootcampSpan: "split" as "split" | "event",
  /**
   * rc.34 — decision 5-A keeps today's edge (+0.5 / +1.75) for the whole split
   * (1). Decision 5-B, in reserve: 0.5 halves it, should the split-long camp
   * beat a coach (HQ-CONTRACT §6.5; the rc.34 measurement is in the report).
   */
  bootcampSplitEdgeShare: 1,
  /** Sports psychologist (rolling retainer, the "essa é importante" hire). */
  psychologistRep: 46,
  // rc.39 F6 (R105): +3/+3 → +5/+5 and 4,000 → 4,500 (Miguel, 10/11: 6,000 was 22 % of the payroll when she unlocks,
  // 2.6× the wage price of the same rating) — a stronger hire that is worth its retainer (f6Probes prices the edge).
  psychologistPerSplit: 4_500,
  psychologistStatBonus: { clutch: 5, consistency: 5 } as Record<string, number>,
  /** Σ active temporary rating mods ≤ this (stays under the coach cap 2.5). */
  tempRatingMax: 2.0,
} as const;

/**
 * rc.45 (R120, playtest 10/11: "few progression items to unlock and buy"):
 * four support-staff retainers, each a rolling per-split fee on the money
 * index (like the psychologist), unlocked by reputation, hired and released
 * at will. Every effect rides an existing channel:
 * - `assistant`: a reserve banks `benchXpShare` of the team's series XP
 *   instead of CAREER_DEV.benchXpShare.
 * - `analyst`: +`playoffRating` on the user's team in every playoff round
 *   (permanent staff, outside CAREER_GEAR.tempRatingMax).
 * - `physio`: the pre-event unavailability chance from training wear x
 *   `wearRiskMult` (on top of the coach's CAREER_PLAN.wear.coachRiskMult).
 * - `brand`: a sponsor decision quoted while he is retained is worth x
 *   `sponsorValueMult`; at a Tier 3 deal that is about $3.3k a split for a
 *   $2.5k retainer, so it pays only for a club that also meets its goals.
 * `order` is the ladder's and the screen's order.
 */
export const CAREER_STAFF = {
  order: ["assistant", "analyst", "physio", "brand"] as const,
  roles: {
    assistant: { repGate: 16, perSplit: 1_500, benchXpShare: 0.8 },
    analyst: { repGate: 30, perSplit: 3_000, playoffRating: 0.75 },
    physio: { repGate: 36, perSplit: 3_000, wearRiskMult: 0.75 },
    brand: { repGate: 50, perSplit: 2_500, sponsorValueMult: 1.15 },
  },
} as const;

/** Hireable coaches (v0.2): real retired pros + generated candidates. */
export const CAREER_COACH_MARKET = {
  // rc.44 (R118): 5 -> 6, the two extra seats are the dataset's real coaches (`staff`).
  candidatesPerWindow: 6,
  /** Target share of REAL (retired-pro) names among the candidates left after the real coaches. */
  realShare: 0.5,
  /**
   * rc.44 (R118, playtest 10/11: "no real coaches to hire, and no good coach
   * in the endgame"): the dataset's real coaches (coaches.json, 144 people)
   * enter the shortlist, `perWindow` a window. A coach is on the market once
   * he has coached a season at or before the current one and is not playing
   * it; his quality is his best coach card so far, his experience the seasons
   * he coached. Who answers a club reads its reputation: quality at most
   * `repCapBase` + `repCapPerRep` x reputation (80 at 0, 87.5 at 50, 92 at
   * 80). The first seat is drawn from the best `eliteShare` of those, the
   * second prefers the club's region. Hiring is gated like an ex-pro
   * (CAREER_LADDER.exProCoachRep) and paid `wageMult` x a generic. perWindow
   * 0 = rc.43.
   */
  staff: { perWindow: 2, repCapBase: 80, repCapPerRep: 0.15, eliteShare: 0.34, maxExperience: 10, wageMult: 1.15 },
  /**
   * rc.34 (DEV-03 T4): generated coaches. The first generated candidate of a
   * window is a senior profile (t7: a good generic sits within 5 quality of
   * the best ex-pro in most windows), the rest standard. Quality is a
   * triangular draw [min, mode, max] (contract: 60–90, most around 72; rc.33
   * was a flat 62–84); experience a whole number of seasons in its range;
   * the specialty is rolled (one of the three objectives).
   */
  generated: {
    senior: { quality: [72, 80, 90] as const, experience: [3, 8] as const },
    standard: { quality: [60, 70, 84] as const, experience: [0, 5] as const },
  },
  /**
   * rc.34 (decision 5-A): an ex-pro's quality comes from his CAREER-BEST
   * club card, not the last: base + slope × (best − anchor) ± jitter,
   * clamped to range (contract: 66 + 0.8 × (peak − 75) ± 4, 64–94 — a 75
   * peak coaches near 66, a 90 near 78, a 99 near 85). He starts with
   * `experience` seasons (the playing years count), the specialty of his
   * archetype (all-rounders roll one), and costs wageMult × a generic of the
   * same quality and experience. rc.33: round(min(92, 55 + 0.25 × last card)).
   */
  exPro: {
    // rc.44 (R118, playtest 10/11: "ex-pro coaches should be better"): 66 -> 70 (a 90 peak coaches near 82, a 99 near 89).
    base: 70,
    slope: 0.8,
    anchor: 75,
    jitter: 4,
    range: [64, 94] as const,
    experience: 3,
    wageMult: 1.15,
    specialtyByArchetype: {
      mechanical: "development",
      playmaker: "preparation",
      veteranmind: "preparation",
      anchor: "recovery",
      icecold: "recovery",
    } as Record<string, "development" | "preparation" | "recovery">,
  },
  /**
   * rc.34 (T4): a coach's wage reads his quality plus wagePointsPerExperience
   * quality points per season of experience, on the coach curve
   * (economy.coachSalaryFor — CAREER_SALARY.coachFactor, the money index).
   */
  wagePointsPerExperience: 0.25,
  /**
   * rc.35 (front N, Miguel on rc.34: the veterans went broke right after
   * the first coach): the coach curve's own growth per quality point from
   * CAREER_SALARY.anchorOverall (players: growthPerPoint 1.2). On 1.2 a
   * Normal season-0 coach cost $70 a week at 72, $340 at 80 and $2,160 at
   * 90 — a senior candidate cost a third of the journeymen's whole payroll.
   * 1.12: about $65 / $165 / $520 — a good coach stays a real decision,
   * never a bankruptcy. null = rc.34 (the player curve).
   */
  // rc.36.2: 1.14 makes experienced/high-quality coaches cost more; signed wages stay frozen.
  wageGrowthPerPoint: 1.14 as number | null,
  /**
   * rc.34 (T4): coaches grow with relevant experience — at each rollover the
   * coach in post gains experiencePerSeason; quality +qualityPerSeason, or
   * +qualityPerSeasonMatched when most of the season's periods ran his
   * specialty, up to his personal ceiling (his quality at hire + ceilingRoom,
   * never above ceilingMax).
   */
  growth: {
    experiencePerSeason: 1,
    qualityPerSeason: 0.5,
    qualityPerSeasonMatched: 1,
    ceilingRoom: [3, 8] as const,
    ceilingMax: 95,
  },
  /**
   * v2.0 (C1): a coach's deal works like a player's. A hire signs for
   * `lengthSeasons` seasons; in the deal's last season the board is told
   * (the Monday of `noticeWeek`) what he asks to stay, and the manager
   * renews him for 1–3 seasons or lets the deal run out — not renewed, he
   * leaves at the rollover, and the season review lists him with the
   * players whose deals end. The ask is the players' renewal rule
   * (CAREER_SALARY.renewalRaiseCap / renewalMarketFloor / renewalMaxJump) on
   * his market wage at the quality and experience he has grown to. A coach
   * hired before v2.0 has no end date: he gets one at his next rollover.
   */
  contract: { lengthSeasons: 2, noticeWeek: 21 },
} as const;

export const CAREER_SUB = {
  standInOverall: 60,
  standInFee: 1_000,
  /** Registered subs accrue half a split of chemistry credit per split. */
  chemistryCreditFactor: 0.5,
} as const;

/**
 * The safety net under the books. A Monday that closes below the floor is a
 * breach. rc.34 (Miguel, 31/10): a breach opens the bank's EMERGENCY LOAN
 * (`emergency`) — the identifiers still say "Backer" (backerLineFor, the
 * save's `finances.loan`), the product says "emergency loan"; rc.31–rc.33:
 * the Emergency Backer's grant.
 */
export const CAREER_LOAN = {
  /** rc.31's flat Backer line, read when `sizing` is "flat" (×the M1 index there). */
  floor: -5_000,
  rescueTo: 3_000,
  /**
   * PROVISIONAL (30/10) — ECONOMY-CONTRACT §6 decision 4, option B (M4): the
   * Backer in weeks of payroll (`economy.backerLineFor`). The floor is
   * −floorWeeks and the rescue target +rescueToWeeks × the weekly wage bill
   * (squad + coach, never below `weeksBasisMin` × the money index), so the
   * rescue buys the same weeks at season 0 (≈ −$4k / +$3k on a $500 week) and
   * at season 6. "flat" restores rc.31 (−$5k / +$3k, flat in rc.31's index).
   */
  sizing: "weeks" as "weeks" | "flat",
  floorWeeks: 8,
  rescueToWeeks: 6,
  /** Guard for a squad with (almost) no wages: the weekly bill the weeks count, season-0 money. */
  weeksBasisMin: 100,
  /**
   * rc.34 — ECO-15 (Miguel, 31/10: "if you don't pay within X time, the career ends —
   * not too punitive"; replaces rc.33's ECO-08 breach count): the breach (a
   * Monday below the floor) that ends a career OUTRIGHT, by difficulty; null
   * = none. With null, every breach is the bank's emergency loan (the first
   * opens it, a later one while it is owed adds to it) and only the loan's
   * deadline (`emergency.deadlineWeeks`) and its caps (`emergency.maxTopUps`,
   * rc.34 review: `emergency.maxLoans`) end a career through money.
   * `hard: 1` restores "Hard ends at the first breach" (a decision for
   * Miguel); rc.33: { easy: 3, normal: 2, hard: 1 } (with deadlineWeeks null
   * everywhere: rc.33's rule exactly); rc.31: 2 everywhere.
   */
  breachesToEnd: { easy: null, normal: null, hard: null } as Record<string, number | null>,
  /**
   * rc.34 — ECO-13 (Miguel, 31/10: "when you break, you get a loan from the bank, not
   * an investor"): the emergency loan — the rescue money comes from the bank
   * (CAREER_BANK's lender; one bank, a voluntary loan and an emergency one).
   * A breach tops the balance back up to the rescue target (floorWeeks /
   * rescueToWeeks above); it is owed ×repayFactor and repaid from prizes
   * (garnishRate), sales (saleGarnishRate) and any payment from Finances.
   */
  emergency: {
    /**
     * ECO-15. Weeks from the FIRST emergency loan to the Monday it must be repaid by,
     * by difficulty; null = no deadline (rc.33). On that Monday the bank
     * takes what it is owed when the books stay at or above the floor after
     * paying it (rc.34 review: `economy.canSettleLoan`, the same test as
     * "Pay it all" — the overdraft counts); otherwise the career ends. A
     * later breach while it is owed adds to the loan and never moves the
     * deadline. The wizard's money line reads it (`economy.moneyRuleFor`).
     * Easy two seasons, Normal a season and a half, Hard three splits (a
     * season is 32 weeks, 3 splits). Measured (rc.34, 84 careers): with
     * 32 / 24 / 16 no rescued bot career ever covered its debt on the day —
     * the careers that recovered under rc.33's Backer took 1.5–2 seasons
     * (sales and cheaper renewals) to bring the debt down, so a shorter term
     * turned every rescue into a delayed end.
     */
    deadlineWeeks: { easy: 64, normal: 48, hard: 24 } as Record<string, number | null>,
    /**
     * The Mondays before the deadline the bank warns (a mail and the money
     * notice), largest first. rc.34 review: + the last week (1) — after the
     * 4-week warning nothing spoke until the deadline itself.
     */
    warnWeeks: [8, 4, 1] as readonly number[],
    /**
     * rc.34 review: inside this many weeks of the deadline the bank re-reads
     * the projection every day ("covered" = the books on the deadline Monday,
     * the weekly burn counted) and sends a notice and a mail the day it flips
     * from covered to not covered (nothing is locked while owing, so a late
     * fee or purchase can flip it). 0 = off.
     */
    slipWatchWeeks: 4,
    /**
     * rc.34 review: emergency loans the bank opens in a whole career, by
     * difficulty (a top-up is not a new loan); null = no cap. Once the last
     * one is repaid — on its deadline or before — the next Monday below the
     * floor ends the career (announced by every warning first, like the
     * top-up cap). Why: a loan paid on its deadline into the overdraft broke
     * the floor again and opened a fresh loan with a fresh term, so the
     * deadline could be rolled over forever. 3 / 2 / 1 follow rc.33's
     * breaches 3 / 2 / 1 one rescue gentler ("not too punitive").
     */
    maxLoans: { easy: 3, normal: 2, hard: 1 } as Record<string, number | null>,
    /**
     * Breaches while the loan is owed that the bank tops up (each adds to the
     * debt, the deadline stays); the next one ends the career. null = no cap.
     * 3: a burn three weeks of wages deep every week still reaches the
     * deadline on Normal; only a spiral faster than that ends earlier.
     */
    maxTopUps: 3 as number | null,
  },
  /**
   * rc.34 — ECO-13 (Miguel, 31/10: "the investor can come in with the first loan,
   * helping lightly with the monthly income — not much"): today's rescue
   * partner becomes the investor. It joins only the career's FIRST emergency
   * loan, on the difficulties with a share here (null = none; Easy only, as
   * decided 30/10 — Miguel can extend it), and from the next Monday pays
   * `payrollShare` × the weekly wage bill booked on that Monday (squad +
   * coach), fixed for its run, for `weeks` Mondays — about a split (8 event
   * weeks + the 2-week window). Its own ledger line ("rescuePartner"), in the
   * loan's notice and mail and in Finances while it runs. Never garnished.
   * rc.33: the rescue partner, 50 % for 10 Mondays at Easy's first breach.
   */
  investor: {
    payrollShare: { easy: 0.2, normal: null, hard: null } as Record<string, number | null>,
    weeks: 10,
  },
  /**
   * rc.34 — ECO-14 (Miguel, 31/10: "remove the rule that you cannot buy players while
   * you owe"): false = nothing is locked while the emergency loan is owed —
   * transfer fees, signings, gear, a coach and the psychologist are all
   * open; the floor ("funds") still applies to each. true restores rc.33's
   * lock: no transfer fees or gear, and no signing, coach hire or
   * psychologist that shortens the runway ("loanRunway"; a free agent into an
   * empty starting seat always allowed). The bank's voluntary loan stays one
   * debt at a time (CAREER_BANK.blockedWhileBacker).
   */
  lockCommitments: false,
  /** What the bank wants back for each emergency dollar (the loan's interest, on the principal). */
  repayFactor: 1.2,
  /** The slice of the org's part of every prize that repays the emergency loan, by difficulty. */
  garnishRate: { easy: 0.1, normal: 0.15, hard: 0.2 } as Record<string, number>,
  /**
   * v0.3 debt-lock fix: while the emergency loan (rc.33: the Backer) is
   * owed, HALF of every player sale repays it, and the Finances screen can
   * pay any amount down manually at any time.
   */
  saleGarnishRate: 0.5,
} as const;

/**
 * v2.0 WEEKLY PAYROLL (R20). Contracts are still negotiated and stored per
 * split (no save migration), but money now moves every Monday: a split's
 * wage is spread over the season's 32 weeks (3 splits → ×3/32 per week), so a
 * season still costs exactly 3 × salaryPerSplit. Sponsor base, fanbase and
 * upkeep spread the same way. Weekly lines are quantized to `weeklyQuantum`.
 */
export const CAREER_PAYROLL = {
  weeksPerSeason: 32,
  splitsPerSeason: 3,
  weeklyQuantum: 10,
  /** Runway warning (weeks of negative net the balance still covers). */
  runwayWarnWeeks: 4,
  /**
   * PROVISIONAL (30/10) — ECONOMY-CONTRACT §6 decision 4, option B (M4): the
   * warnings. "weekly": the accountant's mail every Monday the runway is at
   * or under runwayWarnWeeks (the overdraft included) and once, when it
   * first drops to runwayNoticeWeeks, each with the projected breach (the
   * Monday the books would cross the Backer's floor) and a recovery
   * checklist. "rc31": one mail on the Monday the runway is exactly
   * runwayWarnWeeks with a positive balance, no notice.
   */
  runwayWarnMode: "weekly" as "weekly" | "rc31",
  runwayNoticeWeeks: 8,
  /**
   * rc.33 — UX-07 (the expanded balance chart; HQ-CONTRACT decision 4-A):
   * the Monday balances a save keeps, a ring of the last this-many Mondays
   * (three seasons of 32 weeks, a few KB), recorded by the Monday funnel
   * once per Monday. The Finances chart draws it; nothing is invented for
   * the weeks before a save started recording.
   */
  balanceRingWeeks: 96,
} as const;

/**
 * rc.34 — UX-01 / UX-06 (HQ-CONTRACT, Gate 3a approved 30/10: HQ 1-B, 2–7 A):
 * HQ around the next decision, the contract reminders and the HQ finance
 * tile. The queue itself is `store/careerDecisions.ts` (pendingDecisionsOf).
 */
export const CAREER_HQ = {
  /**
   * rc.40 (R110): incoming bids and sponsor choices must be accepted or
   * declined before advancing. Existing parked IDs no longer bypass a hold.
   */
  laterKinds: [] as readonly string[],
  /**
   * UX-06b: from this week of a contract's final season the HQ squad card
   * warns (the time left), the contract counts as an urgent "New" item and
   * the Squad tab carries its dot. W23 = the final split, the week the old
   * telegraph mail already went out. Why: rc.33 had one warning at week 23.
   */
  contractWarnFromWeek: 23,
  /**
   * UX-06b: the reminders before a player can leave — a news line and a mail
   * on the Monday of each week listed, naming who is still out of contract
   * and the weeks left (W23 keeps rc.33's first telegraph). W28: a month
   * before the season ends; W31: the last window, the last Monday before the
   * season review. The explicit review then holds the rollover.
   */
  contractReminderWeeks: [28, 31] as readonly number[],
  /**
   * HQ-CONTRACT H5 (decision 4-A): the Monday balances the HQ finance tile
   * draws in its small line (the last 12 Mondays the save recorded); a tap
   * opens rc.33's chart with the whole ring (CAREER_PAYROLL.balanceRingWeeks).
   */
  tileChartWeeks: 12,
} as const;

/**
 * v2.0 BANK LOAN (R21) — the voluntary loan, the player-initiated
 * alternative to the emergency one (rc.34: the same bank writes both;
 * CAREER_LOAN.emergency). One loan at a time, sized by reputation tier,
 * repaid in equal weekly instalments over `termWeeks` with a flat
 * `interestPct` on top. Taking one never ends the career; missing payments
 * just drains the balance (the floor and the emergency loan still apply).
 */
export const CAREER_BANK = {
  /** Max principal by reputation tier (repTierOf → 0..4). */
  maxByRepTier: [6_000, 12_000, 25_000, 50_000, 90_000] as const,
  minAmount: 1_000,
  interestPct: 0.12,
  termWeeks: 16,
  /**
   * No voluntary loan while the emergency loan (rc.33: the Backer's debt) is
   * open — one debt at a time, and a voluntary loan cannot refinance the
   * emergency one past its deadline.
   */
  blockedWhileBacker: true,
  /**
   * rc.39 F6 (R107, Miguel's staging playtest 10/11: "if we are in the red,
   * the loan is already the emergency one — I get several loan offers when the
   * career should already be bankrupt"). No voluntary loan while the balance
   * is below $0: neither the Monday offer (CAREER_CREDIT_OFFER) nor a request
   * on Finances. The voluntary loan is for books still in the black (a short
   * runway seen coming); once in the red the only bank money is the emergency
   * loan at the floor, and those are counted (CAREER_LOAN.emergency.maxLoans:
   * the career ends on the breach after the last one). Until rc.38 the offer
   * also came "when already negative", every cooldown, so a structural
   * deficit could chain voluntary loans and never reach the floor.
   */
  blockedWhileNegative: true,
  /**
   * rc.43 (R113, Miguel 10/11: "the game may offer the loan when the books
   * get tight, by mail; the emergency loan is the pop-up"). R107 left a
   * shallow red with no way back but the counted emergency loan (bank money
   * received S5–S7 halved, weeks in the red +30–70 %). The voluntary loan is
   * written in the red while the hole is at most this share of the bank's
   * reputation limit — a loan that can still put the books back in the black.
   * Deeper than that it is R107 again, so a structural deficit still reaches
   * the floor. 0 = rc.39 (never in the red).
   */
  negativeDepthOfLimit: 0.5,
} as const;

// ---------------------------------------------------------------------------
// rc.37 F2 — finances and crisis (ROADMAP-NEXT-2026-11-05 §3, front F2).
// PROVISIONAL: the battery measures every number below.
// ---------------------------------------------------------------------------

/**
 * rc.37 F2 package 1, late revenue (decision 5, 05/11: no wage budget; the
 * extra money from the 4th season reaches only Majors, Worlds and the new
 * high sponsor quotes). From season index `fromSeasonIndex` on, a Major's
 * pool is ×prizePoolMult.major and Worlds' ×prizePoolMult.worlds (inside
 * economy.prizeScheduleFor, so every placement and the lobbies' totals move
 * together), and a NEW sponsor quote of tier 3 or 4 is ×sponsorQuoteMult.
 * Signed deals keep their terms (a quote is priced once, at offer time) and
 * booked results are never rewritten. 1 everywhere restores rc.36.
 */
export const CAREER_LATE_REVENUE = {
  /** The first season it applies to: index 3 = the 4th season (S4). */
  fromSeasonIndex: 3,
  prizePoolMult: { major: 1.15, worlds: 1.25 } as Partial<Record<string, number>>,
  sponsorQuoteMult: { 3: 1.1, 4: 1.1 } as Partial<Record<number, number>>,
} as const;

/**
 * rc.37 F2 package 2, the bank's voluntary credit offered BEFORE the floor:
 * when the risk shows (the Monday the runway falls to the accountant's
 * warning level, or a one-off spend that brings the breach within
 * CAREER_SPEND_ALERT.withinMondays), the bank puts CAREER_BANK's voluntary
 * loan on the table as a money notice, with its three numbers (what lands,
 * the total repaid, the term). The floor stays at −CAREER_LOAN.floorWeeks
 * weeks of payroll (a −4 floor was tested and rejected); nothing here moves
 * it. The offer follows CAREER_BANK's rules (one loan, none while the
 * emergency loan is owed, the reputation limit).
 */
export const CAREER_CREDIT_OFFER = {
  enabled: true,
  /** The runway (weeks to $0 at next Monday's net) at or under which the Monday offer comes — CAREER_PAYROLL.runwayWarnWeeks. */
  runwayWeeks: 4,
  /**
   * The offer is sized to keep the balance at or above $0 for this many
   * Mondays at today's net, its own instalments counted (at least
   * CAREER_BANK.minAmount, at most the reputation limit).
   */
  coverWeeks: 8,
  /** Mondays between two offers (one per squeeze; a dismissed offer does not come back the next Monday). */
  cooldownWeeks: 8,
} as const;

/**
 * rc.37 F2 package 4, the one-off spend alert. The runway warnings read the
 * weekly net, so a fee, gear or a severance that leaves the books just above
 * the floor broke it on the next Monday without a word. A spend that brings
 * the projected breach (the Monday the books close below the floor at
 * next Monday's net) within `withinMondays` raises a money notice at once,
 * with the bank's offer when it can lend.
 */
export const CAREER_SPEND_ALERT = {
  enabled: true,
  withinMondays: 4,
} as const;

/**
 * rc.37 F2 package 3, the emergency sale. While the balance is below
 * `balanceBelow`, AI orgs table extra offers for a squad player at
 * `feeRange` × his market value (economy.marketValueFor), on any day of a
 * transfer window (Miguel, 05/11: windows only) — at most one pending,
 * `cooldownDays` apart (from the day one arrives), each open `validDays`
 * and never past the window's close. Never while the
 * user's event is in progress (the squad is frozen). The normal bids roll as
 * before; a player under the resale lock never gets one.
 */
export const CAREER_EMERGENCY_SALE = {
  enabled: true,
  balanceBelow: 0,
  feeRange: [0.65, 0.8] as readonly [number, number],
  /** The chance a day with no offer pending (and the cooldown over) brings one. */
  dailyChance: 0.5,
  cooldownDays: 14,
  validDays: 7,
} as const;

/**
 * rc.37 F2 package 4, the season-close outlook (the season review,
 * careerFlow.seasonOutlookOf): next season's wage bill after the contract
 * review, the debt and its term, the balance projected to the next important
 * income (next season's first regional, no prize counted) and the
 * retirements in sight.
 */
export const CAREER_SEASON_OUTLOOK = {
  /** Retirement chances at or above this read "likely"; under it "possible" (decision 8: the warning, no rebuild yet). */
  likelyRetirementChance: 0.5,
} as const;

export const CAREER_WORLD = {
  /** History gravity: chance each anchor move executes (top-3 orgs stronger). */
  anchorFidelity: 0.85,
  anchorFidelityTop: 0.95,
  /**
   * rc.39 (R109, Miguel 10/11): the dataset already holds RLCS 2027 lineups,
   * one season past the career timeline (which still ends in 2026). They
   * arrive in the infinite era at `atSeasonIndex` (6 = its first season, the
   * one labelled "RLCS 2027"; rc.39 had 8, a misreading corrected in
   * rc.39.1): at that rollover the orgs enter like any dataset intake
   * (`worldSim.realOrgIntake`) and the preseason anchor pass brings their
   * rosters in with the usual fidelity. A player with a card of that season
   * does not retire before it. One wave, one season; `enabled: false` is the
   * rc.38 infinite era (no real intake at all).
   */
  lateIntake: { enabled: true, seasonId: "rlcs-2027", atSeasonIndex: 6 },
  /** v0.3: 0.25 → 0.35 — the mid-season market was too quiet. */
  midWindowMoveRate: 0.35,
  /**
   * v0.3 living market: share of needs-pass moves where the org SHOPS another
   * org's player (fee trade, one displacement level) instead of signing a
   * free agent — mid-season org↔org trades were literally 0%.
   */
  orgBuyChance: 0.4,
  /** Only lower-rated orgs get shopped; buyer must out-rate seller by this. */
  orgBuyRatingEdge: 2,
  /** Like-for-like guard: shopped player ≤ buyer roster average + this. */
  orgBuyMaxAboveAvg: 6,
  /**
   * v0.3 scavenger pass: chance per window Monday that an org picks up a
   * displaced FA clearly better than its weakest starter (good players were
   * rotting in the FA pool forever).
   */
  scavengerChance: 0.5,
  scavengerMinEdge: 3,
  walletByPrestige: [250_000, 600_000, 1_200_000, 2_500_000] as const,
  spendCapPctPerWindow: 0.6,
  /** Filler world: min AI orgs per region (user fills slot 16 at home). */
  minOrgsPerRegion: 16,
  /**
   * rc.33 (RTW-03, Miguel 30/10 — the answer to C-1: "a region may hold more
   * than 16 orgs, or an org without a lineup leaves; either is fine"). How a
   * real org whose first lineup is this season finds its seat at the rollover
   * (`worldSim.realOrgIntake`):
   *  - "everyOrg": the region's weakest filler org (R31); with no filler
   *    left, the weakest org whose history is over (no lineup this season or
   *    any later career season) leaves and the entrant takes its seat; with
   *    neither, the region grows past minOrgsPerRegion (its events still
   *    field 16 by the existing seeding). Every org enters its history:
   *    Karmine Corp, Gentle Mates, MIBR, Cloud9…
   *  - "fillersOnly": rc.32 — fillers only, so EU (no filler at creation)
   *    never saw its 23 later orgs, nor SAM 28 of 31 and NA 6 of 10.
   */
  orgIntake: "everyOrg" as "everyOrg" | "fillersOnly",
  fillerOverallRange: [64, 80] as const,
  /** v0.3: 0.05 → 0.08 — fictional players deserve real ceilings. */
  fillerWonderkidChance: 0.08,
  /**
   * v0.3 headliners: the FIRST slot of each filler org may roll a stronger
   * base overall — texture at the top of thin regions without flooding the
   * early game with superteams (one per org, chance-gated).
   */
  fillerHeadlinerChance: 0.1,
  fillerHeadlinerRange: [77, 84] as const,
  /**
   * PROVISIONAL (30/10) — ROADMAP "Waiting on Miguel", the 30/10 note:
   * "filler orgs capped at the region's best real lineup (with BAL-02)"
   * (R59). A filler org's team rating never passes the strongest real org of
   * its region at that moment (a region with no real org yet is uncapped);
   * its players keep their overalls. rc.31: uncapped — switch back with false.
   * rc.33 (BAL-04): kept, Claude's call (30/10) — see fillerCapMargin.
   */
  fillerCapToBestReal: true,
  /**
   * rc.33 (BAL-04, the filler cap left to Claude 30/10): how far above the
   * region's best real lineup a filler org may rate. 0 = R59's cap, kept:
   * measured on APAC and SSA (Normal and Hard, three policies, three
   * seasons), a 1-point margin moved nothing (first Major by S2 in every
   * career either way, series won 66–73 % vs 61–74 %), and rc.31's uncapped
   * world was the opposite cliff (0 % first Major by S2). The soft road's
   * runaway is money and reputation (ECONOMY-CONTRACT M6 lever 3), not this.
   */
  fillerCapMargin: 0,
  rookiesPerRegionPerSeason: 8,
  rookieAgeRange: [13, 16] as const,
  rookieOverallRange: [60, 72] as const,
  /** Potential pyramid; the "generational" top tier only rolls in the infinite era. */
  rookiePotentialPyramid: [
    { p: 0.6, range: [73, 80] },
    { p: 0.25, range: [81, 87] },
    { p: 0.12, range: [88, 93] },
    { p: 0.03, range: [94, 99] },
  ] as const,
  datasetEraPotentialCeiling: 88,
  /**
   * DEV-01a (rc.32, model 2): rare generic elite prospects in the historical
   * eras too. A dataset-era rookie aged ≤ `maxAge` whose pyramid tier reaches
   * past the ceiling becomes an elite prospect with `chance`, his potential
   * drawn from `weights` (93–98, 97/98 the rarest); the other capped kids keep
   * the ceiling, so the wonderkid share (88+) does not grow. ≈ 0.9 % of all
   * dataset-era rookies (0.75 aged 13–15 × 0.15 top tiers × chance). The
   * infinite era keeps its pyramid.
   */
  eliteProspect: {
    chance: 0.08,
    maxAge: 15,
    weights: { 93: 0.25, 94: 0.22, 95: 0.19, 96: 0.15, 97: 0.11, 98: 0.08 } as Record<number, number>,
  },
  faPoolFloorPerRegion: 10,
  /**
   * rc.35 (front C, Miguel on rc.34): every region's creation free-agent pool
   * holds at least `perRegion` players of potential `minPotential` or more
   * (worldSim `addCreationFaProspects`; the rookies' intake brings more from
   * the first rollover on). `scanLimit` bounds the filler ids it tries.
   */
  creationFaProspects: { perRegion: 2, minPotential: 81, scanLimit: 400 },
  /**
   * rc.36 (POL-04, Miguel on rc.35: "more free agents with potential in the
   * 80s through the seasons, not only at creation"): after every rollover's
   * intake each region's free-agent pool holds at least `perRegion`
   * prospects (competitive age, potential `minPotential` or more and
   * `minRoom` still to grow); the missing ones are extra rookies of the new
   * class (worldSim `seasonFaProspects`, a bounded scan of `scanLimit` ids).
   * The rookies' pyramid alone left a thin region with 0–2 by its second
   * season once the AI orgs signed the grown ones. perRegion 0 = rc.35.
   */
  seasonFaProspects: { perRegion: 4, minPotential: 81, minRoom: 3, scanLimit: 64 },
  /**
   * rc.36 (POL-04): the Market lists every free-agent prospect — competitive
   * age, potential `minPotential` or more and `minRoom` still to grow — on
   * top of the best LISTING_CAP by overall (market `listingFor`), which hid
   * the low-overall kids behind the other regions' veterans (an APAC career
   * listed 1 of its 10 by season 3). null = rc.35 (overall only).
   */
  listingProspects: { minPotential: 80 as number | null, minRoom: 3 },
  /**
   * rc.35 (front C, Miguel on rc.34: "no prospect above 86"): one of the
   * three Prospects founders (a seeded pick) is the headliner, his potential
   * drawn in `potentialRange` (the other two keep 80–90). His overall stays
   * the offer's 65–67, so the gap is years of growth, not a ready star.
   */
  prospectHeadliner: { potentialRange: [91, 93] as const },
  /**
   * rc.33 (RTW-04, Miguel 30/10: "fewer known players without a team — it
   * should happen, but much less often"). The creation free-agent pool takes
   * a real player with no Season X card only if his last club card is at
   * most this many dataset seasons before Season X, or he plays again later.
   * An older career was over by 2020-21: rc.32 seeded 72 such players (44
   * rated 80+, some last seen in Season 1) at their peak, and the first
   * window's scavenger pass signed them onto active rosters, pushing about
   * 20 active Season X pros into free agency. null = rc.32 (all of them).
   */
  creationFreeAgentRecentSeasons: 1 as number | null,
  /**
   * rc.33 (RTW-04): at each rollover into a dataset season, a real free agent
   * whose history is over (no club card that season or later — the anchor
   * pass pushed him out when his real org moved on) leaves the scene with
   * this chance, like the pros who left it. Without it the pool kept every
   * one of them and grew each season (rc.32: 55 real free agents at S0, 107
   * by S5). 0 = rc.32 (they stay until the age window retires them).
   */
  historyOverFreeAgentLeaveChance: 0.5,
  /** Random events: one type in v1 ("starter unavailable"), ≤1 per split. */
  unavailabilityChancePerWeek: 0.02,
  /**
   * The pre-event roll multiplies the weekly chance by this. rc.39 F6 (R103):
   * 4 → 2 (8 % → 4 % an official event, about one absence every two seasons).
   * Until rc.38 a three-player squad was immune, so the rate was never felt;
   * with every squad exposed, 8 % cost about one event a season and the
   * Worlds reach fell 8 pp on Normal (arms G0–G2).
   */
  unavailabilityEventMult: 2,
  unavailabilityMaxPerSplit: 1,
  /** Novice guard: no random events in Split 1 of Season 1. */
  unavailabilityGraceSplits: 1,
  /**
   * rc.39 F6 (R103, Miguel 09/11: "a three-player roster is ruled out too;
   * without a reserve the team does not play"). Until rc.38 nobody was ruled
   * out without a reserve ("immune"), so a reserve only ever brought the risk
   * he covers. "short": a starter of a three-player squad is ruled out like
   * any other, the lineup is short for that event and RTW-05's rules apply —
   * the clock holds before it, a free agent signs as the reserve at any time
   * (the cheapest one whatever the cash), a regional or its qualifier can be
   * sat out, a Major or Worlds slot waits for the signing.
   */
  unavailabilityWithoutReserve: "short" as "immune" | "short",
  /**
   * ...but never in the first N seasons of a career: the first season
   * teaches the rule (the Squad screen says so from day one) while the
   * founding budget cannot carry a fourth wage yet. A squad WITH a reserve
   * keeps rc.38's rule (only Split 1 of Season 1 is exempt).
   */
  unavailabilityNoReserveGraceSeasons: 1,
} as const;

/**
 * v2.1 Mundo vivo M1 (R139, docs/MUNDO-VIVO-M1.md): the AI world renews
 * itself in the infinite seasons. Read only when FEATURES.worldLife is on;
 * every rule starts at `fromSeasonIndex` (the first season past the RLCS
 * timeline), so the historical seasons are unchanged.
 */
export const CAREER_WORLD_LIFE = {
  /** null = the first infinite season (CAREER_SEASONS.length). */
  fromSeasonIndex: null as number | null,
  /**
   * Scouting: at each rollover an org of prestige ≥ prestigeMin signs, with
   * `chance`, the region's best young free agent (age ≤ maxAge, potential ≥
   * minPotential) as its RESERVE — never a starter. Only a prospect whose
   * overall is within `belowWeakest` of the org's weakest starter is
   * shortlisted (no raw kids). He starts only once his overall passes the
   * weakest starter's (that starter moves to the bench, he stays at the
   * org). A full bench takes a prospect only when the bench player is at
   * least `benchVeteranAge` (he goes to free agency).
   */
  scouting: {
    // Probe 20/11: prestige ≥ 2, chance 0.6, within 3 signed ~0.6 reserves a
    // region and left the best young players unsigned (2.8 of 6 at S8).
    prestigeMin: 1,
    chance: 0.8,
    maxAge: 21,
    minPotential: 85,
    belowWeakest: 5,
    reserveSlots: 1,
    benchVeteranAge: 25,
  },
  /**
   * Stack signing: a Local side that played this season's Major or Worlds is
   * signed at the rollover — at most `perRegionPerSeason` per region — by
   * the org that enters through turnover, else by the region's weakest org
   * (its starters go to free agency). Its three players become rookies of
   * the new class at the side's overall.
   */
  stackSigning: { perRegionPerSeason: 1 },
  /**
   * Org turnover: an org of prestige ≤ maxPrestige that ends `seasons`
   * seasons in a row outside its region's top `outsideTop` (stored rating)
   * leaves; a new org takes its seat (and its players, unless a stack
   * arrives with it). At most `perRegionPerSeason`.
   */
  orgTurnover: { perRegionPerSeason: 1, outsideTop: 12, seasons: 2, maxPrestige: 1 },
  /** The local scene's anchor stays this far under its region's median org rating (fixed at season start). */
  localAnchorBelowMedian: 2,
  /**
   * Coaches age (+1 a season) and retire. Age at first sight: an ex-pro
   * `exProAge`, everyone else `ageRange` (derived per coach). Retirement
   * chance per season by age (the highest key ≤ age). The user's coach is
   * announced a season ahead and leaves only at a rollover. An AI org
   * outside its region's top `aiChangeOutsideTop` changes coach with
   * `aiChangeChance` once he has coached `aiChangeMinSeasons` seasons there.
   */
  coaches: {
    // rc9 ENDGAME (R230, Miguel's number, 27/11): coaches retire between 28 and 35, a spread
    // inside the range (rc.8: ageRange [30, 46], exProAge [29, 34], 8 % at 40 ... 100 % at 52).
    // First-sight ages sit below most of the window so season 1 has no wave.
    ageRange: [24, 32] as const,
    // rc4 F6 (R430): an ex-pro turns coach when his playing career ends, and that is at 29 at the latest (CAREER_AGE
    // retireMaxAge), so he arrives at 27-30, not 26-31. With the window's end at 35 a coach's span is then at most
    // eight seasons for an ex-pro and eleven for a generated senior (24 at first sight).
    exProAge: [27, 30] as const,
    retireByAge: { 28: 0.1, 30: 0.2, 32: 0.35, 34: 0.6, 35: 1 } as Record<number, number>,
    /** rc9 ENDGAME: a coach already past 35 (aged under the rc.8 window in a save in progress) leaves at this chance a season, not all at once. */
    pastWindowChance: 0.35,
    aiChangeOutsideTop: 10,
    aiChangeChance: 0.5,
    aiChangeMinSeasons: 2,
    /** A retiring AI coach's successor is at most this much worse (probe: dataset coaches outclass the generated pool). */
    successorMaxDrop: 2,
    // rc9 ENDGAME (R230): coaches age, retire and are replaced from this season index on
    // (the user's, the AI orgs' and the dataset coaches on the market), not only in the
    // infinite seasons. Sacking after bad seasons still waits for `fromSeasonIndex`. null = rc.8.
    lifeFromSeasonIndex: 1 as number | null,
  },
  /**
   * v2.1 Mundo vivo M2.1 (R142, docs/MUNDO-VIVO-M2-SPEC.md): the world grows.
   * The dataset-era rookies are capped at potential 88, so the 2027 stars had
   * no successors and the top of the field fell ~3 points by S12. At the first
   * infinite rollover each region counts its ACTIVE AI elite (potential ≥
   * potentialMin, not declining; the user's players never count) ×
   * baselineShare — the dose, 1 = hold the S6 level. At every rollover a
   * region under its baseline promotes up to perRegionPerSeason young AI
   * players (age ≤ maxAge, potential ≥ candidateMinPotential; contracted
   * first, the readiest first) to a potential drawn from liftWeights, with a
   * peak age fixed then (room for the gap). They grow at the normal pace.
   */
  eliteRenewal: {
    perRegionPerSeason: 2,
    potentialMin: 94,
    maxAge: 21,
    candidateMinPotential: 85,
    baselineShare: 1,
    liftWeights: { 94: 0.3, 95: 0.25, 96: 0.2, 97: 0.15, 98: 0.1 } as Record<number, number>,
  },
} as const;

export const CAREER_NEWS = {
  maxItemsPerTick: 12,
  feedRetention: 250,
  maxToastsPerTick: 2,
  /**
   * rc.36 — UX-03 (R87): who presents the news desk. "wire" = the game's own
   * "The Wire"; "fiftyFifty" = the 50/50 presentation (its name, logo slot
   * and credit line). Miguel supplied the logo and requested the 50/50
   * presentation on 2026-11-03. The editorial content follows the career's
   * own events; archive stories remain explicitly labelled.
   */
  brand: "fiftyFifty" as "wire" | "fiftyFifty",
  /** The feed's lead story: the most important headline (newest on a tie) of at least this priority… */
  leadMinPriority: 1,
  /** …from the last this-many days (older news reads as rows only). */
  leadMaxAgeDays: 7,
  /** A beat that runs as archive (its history did not happen in this save) files at this priority. */
  archivePriority: 1,
} as const;

/**
 * Season 1 (R133): the regional partner of South America — Rocket Street's
 * community championship and its news desk, for careers based in `region`.
 * Measured on RS_PROBE=1 (`careerRocketStreet.probe.test.ts`, SAM, Normal,
 * 8 careers × 3 seasons): before, the championship reached 0 of 16 seasons
 * in the first two years (it sat behind the invitational reputation gate,
 * which a new org crosses in its third season) and the desk signed 1.0 / 0 /
 * 0 news items a season.
 */
export const CAREER_ROCKET_STREET = {
  region: "SAM" as const,
  /**
   * The championship's editions in a season: each anchor is an open week; an
   * edition is played at the tier the org's open-week cups are at (a Community
   * Cup below CAREER_UNOFFICIAL.t2RepGate, an Invitational above it), always
   * as a standard 3v3. When the name rotation gives the anchor to another
   * partner's cup (the 50/50 Community Cup, the Duds Cup Invitational), the
   * edition moves to the next free open week of the same split.
   */
  cupAnchorWeeks: [7, 27] as readonly number[],
  /**
   * The desk recaps this share of the region's regionals (drawn per event on
   * its own seeded stream): about three of a season's nine. Measured on the
   * probe above, after: the championship on the calendar and played twice in
   * 24 of 24 seasons; 13.9 / 19.5 / 19.6 signed stories a season (the
   * rollover's departing organisations and rookie class count from the second
   * season), 21–25 % of the feed. At 0.5 it was 15.6 / 20.3 / 20.4.
   */
  regionalRecapChance: 1 / 3,
  /** The desk wraps a transfer window that registered at least this many moves in the region. */
  windowWrapMinMoves: 1,
  /** Lines a templated story is written in (the copy holds this many per key; drawn per story). */
  variants: 3,
  /** News priorities (2 raises a toast; 1 is a row in the feed). */
  priority: { cupPreview: 2, cupRecap: 1, regionalRecap: 1, berths: 1, windowWrap: 1, rookies: 1 },
} as const;

/**
 * rc.36 — UX-02 (R87): the board's season goal. Set once at the season's
 * start (the rollover, or the founding day) from the squad's level against
 * its region's field (sponsorDeals.teamLevelFor: the rating, the region, the
 * difficulty edge), the career's stage, its resources and last season's
 * goal; never moved by a result. A goal counts over the whole season — the
 * cups, the nine regionals, the three Majors, Worlds — and its deadline is
 * the last event that can count. Measured on CAREER_GOALS=1
 * (`careerSeasonGoals.probe.test.ts`, 252 seasons: 7 regions × 3 presets ×
 * 3 policies × 4 seasons; GOALS_FIT replays these settings): target met
 * 63 % (Easy 70, Normal 56, Hard 63), stretch 29 % (37 / 23 / 29) — rc.35's
 * any-split rule met 94 % and 88 % on the same seasons.
 */
export const CAREER_SEASON_GOAL = {
  /** rc.36.2 playtest: independent rewards, once at the season review. */
  reward: { target: 1, stretch: 2 },
  /**
   * "season" (rc.36): a season-scope goal sized to the bands below. "anySplit"
   * (rc.35, R82 b): the target a Balanced deal sets for one split, met if
   * reached in any split — measured too easy (see R87), kept for comparison.
   */
  rule: "season" as "season" | "anySplit",
  /** The target's aimed chance by the career's stage: the founding season, a rising org, an established one. */
  targetAim: { founding: 0.6, rising: 0.56, established: 0.52 },
  /** Reputation from which a career counts as established (the sponsor ladder's level 2). */
  establishedRep: 40,
  /** Past results: last season's target met asks a little more; missed eases. */
  afterMetShift: -0.03,
  afterMissShift: 0.05,
  /** Resources: a tight runway (or an emergency loan owed) eases the aim; a long one raises it. */
  tightRunwayWeeks: 8,
  tightShift: 0.04,
  flushRunwayWeeks: 26,
  flushShift: -0.02,
  /** The aim after the shifts stays inside this range. */
  aimClamp: { min: 0.45, max: 0.68 },
  /** A target is picked inside this band of the model's chance (never trivial, never impossible). */
  targetBand: { min: 0.4, max: 0.75 },
  /**
   * The stretch: aimed here, inside its band, and at least `stretchGap` less
   * likely than the target (a target always leaves room for one). 0.17, not
   * the band's middle: the model's low chances come in high (squads grow).
   */
  stretchAim: 0.17,
  stretchBand: { min: 0.1, max: 0.35 },
  stretchGap: 0.15,
  /** The counts a goal may ask, of the season's nine regionals and three Majors. */
  regionalCounts: [1, 2, 3, 5, 7] as readonly number[],
  majorCounts: [1, 2, 3] as readonly number[],
  /** Worlds is decided on Season Points; the model reads it as this many of the three Majors qualified. */
  worldsFromMajors: 2,
  /**
   * Season form: a squad grows through the season (CAREER_GOALS: +4.3 rating
   * points p50 from the start to the review, p10 0.6, p90 8.9), so the
   * season-start level under-reads its regionals and Majors. The league
   * goals read the level this many points higher — the likelihood's optimum
   * lies at 1.5–2 on the probe's seasons; at 1.5 the model's 0.49 is reached
   * 0.55 of the time (0.75 unshifted).
   */
  seasonForm: 1.5,
  /**
   * Playing a Sunday regional, read over a season: one regional week, the
   * margin over the Saturday qualifier's line (the region's 16th org —
   * CAREER_QUALIFIER direct + advancing; seasonForm added). The sponsors'
   * per-split curve on the 12th org read EU's deep pool and the smaller
   * regions' local sides alike (EU's weak squads 0–25 % where it said 50 %).
   * Maximum likelihood on the probe's seasons.
   */
  reachCurve: { mid: -2, scale: 4.5 },
  /**
   * The newcomer's rung: Community Cup finals and titles (a squad that cannot
   * reach a Sunday regional yet still has a season to win). Offered while the
   * squad is cup-eligible (CAREER_UNOFFICIAL.t3RatingCeiling). A cup seats
   * the two closest stronger orgs (t3MaxStrongerTeams): the semi-final is
   * against the closer one, the final against the other; the quarter-final
   * against a side `cupQuarterMargin` points weaker. One series is a
   * logistic in the margin (+ CAREER_SPONSOR.levelEdge), fitted on rc.35's
   * series by rating gap (CAREER-ARC-rc35: Normal 1 / 17 / 66 / 96 % at
   * ≤ −6 / −4 / even / +4).
   */
  cupCounts: [1, 2, 3] as readonly number[],
  cupWinCounts: [1, 2] as readonly number[],
  cupsPerSeason: 6,
  cupQuarterMargin: 3,
  cupSeries: { mid: -1.2, scale: 1.8 },
  /**
   * R451 (B2): one Regional Cup series at a margin (the club era's bracket read, seasonGoals
   * cupPathChance), fitted on the org-review battery (orgReview.probe.test.ts, ORG_FIT): flatter than
   * the Community Cups' curve, as the round's opponent is only expected (the bracket's other block).
   */
  clubCupSeries: { mid: -2.2, scale: 3.2 },
} as const;

/**
 * Cosmetic team stars — v0.2 recalibration: 0-5★ in HALF-STAR steps, driven
 * by the org's rating PERCENTILE across the whole live world (so the strong
 * teams always read strong, by construction) plus a small prestige component.
 */
export const CAREER_STARS = {
  maxStars: 5,
  ratingWeight: 0.8,
  prestigeWeight: 0.2,
} as const;

/**
 * GAME-04 (R41) — the Match Center goal timeline: the broadcast clock model
 * (game seconds) and how fast it plays (ms at 1×, ÷ the speed toggle).
 * Presentation only: `engine/career/matchTimeline.ts` draws these from a local
 * stream seeded by each game's persisted result, never the competitive RNG.
 */
export const CAREER_MATCH_CLOCK = {
  /** RL regulation: a 5:00 countdown. */
  regulationSeconds: 300,
  /**
   * Regulation goals land with this many seconds LEFT (inclusive): never at
   * 5:00 (no goal inside the first 5 s of kickoff) and never at 0:00.
   */
  goalMaxLeft: 295,
  goalMinLeft: 1,
  /** Fewest game seconds between two goals (replay + kickoff restart). */
  minGoalGapSeconds: 4,
  /**
   * Overtime length in seconds: weighted buckets, uniform inside one
   * (inclusive). Median ≈ 1:52 · over 5:00 = 15 % · over 10:00 = 3 %.
   */
  overtime: {
    minSeconds: 30,
    maxSeconds: 1_200,
    buckets: [
      { fromS: 30, toS: 120, weight: 55 },
      { fromS: 121, toS: 300, weight: 30 },
      { fromS: 301, toS: 600, weight: 12 },
      { fromS: 601, toS: 1_200, weight: 3 },
    ],
  },
  /** Playback pacing — ms at 1× (÷ the speed toggle). */
  pacing: {
    /** Regulation clock speed: an empty 5:00 runs in 1.5 s. */
    regulationMsPerSecond: 5,
    /** The new game on the board (0 : 0, 5:00) before the clock starts. */
    kickoffHoldMs: 450,
    /** The clock stops after every goal (replay + kickoff). */
    goalHoldMs: 525,
    /** Tied at 0:00: the breath before the OVERTIME beat lands. */
    regulationBuzzerMs: 375,
    /** The OVERTIME beat on screen before the OT clock starts. */
    overtimeIntroMs: 1_000,
    /** The OT clock run, log-scaled by OT length: 0:30 → min, 20:00 → max. */
    overtimeRunMinMs: 2_000,
    overtimeRunMaxMs: 4_375,
    /** The golden goal holds the board before the game gap. */
    goldenGoalLingerMs: 750,
    /**
     * Absolute ms (not ÷ speed) the clock settles BEFORE its beat lands,
     * covering a few frames of render latency: the clock stops on the goal's
     * time, then the goal pops.
     */
    clockLeadMs: 60,
    /**
     * Repaint cap of a running clock (broadcast frame rate). It runs at up to
     * 250 game seconds a second, so 60 fps buys nothing visible and costs
     * twice the main-thread frames (measured on the export).
     */
    clockMaxFps: 30,
  },
} as const;

/**
 * Career event playback pacing (ms at 1× speed; divided by the speed factor).
 * Mirrors the classic TournamentScreen PACE table with a career tempo. The
 * user series' in-game beats (goals, OT) follow CAREER_MATCH_CLOCK.pacing.
 */
export const CAREER_PLAYBACK = {
  userGameGapMs: 800,
  userSeriesLingerMs: 3_000,
  aiSwissMs: 150,
  aiPlayoffMs: 560,
  roundGapMs: 1_625,
  advanceMs: 625,
  speeds: [1, 2, 4] as const,
  /**
   * v0.3 FIFA-style autoplay: ms per auto-advanced day. The autopilot pauses
   * itself at every stop state (matchday, decision, window Monday) and on any
   * user pause — the primary control is now ▶/⏸, "skip to next stop" is the
   * secondary action.
   */
  autoAdvanceDayMs: 850,
  /**
   * v2.3.0: "Skip to" plays its days one by one at this pace (the HQ's clock
   * and week strip move, each day's news arrives, a breaking story stops it
   * until it is closed). 30 days take about 4 s.
   */
  skipDayMs: 130,
  /** v2.3.0: the pause after a day that brought a breaking story or an unlock, so its pop-up opens before the next day. */
  skipNoticeGraceMs: 600,
  scrimGameMs: 100,
  scrimReducedMotionMs: 150,
  /**
   * v2.0 (R40) Championship Sunday title card (watch mode): ms before it
   * hands over to the playoffs on its own (× the animation-speed scale;
   * skippable; never under OS reduced motion), the delay before its bracket
   * preview starts and the stagger between the opening matchups.
   * rc.36 (SUN-02, R88): full-screen now, and short — 4.2 s → 3.6 s.
   */
  sundayIntroMs: 3_600,
  sundayIntroBracketDelayMs: 450,
  sundayIntroStaggerMs: 110,
} as const;

/**
 * rc.36 (SUN-01..03, R88) — the weekend: Saturday → HQ → Sunday.
 *  - `saturdayStop`: once the user's Saturday is done (Saturday's qualifier
 *    won, or a Major / Worlds paused after its Swiss) the clock holds on
 *    Saturday evening until Sunday is started from HQ — the conscious start.
 *    Nothing else moves it (+1 day, the batched Advance, the autoplay, a
 *    reload); starting it is exactly one day on (Sunday trains nobody and
 *    pays nobody). false = rc.35's flow (the clock walks into Sunday).
 *  - `briefing`: phase-based Sunday team-rating edges, shown upfront.
 *    Continuity is steady; Recover favors playoffs; Prepare favors the entire
 *    Swiss. Championship Sunday trades quarterfinal/semifinal strength for the grand final.
 *  - follow (SUN-03): an event the user is out of is kept compact; HQ offers
 *    it for `followCardDays` days from the day it resolved (the eliminated
 *    Saturday's "Sunday without you" card besides); watching reveals a round
 *    every `followRoundMs` (× the animation-speed scale; reduced motion: a
 *    button per round).
 */
/**
 * rc.36 (UX-04, R88) — the creation wizard's contrast guard: WCAG contrast
 * ratios ((L1 + 0.05) / (L2 + 0.05)). It warns and suggests a fix (an
 * accent, a base, or a swap); it never blocks a pick. Measured on the
 * palette (rc.36): every curated kit clears both (the lowest pair is
 * steel-scarlet at 1.63, the darkest base charcoal at 1.26 on a card);
 * same-family pairs land under `pairMin` (ivory-cream 1.15, navy-charcoal
 * 1.24, forest-teal 1.45), and only a near-black free pick under `cardMin`.
 */
export const CAREER_CREST = {
  contrast: {
    /** The accent on the base: under this the symbol and the letters blur on small crests. */
    pairMin: 1.6,
    /** The base on a dark card (`.panel`): under this the crest melts into HQ, the tables, the top bar. */
    cardMin: 1.25,
    /** A suggested accent / base clears its floor by this factor (a fix that is clearly a fix). */
    fixMargin: 1.25,
  },
} as const;

export const CAREER_SUNDAY = {
  saturdayStop: true,
  // rc.37 F3 — coach required; bootcamp remains a separate bonus under the shared cap.
  briefing: {
    keep: { swiss: 0.1, playoffs: 0.1 },
    recover: { swiss: -0.15, playoffs: 0.4 },
    prepare: { swiss: 0.4, playoffs: -0.15 },
  },
  // rc.37 F3 — explicit bracket rounds, not the user's number of series played.
  championshipBriefing: {
    keep: { quarters: 0.1, semis: 0.1, other: 0.1, final: 0.1 },
    // rc.39 F6 (R105): final 0.4 → 0.6. On 0.4 "recover" never beat "keep" (f6Probes: a favourite's
    // title chance 42.2 % vs 42.9 %); on 0.6 it is the favourite's plan (+1.0 pp title) while
    // "prepare" stays the way through the quarter-final for a side that is not.
    recover: { quarters: -0.15, semis: -0.15, other: 0, final: 0.6 },
    prepare: { quarters: 0.4, semis: 0.25, other: 0, final: -0.15 },
  },
  defaultBriefing: "keep",
  followCardDays: 2,
  followRoundMs: 1_600,
} as const;

export const CAREER_SIM = {
  /** Per-frame world-sim budget during multi-week skips before yielding. */
  advanceBudgetMs: 80,
  teamCache: true,
} as const;

/**
 * v2.0 (C1) — PROFILE XP FROM THE CAREER. Road to Worlds pays the same Season
 * XP the draft does (XP above): a series played, an event finished, a title,
 * a season completed (engine/career/careerXp.ts; the store grants it on each
 * write). MMR / Season Rating is NOT touched: it stays the draft's alone.
 *
 * PROVISIONAL (session C2 calibrates). Sized against the draft: a classic
 * run pays roughly 200–500 XP in ~10 minutes; a career season is ~70–90
 * series and ~15 events over an hour or two, so at these figures (rc.47, C2's recalibration) it pays
 * about 6,000–7,000 XP before titles — an hour of career close to an hour of draft.
 *    The per-series values are half of C2's proposal: Skip can simulate a season in minutes.
 *  - seriesPlayed / seriesWinBonus: every series the user plays (scrims are
 *    not series), plus the bonus on a win.
 *  - eventFinished: an event the user played to its end, by tier.
 *  - title: winning it, by tier (on top of eventFinished).
 *  - seasonCompleted: the season review filed.
 *  - maxPerWrite: a safety cap on one save write (a Worlds title + its event
 *    + the season is 7,300; nothing legitimate reaches it).
 *
 * v2.0.2 (launch day, live data): one account reached Champion (150k XP) in an
 * hour, almost only through the career: Skip simulates a season in about seven
 * minutes and a dominant squad takes every title, about 27k XP a season. Two
 * changes: titles pay about a third (Worlds 5,000 -> 1,500, Major 2,000 -> 600,
 * regional 800 -> 250, t2 400 -> 130, t3 200 -> 70) and the season review 1,500
 * -> 500; and `simulatedShare`: a write with no event being WATCHED (Skip ahead,
 * instant results) pays that share of its series / event / title XP. A season
 * played on Skip is now about 2-3k XP; watched play keeps its value.
 */
export const CAREER_XP = {
  seriesPlayed: 25,
  seriesWinBonus: 15,
  eventFinished: { t3: 100, t2: 150, qualifier: 100, regional: 250, major: 500, worlds: 800 } as Record<string, number>,
  title: { t3: 70, t2: 130, regional: 250, major: 600, worlds: 1_500 },
  seasonCompleted: 500,
  /** Share of series / event / title XP paid when the result was simulated, not watched. */
  simulatedShare: 0.1,
  maxPerWrite: 10_000,
} as const;

export const CAREER_SAVE = {
  /** Not the capacity since v2.4.12: that is `SAVE_PLACES` (config/saves.ts). Kept so BALANCE_VERSION does not move. */
  maxSlots: 3,
  newsCap: 250,
  mailCap: 80,
  /** v2.0: weekly payroll books ~5 lines/week → 160 keeps a full split visible. */
  ledgerTailCap: 160,
  /** v2.0: + 7 qualifier results per regional week → 90 keeps a full split. */
  eventResultsCap: 90,
  /** v0.3 rings: scrim results + the window transfer report. */
  scrimLogCap: 12,
  transferLogCap: 150,
  maxSaveBytes: 400_000,
} as const;

/**
 * BAL-02 (rc.32, ROAD-TO-WORLDS-DECISIONS R59): the career's OWN difficulty
 * presets — Easy / Normal / Hard, Normal the default. Road to Worlds reads
 * these instead of the Draft's DIFFICULTY (worldSim → teams → match), so a
 * Draft retune can no longer move the career. They replace the wizard's
 * Management Style step: one sentence each plus their real effects, read
 * from here and from the money keys (CAREER_ECONOMY.startingBudget /
 * prizeMult / salaryAskMult / sponsorMult — not moved). Overall stays the
 * match engine's main signal: every shift here is a couple of points.
 */
export const CAREER_DIFFICULTY = {
  /** The preset a new career starts on. */
  defaultPreset: "normal" as "easy" | "normal" | "hard",
  /**
   * The match profile per preset. rc.31's values (the Draft's easy / normal /
   * hard at rc.31) were copied first, then tuned on purpose (R59):
   *  - user / ai roll ranges: the per-game form roll of each side;
   *  - chemistry / opponentChemistry: the rating a side's full chemistry is
   *    worth (an AI org's standing roster runs near full chemistry);
   *  - opponentRatingShift: a flat add to every AI side's rating.
   * Easy and Normal are rc.31's exactly. Hard was rc.31's Draft Hard
   * (opponentChemistryMaxBonus 0, opponentRatingShift −0.5), which in the
   * career played as easy as Easy — the Draft's "chemistry is the player's
   * edge" stripped every AI org of the chemistry its standing roster earns:
   * at equal player strength the user won 81 % of Bo5 series on Easy, 65 % on
   * Normal and 81 % on Hard. Now AI chemistry counts (2) and the shift is
   * −0.2: 81 / 65 / 55 % (the user keeps Hard's 2.4 chemistry reward).
   *
   * rc.33 (BAL-04, Miguel 30/10: "Normal felt a bit easy"; the retune left to
   * Claude). Measured on the arc harness's yardstick — Bo5 series between
   * sides of EQUAL team rating (chemistry, coach and gear included, the AI
   * shift left out) — the presets ran 84.7 / 70.5 / 56.2 %: R59's 81 / 65 %
   * for Easy and Normal had been read with the user a little below his
   * opponent, so at an even rating Normal gave a 1.55-point edge, not the
   * "fair matches" its sentence promises. Easy's shift −2 → −1.6 and
   * Normal's −1.05 → −0.6 put the ladder at R59's numbers on that yardstick:
   * 81.4 / 65.2 / 56.2 %. Hard's R59 values are confirmed (at its intent).
   */
  match: {
    easy: {
      userRollRange: [-3, 5] as const,
      aiRollRange: [-4, 4] as const,
      chemistryMaxBonus: 1.3,
      opponentChemistryMaxBonus: 1.3,
      opponentRatingShift: -1.6,
    },
    normal: {
      userRollRange: [-3, 4] as const,
      aiRollRange: [-4, 4] as const,
      chemistryMaxBonus: 2,
      opponentChemistryMaxBonus: 2,
      opponentRatingShift: -0.6,
    },
    hard: {
      userRollRange: [-3.5, 4] as const,
      aiRollRange: [-4, 4] as const,
      chemistryMaxBonus: 2.4,
      opponentChemistryMaxBonus: 2,
      opponentRatingShift: -0.2,
    },
  },
  /**
   * How much of the running is guided — the preset's starting prefs (the
   * Training screen's "delegate to coach" toggle stays). Easy: staff plan the
   * week, cups are entered for you, events resolve instantly by default;
   * Normal: rc.31's default ("balanced"); Hard: you plan every week and choose
   * every cup ("hands-on").
   */
  prefs: {
    easy: { managementStyle: "delegate", autoTrain: true, autoEnterUnofficials: true, playbackDefault: "instant", newsDigest: true },
    normal: { managementStyle: "balanced", autoTrain: true, autoEnterUnofficials: true, playbackDefault: "full", newsDigest: true },
    hard: { managementStyle: "handsOn", autoTrain: false, autoEnterUnofficials: false, playbackDefault: "full", newsDigest: false },
  },
} as const;

/** Master pacing anchors — every career harness imports these, none restates them. */
export const CAREER_ARC = {
  // Miguel's 31/10 pacing direction, expressed in 1-based ordinals.
  // Descriptive targets, NEVER calendar locks or guaranteed outcomes.
  normalFirstRegionalSplit: 3,
  normalFirstMajorSeason: [3, 4] as const,
  normalMajorTitleFromSeason: 4,
  worldsTitleLastSeasons: 3,
  insolvencyRateMax: { easy: 0.02, normal: 0.1, hard: 0.25 } as Record<string, number>,
} as const;

// ---------------------------------------------------------------------------
// Matchday (v2.1, docs/MATCHDAY-SPEC.md §4, §5, §7): play styles, the style
// matchup and per-player traits. Read only when FEATURES.matchdayStyles is on
// AND a career side carries `style` / `traits` (the Draft never does).
// Every value below is in rating points per game unless it says otherwise.
// ---------------------------------------------------------------------------

/**
 * R470: how a side plays, on two axes (engine/career/styles.ts), and how it
 * learns to (engine/career/trainingWeek.ts). The manager sets both on the
 * Squad screen; the week's training makes the squad proficient in them; every
 * official series is played with them unless the manager changes the plan for
 * that series. It replaces v2.1's five-style cycle.
 */
export const CAREER_GAME_PLAN = {
  /** Each beats the next one; the last beats the first. */
  gameCycle: ["pressure", "balanced", "counter"] as const,
  playsCycle: ["demos", "passing", "solo"] as const,
  /** The matchup bonus at full fit, per axis and game, in rating points (0.6 together, as v2.1's one cycle). */
  matchupCap: { game: 0.35, plays: 0.25 },
  /**
   * Execution, per axis and game: execPerFit × (fit − execPar), in rating
   * points. A fully drilled side gains 0.18 an axis, one that has just
   * changed its plan (fit about 0.4) gives up 0.18.
   */
  execPar: 0.7,
  execPerFit: 0.6,
  /** The study bonus (CAREER_CLUB_PREP.studyBonus) is split between the axes like this. */
  studyShare: { game: 0.6, plays: 0.4 },
  /**
   * How a player's attributes lean toward each style: weight per stat, on his
   * deviation from his own mean (overall never picks a style). Normalised in
   * styles.ts.
   */
  statWeights: {
    pressure: { offense: 0.5, defense: 0, mechanics: 0.1, consistency: 0.1, experience: 0, clutch: 0.3 },
    balanced: { offense: 0.1, defense: 0.1, mechanics: 0, consistency: 0.5, experience: 0.3, clutch: 0 },
    counter: { offense: 0, defense: 0.6, mechanics: 0, consistency: 0.1, experience: 0, clutch: 0.3 },
    demos: { offense: 0.4, defense: 0.3, mechanics: 0.3, consistency: 0, experience: 0, clutch: 0 },
    passing: { offense: 0.2, defense: 0, mechanics: 0, consistency: 0.4, experience: 0.4, clutch: 0 },
    solo: { offense: 0, defense: 0, mechanics: 0.6, consistency: 0, experience: 0, clutch: 0.4 },
  } as Record<"pressure" | "balanced" | "counter" | "demos" | "passing" | "solo", Record<"offense" | "defense" | "mechanics" | "consistency" | "experience" | "clutch", number>>,
  /** The styles each archetype leans to, and by how many attribute points. */
  archetypeLean: {
    mechanical: ["solo"],
    anchor: ["counter", "demos"],
    playmaker: ["pressure", "passing"],
    icecold: ["counter", "solo"],
    veteranmind: ["balanced", "passing"],
    allround: ["balanced", "demos"],
  } as Record<string, readonly ("pressure" | "balanced" | "counter" | "demos" | "passing" | "solo")[]>,
  archetypeLeanBonus: 1.5,
  /** A player's aptitude, before he learns a style: base + perPoint × his lean, inside the range. */
  aptBase: 0.3,
  aptPerPoint: 0.05,
  aptRange: [0.1, 0.55] as readonly [number, number],
  /**
   * What a coached side knows: of its own styles and of the others, by coach
   * quality (0 to 1). An AI side reads this for good; the user's squad starts
   * from it (a new club, an org taken over, a save from before R470).
   */
  ownKnow: { base: 0.45, perQuality: 0.45 },
  otherKnow: { base: 0.12, perQuality: 0.13 },
  /** The coach quality read when a side's builder knew no coach (= CAREER_MATCHDAY.aiCoachQualityDefault). */
  defaultCoachQuality: 0.4,
  /** A player who joins the user's squad knows this much of the styles he leans to, and of the others. */
  signingKnow: { lean: 0.4, other: 0.1 },
  /**
   * Learning, per player. A session on an axis closes `perSession` × the
   * coach's strength × the load of what is left to learn; a scrim practises
   * both axes at `scrimShare` of that; an official series adds `perSeries`.
   * A style loses a share of what is known every training day (Mon to Fri):
   * the set ones slowly, the others faster.
   */
  learn: { perSession: 0.13, scrimShare: 0.35, perSeries: 0.02, forgetSet: 0.004, forgetOther: 0.012 },
  /** The attribute the staff works on for a player with none set: the plan's weight + this per point he is behind his overall in it. */
  focusNeed: 0.06,
  /** Proficiency in words: learning, solid from the first, fluent from the second, mastered from the third. */
  levels: [0.5, 0.7, 0.87] as readonly number[],
  /** The screens say how long the next level takes only when it is this near, in weeks. */
  paceMaxWeeks: 16,
} as const;

export const CAREER_MATCHDAY = {
  /**
   * Traits (§5). 0–2 per player, derived from a hash of the player key, never
   * stored. Chance of 0 / 1 / 2 traits; a higher overall shifts weight from 0
   * to 2 (traitCountOverallShift per point above traitCountOverallPivot).
   */
  traitSalt: 0x5eed7a17,
  traitCountChance: [0.4, 0.42, 0.18] as readonly [number, number, number],
  traitCountOverallPivot: 84,
  traitCountOverallShift: 0.012,
  /** Base weight of each trait, before the archetype and overall tilts. */
  traitWeights: {
    decisive: 1, streaky: 1, consistent: 1, slowStarter: 0.8, lan: 0.8,
    leader: 0.8, hotHeaded: 0.8, iceCold: 0.8,
  } as Record<string, number>,
  /** Archetype tilt: a multiplier on the listed traits. */
  traitArchetypeTilt: {
    mechanical: { streaky: 2, decisive: 1.3, consistent: 0.5 },
    anchor: { consistent: 2, leader: 1.3, streaky: 0.5 },
    playmaker: { leader: 1.8, decisive: 1.2 },
    icecold: { iceCold: 2.5, decisive: 1.6, hotHeaded: 0.3 },
    veteranmind: { lan: 2, leader: 1.6, consistent: 1.3, slowStarter: 0.6 },
    allround: {},
  } as Record<string, Record<string, number>>,
  /** Overall tilt: at or above `high`, these traits weigh ×highTilt; below `low`, the others do. */
  traitOverallHigh: 88,
  traitOverallLow: 80,
  traitHighTilt: { decisive: 1.5, lan: 1.4, leader: 1.3, iceCold: 1.3 } as Record<string, number>,
  traitLowTilt: { streaky: 1.5, slowStarter: 1.4, hotHeaded: 1.4 } as Record<string, number>,
  /** Per-player effects (a side sums its starters). */
  decisiveBonus: 0.25, // deciding game and overtime
  streakyRollScale: 0.08, // the per-game roll spreads +8% around its centre
  consistentRollScale: 0.08, // ... or narrows 8%
  rollScaleRange: [0.8, 1.2] as readonly [number, number],
  slowStarterGame1: -0.25,
  slowStarterFromGame3: 0.15,
  lanBonus: 0.2, // Major and Worlds (needs the event's LAN mark, `TournamentTeam.lanEvent`)
  /** Behaviour traits on the existing bounce (SIMULATION.momentumBounce):
   *  leader adds to the own bounce after a loss, hotHeaded takes from it after
   *  an overtime loss, iceCold takes from the opponent's bounce. Fatia 3 moves
   *  these onto the momentum meter. */
  leaderBounce: 0.15,
  hotHeadedOvertimeBounce: -0.25,
  iceColdOpponentBounce: -0.15,
  /** The bounce stays within momentumBounce ± this. */
  bounceTraitCap: 0.5,
  /** One side's flat trait shift per game stays within ±traitCap. */
  traitCap: 0.6,
  /** §7: matchup + traits (and, from fatia 3, plan and briefing) stay within ±combinedCap. */
  combinedCap: 1.2,

  // --- Fatia 3 (§6–§7): the plan, the breaks and momentum. Read only when
  // FEATURES.matchdayDecisions is on AND a career side carries `matchday`. ---
  /** §7: the plan's own shift (R470: the execution of both styles, and the mark) stays within ±planCap. */
  planCap: 0.5,
  /** Kickoff: a multiplier on BOTH sides' per-game roll spread (each side's choice multiplies in). */
  kickoffScale: { safe: 0.85, standard: 1, aggressive: 1.15 } as Record<string, number>,
  /** Kickoff × trait roll scale, combined, stays in this range. */
  kickoffScaleRange: [0.7, 1.3] as readonly [number, number],
  /** Marking the side's playmaker (its special-play maker): his proc chance × (1 − markProcCut). */
  markProcCut: 0.6,
  /** Marking anyone else costs the marking side this much defence per game. */
  markWrongCost: -0.15,
  // rc9 MATCHDAY (R242): marking the right player ties a defender up too, so
  // the mark is a trade-off (worth it against a playmaker with real mechanics).
  markRightCost: -0.08,
  /**
   * Momentum meter (§6), −momentumMax..+momentumMax per side. It replaces
   * SIMULATION.momentumBounce in career series: a side reads perPoint × meter
   * per game, within ±momentumCap (§7: the old bounce's size). Before each
   * update both meters decay (× momentumDecay). A plain loss leaves the loser
   * +momentumLossPlain (it regroups: 2 × 0.75 = the old 1.5 bounce); an
   * overtime loss or a rout shakes it (smaller lift, or a drop); a rout win
   * and a comeback win carry the winner.
   */
  momentumMax: 2,
  momentumPerPoint: 0.75,
  momentumCap: 1.5,
  momentumDecay: 0.5,
  momentumLossPlain: 2,
  momentumLossOvertime: 1,
  momentumLossRout: 0,
  momentumWinPlain: 0,
  momentumWinRout: 1,
  momentumWinOvertime: 0.5,
  /** The winner trailed in the series before this game. */
  momentumWinComeback: 1,
  /** A game won by this many goals or more is a rout. */
  routGoalMargin: 3,
  /** Behaviour traits on the meter (per player): a leader lifts his side after any loss... */
  leaderLift: 0.5,
  /** ... a hot-head drops it after an overtime loss or a rout ... */
  hotHeadedDrop: -0.75,
  /** ... and each ice-cold player halves (× 1 − this) his side's drops and the opponent's lift after his win. */
  iceColdDamp: 0.35,
  /** Timeout (one per series): clears the opponent's positive momentum, worth at most this in rating points. */
  timeoutMax: 0.75,
  /** "Leave it to the coach": coach overall → quality 0..1 over this range. */
  coachQualityRange: [60, 90] as readonly [number, number],
  /**
   * R145: the planning floor. A side with no coach (or a weaker one) still
   * makes its calls at this quality, so quick without a coach stays at
   * today's level and a +2 favourite without a coach stays ≥ 73%.
   */
  coachlessQuality: 0.3,
  /** Quality for an AI side whose builder knew no coach (the AI plans and breaks like "leave it to the coach"). */
  aiCoachQualityDefault: 0.4,
  /** The coach (and the AI) reads a side as the favourite / underdog beyond this rating gap. */
  kickoffEdgeGap: 1.5,
  /** The coach calls the timeout once the opponent's meter is at or above this. */
  timeoutTrigger: 1,
  /**
   * Custom mode's default stop: "playoffs" (playoff series and every series
   * at a LAN event) — a stop in each Swiss series tires players on mobile;
   * "every" is the player's opt-in.
   */
  customStopDefault: "playoffs" as "every" | "playoffs",
  /**
   * v2.3.0 the plan board (event/PlanBoard.tsx): how a call's worth per game,
   * in rating points (styleValue, markValue), is put in words and drawn.
   * Under evenBelow it reads "even"; from bigFrom it is a big edge or cost;
   * the meter is full at ±meterSpan (the most the two matchups can earn).
   */
  planBoard: { evenBelow: 0.05, bigFrom: 0.3, meterSpan: 0.6 },
} as const;

/**
 * v2.3.0-rc.3 club era (docs/club-era/SPEC-PYRAMID.md §3, PREP-REPORT.md,
 * R335–R349): the week's preparation, the dossier, big-game weight,
 * the stakes and the coach's read between games. Read only for the
 * user's OFFICIAL series in a club season with FEATURES.clubEra on (the
 * engine sees it as `TournamentTeam.prep`); every effect sits inside
 * CAREER_MATCHDAY's planCap / combinedCap (the "briefing" slot of
 * MATCHDAY-SPEC §7) or on the momentum meter (its own momentumCap).
 */
export const CAREER_CLUB_PREP = {
  /**
   * The week's focus → the week's training gain × this (the sessions only;
   * decline and match XP untouched). R470: study and rest are sessions of the
   * training week now and cost their own day (CAREER_WEEK), so only the
   * bootcamp still scales the week.
   */
  devMult: { train: 1, study: 1, rest: 1, bootcamp: 0.9 } as Record<string, number>,
  /** Study: per game while the opponent plays its natural styles and ours beat them (CAREER_GAME_PLAN.studyShare per axis). */
  studyBonus: 0.4,
  /** At a multi-opponent event (London, the Finale, the Opens) the study bonus × this, on every opponent. */
  studyFieldShare: 0.5,
  /** Rest: each series of the week starts with the side's momentum meter here. */
  restMeter: 0.5,
  /** Bootcamp (London and the Finale only): the base cost (money index like the gear bootcamps). */
  bootcampCost: 6_000,
  /** ... starters without the `lan` trait read this share of CAREER_MATCHDAY.lanBonus per game at that LAN ... */
  bootcampLanShare: 0.5,
  /** ... and the squad's time together grows by this (splitsTogether; a gear bootcamp gives 0.25–0.5). */
  bootcampChemistry: 0.25,
  /** The prep's flat per-game edge (study, the bootcamp's LAN share) stays within ±this (MATCHDAY §7 planCap). */
  edgeCap: 0.4,
  /** Dossier: traits of players faced in the last this-many seasons are known; names kept per season. */
  facedSeasons: 2,
  facedCap: 240,
  /** Dossier: the form line's length (league and Challenger rounds). */
  formWindow: 5,
  /** Big-game weight: big-game traits × (1 + step × (weight − 1)), still within traitCap. */
  weightTraitStep: 0.25,
  /** A league / Challenger round in the last this-many rounds with a zone line in play is weight 2 (R340). */
  zoneLateRounds: 3,
  /** The coach's read: a starter who rated at most this in the last game (box score, 0–10) ... */
  subRatingFloor: 4.6,
  /** ... with a reserve within this many overall points below him (or better) on the bench. */
  subOverallSlack: 2,
} as const;

// rc9 MATCHDAY (R244, #234): the live game view (src/components/match). Pacing
// at 1×, ÷ the speed toggle. Presentation only: no result reads these.
export const MATCH_LIVE = {
  /** ms per game second: an empty 5:00 runs in 12 s. */
  msPerGameSecond: 40,
  /** The board holds on each goal (the score lands, the feed adds the line). */
  goalHoldMs: 900,
  /** 0:00 tied: the overtime beat holds this long before the OT clock runs. */
  overtimeHoldMs: 1200,
  /** OT runs faster than regulation, and never longer than this. */
  overtimeMsPerGameSecond: 20,
  overtimeMaxMs: 9000,
  /** The final whistle holds before the next step (break, next game, the end). */
  finalHoldMs: 1600,
  /** A break with a call to make waits this long, then the coach decides. */
  breakMs: 6000,
  /**
   * rc.3 club era (front C, R353): when the coach has a read after a game, the
   * final board stays this much longer with his one-click suggestions, then the
   * next game starts on its own (no stop, nothing to answer). Not scaled by speed.
   */
  coachReadHoldMs: 3500,
  /**
   * rc4 F2 (R377): after a skip ("Skip to the result" on the plan, "Skip series"
   * live), the series' end holds this long and the day goes on by itself;
   * Continue goes at once. One click to skip (DESIGN-DECISIONS #233), as long
   * as the classic playback lingered on the user's series. Not scaled by speed.
   */
  skipEndHoldMs: 3000,
  speeds: [1, 2, 4] as const,
} as const;

/**
 * v2.2.16 (FEATURES.matchViewer): the match viewer, the 2.5D picture of a series game the career has already
 * settled (public/match-viewer, built from the rocket-draft-match-viewer repo). It never changes a result.
 */
export const MATCH_VIEWER = {
  /**
   * The speeds offered and the default. 1.5x (Miguel, 08/12: 2x was too fast to follow): a full game runs about
   * four minutes. Highlights start at 1x (rc.14, Miguel: the clips were "muito curtos e rápidos"): longer clips,
   * an 8-10 s replay per goal, about two and a half minutes a game.
   */
  speeds: [1, 1.5, 2, 4] as const,
  defaultSpeed: 1.5,
  highlightsSpeed: 1,
  /** The stage turns portrait (the vertical camera) below this width in CSS px. */
  portraitBelowPx: 640,
  /** The live numbers beside the stage redraw at most this often (ms). */
  statsEveryMs: 400,
  /**
   * The next game is simulated ahead (viewerPreview.ts): this long after the plan last changed, or after a
   * game has started on the stage (its own simulation goes first). Presentation only.
   */
  preloadAfterMs: 600,
  /**
   * v2.2.4 (Miguel, 11/12): each RLCS season's broadcast HUD (viewerThemeOf picks one per event). The
   * unofficial events, the community side events, the invitationals and the club era's Regional Cup and
   * Regional Series wear `default`, the viewer's own blue and orange.
   *  - teams: the HUD's side colours, [blue side, orange side].
   *  - clock: the clock's box, "light" (paper, dark figures) or "dark" (white figures).
   *  - compact: the 2026 Paris / Worlds cut (crest and tag, score, no name blocks).
   *  - field: the arena (cars, team paint, goals) takes `teams` too. Only the 2026 Worlds and, from the 2027 Kick-Off
   *    on, the league's events played in person (viewerFieldColors: not its online regionals); every
   *    other theme plays on the classic blue and orange.
   *  - header: the colour of the event strip's words.
   */
  hudThemes: {
    default: { teams: ["#3d7dff", "#ff6a1a"], clock: "light", compact: false, field: false, header: "#aab4c8" },
    /** Season X and 2021-22. */
    s21: { teams: ["#1f6fe0", "#f28a1e"], clock: "dark", compact: false, field: false, header: "#e8b84a" },
    /** 2022-23. */
    s23: { teams: ["#1d78dc", "#f57a20"], clock: "dark", compact: false, field: false, header: "#a9bfe0" },
    /** 2024, the Majors and their regionals. */
    s24: { teams: ["#2c8fd8", "#ee6a20"], clock: "light", compact: false, field: false, header: "#a9bfe0" },
    /** 2024 World Championship. */
    s24w: { teams: ["#1f5ce0", "#b8963e"], clock: "light", compact: false, field: false, header: "#a9bfe0" },
    /** 2025, split 1 (Birmingham). */
    s25m1: { teams: ["#147a5a", "#b8a816"], clock: "light", compact: false, field: false, header: "#d5d9e0" },
    /** 2025, split 2 on (Raleigh). */
    s25m2: { teams: ["#38ade0", "#f26a1e"], clock: "light", compact: false, field: false, header: "#d5d9e0" },
    /** 2025 World Championship. */
    s25w: { teams: ["#2456d8", "#b8903e"], clock: "light", compact: false, field: false, header: "#d5d9e0" },
    /** 2026, split 1 (the Kick-Off weekend's look). */
    s26m1: { teams: ["#3fb3e3", "#f2621c"], clock: "light", compact: false, field: false, header: "#d5d9e0" },
    /** 2026, split 2 on (Paris). */
    s26m2: { teams: ["#1c3fd0", "#e2323e"], clock: "dark", compact: true, field: false, header: "#d5d9e0" },
    /** 2026 World Championship: the first event whose arena takes the HUD's colours. */
    s26w: { teams: ["#1f4fd0", "#c08a2e"], clock: "light", compact: true, field: true, header: "#d5d9e0" },
    /** RLCS 2027 on: the Kick-Off and the league's official events, turquoise and orange, on the arena too. */
    k27: { teams: ["#2ec4a9", "#f05a28"], clock: "light", compact: false, field: true, header: "#aab4c8" },
  },
  /** The first year whose official events wear `k27`. */
  leagueColoursFrom: 2027,
  /** k27: the blue side's colour as the page's text and marks take it (lighter, for 4.5:1 on the boards). */
  k27UiBlue: "#5cd1bc",
  /** v2.2.4: an action icon (goal, shot, save, demo...) stays beside the player's name this long, ms of page time. */
  actionShowMs: 3200,
} as const;

// ---------------------------------------------------------------------------
// v2.1 Matchday slice 4 (docs/MATCHDAY-SPEC.md §3 C, §8; R137 option B): the box
// score. Presentation only: it never changes a winner or a scoreline and is
// built on demand for series someone opens. Read with FEATURES.matchdayBoxScore.
// ---------------------------------------------------------------------------

export const CAREER_BOXSCORE = {
  /** Chance a goal has an assist (a teammate other than the scorer). */
  assistChance: 0.68,
  /** Shots on target a side puts on frame BEYOND its goals (= the opponent's saves), inclusive. */
  extraOnTarget: [2, 6],
  /** Shots off target, inclusive. */
  offTarget: [1, 4],
  /** Demolitions per side per game, inclusive. */
  demos: [1, 5],
  /** R470: a side that looks for demos gets this many more, a pressing one one more. */
  demosExtra: 2,
  pressureExtraDemos: 1,
  /** R470: passing sides set up more of their goals, solo sides fewer (added to assistChance). */
  assistShift: { passing: 0.14, solo: -0.2 },
  /** R470: shots (on and off target) the OPPONENT of a passing side loses (floor 0). */
  passingShotsCut: 1,
  /** In-game score per action (Rocket League's own scale). */
  points: { goal: 100, assist: 50, save: 75, shot: 20, demo: 10, participation: 100 },
  /** 0-10 rating: base, win / loss shift and the weight of each action. */
  rating: { base: 5.4, win: 0.5, loss: -0.4, goal: 0.9, assist: 0.5, save: 0.4, demo: 0.12, missedShot: 0.04 },
  /** Spread of a team total over its players: 1 + noise in [-n, n]. */
  roleNoise: 0.6,
  /** Key moments per game: the cap and the chance of one filler when nothing is notable. */
  momentsMax: 4,
  fillerChanceAtZero: 0.5,
  /** Notable thresholds. */
  hatTrickGoals: 3,
  saveMarathon: 5,
  demoBlitz: 4,
  comebackDeficit: 2,
  lateGoalSecondsLeft: 12,
  /** Text variants per moment type (copy.career.*.moments); a series never reuses one. */
  momentVariants: 3,
  /** Roster stats kept: seasons and players per season (the save stays small). */
  seasonsKept: 2,
  playersKept: 12,
} as const;

// ---------------------------------------------------------------------------
// Experimental feature flags (v0.7.0). Each is a single revert point — flip
// to false to fully disable the feature with no other code change.
// ---------------------------------------------------------------------------

/**
 * v2.1.0-rc.2: the cloud staging build (staging.rocketdraft.app). The marker
 * is the one the staging Worker already builds with: `next build`
 * (NODE_ENV=production) plus NEXT_PUBLIC_NOINDEX=1, minus the playtest Worker
 * (which also sets NOINDEX). Production, playtest, dev and tests read false.
 * Same rule as analyticsEnvironment() === "staging" (lib/analytics.ts).
 */
/**
 * v2.2 board front (FEATURES.realOrgStart / FEATURES.board): org stature,
 * the board's money, objectives, confidence, the ultimatum, dismissal and
 * manager reputation. Every amount in "weeks" is weeks of the club's own
 * weekly wage bill (squad + coach), so money scales with the squad and the
 * season's money index. Tuned on BOARD_PROBE=1 (store/careerBoard.probe.test.ts).
 */
export const CAREER_BOARD = {
  /**
   * Stature from what the data proves: the org's squad rating rank in its
   * region's AI field (1 = best) and its curated prestige (0-3). The first
   * rule an org meets wins; underdog otherwise.
   */
  stature: {
    elite: { maxRank: 2, maxRankWithPrestige: 4, prestige: 3 },
    contender: { maxRank: 5, maxRankWithPrestige: 7, prestige: 2 },
    mid: { maxRank: 10, maxRankWithPrestige: 12, prestige: 1 },
  },
  /**
   * What each stature means. rep: the club reputation a takeover starts on.
   * runwayWeeks: starting cash. grantWeeks: the board's seasonal budget
   * (paid at the season's start, × the package). wageRoom: the wage ceiling
   * (× the weekly bill at takeover). patience: multiplies every confidence
   * LOSS (higher = less patient). aimShift: the sporting objective's chance
   * aim moves by this (negative = harder). gear: installations the org owns.
   * "owners" = a founded club (D5: owners and investors, softer).
   */
  // rc.6 (ORGMODE E1/E2): signCap = the best overall a new signing accepts at an established org
  // (the tier's pull, replacing the reputation formula); staff = the support staff the org arrives
  // with (retainers the manager may cut). "owners" never reads either (a founded club keeps the ladder).
  profiles: {
    elite: { rep: 50, runwayWeeks: 10, grantWeeks: 22, wageRoom: 1.25, patience: 1.3, aimShift: -0.06, expectedRank: 2, gear: 3, signCap: 99, staff: ["analyst", "psychologist"] },
    contender: { rep: 36, runwayWeeks: 10, grantWeeks: 22, wageRoom: 1.25, patience: 1.1, aimShift: -0.03, expectedRank: 4, gear: 2, signCap: 95, staff: ["analyst"] },
    mid: { rep: 24, runwayWeeks: 12, grantWeeks: 20, wageRoom: 1.2, patience: 0.85, aimShift: 0, expectedRank: 8, gear: 1, signCap: 90, staff: ["assistant"] },
    underdog: { rep: 14, runwayWeeks: 14, grantWeeks: 18, wageRoom: 1.2, patience: 0.8, aimShift: 0.04, expectedRank: 12, gear: 0, signCap: 86, staff: [] },
    owners: { rep: 5, runwayWeeks: 0, grantWeeks: 0, wageRoom: 1.6, patience: 0.4, aimShift: 0.08, expectedRank: 12, gear: 0, signCap: 0, staff: [] },
  } as Record<"elite" | "contender" | "mid" | "underdog" | "owners", {
    rep: number; runwayWeeks: number; grantWeeks: number; wageRoom: number; patience: number; aimShift: number;
    expectedRank: number; gear: number; signCap: number; staff: readonly ("assistant" | "analyst" | "physio" | "brand" | "psychologist")[];
  }>,
  /**
   * rc.6 (ORGMODE E1): an established org's Standing (the engine's reputation, shown as a tier).
   * At the season review the tier is re-read: promoted at or above the next tier's `promote` line,
   * relegated under its own `keep` floor, one step a season, never in the board's first season.
   * A change steps `grantBase` and `wageRoom` by `budgetStep`; a promotion adds `promoteConfidence`.
   * The keep floors sit under the starting values (14 / 24 / 36 / 50), which read as their own tier.
   * Spec deviation (R167): one line per tier with a hysteresis could not hold both the starting
   * values and the measured climb (a mid club's standing is 29-68 after its first season, 40-100
   * after its second; competent bot, seeds 30000, NA/EU/SAM, Normal and Hard, 12 careers).
   * Tuned so a good mid-table club reaches Contender in its second or third season.
   */
  standing: {
    promote: { mid: 35, contender: 50, elite: 85 },
    keep: { mid: 18, contender: 28, elite: 40 },
    budgetStep: { up: 1.2, down: 0.9 },
    promoteConfidence: 5,
    /**
     * A promotion also needs the season's objective met (R167): on standing alone, 3 of 4 competent
     * dismissals came after a promotion the squad had not earned (BOARD_PROBE seeds 30000, 30 careers).
     */
    promoteNeedsObjective: true,
  },
  /** rc.6 (ORGMODE E2): the board signs off capital projects: an installation at this confidence, the performance centre at `flagship`. */
  approval: { capital: 50, flagship: 65 },
  /**
   * rc.6 (ORGMODE E4): the competitions each tier's board asks about. "kind" or "kind:place".
   * A preferred goal wins when its stated chance is within `objectivePrefWindow` of the plan's
   * aim, else the nearest goal of any kind. `objectivePlanKinds` replaces the list for one plan.
   * An established org is never asked for a Community Cup, nor for more than `objectiveMaxCount` regionals.
   */
  objectiveKinds: {
    elite: ["majorFinish", "worldsFinish", "worldsQualify"],
    contender: ["majorQualify", "majorFinish", "worldsQualify", "regionalFinish:1"],
    mid: ["majorQualify", "regionalFinish"],
    underdog: ["regionalFinish", "regionalReach"],
  } as Record<string, readonly string[]>,
  objectivePlanKinds: {
    underdog: { ambitious: ["majorQualify"] },
  } as Record<string, Partial<Record<"cautious" | "expected" | "ambitious", readonly string[]>>>,
  objectivePrefWindow: 0.15,
  objectiveMaxCount: 5,
  /** Difficulty scales patience and the objective's band (never a hidden number). */
  difficulty: {
    easy: { patience: 0.8, aimShift: 0.06 },
    normal: { patience: 1, aimShift: 0 },
    hard: { patience: 1.1, aimShift: -0.02 },
  } as Record<string, { patience: number; aimShift: number }>,
  /** The base chance aim of the sporting objective before the package, stature and difficulty. */
  baseAim: 0.6,
  /** The objective's chance stays inside this band whatever the shifts. */
  aimClamp: { min: 0.3, max: 0.85 },
  /**
   * The pre-season packages. aimShift: on the objective's chance. grantMult:
   * × the seasonal budget. upfrontWeeks: extra cash paid with it (founded
   * clubs too). bonusWeeks: paid when the objective is met. hit / miss:
   * confidence (a miss × patience).
   */
  packages: {
    cautious: { aimShift: 0.14, grantMult: 0.85, upfrontWeeks: 0, bonusWeeks: 2, hit: 8, miss: -14 },
    expected: { aimShift: 0, grantMult: 1, upfrontWeeks: 1, bonusWeeks: 4, hit: 12, miss: -18 },
    ambitious: { aimShift: -0.18, grantMult: 1.2, upfrontWeeks: 3, bonusWeeks: 8, hit: 18, miss: -24 },
  },
  /** The secondary objective: confidence and a bonus (weeks). */
  secondary: { hit: 6, miss: -5, bonusWeeks: 1, youthAge: 20, homeStarters: 2 },
  /** A legacy objective (after a title): no penalty if missed. */
  legacy: { hit: 8, bonusWeeks: 4, managerRep: 4 },
  /**
   * Split checkpoints (end of splits 1 and 2): the change in the objective's
   * chance since the season's start × `scale`, clamped; an objective that can
   * no longer be reached costs `outCost` once.
   */
  checkpoint: { scale: 20, min: -5, max: 5, outCost: -5 },
  /** Deep debt: the balance under −this many weeks of wages costs confidence at each checkpoint. */
  debt: { weeks: 4, cost: -6 },
  /**
   * At each new season the board forgives part of the gap below `confidence.start`
   * (a fresh season): one bad year costs, a run of them dismisses. Owners forgive more.
   */
  seasonRecovery: { board: 0.25, owners: 0.5 },
  /**
   * The board states MEASURED chances: logit(p) = a + b·logit(model) (+ first
   * in the board's first season), per stature × difficulty, fitted on
   * BOARD_PROBE=1 BOARD_CAL_OUT (careerBoard.probe.test.ts, BOARD_FIT_FROM).
   * A missing cell reads the raw model.
   */
  // rc.6 refit 27/11 (BOARD_FIT_FREE) on the ORGMODE rules: 90 competent careers x 6 seasons (NA/EU/SAM,
  // Normal and Hard, the four tiers plus founded; seeds 9000, 12000, 12101; every staging flag on, endless
  // included): every season goal settled against its season, keyed by the tier the board held THAT season
  // (a promoted club's later seasons belong to its new tier). The prior for `goalRates`. Easy has no cell.
  calibration: {
    elite: { normal: { a: 1.79, b: 0.26, first: 0.86 }, hard: { a: 0.96, b: 0.21, first: 0.82 } },
    contender: { normal: { a: 1.59, b: 0.33, first: 0.91 }, hard: { a: 0.19, b: 0.3, first: 1.38 } },
    mid: { normal: { a: 0.3, b: 0.35, first: 0.14 }, hard: { a: -0.74, b: 0.36, first: 0.46 } },
    underdog: { normal: { a: 0.67, b: 0.5, first: 0.39 }, hard: { a: -0.18, b: 0.46, first: -0.24 } },
    owners: { normal: { a: -0.99, b: 0.62, first: -0.36 }, hard: { a: -1.59, b: 0.61, first: -0.91 } },
  } as Record<string, Record<string, { a: number; b: number; first: number }>>,
  /**
   * R451 (B4): the club era's own calibration, same form (logit(p) = a + b·logit(model) + first),
   * fitted on the org-review battery (orgReview.probe.test.ts, ORG_CAL_OUT then ORG_FIT): twice 60
   * takeovers from 2027 (NA/EU/SAM, Normal and Hard, six picks per region, seed 9100; the tuned bot
   * 4 seasons, the autopilot 5), 10,443 goals, every release flag on. The classic table above was
   * fitted on classic seasons and a club season stated the raw model (R297), which was off both ways:
   * goals stated at 75 %+ came true 0 times in 4, goals under 25 % came true 1 time in 4 (stated 3 %,
   * met 11 %). A missing cell: the raw model.
   */
  clubCalibration: {
    elite: { normal: { a: 0.97, b: 1.05, first: 1.84 }, hard: { a: 0.47, b: 0.8, first: 1.82 } },
    contender: { normal: { a: 0.88, b: 0.92, first: -0.42 }, hard: { a: -0.04, b: 0.76, first: 0.27 } },
    mid: { normal: { a: 0.44, b: 0.72, first: 0.58 }, hard: { a: 0.05, b: 0.9, first: -0.04 } },
    underdog: { normal: { a: -0.21, b: 0.74, first: 0.43 }, hard: { a: -0.42, b: 1.01, first: 0.7 } },
  } as Record<string, Record<string, { a: number; b: number; first: number }>>,
  /**
   * R451 (B4): a goal's own correction on the club table's logit, fitted with it (kind:count:place).
   * What the model of a goal still misses after the stature's line: the Regional Cup's title and final
   * are harder than its bracket read says (every partner sits in one half), a Challenger title and a
   * League top 6 / top 8 easier. A missing key: 0.
   */
  clubGoalShift: {
    "clubChal:1:1": 0.77, "clubCup:1:1": -1.42, "clubCup:1:16": 0.98, "clubCup:1:2": -0.89, "clubCup:1:4": -0.26, "clubCup:1:8": 0.18,
    "clubSeries:1:1": 0.65, "clubSeries:1:8": 0.25, "cupFinal:1:": -1.77, "cupFinal:2:": -0.83, "cupFinal:3:": -0.43, "cupWin:1:": -0.24,
    "cupWin:2:": 0.18, "majorFinish:1:1": -0.15, "majorFinish:1:4": -0.06, "majorQualify:1:": 0.95, "majorQualify:2:": 0.95,
    "regionalFinish:1:1": -0.24, "regionalFinish:1:4": 0.26, "regionalFinish:1:6": 0.88, "regionalFinish:1:8": 1.65,
    "regionalReach:1:": -0.49, "worldsFinish:1:1": -0.59, "worldsFinish:1:4": -0.2, "worldsQualify:1:": 0.16,
  } as Record<string, number>,
  /**
   * The measured record of each season goal per stature/difficulty on the same battery: [seasons, met].
   * A board objective states (met + k·prior) / (seasons + k), k = `goalRatesK`, the prior being the
   * calibrated model above: the model reads a squad, the record reads what that kind of club does.
   * Regenerate: BOARD_PROBE=1 BOARD_FIT_FREE=1 BOARD_FIT_FROM=<cal files> (GOALRATES line).
   */
  goalRatesK: 8,
  /**
   * rc4 F5 (R421): false = the board states the calibrated model chance, not
   * the record. The record is keyed by stature only, with 21–88 seasons
   * against k = 8, so it outweighed the model about 7 to 1: a founded club
   * on Normal was told "Play 2 Sunday regionals" at 68–81 % whatever its
   * squad, and the same three objectives came back every season ("the
   * challenging one is still make two regionals"). The calibration (above)
   * is fitted on the same battery and conditions on the squad. true = rc.3.
   */
  goalRatesOn: false,
  goalRates: {
    "contender/hard": { "cupFinal:1:": [15, 0], "cupFinal:2:": [15, 0], "cupFinal:3:": [15, 0], "cupWin:1:": [15, 0], "cupWin:2:": [15, 0], "majorFinish:1:1": [41, 4], "majorFinish:1:4": [41, 15], "majorFinish:2:1": [41, 1], "majorFinish:2:4": [41, 6], "majorQualify:1:": [41, 26], "majorQualify:2:": [41, 17], "majorQualify:3:": [41, 8], "regionalFinish:1:1": [41, 19], "regionalFinish:1:4": [41, 33], "regionalFinish:1:8": [41, 41], "regionalFinish:2:1": [41, 13], "regionalFinish:2:4": [41, 30], "regionalFinish:2:8": [41, 40], "regionalFinish:3:1": [41, 9], "regionalFinish:3:4": [41, 25], "regionalFinish:3:8": [41, 39], "regionalFinish:5:4": [41, 17], "regionalFinish:5:8": [41, 30], "regionalFinish:7:4": [41, 10], "regionalFinish:7:8": [41, 21], "regionalReach:1:": [41, 41], "regionalReach:2:": [41, 41], "regionalReach:3:": [41, 41], "regionalReach:5:": [41, 41], "regionalReach:7:": [41, 38], "worldsFinish:1:1": [32, 0], "worldsFinish:1:4": [32, 3], "worldsQualify:1:": [32, 10] },
    "contender/normal": { "cupFinal:1:": [12, 0], "cupFinal:2:": [12, 0], "cupFinal:3:": [12, 0], "cupWin:1:": [12, 0], "cupWin:2:": [12, 0], "majorFinish:1:1": [46, 14], "majorFinish:1:4": [46, 32], "majorFinish:2:1": [46, 3], "majorFinish:2:4": [46, 18], "majorQualify:1:": [46, 45], "majorQualify:2:": [46, 40], "majorQualify:3:": [46, 23], "regionalFinish:1:1": [46, 46], "regionalFinish:1:4": [46, 46], "regionalFinish:1:8": [46, 46], "regionalFinish:2:1": [46, 45], "regionalFinish:2:4": [46, 46], "regionalFinish:2:8": [46, 46], "regionalFinish:3:1": [46, 41], "regionalFinish:3:4": [46, 46], "regionalFinish:3:8": [46, 46], "regionalFinish:5:4": [46, 45], "regionalFinish:5:8": [46, 46], "regionalFinish:7:4": [46, 40], "regionalFinish:7:8": [46, 44], "regionalReach:1:": [46, 46], "regionalReach:2:": [46, 46], "regionalReach:3:": [46, 46], "regionalReach:5:": [46, 46], "regionalReach:7:": [46, 46], "worldsFinish:1:1": [37, 2], "worldsFinish:1:4": [37, 9], "worldsQualify:1:": [37, 35] },
    "elite/hard": { "cupFinal:1:": [33, 0], "cupFinal:2:": [33, 0], "cupFinal:3:": [33, 0], "cupWin:1:": [33, 0], "cupWin:2:": [33, 0], "majorFinish:1:1": [88, 36], "majorFinish:1:4": [88, 64], "majorFinish:2:1": [88, 13], "majorFinish:2:4": [88, 37], "majorQualify:1:": [88, 75], "majorQualify:2:": [88, 51], "majorQualify:3:": [88, 23], "regionalFinish:1:1": [88, 72], "regionalFinish:1:4": [88, 85], "regionalFinish:1:8": [88, 88], "regionalFinish:2:1": [88, 58], "regionalFinish:2:4": [88, 82], "regionalFinish:2:8": [88, 88], "regionalFinish:3:1": [88, 54], "regionalFinish:3:4": [88, 79], "regionalFinish:3:8": [88, 88], "regionalFinish:5:4": [88, 64], "regionalFinish:5:8": [88, 83], "regionalFinish:7:4": [88, 43], "regionalFinish:7:8": [88, 66], "regionalReach:1:": [88, 88], "regionalReach:2:": [88, 88], "regionalReach:3:": [88, 88], "regionalReach:5:": [88, 88], "regionalReach:7:": [88, 86], "worldsFinish:1:1": [79, 8], "worldsFinish:1:4": [79, 24], "worldsQualify:1:": [79, 55] },
    "elite/normal": { "cupFinal:1:": [27, 0], "cupFinal:2:": [27, 0], "cupFinal:3:": [27, 0], "cupWin:1:": [27, 0], "cupWin:2:": [27, 0], "majorFinish:1:1": [86, 54], "majorFinish:1:4": [86, 80], "majorFinish:2:1": [86, 27], "majorFinish:2:4": [86, 62], "majorQualify:1:": [86, 83], "majorQualify:2:": [86, 79], "majorQualify:3:": [86, 51], "regionalFinish:1:1": [86, 85], "regionalFinish:1:4": [86, 86], "regionalFinish:1:8": [86, 86], "regionalFinish:2:1": [86, 83], "regionalFinish:2:4": [86, 86], "regionalFinish:2:8": [86, 86], "regionalFinish:3:1": [86, 80], "regionalFinish:3:4": [86, 85], "regionalFinish:3:8": [86, 86], "regionalFinish:5:4": [86, 83], "regionalFinish:5:8": [86, 85], "regionalFinish:7:4": [86, 76], "regionalFinish:7:8": [86, 82], "regionalReach:1:": [86, 86], "regionalReach:2:": [86, 86], "regionalReach:3:": [86, 86], "regionalReach:5:": [86, 86], "regionalReach:7:": [86, 86], "worldsFinish:1:1": [77, 13], "worldsFinish:1:4": [77, 40], "worldsQualify:1:": [77, 74] },
    "mid/hard": { "cupFinal:1:": [27, 4], "cupFinal:2:": [27, 2], "cupFinal:3:": [27, 2], "cupWin:1:": [27, 3], "cupWin:2:": [27, 0], "majorFinish:1:1": [61, 1], "majorFinish:1:4": [61, 4], "majorFinish:2:1": [61, 0], "majorFinish:2:4": [61, 1], "majorQualify:1:": [61, 6], "majorQualify:2:": [61, 2], "majorQualify:3:": [61, 0], "regionalFinish:1:1": [61, 2], "regionalFinish:1:4": [61, 21], "regionalFinish:1:8": [61, 41], "regionalFinish:2:1": [61, 2], "regionalFinish:2:4": [61, 14], "regionalFinish:2:8": [61, 34], "regionalFinish:3:1": [61, 0], "regionalFinish:3:4": [61, 8], "regionalFinish:3:8": [61, 26], "regionalFinish:5:4": [61, 3], "regionalFinish:5:8": [61, 15], "regionalFinish:7:4": [61, 1], "regionalFinish:7:8": [61, 8], "regionalReach:1:": [61, 61], "regionalReach:2:": [61, 58], "regionalReach:3:": [61, 57], "regionalReach:5:": [61, 46], "regionalReach:7:": [61, 39], "worldsFinish:1:1": [52, 0], "worldsFinish:1:4": [52, 1], "worldsQualify:1:": [52, 1] },
    "mid/normal": { "cupFinal:1:": [15, 2], "cupFinal:2:": [15, 2], "cupFinal:3:": [15, 1], "cupWin:1:": [15, 2], "cupWin:2:": [15, 0], "majorFinish:1:1": [62, 7], "majorFinish:1:4": [62, 17], "majorFinish:2:1": [62, 2], "majorFinish:2:4": [62, 8], "majorQualify:1:": [62, 32], "majorQualify:2:": [62, 22], "majorQualify:3:": [62, 11], "regionalFinish:1:1": [62, 28], "regionalFinish:1:4": [62, 52], "regionalFinish:1:8": [62, 62], "regionalFinish:2:1": [62, 20], "regionalFinish:2:4": [62, 44], "regionalFinish:2:8": [62, 59], "regionalFinish:3:1": [62, 19], "regionalFinish:3:4": [62, 36], "regionalFinish:3:8": [62, 55], "regionalFinish:5:4": [62, 29], "regionalFinish:5:8": [62, 45], "regionalFinish:7:4": [62, 21], "regionalFinish:7:8": [62, 37], "regionalReach:1:": [62, 62], "regionalReach:2:": [62, 62], "regionalReach:3:": [62, 62], "regionalReach:5:": [62, 61], "regionalReach:7:": [62, 60], "worldsFinish:1:1": [53, 1], "worldsFinish:1:4": [53, 3], "worldsQualify:1:": [53, 21] },
    "owners/hard": { "cupFinal:1:": [54, 15], "cupFinal:2:": [54, 10], "cupFinal:3:": [54, 7], "cupWin:1:": [54, 5], "cupWin:2:": [54, 1], "majorFinish:1:1": [54, 0], "majorFinish:1:4": [54, 0], "majorFinish:2:1": [54, 0], "majorFinish:2:4": [54, 0], "majorQualify:1:": [54, 0], "majorQualify:2:": [54, 0], "majorQualify:3:": [54, 0], "regionalFinish:1:1": [54, 0], "regionalFinish:1:4": [54, 0], "regionalFinish:1:8": [54, 2], "regionalFinish:2:1": [54, 0], "regionalFinish:2:4": [54, 0], "regionalFinish:2:8": [54, 1], "regionalFinish:3:1": [54, 0], "regionalFinish:3:4": [54, 0], "regionalFinish:3:8": [54, 1], "regionalFinish:5:4": [54, 0], "regionalFinish:5:8": [54, 0], "regionalFinish:7:4": [54, 0], "regionalFinish:7:8": [54, 0], "regionalReach:1:": [54, 32], "regionalReach:2:": [54, 25], "regionalReach:3:": [54, 14], "regionalReach:5:": [54, 8], "regionalReach:7:": [54, 7], "worldsFinish:1:1": [45, 0], "worldsFinish:1:4": [45, 0], "worldsQualify:1:": [45, 0] },
    "owners/normal": { "cupFinal:1:": [53, 23], "cupFinal:2:": [53, 12], "cupFinal:3:": [53, 7], "cupWin:1:": [53, 10], "cupWin:2:": [53, 5], "majorFinish:1:1": [55, 0], "majorFinish:1:4": [55, 0], "majorFinish:2:1": [55, 0], "majorFinish:2:4": [55, 0], "majorQualify:1:": [55, 0], "majorQualify:2:": [55, 0], "majorQualify:3:": [55, 0], "regionalFinish:1:1": [55, 0], "regionalFinish:1:4": [55, 1], "regionalFinish:1:8": [55, 16], "regionalFinish:2:1": [55, 0], "regionalFinish:2:4": [55, 1], "regionalFinish:2:8": [55, 7], "regionalFinish:3:1": [55, 0], "regionalFinish:3:4": [55, 0], "regionalFinish:3:8": [55, 3], "regionalFinish:5:4": [55, 0], "regionalFinish:5:8": [55, 3], "regionalFinish:7:4": [55, 0], "regionalFinish:7:8": [55, 1], "regionalReach:1:": [55, 51], "regionalReach:2:": [55, 43], "regionalReach:3:": [55, 37], "regionalReach:5:": [55, 28], "regionalReach:7:": [55, 20], "worldsFinish:1:1": [46, 0], "worldsFinish:1:4": [46, 0], "worldsQualify:1:": [46, 0] },
    "underdog/hard": { "cupFinal:1:": [16, 12], "cupFinal:2:": [16, 8], "cupFinal:3:": [16, 5], "cupWin:1:": [16, 8], "cupWin:2:": [16, 6], "majorFinish:1:1": [25, 0], "majorFinish:1:4": [25, 1], "majorFinish:2:1": [25, 0], "majorFinish:2:4": [25, 1], "majorQualify:1:": [25, 1], "majorQualify:2:": [25, 1], "majorQualify:3:": [25, 0], "regionalFinish:1:1": [25, 0], "regionalFinish:1:4": [25, 4], "regionalFinish:1:8": [25, 16], "regionalFinish:2:1": [25, 0], "regionalFinish:2:4": [25, 4], "regionalFinish:2:8": [25, 9], "regionalFinish:3:1": [25, 0], "regionalFinish:3:4": [25, 3], "regionalFinish:3:8": [25, 6], "regionalFinish:5:4": [25, 0], "regionalFinish:5:8": [25, 3], "regionalFinish:7:4": [25, 0], "regionalFinish:7:8": [25, 2], "regionalReach:1:": [25, 25], "regionalReach:2:": [25, 25], "regionalReach:3:": [25, 25], "regionalReach:5:": [25, 21], "regionalReach:7:": [25, 16], "worldsFinish:1:1": [16, 0], "worldsFinish:1:4": [16, 0], "worldsQualify:1:": [16, 0] },
    "underdog/normal": { "cupFinal:1:": [16, 12], "cupFinal:2:": [16, 10], "cupFinal:3:": [16, 9], "cupWin:1:": [16, 10], "cupWin:2:": [16, 8], "majorFinish:1:1": [21, 0], "majorFinish:1:4": [21, 0], "majorFinish:2:1": [21, 0], "majorFinish:2:4": [21, 0], "majorQualify:1:": [21, 8], "majorQualify:2:": [21, 6], "majorQualify:3:": [21, 4], "regionalFinish:1:1": [21, 3], "regionalFinish:1:4": [21, 10], "regionalFinish:1:8": [21, 19], "regionalFinish:2:1": [21, 1], "regionalFinish:2:4": [21, 10], "regionalFinish:2:8": [21, 18], "regionalFinish:3:1": [21, 0], "regionalFinish:3:4": [21, 9], "regionalFinish:3:8": [21, 15], "regionalFinish:5:4": [21, 7], "regionalFinish:5:8": [21, 12], "regionalFinish:7:4": [21, 6], "regionalFinish:7:8": [21, 8], "regionalReach:1:": [21, 21], "regionalReach:2:": [21, 21], "regionalReach:3:": [21, 21], "regionalReach:5:": [21, 20], "regionalReach:7:": [21, 19], "worldsFinish:1:1": [12, 0], "worldsFinish:1:4": [12, 0], "worldsQualify:1:": [12, 3] },
  } as Record<string, Record<string, [number, number]>>,
  /**
   * The player never sees a board objective's percentage: a band in words
   * from the calibrated chance (≥ expected, ≥ reach, ≥ stretch, else a long
   * shot). Cut points chosen on the held-out battery (BOARD_EVAL) so an
   * objective rarely lands two bands from its measured rate.
   */
  bands: { expected: 0.65, reach: 0.45, stretch: 0.25 },
  /** Confidence lines. */
  confidence: { start: 75, warn: 40, ultimatum: 25, high: 80, top: 90 },
  /** A Major or Worlds title: the rest of the season and the next protected (losses halved, no ultimatum). */
  titleProtectSeasons: 1,
  titleConfidence: { major: 6, worlds: 15 },
  /** Seasons of the board's tenure without an ultimatum (so no dismissal): real orgs, founded clubs. */
  graceSeasons: { board: 1, owners: 2 },
  /** The ultimatum's mission: aimed at this chance over the splits left. Met: confidence back to `restore`. */
  ultimatum: { aim: 0.6, restore: 45 },
  /**
   * High / low confidence at the verdict: next season's budget multiplier steps, its range.
   * R451 (E3): 0.85–1.15 by 0.05 (was 0.6–1.3 by 0.1). The wide band was pro-cyclical: a board
   * that lost confidence cut the budget as renewals raised the bill, and a passive Karmine went
   * bankrupt in its fifth season; at the top it compounded the surplus.
   */
  budget: { step: 0.05, min: 0.85, max: 1.15 },
  /** R451 (E1): an established org's budget base follows its running bill (boardFlow.establishedGrantBaseOf); false = rc.6. */
  grantFollowsBill: true,
  /**
   * R451 (E1, "the profit is the owners'"): at an established org's review the owners take `share`
   * of the cash above `keepWeeks` of the running bill (wages + structure). Founded clubs never.
   */
  dividend: { on: true, keepWeeks: 24, share: 0.5 },
  /** Contract: seasons at the start; extension at high confidence. */
  contract: { startSeasons: 2, extendSeasons: 1 },
  /** Hiring freeze below this confidence at the verdict: the next transfer window. */
  freezeBelow: 30,
  /** Manager reputation (0-100): start, per result, offers. */
  manager: {
    start: 30,
    objectiveHit: { cautious: 2, expected: 4, ambitious: 7 },
    objectiveMiss: -3,
    titles: { regional: 1, major: 4, worlds: 10 },
    dismissed: -8,
    /** Statures an offer may come from, by manager reputation. */
    offerReach: { elite: 65, contender: 45, mid: 25 },
    offersAfterDismissal: 3,
    /** Unsolicited off-season offer: the manager's reputation and confidence it needs, and its chance. */
    unsolicited: { minRep: 55, minConfidence: 60, chance: 0.5 },
  },
  /**
   * v2.2 ORGMODE 2027 stage 2 (front MANDATE): an established org's season opens with the board's
   * mandate, three goals the player is told and does not choose (engine/career/mandate.ts). The
   * classification goal is the tier's Expected objective with its aim moved by the demand level; the
   * money and squad goals come from the org's problems (`orgIssuesOf`). A founded club keeps the three
   * plans and reads none of this.
   */
  mandate: {
    /**
     * The demand level: tier score + prestige score (the dataset's 0-3), at or over a cut. It moves the
     * classification aim (`aimShift`, negative = harder) and multiplies every confidence gain and loss
     * of the mandate (`stakes`).
     */
    demand: {
      tierScore: { underdog: 0, mid: 1, contender: 2, elite: 3 } as Record<string, number>,
      prestigeScore: [-0.5, 0, 0.5, 1] as readonly number[],
      cuts: { medium: 1, high: 2.5 },
      aimShift: { low: 0.05, medium: 0, high: -0.05 } as Record<string, number>,
      stakes: { low: 0.85, medium: 1, high: 1.2 } as Record<string, number>,
    },
    /**
     * What each goal gives and costs. confidence: points (a loss × patience × stakes, a gain × stakes);
     * budget: next season's budget multiplier step; bonusWeeks: weeks of the wage bill paid at the review.
     * Classification weighs most (the Expected plan's own terms).
     */
    terms: {
      classification: { hit: 12, miss: -18, budget: 0.05, budgetLoss: -0.05, bonusWeeks: 4 },
      money: { hit: 5, miss: -6, budget: 0.05, budgetLoss: -0.05, bonusWeeks: 0 },
      squad: { hit: 5, miss: -6, budget: 0, budgetLoss: 0, bonusWeeks: 1.5 },
    },
    /** The house's problems: thresholds and how pressing each reads (severity 0-1), at most `max` shown. */
    issues: {
      max: 3,
      /** Wage bill over this share of the ceiling: a problem (and the "wages" money goal). */
      wageShare: 0.92,
      /** Bill at or over this share: the softer "little wage room" note. */
      roomShare: 0.8,
      /** Cash under this many weeks of the running bill (wages + structure). */
      cashWeeks: 4,
      /** A starter this many points under the other two's average: the weak link. */
      weakGap: 4,
      /** Starters' average age at or over this, or two starters at `oldAge` or older. */
      agingAvg: 26,
      oldAge: 27,
      /** Chemistry under this percent. */
      chemistry: 60,
      /** A reserve paid at least this share of the average starter's wage. */
      benchShare: 0.6,
      /** A prospect this young or younger outside the starting three. */
      prospectAge: 20,
      /** rc.7: the sponsor's deal is a problem only this many days from its end (a one-season deal read as ending on the day it was signed). */
      sponsorEndingDays: 56,
      severity: {
        dealsEnding: 0.9, wageBill: 0.85, shortCash: 0.8, weakLink: 0.7, agingCore: 0.6, lowChemistry: 0.55,
        noCoach: 0.5, noReserve: 0.48, costlyBench: 0.45, sponsorEnding: 0.4, prospectBenched: 0.35, noSponsor: 0.3, dealsSoon: 0.25, wageRoom: 0.2,
      } as Record<string, number>,
    },
    /** The money goals' figures, in weeks of the running bill (wages + structure). */
    money: {
      cashFloorWeeks: { low: 2, medium: 3, high: 4 } as Record<string, number>,
      netSpendWeeks: { low: 3, medium: 4, high: 5 } as Record<string, number>,
      /** The sales goal: this share of the costly reserve's market value. */
      salesShare: 0.5,
      /** The wage goal's deadline (the week-21 split boundary). */
      wagesWeek: 21,
    },
    /** The squad goals' figures. */
    squad: {
      /** A signing at least this far over the weakest starter, never under the tier's bar nor over its pull. */
      signOver: 2,
      tierBar: { underdog: 76, mid: 80, contender: 84, elite: 88 } as Record<string, number>,
      /** The bar never asks more than this (a 2027 elite's weakest starter is 91-93: weakest + 2 asked for a 95). */
      barMax: { underdog: 82, mid: 86, contender: 90, elite: 93 } as Record<string, number>,
      /** The age goal: the starters' average at or under the current one minus this. */
      ageCut: 1,
      /** The prospect's events in the starting three. */
      youthEvents: 6,
      /** Players named in "keep the core". */
      core: 2,
    },
  },
} as const;

// rc9 org: the established org's own rules (R220-R224). Read only when `establishedOf(save)`.
export const CAREER_ORG = {
  /**
   * R221, R226: the deal in force on the takeover day, taken from the offers its desk would make that
   * day (same brand pool, money and goal). The profile follows the save's DIFFICULTY (the owner, 27/11:
   * easy gets the easiest, normal the middle, hard the hardest); the tier only scales the money, as the
   * desk does. Its fixed part is booked on the day, as a signing would have booked it, so the money
   * matches a desk signed on day one.
   */
  inheritedSponsor: {
    profile: { easy: "steady", normal: "balanced", hard: "bold" } as Record<string, "steady" | "balanced" | "bold">,
  },
} as const;

export const STAGING_BUILD =
  process.env.NODE_ENV === "production" &&
  process.env.NEXT_PUBLIC_NOINDEX === "1" &&
  process.env.NEXT_PUBLIC_PLAYTEST !== "1";

/**
 * 2.1.0: the release build. The Etapa 1 / v2.2 / v2.3 career flags that were
 * staging-only through the rc series ship in production AND staging (every
 * production export except the external playtest). Dev and tests keep them
 * OFF, so the engine anchors and the fixed-seed batteries stay byte for byte.
 * The Pro player career does NOT ship (Miguel): it stays behind its probe var.
 */
export const RELEASE_BUILD =
  process.env.NODE_ENV === "production" && process.env.NEXT_PUBLIC_PLAYTEST !== "1";

export const FEATURES = {
  /**
   * Results screen reveals the lineup that knocked the user out on a lost run
   * (a subdued strip — "who ended my run"). EASY TO REVERT: set false and the
   * results `eliminatedBy` data stays null, so the UI block renders nothing.
   */
  showEliminatorTeam: true,
  /**
   * Road to Worlds career mode. Shipped with v2.0.0 (12/11/2026, BETA tag), so
   * it is ON in every build unless the build sets NEXT_PUBLIC_CAREER_MODE=0
   * (the kill switch: a production deploy without the mode). Before 2.0 it was
   * the other way round (off unless =1); the default flipped at launch so the
   * production deploy does not depend on a dashboard variable being present.
   * NEXT_PUBLIC_CAREER_MODE is inlined when set at build time and otherwise
   * reads as undefined on the client — either way the value is fixed per build.
   * Off → no home card, no nav entry, `/career` layout calls notFound(), and
   * `scripts/postexport.mjs` deletes `out/career*` so the host serves the 404
   * page. `scripts/postexport.mjs` mirrors this expression — keep them in sync.
   */
  careerMode: process.env.NEXT_PUBLIC_CAREER_MODE !== "0",
  /**
   * Miguel's original hard roster rule (2+ starter swaps in one window zero
   * the Season Points) instead of the shipped tiered Roster Stability. Kept
   * one flag away per the design doc §21.1.
   */
  careerHardStabilityRule: false,
  /**
   * v2.1 Matchday slice 2 (docs/MATCHDAY-SPEC.md §4–§5): career sides carry a
   * play style and per-player traits, and every career series reads the style
   * matchup and the traits (CAREER_MATCHDAY). Off → no side gets them and the
   * engine runs the old path byte for byte. rc.2: ON in the staging build
   * only (STAGING_BUILD), OFF in production, playtest, dev and tests until
   * Miguel's gate; the probes turn it on with NEXT_PUBLIC_MATCHDAY_STYLES=1.
   */
  matchdayStyles: RELEASE_BUILD || process.env.NEXT_PUBLIC_MATCHDAY_STYLES === "1",
  /**
   * v2.1 Mundo vivo M1 (R139): AI orgs scout prospects onto a reserve seat,
   * Local stacks get signed, weak orgs give way to new ones, the local scene
   * stays under its region's median and coaches age and retire — infinite
   * seasons only (CAREER_WORLD_LIFE). Off = v2.0.35 exactly. rc.2: ON in the
   * staging build only (STAGING_BUILD), OFF in production, playtest, dev and
   * tests; NEXT_PUBLIC_WORLD_LIFE=1 turns it on for the probes.
   */
  worldLife: RELEASE_BUILD || process.env.NEXT_PUBLIC_WORLD_LIFE === "1",
  /**
   * v2.1 Matchday slice 3 (docs/MATCHDAY-SPEC.md §6): the series plan, the
   * between-game breaks, the momentum meter (replacing the fixed bounce in
   * career series), the user's series on its own seed and the quick / custom
   * modes. Off → nothing of it runs and every result is as before (with
   * matchdayStyles on, as slice 2). An event started with it off finishes on
   * the old engine. rc.3: ON in the staging build only (STAGING_BUILD), OFF
   * in production, playtest, dev and tests; probes: NEXT_PUBLIC_MATCHDAY_DECISIONS=1.
   */
  matchdayDecisions: RELEASE_BUILD || process.env.NEXT_PUBLIC_MATCHDAY_DECISIONS === "1",
  /**
   * v2.1 Matchday slice 4 (R137 option B): the box score, the 0-10 rating, the
   * key moments, the series MVP from the numbers and the roster's season stats.
   * Presentation only. Off: nothing is built or saved. rc.3: ON in the staging
   * build only (STAGING_BUILD), OFF elsewhere; probes: NEXT_PUBLIC_MATCHDAY_BOXSCORE=1.
   */
  matchdayBoxScore: RELEASE_BUILD || process.env.NEXT_PUBLIC_MATCHDAY_BOXSCORE === "1",
  /**
   * v2.2 Pro (docs/PRO-SPEC.md, R150): the player career, a second career
   * kind beside the manager's, with its own save key (rocket-draft:pro:v1,
   * DESIGN-DECISIONS #185). Off → no "Pro" door, `/career/pro` shows the
   * not-found page and the store is never read by a screen. ON in the staging
   * build only (STAGING_BUILD), OFF in production, playtest, dev and tests;
   * dev and probes: NEXT_PUBLIC_PRO_CAREER=1.
   */
  proCareer: process.env.NEXT_PUBLIC_PRO_CAREER === "1",
  /**
   * Player Career (docs/PLAYER-CAREER.md, DESIGN-DECISIONS #409): the career of
   * one player, written from scratch in December 2026 in place of Pro. Route
   * /player, own save key (rocket-draft:player:v1). ON in every build since
   * v2.4.0 except the playtest. NEXT_PUBLIC_PLAYER_CAREER=0 is the kill switch
   * (1 forces it on). Off → no
   * door, /player calls notFound() and scripts/postexport.mjs deletes its files
   * (it mirrors this expression: keep them in sync).
   */
  playerCareer:
    process.env.NEXT_PUBLIC_PLAYER_CAREER === "1" ||
    (process.env.NEXT_PUBLIC_PLAYER_CAREER !== "0" && process.env.NEXT_PUBLIC_PLAYTEST !== "1"),
  /**
   * v2.2 board front: the wizard's second door, "take over a real
   * organization" (engine/career/orgProfile.ts, seatSwap.ts). Off → the
   * wizard only founds a club, as before. Staging only; probes and dev:
   * NEXT_PUBLIC_REAL_ORG_START=1.
   */
  realOrgStart: RELEASE_BUILD || process.env.NEXT_PUBLIC_REAL_ORG_START === "1",
  /**
   * v2.2 board front: board objectives, the ambition × budget package, board
   * confidence, the ultimatum, dismissal and job offers (engine/career/board.ts,
   * manager.ts, store/boardFlow.ts; CAREER_BOARD). Off → no board state is
   * created or read and every career plays exactly as before. Staging only;
   * probes and dev: NEXT_PUBLIC_BOARD=1.
   */
  board: RELEASE_BUILD || process.env.NEXT_PUBLIC_BOARD === "1",
  /**
   * v2.2 ENDLESS (CAREER_ENDLESS, engine/career/endless.ts): the infinite
   * seasons answer a dominant team (rival projects), the cups stop repeating
   * (a wider Invitational field, a drawn bracket, the Legends invitational)
   * and each season has its own hosts. A save gets it from its next season
   * rollover (`save.endless`). Off: nothing of it runs and careers are byte
   * for byte as before. ON in the staging build only; probes: NEXT_PUBLIC_ENDLESS_VARIETY=1.
   */
  endlessVariety: RELEASE_BUILD || process.env.NEXT_PUBLIC_ENDLESS_VARIETY === "1",
  // v2.3 FEED: the fan feed (engine/career/fanFeed.ts, store/fanFeedFlow.ts; CAREER_FEED). Off: nothing is written and no save changes. Staging only; probes: NEXT_PUBLIC_FAN_FEED=1.
  fanFeed: RELEASE_BUILD || process.env.NEXT_PUBLIC_FAN_FEED === "1", // v2.3 FEED

  /** v2.3 LOCKER: player morale, talks and promises (CAREER_LOCKER, engine/career/lockerRoom.ts). Off = no save field, no effect. Staging only; probes: NEXT_PUBLIC_LOCKER_ROOM=1. */
  lockerRoom: RELEASE_BUILD || process.env.NEXT_PUBLIC_LOCKER_ROOM === "1",
  /** v2.3 MEDIA: media days (CAREER_MEDIA, engine/career/mediaDays.ts). Off = no save field, no effect. Staging only; probes: NEXT_PUBLIC_MEDIA_DAYS=1. */
  mediaDays: RELEASE_BUILD || process.env.NEXT_PUBLIC_MEDIA_DAYS === "1", // v2.3 MEDIA
  /**
   * rc.2: preview tools (the "unlock everything" cosmetics switch, the fake
   * leaderboard when accounts are disabled). On in dev/tests and on the
   * staging build (NEXT_PUBLIC_NOINDEX=1); never in the production deploy or
   * the external playtest build.
   */
  previewTools:
    process.env.NEXT_PUBLIC_PLAYTEST !== "1" &&
    (process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_NOINDEX === "1"),
  /**
   * Worlds, stories and eras (docs/SAGAS.md): a new career after a finished one
   * plays by other rules, and a world champion's career goes on in eras. In
   * both careers. ON in the staging build and in dev, OFF in production, the
   * playtest and tests until Miguel's gate; probes: NEXT_PUBLIC_CAREER_SAGAS=1.
   */
  careerSagas: STAGING_BUILD || process.env.NODE_ENV === "development" || process.env.NEXT_PUBLIC_CAREER_SAGAS === "1",
  /**
   * v2.2 FRENCH (docs/FRENCH-PLAN.md): French in the language toggles, the
   * browser detection (`initialLang`) and the one-time "disponible en
   * français" line. On in every build (production included, Miguel 30/11)
   * except the external playtest; NEXT_PUBLIC_FRENCH=0 is the kill switch.
   * Off never strands a player who already saved "fr": the dictionary still
   * loads and French stays in the toggles.
   */
  frenchLocale: process.env.NEXT_PUBLIC_FRENCH !== "0" && process.env.NEXT_PUBLIC_PLAYTEST !== "1",
  /**
   * v2.0 external playtest build (playtest.rocketdraft.app). Set only by the
   * playtest Worker's build (NEXT_PUBLIC_PLAYTEST=1, together with
   * NEXT_PUBLIC_CAREER_MODE=1 and NEXT_PUBLIC_NOINDEX=1). On → the build ships
   * just the new dataset + Classic / Quick Draft, Challenges and Road to
   * Worlds: no Daily Challenge, Daily Quiz, missions, login streak, profile
   * cosmetics (locker, badges, titles, banners) or season extras (recap,
   * season panel). Off everywhere else, dev included.
   * `scripts/postexport.mjs` deletes the cut routes — keep them in sync.
   */
  playtest: process.env.NEXT_PUBLIC_PLAYTEST === "1",
  /**
   * v2.2 event formats (FORMATS-SPEC.md, CAREER_EVENT_LAYOUTS): each season's
   * Majors and Worlds take the shape of their RLCS season (groups, Swiss,
   * hybrid / 12 / 16-team brackets). An event keeps the shape it started
   * with. Off: the classic Swiss into the 8-team double elimination, byte for
   * byte. ON in the staging build only; probes: NEXT_PUBLIC_EVENT_FORMATS=1.
   */
  eventFormats: RELEASE_BUILD || process.env.NEXT_PUBLIC_EVENT_FORMATS === "1",
  /**
   * Club era (R268–R276, CAREER_CLUB): from 2027 the season is the RLCS Club
   * Championship (Opens → London → League Opens → Club League / Challenger
   * League → Club Finale), a takeover starts on 12/10/2026 and a founded
   * story ends with the 2027 Club Finale. Off: every season, 2027+ included,
   * is the classic calendar byte for byte. On in the 2.2 release;
   * probes and tests: NEXT_PUBLIC_CLUB_ERA=1.
   */
  clubEra: RELEASE_BUILD || process.env.NEXT_PUBLIC_CLUB_ERA === "1",
  /**
   * v2.2.16 (DESIGN-DECISIONS, the match viewer): the career's third match day choice, how a series is
   * WATCHED: no viewer (as before), the highlights or the full game in the 2.5D viewer, with the plan's
   * decisions scaled to it. Needs matchdayDecisions. Off: the setting and the viewer never show and every
   * save plays as before. On in the 2.2 release; dev and
   * probes: NEXT_PUBLIC_MATCH_VIEWER=1.
   */
  matchViewer: RELEASE_BUILD || process.env.NEXT_PUBLIC_MATCH_VIEWER === "1",
  /**
   * v2.3 friends league (docs/FRIENDS-LEAGUE.md): the league among friends
   * (Online in the navigation) beside the 1v1 duel. On in every build since
   * v2.3.0; NEXT_PUBLIC_FRIENDS_LEAGUE=0 is the kill switch (the rooms alone:
   * NEXT_PUBLIC_LEAGUE_LIVE=0). Never on the external playtest build.
   */
  friendsLeague:
    process.env.NEXT_PUBLIC_PLAYTEST !== "1" &&
    process.env.NEXT_PUBLIC_FRIENDS_LEAGUE !== "0",
} as const;

// ---------------------------------------------------------------------------
// Cloud sync pacing (accounts). Not a gameplay value — kept here so every
// tunable number lives in one place.
// ---------------------------------------------------------------------------

export const CLOUD_SYNC = {
  /** Quiet period after the last profile change before a signed-in player's
   *  progress is pushed mid-session (coalesces a run's burst of writes —
   *  results, achievements, unlocks — into one read + push). */
  pushDebounceMs: 4500,
  /** v2.0.25: pauses before a failed cloud READ is tried again within the same
   *  sync. Only for failures that may simply pass (dropped connection, server
   *  error). The list length is the number of extra attempts. A failed push is
   *  never repeated on its own: the cloud may have changed, so the whole sync
   *  (read, merge, push) runs again instead. */
  retryDelaysMs: [1200, 4000],
  /** v2.0.25: when a sync still failed, the whole sync is tried again after these
   *  pauses, one after the other; the last one repeats while the failure lasts.
   *  The second is past the minute auth-js remembers a failed token refresh. The
   *  next profile change, the connection coming back and the tab returning also
   *  run it. */
  resyncDelaysMs: [8_000, 75_000, 300_000],
  /** v2.0.26 (career cloud save): quiet period after the last career action
   *  before the slot is copied to the account. A save is 30 to 50 KB compressed,
   *  so it does not go up after every click; the end of an event or a season and
   *  leaving the tab send it at once. */
  careerPushDebounceMs: 30_000,
  /** v2.0.26: a tab that was hidden for at least this long asks the account
   *  again when it returns (another device may have played meanwhile). */
  careerRecheckAfterMs: 60_000,
} as const;

/**
 * v2.2 ENDLESS (FEATURES.endlessVariety, engine/career/endless.ts,
 * docs/handoff-2.2/endless.md): the infinite seasons once a team dominates.
 */
export const CAREER_ENDLESS = {
  /** Rival projects and Legends start here (the first season with no dataset lineups to anchor). */
  fromSeasonIndex: 7,
  projects: {
    /** Regions that can run a project (the leader's region answers first). */
    regions: ["NA", "EU", "SAM", "MENA", "OCE"] as const,
    /**
     * Round 2 (26/11): the answer scales with the dynasty. The leader's team
     * rating (as the matches read it) minus the next three sides' mean is the
     * gap. The world answers at dominanceFloor, or at defenceFloor when the
     * leader also holds the Worlds title. Strength = its consecutive Worlds
     * titles (at least 1), +1 from bigGap, capped at maxProjects; the same
     * rule for the user and for an AI side.
     */
    dominanceFloor: 2.5,
    defenceFloor: 2,
    /** The reigning champion still "holds" (two titles or more: answered with no lead) within this of the top rating. */
    holdSlack: 1,
    /**
     * bigGap 2.5 / gapStep 0.75 measured harder (a 100.7 team won 6 of 12
     * Worlds against 21 of 27 here, N = 3 careers): kept at 3 / 1.
     */
    bigGap: 3,
    /** Past bigGap, each further point of lead adds one more project. */
    gapStep: 1,
    maxProjects: 5,
    /** Kit items (KIT_ORDER: facilities, coach, bench, bootcamp, psychologist) at strength 1; +1 per step. */
    kitBase: 3,
    /** A project is one of the region's best N AI orgs (not the leader, not a resting org). */
    candidateOrgs: 4,
    /** Signings for a new project (maxBuys once it signs worldwide), and the top-up of a continued one. */
    buysBase: 2,
    maxBuys: 3,
    topUpBuys: 1,
    /** A signing beats the weakest starter by at least this overall. */
    minEdge: 1,
    /** From this strength the projects sign from every region (the world's best players). */
    importFromStrength: 2,
    /** A project's core stays together this many seasons while the answer lasts, then the org rests a season. */
    maxSeasons: 3,
  },
  /**
   * rc9 ENDGAME (R234): from `fromSeasonIndex` (one season after the projects
   * start, so 2027 and the first endless year keep their difficulty) these
   * project fields replace `projects`. Empty = the round-2 answer.
   * R234 arm A2 (28/11, floor 99, Normal, NA/EU/SAM x 2 seeds, S8-S15): every
   * answered season gets the full kit, three signings from every region, and
   * up to six projects (APAC joins). A 100+ team won 13 of 37 Worlds (35 %;
   * round 2: 23 of 42, 55 %), 3.7 AI sides within 3 points (2.8), series 86.7 %.
   */
  late: {
    fromSeasonIndex: 8,
    projects: {
      kitBase: 5,
      bigGap: 2,
      gapStep: 0.5,
      dominanceFloor: 1,
      defenceFloor: 1,
      buysBase: 3,
      importFromStrength: 1,
      maxProjects: 6,
      regions: ["NA", "EU", "SAM", "MENA", "OCE", "APAC"],
    } as Partial<Record<"dominanceFloor" | "defenceFloor" | "bigGap" | "gapStep" | "maxProjects" | "kitBase" | "candidateOrgs" | "buysBase" | "maxBuys" | "topUpBuys" | "importFromStrength", number>> & {
      regions?: readonly ("NA" | "EU" | "SAM" | "MENA" | "OCE" | "APAC")[];
    },
  },
  /**
   * M2.1 in a long dynasty: from `fromTitles` consecutive Worlds, the season's
   * new elite promotions get `perTitle` more potential per further title, up
   * to `max` (new players only; capped at 99).
   */
  eliteGeneration: { fromTitles: 2, perTitle: 1, max: 2 },
  /**
   * Lever (c): during a user dynasty (this many consecutive Worlds) the
   * strongest project bids for the user's best starter through the ordinary
   * bid decision; one a window at most, a per-day roll inside the window.
   */
  projectBid: { fromTitles: 2, dailyChance: 0.15 },
  cups: {
    /** The Invitational always invites the points table's top N; the rest are drawn from the next places. */
    keepTop: 2,
    poolSize: 12,
  },
  legends: {
    /** The all-time lineups (by peak team rating) a Legends field is drawn from; seven distinct orgs a cup. */
    poolSize: 18,
    /** Legends weeks per endless season (open weeks, drawn by seed). */
    perSeason: 2,
    /** The invitation needs the starters' average overall at this level (and the Invitational's reputation). */
    minStarterOverall: 93,
  },
  world: {
    /** Intercontinental Invitational weeks per endless season (open weeks the Legends did not take). */
    perSeason: 2,
    /** Each other region sends its best N by Season Points (rating breaks ties); seven are drawn. */
    perRegion: 2,
    regions: ["NA", "EU", "SAM", "MENA", "OCE", "APAC"] as const,
  },
} as const;

/** v2.2 PROQA polish: the Pro's Continue plans the week by itself after his first confirmed plan, and stops at least this often with a digest. */
export const CAREER_PRO_PLAN = { digestWeeks: 4 } as const;

// v2.3 FEED: the fan feed tunables (CAREER_FEED), in their own file.
export * from "./balance.fanFeed"; // v2.3 FEED

export * from "./balance.lockerRoom"; // v2.3 LOCKER

export * from "./balance.mediaDays"; // v2.3 MEDIA

export * from "./balance.sharePrompts"; // rc9 SHARE
