/**
 * Road to Worlds — world simulation (design doc §7 calendar sims, §10 living
 * world, §12 filler world). Owns:
 *
 *  - world creation (`buildWorldAtCreation`): every real RLCS Season X lineup
 *    becomes an AI org; thin regions are padded with fictional filler orgs to
 *    exactly CAREER_WORLD.minOrgsPerRegion; the free-agent pool is derived
 *    from real players active before Season X but on no Season X roster.
 *  - team assembly for career entities (`userTeamFor`, `orgTeamFor`) on top of
 *    `assembleTournamentTeam` — the user org rides `orgOverride`, AI orgs ride
 *    the dataset org (real) or a derived override (fillers).
 *  - event fields + headless AI events (`fieldForEvent`, `simulateAiEvent`).
 *  - the season-boundary world pass (`agePassAndIntake`): retirement rolls
 *    (anchor-protected), FA backfill, off-anchor development, rookie intake.
 *  - cosmetic org stars (`computeStars`).
 *
 * Engine rules: pure TS, deterministic — all randomness from `createRng` over
 * derived stream seeds or cursor-free `derivedFloat` (see ./seeds.ts).
 *
 * CHEMISTRY ID CONVENTION (user squad — consumed by computeChemistry):
 *  - lineupId: "career:core" once a player has ≥1 full split together,
 *    else "solo:{playerId}" (fresh signings share no lineup yet).
 *  - orgId: always "career:org" (they play for YOUR org now), and
 *    careerOrgIds always include "career:org".
 *  - careerLineupIds: derived shared-history tags — a player with
 *    `splitsTogether = s` carries ["career:t0" … "career:t{floor(s)-1}"], so
 *    two squad players share exactly min(floor(sA), floor(sB)) tags. This is a
 *    pure DERIVATION of SquadPlayer.splitsTogether (the store does not persist
 *    tag lists); subs accrue 0.5 credit per split (CAREER_SUB), so a sub
 *    reaches its first shared tag after two splits.
 */

import {
  CAREER_AGE,
  CAREER_CALENDAR,
  CAREER_CHEMISTRY,
  CAREER_DEV,
  CAREER_GEAR,
  CAREER_QUALIFIER,
  CAREER_REGION_FIELD,
  CAREER_SEASONS,
  CAREER_TITLE_DEFENSE,
  CAREER_DYNASTY,
  CAREER_ERA,
  CAREER_NAMES,
  CAREER_TRAINING,
  CAREER_UNOFFICIAL,
  CAREER_WORLD,
  CHEMISTRY,
  FEATURES,
  TEAM_RATING,
  TOURNAMENT,
} from "@/config/balance";
import { careerMatchProfile } from "./difficulty";
import {
  coachById,
  lineupById,
  lineups,
  orgById,
  playerCardById,
  playerCards,
  players,
  seasonById,
  subs,
} from "@/data";
import {
  PLAYER_NAME_BANK,
  playerNameBankFor,
} from "@/data/career/names";
import { gamertagVariant, orgNamePoolFor, playerNamePoolFor } from "./names";
import { communityTeamFor } from "./community";
import { metaOf, sideEdge, wildRange, youthMult } from "./sagaRules";
import {
  exhaustedBankName,
  isLocalRef,
  localPlayerNames,
  localRegionOf,
  localOverflowRefs,
  localSceneRefs,
  localTeamName,
  localTeamOffset,
} from "./localScene";
import { clubFieldRefsFor } from "./clubEra";
import { createRng, type Rng } from "@/lib/rng";
import { clamp } from "@/lib/util";
import { effectiveStats } from "../cards";
import { assembleTournamentTeam, type AssembleInput, type MemberView } from "../teams";
import { fastForward, initFieldTournament } from "../tournament";
import type {
  HistoricalStrength,
  Region,
  StatKey,
  TournamentState,
  TournamentTeam,
} from "../types";
import {
  ageOf,
  anchorOverall,
  declinePerYearOf,
  deriveArchetype,
  deriveAttrOffsets,
  deriveBirthYear,
  deriveDeclineRate,
  derivePeakAge,
  developmentProfileOf,
  exactAgeOf,
  fieldQualityFor,
  fillerPlayerView,
  growthModelOf,
  growthPacePerYear,
  isCompetitiveAge,
  isGrowthContract,
  peakAgeOf,
  peakAgeWithRoom,
  peakTargetOf,
  playerViewById,
  realPlayerView,
  retirementChanceFor,
  rookieView,
  seasonYear,
  statsFromView,
} from "./development";
import { gearBuffLevels, gearCompetitiveBonus, starsFor } from "./economy";
import { clubStyleOf } from "./gamePlan";
import { intakeSeasonIdFor } from "./calendar";
import { clampStartEra, lastEraRulesOn, retirementTableOf } from "./era";
import { invitationalRefsFor, isLegendRef, LEGEND_REF_PREFIX, legendTeamFor, projectKitEffect } from "./endless";
import { deriveSeed, derivedFloat, streams } from "./seeds";
import type {
  CareerDifficulty,
  CareerEventDef,
  CareerIdentity,
  CareerPlayerView,
  CoachState,
  CompetitionState,
  DeclineRate,
  GearState,
  SquadPlayer,
  WorldFx,
  WorldOrgState,
  WorldState,
} from "./types";

// ---------------------------------------------------------------------------
// Shared derivation tables (structural constants, not balance tunables; the
// gameplay numbers all live in balance.ts CAREER_* groups)
// ---------------------------------------------------------------------------

/** Canonical region order — keeps every world iteration deterministic. */
const REGIONS: Region[] = ["NA", "EU", "SAM", "MENA", "OCE", "APAC", "SSA"];

const STAT_KEYS: StatKey[] = [
  "offense",
  "defense",
  "mechanics",
  "consistency",
  "experience",
  "clutch",
];

const PRESTIGE_BY_STRENGTH: Record<HistoricalStrength, WorldOrgState["prestige"]> = {
  elite: 3,
  strong: 2,
  solid: 1,
  underdog: 0,
};

/** Facilities level 0-3 → the user org's buff level fed to the assembler. */
const FACILITY_BUFF_LEVEL = ["~", "+", "++", "+++"] as const;

/** initFieldTournament's single-elim contract (unofficial cups are 8 teams). */
const SINGLE_ELIM_TEAMS = 8;

/** RTW-05 (rc.33): the seats a lineup has — a team rating always counts all three. */
export const LINEUP_SEATS = 3;

// Derivation shapes below are structural (documented in the design doc §6/§10
// prose rather than a CAREER_* group — candidates to hoist into balance.ts):
/** Chance a filler org rolls prestige 1 instead of 0 ("a few 1"). */
const FILLER_PRESTIGE_ONE_CHANCE = 0.15;
/** Hard cap on the creation FA pool (save size / market scan cost). */
const FA_POOL_CAP = 300;
/** AI coach bonus level thresholds (orgTeamFor contract). */
const COACH_BONUS_STRONG = 85;
const COACH_BONUS_MID = 75;
/** Starter-offer generation shapes (design §6: prospects/journeymen/balanced). */
/**
 * v2.0 (R24) starter rosters rebalanced: the three shapes now overlap in
 * day-one strength (prospects 65-68 / journeymen 71-74 / balanced 68-71) so
 * none is a dead start — prospects trade ~5 OVR today for 80-90 potential,
 * journeymen are the strongest now but capped at JOURNEYMAN_POTENTIAL_CAP.
 */
const STARTER_OFFERS = [
  { key: "prospects", ageMin: 15, ageSpan: 3, ovrMin: 65, ovrSpan: 3, potMin: 80, potSpan: 10 },
  { key: "journeymen", ageMin: 21, ageSpan: 3, ovrMin: 71, ovrSpan: 3, potMin: 0, potSpan: 0 },
  { key: "balanced", ageMin: 17, ageSpan: 4, ovrMin: 68, ovrSpan: 3, potMin: 76, potSpan: 8 },
] as const;
/** Journeymen potential ceiling ("the scene's veterans, low POT"). */
const JOURNEYMAN_POTENTIAL_CAP = 76;

/** Dataset season order for a career seasonIndex (infinite era keeps counting). */
function orderFor(seasonIndex: number): number {
  const last = CAREER_SEASONS.length - 1;
  return seasonIndex <= last
    ? CAREER_SEASONS[seasonIndex].order
    : CAREER_SEASONS[last].order + (seasonIndex - last);
}

/** rc.39 (R109): the players with a club card of the late wave's season (memoized). */
let lateWavePlayerIds: Set<string> | null = null;
function lateWavePlayers(): Set<string> {
  lateWavePlayerIds ??= new Set(
    playerCards
      .filter((c) => c.seasonId === CAREER_WORLD.lateIntake.seasonId && !lineupById.get(c.lineupId)?.national)
      .map((c) => c.playerId),
  );
  return lateWavePlayerIds;
}

/** Latest dataset-card season order per player (anchor-protection lookup). */
let lastOrderByPlayer: Map<string, number> | null = null;
function lastDatasetCardOrder(playerId: string): number | undefined {
  if (!lastOrderByPlayer) {
    lastOrderByPlayer = new Map();
    for (const card of playerCards) {
      if (lineupById.get(card.lineupId)?.national) continue; // FIFAe ≠ club history (v2.0)
      const order = seasonById.get(card.seasonId)?.order ?? 0;
      const cur = lastOrderByPlayer.get(card.playerId);
      if (cur === undefined || order > cur) lastOrderByPlayer.set(card.playerId, order);
    }
  }
  return lastOrderByPlayer.get(playerId);
}

function pickStat(f: number): StatKey {
  return STAT_KEYS[Math.min(STAT_KEYS.length - 1, Math.floor(f * STAT_KEYS.length))];
}

const ROMAN = ["", "II", "III", "IV", "V", "VI"];
export function fillerOrgName(region: Region, i: number, careerSeed: number, nameBankVersion: number): string {
  const bank = orgNamePoolFor(region, careerSeed, "pro", nameBankVersion);
  const wrap = Math.floor(i / bank.length);
  const base = bank[i % bank.length];
  if (wrap >= ROMAN.length && FEATURES.endlessVariety) return exhaustedBankName(base, wrap + 1);
  return wrap === 0 ? base : `${base} ${ROMAN[wrap] ?? String(wrap + 1)}`;
}

// ---------------------------------------------------------------------------
// World creation
// ---------------------------------------------------------------------------

/**
 * Build the season-0 world (RLCS Season X): one AI org per real Season X
 * lineup orgId (rareSpawn easter-egg lineups excluded), every region padded
 * with filler orgs to exactly CAREER_WORLD.minOrgsPerRegion (the user's home
 * regional later fields the top 15 + the user team), plus the derived
 * free-agent pool (real pre-Season-X players not on any Season X roster,
 * padded with fillers to faPoolFloorPerRegion, capped at FA_POOL_CAP with
 * best-overall priority).
 */
export function buildWorldAtCreation(careerSeed: number, startSeasonIndex = 0): WorldState {
  const start = clampStartEra(startSeasonIndex);
  if (start > 0) return buildWorldAtTakeover(careerSeed, start);
  const season0 = CAREER_SEASONS[0];
  const orgs: Record<string, WorldOrgState> = {};
  const rosteredPlayerIds = new Set<string>();

  // 1. Real Season X lineups → AI orgs (one per orgId, dataset order).
  //    rc.29 (CAR-01): a player who changed teams during Season X sits on two
  //    of its lineups (Itachi: FC Barcelona and Vodafone Giants; Erased shares
  //    all three with Dracon, The Three Sins and PDHM), and the world fielded
  //    him for both — one gamertag scoring for both sides of a regional
  //    fixture. He stays on the FIRST org in dataset order; the later seat is
  //    a hole the best regional free agent fills (below), so no player is ever
  //    on two rosters.
  const holes: { ref: string; slot: number; region: Region }[] = [];
  for (const lineup of lineups) {
    if (lineup.seasonId !== season0.seasonId || lineup.rareSpawn) continue;
    if (orgs[lineup.orgId]) continue; // one org per orgId
    const playerIds = lineup.playerCardIds.map(
      (cardId) => playerCardById.get(cardId)!.playerId,
    ) as [string, string, string];
    playerIds.forEach((id, slot) => {
      if (rosteredPlayerIds.has(id)) holes.push({ ref: lineup.orgId, slot, region: lineup.region });
    });
    const coach = lineup.coachId ? coachById.get(lineup.coachId) : undefined;
    const prestige = PRESTIGE_BY_STRENGTH[lineup.historicalStrength];
    orgs[lineup.orgId] = {
      ref: lineup.orgId,
      name: orgById.get(lineup.orgId)?.name ?? lineup.name,
      region: lineup.region,
      prestige,
      playerIds,
      coachOverall: coach?.overall,
      // Provisional cosmetic value — the store recomputes via computeStars.
      stars: prestige,
    };
    for (const id of playerIds) rosteredPlayerIds.add(id);
  }

  // 2. Pad every region to exactly minOrgsPerRegion with filler orgs.
  //    fic:{region}:{n} player ids are unique across the region: each filler
  //    org consumes 3 consecutive n, FA-floor fillers continue the counter.
  const ficNext: Record<Region, number> = {
    NA: 0, EU: 0, SAM: 0, MENA: 0, OCE: 0, APAC: 0, SSA: 0,
  };
  for (const region of REGIONS) {
    const realCount = Object.values(orgs).filter((o) => o.region === region).length;
    for (let i = 0; realCount + i < CAREER_WORLD.minOrgsPerRegion; i++) {
      const ref = `fill:${region}:${i}`;
      const prestige: WorldOrgState["prestige"] =
        derivedFloat(careerSeed, streams.gen("fillerOrgPrestige", `${region}:${i}`)) <
        FILLER_PRESTIGE_ONE_CHANCE
          ? 1
          : 0;
      const base = ficNext[region];
      ficNext[region] += 3;
      orgs[ref] = {
        ref,
        name: fillerOrgName(region, i, careerSeed, CAREER_NAMES.bankVersion),
        region,
        prestige,
        playerIds: [
          `fic:${region}:${base}`,
          `fic:${region}:${base + 1}`,
          `fic:${region}:${base + 2}`,
        ],
        stars: prestige,
      };
    }
  }

  // 3. Free agents: real players who debuted by Season X's order but have no
  //    Season X card and sit on no built org (best overall first).
  const hasSeason0Card = new Set(
    playerCards.filter((c) => c.seasonId === season0.seasonId).map((c) => c.playerId),
  );
  // rc.33 (RTW-04): a career that ended well before Season X stays ended —
  // only a recent one (CAREER_WORLD.creationFreeAgentRecentSeasons) or one
  // that resumes later puts a real player in the pool.
  const recent = CAREER_WORLD.creationFreeAgentRecentSeasons;
  const inCreationPool = (id: string): boolean => {
    if (recent === null) return true;
    const last = lastDatasetCardOrder(id);
    return last === undefined || last >= season0.order - recent;
  };
  const candidates = players
    .filter((p) => !rosteredPlayerIds.has(p.id) && !hasSeason0Card.has(p.id) && inCreationPool(p.id))
    .map((p) => ({ id: p.id, region: p.region, overall: anchorOverall(p.id, season0.order) }))
    .filter((p): p is { id: string; region: Region; overall: number } => p.overall !== null)
    .sort((a, b) => b.overall - a.overall || a.id.localeCompare(b.id));

  // rc.29: the step-1 holes sign the best free agent of their region (a
  // region with none left gets a fresh filler, numbered after the filler orgs).
  let pool = candidates;
  for (const hole of holes) {
    const pick = pool.find((c) => c.region === hole.region);
    if (pick) {
      orgs[hole.ref].playerIds[hole.slot] = pick.id;
      pool = pool.filter((c) => c.id !== pick.id);
    } else {
      orgs[hole.ref].playerIds[hole.slot] = `fic:${hole.region}:${ficNext[hole.region]++}`;
    }
  }

  const fillersNeededFor = (real: { region: Region }[]): number => {
    let need = 0;
    for (const region of REGIONS) {
      const have = real.filter((r) => r.region === region).length;
      need += Math.max(0, CAREER_WORLD.faPoolFloorPerRegion - have);
    }
    return need;
  };
  let realFAs = pool;
  let fillerCount = fillersNeededFor(realFAs);
  for (let guard = 0; guard < 8 && realFAs.length + fillerCount > FA_POOL_CAP; guard++) {
    realFAs = realFAs.slice(0, Math.max(0, FA_POOL_CAP - fillerCount));
    fillerCount = fillersNeededFor(realFAs);
  }
  const fillerFAIds: string[] = [];
  for (const region of REGIONS) {
    const have = realFAs.filter((r) => r.region === region).length;
    for (let j = have; j < CAREER_WORLD.faPoolFloorPerRegion; j++) {
      fillerFAIds.push(`fic:${region}:${ficNext[region]++}`);
    }
  }

  const world: WorldState = {
    orgs,
    overallDelta: {},
    freeAgentIds: [...realFAs.map((r) => r.id), ...fillerFAIds],
    retiredIds: [],
    version: 0,
    // rc.29 (CAR-01): this world's fillers never wear a real nickname.
    // v2.0.34: bank 4 (gamertag variants, org shapes) — CAREER_NAMES.
    nameBankVersion: CAREER_NAMES.bankVersion,
    // rc.32 (DEV-01, R55): a new career runs CAREER_DEV.growthModel for life.
    ...(isGrowthContract(CAREER_DEV.growthModel) ? { growthModel: CAREER_DEV.growthModel } : {}),
  };
  addCreationFaProspects(world, careerSeed, ficNext);
  return world;
}


/** The dataset season id of a timeline index (0..5), for the era build's look-back. */
function timelineSeasonId(seasonIndex: number): string | null {
  return seasonIndex >= 0 && seasonIndex < CAREER_SEASONS.length ? CAREER_SEASONS[seasonIndex].seasonId : null;
}

/**
 * v2.2 ORGMODE-2027 (front ERA, spec E2): the world a career starts in at era
 * `start` (0..LAST_START_ERA), built from that season's lineups instead of
 * aging the Season X world forward.
 *  1. Seat complete start-season lineups in dataset order. A player belongs
 *     to at most one team. A conflicting lineup does not enter the field.
 *  2. A region below minOrgsPerRegion is completed first with real orgs whose
 *     last lineup is in the `returningOrgSeasons` seasons before the start
 *     (newest season first, then the lineup's strength), if all three
 *     starters are still available. They carry `returningFrom`.
 *  3. Fillers cover what is left, exactly as at Season X.
 *  4. Free agents: real players with no seat whose last club card is in the
 *     `freeAgentSeasons` seasons before the start (or in it), plus the window's
 *     subs and the available players from conflicting lineups, at their
 *     rating and age at the start, up to the retirement window.
 * Deterministic: dataset order and sorted scans, the seed only names fillers.
 */
export function buildWorldAtTakeover(careerSeed: number, startSeasonIndex: number): WorldState {
  const start = clampStartEra(startSeasonIndex);
  const seasonId = intakeSeasonIdFor(start);
  if (!seasonId) throw new Error(`buildWorldAtTakeover: no dataset season at era ${start}`);
  const orderNow = orderFor(start);
  const maxAge = retirementTableOf({ eraStart: start }).retireMaxAge;
  const ctx = { careerSeed, seasonIndex: start, world: { orgs: {}, overallDelta: {}, freeAgentIds: [], retiredIds: [], version: 0, eraStart: start } as WorldState };
  const tooOld = (id: string) => ageOf(deriveBirthYear(id, careerSeed), start) > maxAge;
  const orgs: Record<string, WorldOrgState> = {};
  const rostered = new Set<string>();
  const unseated = new Set<string>();
  const seat = (lineup: (typeof lineups)[number], returningFrom?: number) => {
    const playerIds = lineup.playerCardIds.map((cardId) => playerCardById.get(cardId)!.playerId) as [string, string, string];
    if (new Set(playerIds).size !== 3 || playerIds.some((id) => rostered.has(id) || (returningFrom !== undefined && tooOld(id)))) {
      for (const id of playerIds) unseated.add(id);
      return;
    }
    const coach = lineup.coachId ? coachById.get(lineup.coachId) : undefined;
    const prestige = PRESTIGE_BY_STRENGTH[lineup.historicalStrength];
    orgs[lineup.orgId] = {
      ref: lineup.orgId,
      name: orgById.get(lineup.orgId)?.name ?? lineup.name,
      region: lineup.region,
      prestige,
      playerIds,
      coachOverall: coach?.overall,
      stars: prestige,
      ...(returningFrom !== undefined ? { returningFrom } : {}),
    };
    for (const id of playerIds) rostered.add(id);
  };

  // 1. The start season's club lineups.
  const currentLineups = lineups.filter((l) => l.seasonId === seasonId && !l.rareSpawn && !l.national);
  for (const lineup of currentLineups) {
    if (orgs[lineup.orgId]) continue;
    seat(lineup);
  }

  // 2. Returning orgs: the newest look-back season first, then the lineup's strength.
  const seen = new Set(currentLineups.map((l) => l.orgId));
  const returning: { lineup: (typeof lineups)[number]; back: number; strength: number }[] = [];
  for (let back = 1; back <= CAREER_ERA.returningOrgSeasons; back++) {
    const sid = timelineSeasonId(start - back);
    if (!sid) continue;
    const order = orderFor(start - back);
    for (const lineup of lineups) {
      if (lineup.seasonId !== sid || lineup.rareSpawn || lineup.national || seen.has(lineup.orgId)) continue;
      seen.add(lineup.orgId);
      const ids = lineup.playerCardIds.map((cardId) => playerCardById.get(cardId)!.playerId);
      const strength = ids.reduce((sum, id) => sum + (anchorOverall(id, order) ?? 60), 0) / ids.length;
      returning.push({ lineup, back, strength });
    }
  }
  returning.sort((a, b) => a.back - b.back || b.strength - a.strength || a.lineup.orgId.localeCompare(b.lineup.orgId));
  for (const r of returning) {
    const have = Object.values(orgs).filter((o) => o.region === r.lineup.region).length;
    if (have >= CAREER_WORLD.minOrgsPerRegion) continue;
    seat(r.lineup, start - r.back);
  }

  // 3. Fillers for what is left (Season X's rule and names).
  const ficNext: Record<Region, number> = { NA: 0, EU: 0, SAM: 0, MENA: 0, OCE: 0, APAC: 0, SSA: 0 };
  for (const region of REGIONS) {
    const realCount = Object.values(orgs).filter((o) => o.region === region).length;
    for (let i = 0; realCount + i < CAREER_WORLD.minOrgsPerRegion; i++) {
      const ref = `fill:${region}:${i}`;
      const prestige: WorldOrgState["prestige"] =
        derivedFloat(careerSeed, streams.gen("fillerOrgPrestige", `${region}:${i}`)) < FILLER_PRESTIGE_ONE_CHANCE ? 1 : 0;
      const base = ficNext[region];
      ficNext[region] += 3;
      orgs[ref] = {
        ref,
        name: fillerOrgName(region, i, careerSeed, CAREER_NAMES.bankVersion),
        region,
        prestige,
        playerIds: [`fic:${region}:${base}`, `fic:${region}:${base + 1}`, `fic:${region}:${base + 2}`],
        stars: prestige,
      };
    }
  }

  // 4. Free agents from the look-back window (club cards, then the window's subs).
  const oldestOrder = orderFor(Math.max(0, start - CAREER_ERA.freeAgentSeasons));
  const windowSubSeasons = new Set<string>();
  for (let back = 1; back <= CAREER_ERA.freeAgentSeasons; back++) {
    const sid = timelineSeasonId(start - back);
    if (sid) windowSubSeasons.add(sid);
  }
  // A person who coaches a start-season lineup is on its bench, not on the market.
  const coaching = new Set(
    lineups.filter((l) => l.seasonId === seasonId && l.coachId).map((l) => coachById.get(l.coachId!)?.personId).filter((id): id is string => !!id),
  );
  const candidates: { id: string; region: Region; overall: number }[] = [];
  const inPool = new Set<string>(coaching);
  for (const p of players) {
    if (rostered.has(p.id) || coaching.has(p.id)) continue;
    const last = lastDatasetCardOrder(p.id);
    if (!unseated.has(p.id) && (last === undefined || last < oldestOrder || last > orderNow)) continue;
    const overall = anchorOverall(p.id, orderNow);
    if (overall === null || tooOld(p.id)) continue;
    candidates.push({ id: p.id, region: p.region, overall });
    inPool.add(p.id);
  }
  for (const sub of subs) {
    if (!windowSubSeasons.has(sub.seasonId) || rostered.has(sub.personId) || inPool.has(sub.personId)) continue;
    const view = realPlayerView(sub.personId, ctx);
    if (!view || tooOld(sub.personId)) continue;
    candidates.push({ id: sub.personId, region: view.region, overall: view.overall });
    inPool.add(sub.personId);
  }
  candidates.sort((a, b) => Number(unseated.has(b.id)) - Number(unseated.has(a.id)) || b.overall - a.overall || a.id.localeCompare(b.id));
  const fillersNeededFor = (real: { region: Region }[]): number => {
    let need = 0;
    for (const region of REGIONS) need += Math.max(0, CAREER_WORLD.faPoolFloorPerRegion - real.filter((r) => r.region === region).length);
    return need;
  };
  let realFAs = candidates;
  let fillerCount = fillersNeededFor(realFAs);
  for (let guard = 0; guard < 8 && realFAs.length + fillerCount > FA_POOL_CAP; guard++) {
    realFAs = realFAs.slice(0, Math.max(0, FA_POOL_CAP - fillerCount));
    fillerCount = fillersNeededFor(realFAs);
  }
  const fillerFAIds: string[] = [];
  for (const region of REGIONS) {
    const have = realFAs.filter((r) => r.region === region).length;
    for (let j = have; j < CAREER_WORLD.faPoolFloorPerRegion; j++) fillerFAIds.push(`fic:${region}:${ficNext[region]++}`);
  }

  const world: WorldState = {
    orgs,
    overallDelta: {},
    freeAgentIds: [...realFAs.map((r) => r.id), ...fillerFAIds],
    retiredIds: [],
    version: 0,
    nameBankVersion: CAREER_NAMES.bankVersion,
    ...(isGrowthContract(CAREER_DEV.growthModel) ? { growthModel: CAREER_DEV.growthModel } : {}),
    ...(start > 0 ? { eraStart: start } : {}),
  };
  addCreationFaProspects(world, careerSeed, ficNext, start);
  // E3: past the end of the dataset no card will carry a real player again, so every one of them
  // develops (worldGrowthWeek reads the off-script ids): his growth, plateau and decline from here.
  if (lastEraRulesOn(world)) {
    const ids = [...Object.values(world.orgs).flatMap((o) => o.playerIds), ...world.freeAgentIds];
    for (const id of ids) if (!id.startsWith("fic:") && !id.startsWith("rook:")) world.overallDelta[id] = 0;
  }
  return world;
}

/**
 * rc.35 (front C, Miguel on rc.34: "no free agent above 80 potential in my
 * career"): every region's creation pool holds at least
 * CAREER_WORLD.creationFaProspects.perRegion free agents whose potential is
 * at least `minPotential`. The missing ones are the next filler ids whose
 * derived potential qualifies (a bounded scan; the skipped ids are never
 * used, `nextFillerId` reads the highest). Before the rookies' first intake
 * the pool had none in about a third of the regions. Mutates `world`.
 */
function addCreationFaProspects(world: WorldState, careerSeed: number, ficNext: Record<Region, number>, seasonIndex = 0): void {
  const { perRegion, minPotential, scanLimit } = CAREER_WORLD.creationFaProspects;
  const ctx = { careerSeed, seasonIndex, world };
  const count = new Map<Region, number>();
  for (const id of world.freeAgentIds) {
    const v = playerViewById(id, ctx);
    if (v && v.potential >= minPotential) count.set(v.region, (count.get(v.region) ?? 0) + 1);
  }
  for (const region of REGIONS) {
    let have = count.get(region) ?? 0;
    for (let tries = 0; have < perRegion && tries < scanLimit; tries++) {
      const id = `fic:${region}:${ficNext[region]++}`;
      const v = playerViewById(id, ctx);
      if (v && v.potential >= minPotential) {
        world.freeAgentIds.push(id);
        have += 1;
      }
    }
  }
}

// ---------------------------------------------------------------------------
// Starter roster offers (career creation, step 4)
// ---------------------------------------------------------------------------

export interface StarterOffer {
  key: "prospects" | "journeymen" | "balanced";
  players: CareerPlayerView[];
}

/**
 * The three creation-wizard roster offers (3 players each), generated as
 * DEDICATED fictional players (ids "fic:{region}:starter{0..8}") so they can
 * never collide with the world's numeric filler ids. Fully deterministic per
 * (careerSeed, region) via derivedFloat — no RNG cursor consumed. Once signed
 * they live as full SquadPlayer records; nothing resolves these ids later.
 * rc.29 (CAR-01): the names come from STARTER_NAME_BANK, disjoint from the
 * filler / rookie bank — in MENA, APAC and SSA every PLAYER_NAME_BANK name is
 * a filler pro's, so each starter shared a gamertag with a regional opponent.
 */
/** rc.35 (front C): the Prospects headliner's potential (CAREER_WORLD.prospectHeadliner). */
function headlinerPotential(f: number): number {
  const [lo, hi] = CAREER_WORLD.prospectHeadliner.potentialRange;
  return Math.min(hi, lo + Math.floor(f * (hi - lo + 1)));
}

/**
 * v2.1 Mundo vivo M3 (R143): the early regional ramp — rating added to the AI
 * sides of a region's qualifiers and regionals (CAREER_REGION_FIELD.earlyShift
 * × the difficulty's scale), full through `fade.fullThrough`, linearly gone at
 * `fade.goneAt`. 0 with FEATURES.worldLife off (= v2.0.35).
 */
export function earlyRegionShift(region: Region, difficulty: CareerDifficulty, seasonIndex: number): number {
  if (!FEATURES.worldLife) return 0;
  const dose = (CAREER_REGION_FIELD.earlyShift[region] ?? 0) * (CAREER_REGION_FIELD.earlyShiftScaleByDifficulty[difficulty] ?? 0);
  if (dose === 0) return 0;
  const { fullThrough, goneAt } = CAREER_REGION_FIELD.earlyShiftFade;
  if (seasonIndex <= fullThrough) return dose;
  if (seasonIndex >= goneAt) return 0;
  return (dose * (goneAt - seasonIndex)) / (goneAt - fullThrough);
}

/**
 * v2.1 Etapa 1 close (R146): the early Worlds spread — rating added to an AI
 * side of a Worlds by its region (CAREER_REGION_FIELD.worldsRegionShift),
 * full through `fade.fullThrough`, linearly gone at `fade.goneAt`. 0 with
 * FEATURES.worldLife off (= v2.0.35).
 */
export function worldsRegionShift(region: Region | undefined, seasonIndex: number): number {
  if (!FEATURES.worldLife || !region) return 0;
  const dose = CAREER_REGION_FIELD.worldsRegionShift[region] ?? 0;
  if (dose === 0) return 0;
  const { fullThrough, goneAt } = CAREER_REGION_FIELD.worldsRegionShiftFade;
  if (seasonIndex <= fullThrough) return dose;
  if (seasonIndex >= goneAt) return 0;
  return (dose * (goneAt - seasonIndex)) / (goneAt - fullThrough);
}

export function starterRosterOffers(
  region: Region,
  careerSeed: number,
  /** rc.32 (DEV-01): the model the new career runs (a founding roster is always new). */
  model: number = CAREER_DEV.growthModel,
  /** v2.0.34: the name bank of the new career (founders' names are stored in the save once signed). */
  nameBankVersion: number = CAREER_NAMES.bankVersion,
): StarterOffer[] {
  // Nine distinct names: rank the bank deterministically, take the first nine.
  const bank = playerNamePoolFor(region, careerSeed, "starter", nameBankVersion);
  const names = bank
    .map((name, i) => ({
      name,
      f: derivedFloat(careerSeed, streams.gen("starterName", `${region}:${i}`)),
    }))
    .sort((a, b) => a.f - b.f || a.name.localeCompare(b.name))
    .slice(0, 9)
    .map((x) => x.name);

  const starterOffset = CAREER_REGION_FIELD.starterOvrOffset[region] ?? 0;
  const offers: StarterOffer[] = [];
  for (let o = 0; o < STARTER_OFFERS.length; o++) {
    const shape = STARTER_OFFERS[o];
    const group: CareerPlayerView[] = [];
    // rc.35 (front C): one Prospects founder is the headliner (potential above 90).
    const headliner =
      shape.key === "prospects"
        ? Math.min(2, Math.floor(derivedFloat(careerSeed, streams.gen("starterHead", region)) * 3))
        : -1;
    for (let j = 0; j < 3; j++) {
      const k = o * 3 + j;
      const id = `fic:${region}:starter${k}`;
      const f = (what: string) =>
        derivedFloat(careerSeed, streams.gen("starter", `${region}:${k}:${what}`));
      const age = shape.ageMin + Math.floor(f("age") * shape.ageSpan);
      const baseOverall = Math.round(shape.ovrMin + f("ovr") * shape.ovrSpan);
      const basePotential =
        shape.key === "journeymen"
          ? clamp(
              baseOverall + 1 + Math.round(f("pot") * 3),
              baseOverall,
              JOURNEYMAN_POTENTIAL_CAP,
            )
          : j === headliner
            ? headlinerPotential(f("pot"))
            : clamp(Math.round(shape.potMin + f("pot") * shape.potSpan), baseOverall, 99);
      // rc.37 F6 (lever, off by default): the region moves the whole founder (overall and potential).
      const overall = starterOffset === 0 ? baseOverall : clamp(baseOverall + starterOffset, 40, 99);
      const potential = starterOffset === 0 ? basePotential : clamp(basePotential + starterOffset, overall, 99);
      const archetype = deriveArchetype(id, careerSeed);
      group.push({
        id,
        kind: "fictional",
        name: names[k] ?? `${bank[k % bank.length]} ${ROMAN[2]}`,
        region,
        age,
        archetype,
        overall,
        attrOffsets: deriveAttrOffsets(id, careerSeed, archetype),
        potential,
        // DEV-01b (model 2): his maturity profile's peak — never sooner than
        // the headroom the offer promises needs, so the ceiling stays reachable.
        peakAge: isGrowthContract(model)
          ? peakAgeWithRoom(developmentProfileOf(id, careerSeed).peakAge, age, potential - overall)
          : derivePeakAge(id, careerSeed),
        declineRate: deriveDeclineRate(id, careerSeed),
        anchored: false,
      });
    }
    offers.push({ key: shape.key, players: group });
  }
  return offers;
}

// ---------------------------------------------------------------------------
// User team assembly
// ---------------------------------------------------------------------------

export interface UserTeamInput {
  identity: CareerIdentity;
  squad: SquadPlayer[];
  starterIds: [string, string, string];
  coach: CoachState | null;
  /** v0.2 gear ladder — buff levels, psychologist and training live here. */
  gear: GearState;
  /** Armed bootcamp "Sharp" rating (0 = none). */
  bootcampSharp: number;
  seasonIndex: number;
  careerSeed: number;
  difficulty: CareerDifficulty;
  /** A starter (or the sub) ruled out for this event by a random event. */
  unavailablePlayerId?: string | null;
  /** rc9 LOCKER (R217): the locker room's temporary match bonus (rating points), on the flat channel. Absent = 0. */
  moraleBonus?: number;
  /** The rules of this world (save.world.fx). Absent = none. */
  fx?: WorldFx;
}

function squadMemberView(p: SquadPlayer, psychologist: boolean): MemberView {
  return {
    name: p.name,
    overall: p.overall,
    stats: statsFromView(
      p,
      psychologist
        ? (CAREER_GEAR.psychologistStatBonus as Partial<Record<StatKey, number>>)
        : undefined,
    ),
    // Chemistry is injected via chemistryOverride (earned over time), so these
    // ids are cosmetic only — they must NOT grant id-based chemistry.
    lineupId: `solo:${p.id}`,
    orgId: `solo-org:${p.id}`,
    country: p.country,
    region: p.region,
  };
}

/**
 * Career chemistry (v0.1 adjustment) — EARNED over time, not granted. Per
 * fielded pair: connection = min(cap, splitsTogether × perSplit) using the
 * pair's SHARED tenure (the newer member's), plus heritage (country/region).
 * A brand-new squad sits near the floor; a core kept 2+ splits together
 * climbs to High. Swapping a starter drops it (the new pair has 0 tenure).
 */
export function careerChemistry(fielded: SquadPlayer[]): {
  raw: number;
  max: number;
  percent: number;
  tier: string;
  items: { label: string; points: number }[];
} {
  const C = CAREER_CHEMISTRY;
  const items: { label: string; points: number }[] = [];

  // Pairwise shared tenure, then the v0.2 newcomer grace: an established core
  // absorbs a new face — a newcomer's pairs inherit a slice of the strongest
  // incumbent pair's tenure instead of restarting from zero. A fully fresh
  // squad (max tenure 0) is unaffected.
  const pairsIdx: [number, number, number][] = [];
  let maxTenure = 0;
  for (let i = 0; i < fielded.length; i++) {
    for (let j = i + 1; j < fielded.length; j++) {
      const tenure = Math.min(fielded[i].splitsTogether, fielded[j].splitsTogether);
      pairsIdx.push([i, j, tenure]);
      if (tenure > maxTenure) maxTenure = tenure;
    }
  }
  // rc.39 F6 (R102): the grace covers the fast phase only — a newcomer inherits the structure
  // (up to rc.38's ceiling for his pairs), never the bond the others built match by match.
  const graceTenure =
    C.bondPerSplitTogether > 0
      ? Math.min(maxTenure * C.newcomerGraceFactor, C.connMaxPerPair / C.connPerSplitTogether)
      : maxTenure * C.newcomerGraceFactor;

  let raw = 0;
  for (const [i, j, tenure] of pairsIdx) {
    const a = fielded[i];
    const b = fielded[j];
    const effTenure = Math.max(tenure, graceTenure);
    const fast = Math.min(C.connMaxPerPair, effTenure * C.connPerSplitTogether);
    // rc.39 F6 (R102): past the fast phase the pair keeps bonding, slowly, to its full value.
    const lateTenure = Math.max(0, effTenure - C.connMaxPerPair / C.connPerSplitTogether);
    const bond = C.bondPerSplitTogether > 0 ? lateTenure * C.bondPerSplitTogether : 0;
    let conn = fast + bond;
    let her = 0;
    let herLabel = "";
    if (a.country && b.country && a.country === b.country) {
      her = C.herCountry;
      herLabel = `Same country (${a.country})`;
    } else if (a.region === b.region) {
      her = C.herRegion;
      herLabel = `Same region (${a.region})`;
    }
    // ...heritage is the pair's base: together they never count past a full pair.
    if (C.bondPerSplitTogether > 0) conn = Math.max(0, Math.min(conn, C.maxRawPerPair - her));
    raw += conn + her;
    if (conn > 0) items.push({ label: `${a.name} · ${b.name}: time together`, points: conn });
    if (her > 0) items.push({ label: `${a.name} · ${b.name}: ${herLabel}`, points: her });
  }
  // RTW-05 (rc.33): the pairs of a full lineup (3) — an empty seat's pairs count 0.
  const fullPairs = (LINEUP_SEATS * (LINEUP_SEATS - 1)) / 2;
  const max = Math.max(1, C.maxRawPerPair * Math.max(fullPairs, pairsIdx.length));
  const percent = Math.min(100, Math.round((raw / max) * 100));
  const tier = CHEMISTRY.tiers.find((t) => percent >= t.min)?.tier ?? "Poor";
  return { raw, max, percent, tier, items };
}

/**
 * RTW-05 (rc.33): an empty seat — nobody plays it (no event starts with one,
 * `careerFlow.squadIsShort`), and the team rating counts it as 0, so HQ and
 * the Squad screen show the honest rating of a squad under three. Replaces
 * the emergency stand-in (a 60-OVR rental).
 */
function emptySeatMemberView(): MemberView {
  return {
    name: "-",
    overall: 0,
    stats: effectiveStats(0),
    lineupId: "empty-seat",
    orgId: "empty-seat",
  };
}

/**
 * Assemble the user's TournamentTeam for one event. The fielded trio is
 * `starterIds`; an unavailable starter is replaced by the squad's reserve
 * (role "sub"). RTW-05 (rc.33): with no reserve to cover him nobody is ruled
 * out (he plays), and a seat the squad cannot fill stays EMPTY — rated 0, no
 * stand-in. The bench sub (when not fielded and not unavailable) rides
 * AssembleInput.sub for depth + chemistry.
 */
export function userTeamFor(input: UserTeamInput): {
  team: TournamentTeam;
  /** RTW-05 (rc.33): seats no squad player fills (rated 0; an event never starts with one). */
  emptySeats: number;
  usedSubId: string | null;
  /** v2.0 (R40 review): the squad players actually fielded (an empty seat is not one). */
  fieldedIds: string[];
} {
  const byId = new Map(input.squad.map((p) => [p.id, p]));
  const subPlayer =
    input.squad.find((p) => p.role === "sub" && !input.starterIds.includes(p.id)) ?? null;
  // RTW-05: a ruled-out starter needs a reserve who can take his seat;
  // without one nobody is ruled out (no lineup ever drops below three).
  const asked = input.unavailablePlayerId ?? null;
  const askedIsStarter = asked !== null && input.starterIds.includes(asked) && byId.has(asked);
  // rc.39 F6 (R103): under "short" he is out all the same — his seat stays empty (the flow never
  // starts an event like this: careerFlow.squadIsShort).
  const uncovered = askedIsStarter && !(subPlayer && subPlayer.id !== asked);
  const unavailable = uncovered && CAREER_WORLD.unavailabilityWithoutReserve !== "short" ? null : asked;

  let emptySeats = 0;
  let usedSubId: string | null = null;
  // Track the actual fielded squad players (for earned chemistry); an empty
  // seat contributes no history.
  const fieldedPlayers: (SquadPlayer | null)[] = [];
  // Defensive: a starter id that isn't on the squad (e.g. a released player
  // whose slot wasn't repaired) must NEVER throw — the fielded lineup renders
  // on every top-bar render. Fall back to the squad sub, then an empty seat,
  // so a stale roster degrades gracefully instead of crashing the whole
  // /career layout (and corrupting the save on the next write).
  const fielded: MemberView[] = input.starterIds.map((starterId) => {
    const p = starterId && starterId !== unavailable ? byId.get(starterId) : undefined;
    if (p) {
      fieldedPlayers.push(p);
      return squadMemberView(p, input.gear.psychologist);
    }
    if (subPlayer && subPlayer.id !== unavailable && !fieldedPlayers.includes(subPlayer)) {
      usedSubId = subPlayer.id;
      fieldedPlayers.push(subPlayer);
      return squadMemberView(subPlayer, input.gear.psychologist);
    }
    emptySeats += 1;
    fieldedPlayers.push(null);
    return emptySeatMemberView();
  });

  const chem = careerChemistry(fieldedPlayers.filter((p): p is SquadPlayer => p !== null));

  const benchSub =
    subPlayer && !usedSubId && subPlayer.id !== unavailable
      ? {
          name: subPlayer.name,
          overall: subPlayer.overall,
          lineupId: `solo:${subPlayer.id}`,
          orgId: `solo-org:${subPlayer.id}`,
          country: subPlayer.country,
          region: subPlayer.region,
        }
      : undefined;

  const team = assembleTournamentTeam({
    id: "user",
    name: input.identity.orgName,
    isUser: true,
    region: input.identity.region,
    players: fielded,
    coach: input.coach
      ? {
          name: input.coach.name,
          overall: input.coach.overall,
          bonusType: input.coach.bonusType,
          bonusLevel: input.coach.bonusLevel,
          // Cosmetic ids only — coach chemistry contribution folds into the
          // earned career chemistry below, so keep it out of the id graph.
          lineupId: "coach-solo",
          orgId: "coach-solo",
        }
      : undefined,
    sub: benchSub,
    orgOverride: {
      name: input.identity.orgName,
      buffType: input.identity.buffType,
      buffLevel: FACILITY_BUFF_LEVEL[gearBuffLevels(input.gear)],
    },
    chemistryOverride: {
      raw: chem.raw,
      max: chem.max,
      percent: chem.percent,
      tier: chem.tier as TournamentTeam["chemistry"]["tier"],
      items: chem.items,
    },
    specialIds: [],
    difficulty: input.difficulty,
    difficultyShift: 0,
    ratingBonus:
      gearCompetitiveBonus(input.gear) +
      Math.min(input.bootcampSharp, CAREER_GEAR.tempRatingMax) +
      (input.moraleBonus ?? 0) + // rc9 LOCKER (R217): + 0 when absent, so the sum is unchanged bit for bit
      metaOf(input.fx, fielded),
    // rc.32 (BAL-02): the career's own match profile, never the Draft's DIFFICULTY.
    chemistryMaxBonus: careerMatchProfile(input.difficulty).chemistryMaxBonus,
    rollRange: wildRange(careerMatchProfile(input.difficulty).userRollRange, input.fx),
  });

  // R470: the user's side plays the club's game plan, as well as its players have learnt it.
  if (team.style) team.style = clubStyleOf(fieldedPlayers.filter((p): p is SquadPlayer => p !== null), input.identity);

  // Freeze the temporary share separately: briefing + bootcamp share one cap.
  team.rating.temporaryMod = Math.min(input.bootcampSharp, CAREER_GEAR.tempRatingMax);

  const fieldedIds = fieldedPlayers.filter((p): p is SquadPlayer => p !== null).map((p) => p.id);
  return { team, emptySeats, usedSubId, fieldedIds };
}

/**
 * RTW-01 (R49): the squad's BEST trio on userTeamFor's own scale — the same
 * team rating (chemistry, coach and gear included), every three-player
 * lineup of the squad rated with the others on the bench, the best kept. It
 * ignores who the user happens to field and the bootcamp edge (bootcampSharp
 * 0), so a lineup swap or an armed bootcamp cannot move what is frozen on it
 * (the local scene's anchor). RTW-05: a squad under three rates its empty seats at 0.
 */
export function bestTrioRatingFor(
  input: Omit<UserTeamInput, "starterIds" | "bootcampSharp" | "unavailablePlayerId">,
): number {
  const ids = input.squad.map((p) => p.id);
  const trios: string[][] = [];
  if (ids.length <= 3) trios.push(ids);
  else {
    for (let a = 0; a < ids.length; a++) {
      for (let b = a + 1; b < ids.length; b++) {
        for (let c = b + 1; c < ids.length; c++) trios.push([ids[a], ids[b], ids[c]]);
      }
    }
  }
  let best = -Infinity;
  for (const trio of trios) {
    const starterIds = [trio[0] ?? "", trio[1] ?? "", trio[2] ?? ""] as [string, string, string];
    const squad = input.squad.map((p) => ({
      ...p,
      role: starterIds.includes(p.id) ? ("starter" as const) : ("sub" as const),
    }));
    const rating = userTeamFor({ ...input, squad, starterIds, bootcampSharp: 0, unavailablePlayerId: null }).team
      .rating.total;
    best = Math.max(best, rating);
  }
  return best;
}

// ---------------------------------------------------------------------------
// AI org team assembly
// ---------------------------------------------------------------------------

export interface OrgTeamCtx {
  world: WorldState;
  seasonIndex: number;
  careerSeed: number;
  difficulty: CareerDifficulty;
}

/** Defensive-only replacement id when a roster id fails to resolve. */
function defensiveFillerN(orgRef: string, slot: number): number {
  return 1_000_000 + (deriveSeed(0, `fallback:${orgRef}`) % 100_000) * 3 + slot;
}

/**
 * Assemble one AI org's TournamentTeam. Real orgs keep their dataset orgId
 * (canonical org buffs apply); filler orgs ride a derived orgOverride. All members share
 * lineupId = orgRef (a standing roster saturates chemistry like real lineups).
 */
export function orgTeamFor(orgRef: string, ctx: OrgTeamCtx): TournamentTeam {
  const org = ctx.world.orgs[orgRef];
  if (!org) throw new Error(`orgTeamFor: unknown org ref "${orgRef}"`);
  const viewCtx = {
    careerSeed: ctx.careerSeed,
    seasonIndex: ctx.seasonIndex,
    world: ctx.world,
  };
  const isFiller = !orgById.has(orgRef);
  // v2.2 ENDLESS: a rival project's kit (the user's own toolbox); absent = as before.
  const kit = org.projectKit ? projectKitEffect(org.projectKit.items) : null;

  const memberViews: MemberView[] = org.playerIds.map((pid, slot) => {
    const view: CareerPlayerView =
      playerViewById(pid, viewCtx) ??
      // Defensive: a roster id that no longer resolves (retired under our
      // feet / bad save) is replaced by a deterministic filler view.
      fillerPlayerView(org.region, defensiveFillerN(orgRef, slot), viewCtx);
    return {
      name: view.name,
      overall: view.overall,
      stats: statsFromView(view, kit?.statBonus ?? undefined),
      lineupId: orgRef,
      orgId: orgRef,
      country: view.country,
      region: view.region,
    };
  });

  const fx = ctx.world.fx;
  const edge = sideEdge(fx, org, memberViews) + (fx?.ghost?.ref === orgRef && !isFiller ? fx.ghost.margin : 0);

  const coach =
    org.coachOverall !== undefined
      ? {
          name: "Coach",
          overall: org.coachOverall,
          bonusType: pickStat(
            derivedFloat(ctx.careerSeed, streams.gen("orgCoachBuff", orgRef)),
          ),
          bonusLevel:
            org.coachOverall >= COACH_BONUS_STRONG
              ? "++"
              : org.coachOverall >= COACH_BONUS_MID
                ? "+"
                : "~",
          lineupId: orgRef,
          orgId: orgRef,
        }
      : undefined;

  const input: AssembleInput = {
    id: orgRef,
    name: org.name,
    isUser: false,
    region: org.region,
    players: memberViews,
    coach,
    orgId: isFiller ? undefined : orgRef,
    orgOverride: isFiller
      ? {
          name: org.name,
          buffType: pickStat(
            derivedFloat(ctx.careerSeed, streams.gen("fillerOrgBuff", orgRef)),
          ),
          buffLevel: kit?.buffLevel ?? "~",
        }
      : undefined,
    specialIds: [],
    ...((kit && kit.ratingBonus) || edge ? { ratingBonus: (kit?.ratingBonus ?? 0) + edge } : {}),
    ...(kit?.buffLevel && !isFiller ? { orgBuffLevel: kit.buffLevel } : {}),
    ...(kit?.bench ? projectSubOf(org, viewCtx) : {}),
    difficulty: ctx.difficulty,
    // rc.32 (BAL-02): the career's own match profile, never the Draft's DIFFICULTY.
    difficultyShift: careerMatchProfile(ctx.difficulty).opponentRatingShift,
    chemistryMaxBonus: careerMatchProfile(ctx.difficulty).opponentChemistryMaxBonus,
    rollRange: wildRange(careerMatchProfile(ctx.difficulty).aiRollRange, fx),
  };
  const team = assembleTournamentTeam(input);
  // rc.32 (30/10, PROVISIONAL — CAREER_WORLD.fillerCapToBestReal): a filler
  // org never out-rates the region's best real lineup.
  if (!isFiller || !CAREER_WORLD.fillerCapToBestReal) return team;
  const best = bestRealOrgRating(org.region, ctx);
  // rc.33 (BAL-04): the cap sits CAREER_WORLD.fillerCapMargin above that lineup.
  // The champion of an earlier career is held over it instead: at least that good, always.
  const ghost = fx?.ghost?.ref === orgRef ? fx.ghost.margin : null;
  const cap = best === null ? null : best + (ghost ?? CAREER_WORLD.fillerCapMargin);
  if (cap === null || (ghost === null ? intrinsicRating(team) <= cap : Math.abs(intrinsicRating(team) - cap) < 0.05)) return team;
  // A flat cut lands on the cap; a second pass corrects the superteam
  // compression when the side sat above TEAM_RATING.superteamPivot.
  let bonus = cap - intrinsicRating(team) + (fx ? (input.ratingBonus ?? 0) : 0);
  let capped = assembleTournamentTeam({ ...input, ratingBonus: bonus });
  const left = intrinsicRating(capped) - cap;
  if (left > 0.05) {
    bonus -= left / TEAM_RATING.superteamSlope;
    capped = assembleTournamentTeam({ ...input, ratingBonus: bonus });
  }
  return capped;
}

/** v2.2 ENDLESS: a project's bench, its best reserve as the side's sub (the user's bench does the same). */
function projectSubOf(org: WorldOrgState, viewCtx: { careerSeed: number; seasonIndex: number; world: WorldState }): { sub?: { name: string; overall: number; lineupId: string; orgId: string; country?: string; region?: Region } } {
  const best = (org.reserveIds ?? [])
    .map((id) => playerViewById(id, viewCtx))
    .filter((v): v is CareerPlayerView => v !== null)
    .sort((a, b) => b.overall - a.overall || a.id.localeCompare(b.id))[0];
  return best ? { sub: { name: best.name, overall: best.overall, lineupId: org.ref, orgId: org.ref, country: best.country, region: best.region } } : {};
}

/**
 * rc.32 (30/10, PROVISIONAL): the intrinsic rating of the region's strongest
 * REAL org right now (null when the region has none yet) — the filler cap.
 * Memoized per world state and context (pure inputs, deterministic).
 */
const bestRealMemo = new WeakMap<WorldState, Map<string, number | null>>();
function bestRealOrgRating(region: Region, ctx: OrgTeamCtx): number | null {
  let memo = bestRealMemo.get(ctx.world);
  if (!memo) {
    memo = new Map();
    bestRealMemo.set(ctx.world, memo);
  }
  const key = `${region}|${ctx.seasonIndex}|${ctx.careerSeed}|${ctx.difficulty}`;
  const hit = memo.get(key);
  if (hit !== undefined) return hit;
  let best: number | null = null;
  for (const org of Object.values(ctx.world.orgs)) {
    if (org.region !== region || !orgById.has(org.ref)) continue;
    const r = intrinsicRating(orgTeamFor(org.ref, ctx));
    if (best === null || r > best) best = r;
  }
  memo.set(key, best);
  return best;
}

// ---------------------------------------------------------------------------
// Event fields
// ---------------------------------------------------------------------------

export interface FieldCtx {
  world: WorldState;
  competition: CompetitionState;
  userTeam: TournamentTeam | null;
  userRegion: Region;
  careerSeed: number;
  difficulty: CareerDifficulty;
  /** v2.0 (R30): the user's seeding prestige (reputation tier) for the direct-8 race. */
  userPrestige?: number;
  /**
   * v2.0 (R40 review): the user's seeding row for an AI-resolved event of the
   * user's region (no `userTeam`): a qualifier played while the user holds a
   * direct regional seat must seed the region exactly as Sunday's regional
   * will — the user takes one of the direct 8, so the 8th org plays Saturday
   * instead of missing both events. The user is never fielded from it.
   */
  userSeedRow?: { rating: number; prestige: number } | null;
  /** rc.37 F6: Worlds titles the user already holds (CAREER_TITLE_DEFENSE; absent = 0). */
  userWorldsTitles?: number;
  /** rc.39 F6 (R106): Worlds titles the user won in the last CAREER_DYNASTY.windowSeasons finished seasons. */
  userRecentWorldsTitles?: number;
  /** Club era: the user's org name, for the stand-in side that plays the user's club seat without the player. */
  userOrgName?: string;
}

/** Intrinsic (shift-stripped) rating — comparisons and field quality use this. */
function intrinsicRating(team: TournamentTeam): number {
  return team.rating.total - team.rating.difficultyShift;
}

function expectedFieldSize(def: CareerEventDef): number {
  // "swiss" and "swissOnly" (R40 qualifier) both field 16; cups field 8.
  return def.format === "single" ? SINGLE_ELIM_TEAMS : TOURNAMENT.swiss.teams;
}

/**
 * Build the field for one career event.
 *  - regional: that region's orgs ranked by splitPoints → prestige → rating;
 *    top 15 + the user when it's the user's home regional, else top 16.
 *  - major/worlds: the announced competition refs ("user" → the user team; a
 *    dangling "user" ref without a user team backfills best-by-seasonPoints).
 *  - t3: user + the 7 closest AI orgs by rating (±t3RatingBand preferred —
 *    taking the 7 closest implements the "closest regardless" fallback).
 *  - t2: user + the region's top 7 by seasonPoints.
 */
/**
 * v2.0 (R23) Community Cup field selection — ONE rule for the engine and the
 * lobby preview: the closest orgs by rating, at most t3MaxStrongerTeams of
 * them rated above the user; when the region has fewer weaker orgs than the
 * cup needs, the remaining seats go to the local amateur scene.
 */
export function t3FieldRefsFor(input: {
  region: Region;
  seasonIndex: number;
  userRating: number;
  orgRatings: { ref: string; rating: number }[];
  seats: number;
}): string[] {
  const byDiff = [...input.orgRatings]
    .map((o) => ({ ref: o.ref, diff: Math.abs(o.rating - input.userRating), stronger: o.rating > input.userRating }))
    .sort((a, b) => a.diff - b.diff || a.ref.localeCompare(b.ref));
  const picked: string[] = [];
  let strongerTaken = 0;
  for (const c of byDiff) {
    if (picked.length >= input.seats) break;
    if (c.stronger) {
      if (strongerTaken >= CAREER_UNOFFICIAL.t3MaxStrongerTeams) continue;
      strongerTaken += 1;
    }
    picked.push(c.ref);
  }
  for (const ref of localSceneRefs(input.region, input.seasonIndex)) {
    if (picked.length >= input.seats) break;
    picked.push(ref);
  }
  return picked;
}

/**
 * rc.29 (CAR-06): a region's orgs ranked for a points-seeded field (split
 * points → prestige → intrinsic team rating → ref) — the order fieldForEvent
 * seeds an Invitational or a regional without Saturday's qualified list by,
 * shared with the event lobby (it used the orgs' STORED ratings for the
 * tie-break, which can lag the rosters, and listed another team).
 */
export function orgsByPointsFor(input: {
  world: WorldState;
  region: Region;
  points: Record<string, number>;
  seasonIndex: number;
  careerSeed: number;
  difficulty: CareerDifficulty;
  /** fieldForEvent passes its team cache; the lobby builds the teams here. */
  teamFor?: (ref: string) => TournamentTeam;
}): string[] {
  const cache = new Map<string, number>();
  const ratingOf = (ref: string): number => {
    let r = cache.get(ref);
    if (r === undefined) {
      r = intrinsicRating(
        input.teamFor?.(ref) ??
          orgTeamFor(ref, {
            world: input.world,
            seasonIndex: input.seasonIndex,
            careerSeed: input.careerSeed,
            difficulty: input.difficulty,
          }),
      );
      cache.set(ref, r);
    }
    return r;
  };
  const pts = input.points;
  return Object.values(input.world.orgs)
    .filter((o) => o.region === input.region)
    .sort(
      (a, b) =>
        (pts[b.ref] ?? 0) - (pts[a.ref] ?? 0) ||
        b.prestige - a.prestige ||
        ratingOf(b.ref) - ratingOf(a.ref) ||
        a.ref.localeCompare(b.ref),
    )
    .map((o) => o.ref);
}

/**
 * rc.29 (CAR-06): the Community Cup's opponents — the ONE selection
 * fieldForEvent fields and the event lobby lists. The lobby used to rank by
 * the orgs' STORED ratings against the preview rating while the engine ranked
 * intrinsic team ratings against the fielded user team, so "The field" could
 * list a team that did not play and miss one that did. `userRating` is the
 * fielded user team's rating.total (careerFlow.userTeamForEvent).
 */
export function t3CupRefsFor(input: {
  world: WorldState;
  region: Region;
  seasonIndex: number;
  careerSeed: number;
  difficulty: CareerDifficulty;
  userRating: number;
  /** fieldForEvent passes its team cache; the lobby builds the teams here. */
  teamFor?: (ref: string) => TournamentTeam;
}): string[] {
  const teamFor =
    input.teamFor ??
    ((ref: string) =>
      orgTeamFor(ref, {
        world: input.world,
        seasonIndex: input.seasonIndex,
        careerSeed: input.careerSeed,
        difficulty: input.difficulty,
      }));
  const orgs = Object.values(input.world.orgs)
    .filter((o) => o.region === input.region)
    .sort((a, b) => a.ref.localeCompare(b.ref));
  return t3FieldRefsFor({
    region: input.region,
    seasonIndex: input.seasonIndex,
    userRating: input.userRating,
    orgRatings: orgs.map((o) => ({ ref: o.ref, rating: intrinsicRating(teamFor(o.ref)) })),
    seats: SINGLE_ELIM_TEAMS - 1,
  });
}

/**
 * RTW-01 (R49): the median of a region's STORED org ratings — the snapshot
 * computeStars writes at creation and at each rollover, so it holds still for
 * the whole season (the market moves players, never the snapshot).
 */
export function regionMedianRating(world: WorldState, region: Region): number {
  const ratings = Object.values(world.orgs)
    .filter((o) => o.region === region)
    .map((o) => o.rating ?? 70 + o.prestige * 6)
    .sort((a, b) => a - b);
  return ratings.length ? ratings[Math.floor(ratings.length / 2)] : 72;
}

/**
 * RTW-01 (R49): the local scene's anchor for a region this season — ONE
 * number per region-season, whichever event asks. The user's region reads the
 * rating frozen on the season's first regional Monday
 * (`competition.localAnchor`: "rated around the user", Gate-1 question 6);
 * every other region reads its stored median. `liveUserRating` (the user's
 * fielded rating) is passed only by the user's own regional-week events and
 * cups: it answers for the user's region until the freeze (the season's
 * W1–3 cups, and a pre-rc.31 save's first week) — the shipped R23 behaviour.
 */
export function localSceneSeasonRating(liveRating: number, origin: { rating: number; seasonIndex: number }, seasonIndex: number): number {
  const growth = CAREER_UNOFFICIAL.localSceneGrowthPerSeason;
  return growth === null ? liveRating : Math.min(liveRating, origin.rating + Math.max(0, seasonIndex - origin.seasonIndex) * growth);
}

export function localAnchorFor(
  region: Region,
  input: { world: WorldState; competition: CompetitionState; liveUserRating?: number | null },
): number {
  const anchor = localAnchorUncapped(region, input);
  // v2.1 M1 (R139): the local scene stays local — under its region's median (set per season; absent off the flag).
  const cap = input.competition.localCap?.[region];
  return cap === undefined ? anchor : Math.min(anchor, cap);
}

function localAnchorUncapped(
  region: Region,
  input: { world: WorldState; competition: CompetitionState; liveUserRating?: number | null },
): number {
  const frozen = input.competition.localAnchor;
  if (frozen && frozen.region === region) return frozen.rating;
  if (input.liveUserRating !== undefined && input.liveUserRating !== null) return input.liveUserRating;
  return regionMedianRating(input.world, region);
}

/**
 * R49: the anchor of `region`'s local sides in event `def`. A Major or Worlds
 * — and any event the user does not play (`userTeamRating` null) — never
 * reads the user's current squad; the user's own qualifier, regional or cup
 * passes it as the pre-freeze fallback (`localAnchorFor`).
 */
export function localAnchorForEvent(
  def: Pick<CareerEventDef, "tier">,
  region: Region,
  ctx: { world: WorldState; competition: CompetitionState; userRegion: Region; userTeamRating: number | null },
): number {
  const live = def.tier !== "major" && def.tier !== "worlds" && region === ctx.userRegion ? ctx.userTeamRating : null;
  return localAnchorFor(region, { world: ctx.world, competition: ctx.competition, liveUserRating: live });
}

/** R49: a local side's intrinsic rating target — its region's anchor + its hashed offset. */
export function localTeamTarget(ref: string, anchor: number, careerSeed: number): number {
  return clamp(anchor + localTeamOffset(ref, careerSeed), 55, 96);
}

/**
 * R49: the region's local sides on its split table, as direct-8 seeding rows
 * — stored fields only (the frozen or median anchor), like the orgs' stored
 * ratings, so the hub, the lobby and the engine seed them identically.
 */
export function localSeedRowsFor(input: {
  world: WorldState;
  competition: CompetitionState;
  region: Region;
  careerSeed: number;
}): { ref: string; rating: number }[] {
  const table = input.competition.splitPoints[input.region] ?? {};
  const refs = Object.keys(table)
    .filter((ref) => localRegionOf(ref) === input.region)
    .sort();
  if (refs.length === 0) return [];
  const anchor = localAnchorFor(input.region, { world: input.world, competition: input.competition });
  return refs.map((ref) => ({ ref, rating: localTeamTarget(ref, anchor, input.careerSeed) }));
}

/**
 * A local amateur side: three generated gamertags whose overalls are fitted
 * (two passes) so the assembled intrinsic rating lands on
 * `localTeamTarget(ref, anchor)`. R49: its region comes from the ref (a SAM
 * side is a SAM side in a cross-region Major too) and `anchor` from
 * `localAnchorFor`, so the same side is the same team wherever it plays.
 * Never persisted; same inputs → same team.
 */
export function localTeamFor(
  ref: string,
  ctx: { careerSeed: number; seasonIndex: number; difficulty: CareerDifficulty; anchor: number; region?: Region; nameBankVersion?: number },
): TournamentTeam {
  const region = localRegionOf(ref) ?? ctx.region ?? REGIONS[0];
  const name = localTeamName(ref, ctx.careerSeed, ctx.nameBankVersion);
  const target = localTeamTarget(ref, ctx.anchor, ctx.careerSeed);
  const names = localPlayerNames(ref, ctx.careerSeed, ctx.nameBankVersion);
  const assemble = (shift: number): TournamentTeam => {
    const players: MemberView[] = names.map((n, i) => {
      const id = `${ref}:${i}`;
      const archetype = deriveArchetype(id, ctx.careerSeed);
      const jitter = Math.round((derivedFloat(ctx.careerSeed, streams.gen("localJit", id)) - 0.5) * 2);
      const overall = clamp(Math.round(target + shift + jitter), 50, 99);
      return {
        name: n,
        overall,
        stats: statsFromView({ overall, attrOffsets: deriveAttrOffsets(id, ctx.careerSeed, archetype) }),
        lineupId: ref,
        orgId: ref,
        region,
      };
    });
    return assembleTournamentTeam({
      id: ref,
      name,
      isUser: false,
      region,
      players,
      orgOverride: {
        name,
        buffType: pickStat(derivedFloat(ctx.careerSeed, streams.gen("localBuff", ref))),
        buffLevel: "~",
      },
      specialIds: [],
      difficulty: ctx.difficulty,
      // rc.32 (BAL-02): the career's own match profile, never the Draft's DIFFICULTY.
      difficultyShift: careerMatchProfile(ctx.difficulty).opponentRatingShift,
      chemistryMaxBonus: careerMatchProfile(ctx.difficulty).opponentChemistryMaxBonus,
      rollRange: careerMatchProfile(ctx.difficulty).aiRollRange,
    });
  };
  const first = assemble(0);
  const delta = target - intrinsicRating(first);
  return Math.abs(delta) < 0.5 ? first : assemble(Math.round(delta));
}

/**
 * v2.0 (R30): the split's regional seeding for a region — the direct top 8
 * and everyone else — from STORED fields only (split points → prestige →
 * stored rating → ref), so the hub, the calendar, the lobby and the engine
 * all agree without building a single team. The user (when given) competes
 * for a direct slot like any org, with reputation tier as prestige.
 * RTW-01 (R49): local sides holding split points (`localSeedRowsFor`) are
 * teams of the region too — prestige 0, their season rating — so a local
 * side can earn a direct seat; the regional then fields it on Sunday and the
 * qualifier skips it.
 */
export function regionalSeedingFor(input: {
  orgs: WorldOrgState[];
  splitPoints: Record<string, number>;
  user: { rating: number; prestige: number } | null;
  locals?: { ref: string; rating: number }[];
}): { direct: string[]; rest: string[] } {
  const rows = input.orgs.map((o) => ({
    ref: o.ref,
    points: input.splitPoints[o.ref] ?? 0,
    prestige: o.prestige as number,
    rating: o.rating ?? 70 + o.prestige * 6,
  }));
  for (const local of input.locals ?? []) {
    rows.push({ ref: local.ref, points: input.splitPoints[local.ref] ?? 0, prestige: 0, rating: local.rating });
  }
  if (input.user) {
    rows.push({
      ref: "user",
      points: input.splitPoints.user ?? 0,
      prestige: input.user.prestige,
      rating: input.user.rating,
    });
  }
  rows.sort(
    (a, b) =>
      b.points - a.points || b.prestige - a.prestige || b.rating - a.rating || a.ref.localeCompare(b.ref),
  );
  const direct = rows.slice(0, CAREER_QUALIFIER.directSlots).map((r) => r.ref);
  const rest = rows.slice(CAREER_QUALIFIER.directSlots).map((r) => r.ref);
  return { direct, rest };
}

/**
 * v2.0 (R30): the refs of a qualifier field (R40: Saturday) — the non-direct orgs
 * (and the user when not direct) plus local amateur sides up to 16.
 * RTW-01 (R49): local sides with split points are seeded in `rest` like any
 * team; the pool's other sides fill the empty seats (a side in the direct 8
 * or already seeded never twice). When the pool overflows, the lowest-seeded
 * LOCAL sides make room, so every org of the region keeps a Saturday seat or
 * a direct one (never out of both — the R40 "missing 8th org" rule).
 */
export function qualifierFieldRefsFor(input: {
  region: Region;
  seasonIndex: number;
  seeding: { direct: string[]; rest: string[] };
  seats: number;
}): string[] {
  const refs = [...input.seeding.rest];
  for (let i = refs.length - 1; i >= 0 && refs.length > input.seats; i--) {
    if (isLocalRef(refs[i])) refs.splice(i, 1);
  }
  if (refs.length > input.seats) refs.length = input.seats; // defensive: 16 orgs never overflow alone
  const seeded = new Set([...input.seeding.direct, ...input.seeding.rest]);
  for (const ref of localSceneRefs(input.region, input.seasonIndex)) {
    if (refs.length >= input.seats) break;
    if (!seeded.has(ref)) refs.push(ref);
  }
  // v2.0 (P1): a region that lost orgs to another region (C1-2b: FURIA and Elevate leave SAM in
  // 2022-23) has fewer than 16 teams even with the whole pool — the field came out 14 and
  // fieldForEvent threw on every career's first qualifier of that season. Local sides past the
  // pool take the empty seats; a region with 16 orgs never reaches this.
  if (refs.length < input.seats) {
    for (const ref of localOverflowRefs(input.region, input.seasonIndex, input.seats)) {
      if (refs.length >= input.seats) break;
      if (!seeded.has(ref) && !refs.includes(ref)) refs.push(ref);
    }
  }
  return refs;
}

/**
 * R40: the user's own qualifier / regional always fields the user — the
 * week's commit is the authority. If today's seeding drifted the user out of
 * the list (a signing or the Mon-Fri training lifted them into the direct 8),
 * the lowest seat makes room.
 */
export function withUserSeat(refs: string[], seats: number): string[] {
  if (refs.includes("user")) return refs;
  return [...(refs.length >= seats ? refs.slice(0, seats - 1) : refs), "user"];
}

/** The inputs of a seeded official field (a Saturday qualifier, a Sunday regional). */
interface SeededFieldInput {
  world: WorldState;
  competition: CompetitionState;
  region: Region;
  /** The event's season and week — the key of the committed `competition.weekSeeding`. */
  seasonIndex: number;
  week: number;
  /**
   * The user's row in the region's direct-8 race, or null (another region) —
   * read only when the week has no committed seeding (a save from before
   * rc.30 that the load repair could not date). fieldForEvent: the fielded
   * team's rating.total with the reputation tier as prestige; an AI
   * resolution: its seeding row.
   */
  userSeed: { rating: number; prestige: number } | null;
  /** The user plays this event: they always take a seat (withUserSeat). */
  fieldsUser: boolean;
  /** R49: the career seed — the local sides' seeding ratings (`localSeedRowsFor`). */
  careerSeed: number;
}

/**
 * rc.30 (direct-8): the region's committed seeding for a week
 * (`competition.weekSeeding`, decided on its Monday), or null.
 */
export function committedSeedingFor(
  competition: CompetitionState,
  at: { region: Region; seasonIndex: number; week: number },
): { direct: string[]; rest: string[] } | null {
  const s = competition.weekSeeding;
  if (!s || s.region !== at.region || s.seasonIndex !== at.seasonIndex || s.week !== at.week) return null;
  return { direct: s.direct, rest: s.rest };
}

function seedingOfField(input: SeededFieldInput): { direct: string[]; rest: string[] } {
  // rc.30 (direct-8): the week's Monday decision is the authority — the
  // user's rating is never re-read on Saturday or Sunday.
  const committed = committedSeedingFor(input.competition, input);
  if (committed) return committed;
  return regionalSeedingFor({
    orgs: Object.values(input.world.orgs)
      .filter((o) => o.region === input.region)
      .sort((a, b) => a.ref.localeCompare(b.ref)),
    splitPoints: input.competition.splitPoints[input.region] ?? {},
    user: input.userSeed,
    locals: localSeedRowsFor(input),
  });
}

/**
 * rc.29 review (CAREER-UX-R1): the refs a Saturday qualifier fields ("user" =
 * the user's team) — the ONE selection fieldForEvent builds and the event
 * lobby lists. The lobby seeded the user with the starters' plain average
 * (careerFlow.userSeedingFor, the Monday commit's read) while the engine
 * seeds with the fielded team's rating, so near the direct-8 line the lobby
 * listed a local side in place of the org the engine dropped into Saturday.
 * rc.30 (direct-8): both now read the week's committed seeding.
 */
export function directEventRefsFor(input: SeededFieldInput): string[] {
  return seedingOfField(input).direct;
}

export function qualifierEventRefsFor(input: SeededFieldInput): string[] {
  const seeding = seedingOfField(input);
  const refs = qualifierFieldRefsFor({
    region: input.region,
    seasonIndex: input.seasonIndex,
    // A seeding row without a team (AI resolution) never takes a seat.
    seeding: input.fieldsUser ? seeding : { ...seeding, rest: seeding.rest.filter((r) => r !== "user") },
    seats: TOURNAMENT.swiss.teams,
  });
  return input.fieldsUser ? withUserSeat(refs, TOURNAMENT.swiss.teams) : refs;
}

/**
 * rc.29 review (CAREER-UX-R1): the refs a Sunday regional with Saturday's
 * qualified list fields — the week's direct top 8 (rc.30: Monday's committed
 * seeding, the user's row as in qualifierEventRefsFor) + the qualified
 * eight, backfilled with the next-best non-direct orgs when a qualified ref
 * no longer resolves. Shared by fieldForEvent and the event lobby.
 */
export function regionalEventRefsFor(input: SeededFieldInput & { qualified: string[] }): string[] {
  const seats = TOURNAMENT.swiss.teams;
  const seeding = seedingOfField(input);
  // fieldForEvent's teamForRef: "user" needs the fielded team; an org must still exist.
  const resolves = (ref: string): boolean =>
    ref === "user" ? input.fieldsUser : isLocalRef(ref) || Boolean(input.world.orgs[ref]);
  const listed = [...seeding.direct, ...input.qualified.filter((r) => !seeding.direct.includes(r))];
  const refs = listed.filter(resolves);
  for (const ref of seeding.rest) {
    if (refs.length >= seats) break;
    if (listed.includes(ref)) continue;
    if (resolves(ref)) refs.push(ref);
  }
  // v2.0 (P1): a region short of orgs (C1-2b) — local sides take the seats nobody else can.
  if (refs.length < seats) {
    for (const ref of [...localSceneRefs(input.region, input.seasonIndex), ...localOverflowRefs(input.region, input.seasonIndex, seats)]) {
      if (refs.length >= seats) break;
      if (!refs.includes(ref)) refs.push(ref);
    }
  }
  return input.fieldsUser ? withUserSeat(refs, seats) : refs;
}

export function fieldForEvent(
  def: CareerEventDef,
  ctx: FieldCtx,
): { field: TournamentTeam[]; fieldQuality: number } {
  const teamCache = new Map<string, TournamentTeam>();
  const teamFor = (ref: string): TournamentTeam => {
    let team = teamCache.get(ref);
    if (!team) {
      team = orgTeamFor(ref, {
        world: ctx.world,
        seasonIndex: def.seasonIndex,
        careerSeed: ctx.careerSeed,
        difficulty: ctx.difficulty,
      });
      teamCache.set(ref, team);
    }
    return team;
  };
  // rc.29 (CAR-06): points-seeded fields share the lobby's ranking helper.
  const rankedByPoints = (region: Region, points: Record<string, number>): string[] =>
    orgsByPointsFor({
      world: ctx.world,
      region,
      points,
      seasonIndex: def.seasonIndex,
      careerSeed: ctx.careerSeed,
      difficulty: ctx.difficulty,
      teamFor,
    });
  let field: TournamentTeam[];

  // RTW-01 (R49): a local side is the same team wherever it plays — its home
  // region from the ref, the region-season anchor (`localAnchorForEvent`:
  // never the user's current squad in a Major/Worlds or an event the user is
  // not in).
  const localTeam = (ref: string): TournamentTeam => {
    const region = localRegionOf(ref) ?? def.region ?? ctx.userRegion;
    return localTeamFor(ref, {
      careerSeed: ctx.careerSeed,
      nameBankVersion: ctx.world.nameBankVersion,
      seasonIndex: def.seasonIndex,
      difficulty: ctx.difficulty,
      anchor: localAnchorForEvent(def, region, {
        world: ctx.world,
        competition: ctx.competition,
        userRegion: ctx.userRegion,
        userTeamRating: ctx.userTeam ? ctx.userTeam.rating.total : null,
      }),
      region,
    });
  };
  // v2.0 (R30): a ref from the seeding/qualifier lists → a team (user, org, local).
  const teamForRef = (ref: string): TournamentTeam | null => {
    if (ref === "user") return ctx.userTeam;
    if (isLocalRef(ref)) return localTeam(ref);
    return ctx.world.orgs[ref] ? teamFor(ref) : null;
  };
  const userSeed = (region: Region) =>
    region !== ctx.userRegion
      ? null
      : ctx.userTeam
        ? { rating: ctx.userTeam.rating.total, prestige: ctx.userPrestige ?? 0 }
        : (ctx.userSeedRow ?? null);

  let clubRefs: string[] | null = null;
  if (def.club) {
    // Club era (R268): the season's club state names the field, in slot order. A seat
    // whose org is gone takes a local side; the user's seat without a fielded team (a
    // short squad resolving the event without the player) is played by stand-ins: a
    // local side under the user's ref, so the table and the result stay the user's.
    clubRefs = clubFieldRefsFor(def, ctx.competition.club);
    if (!clubRefs) throw new Error(`fieldForEvent: club field not drawn (${def.id})`);
    const region = def.region ?? ctx.userRegion;
    let spare = 0;
    const spareLocal = (): TournamentTeam => {
      const pool = localOverflowRefs(region, def.seasonIndex, 96 + spare + 1);
      return localTeam(pool[96 + spare++]);
    };
    field = clubRefs.map((ref) => {
      if (ref === "user") {
        if (ctx.userTeam) return ctx.userTeam;
        const stand = spareLocal();
        return { ...stand, id: "user", name: ctx.userOrgName ?? stand.name };
      }
      return teamForRef(ref) ?? spareLocal();
    });
  } else if (def.tier === "qualifier") {
    const region = def.region ?? ctx.userRegion;
    // The user's qualifier must field the user; AI qualifiers never do. R40:
    // the week's commit is the authority — if today's seeding drifted since
    // Monday (a signing or the Mon-Fri training lifted the user into the
    // direct 8), the committed user still plays; the lowest seat makes room.
    // rc.29 review (R1): the selection the event lobby lists too.
    const refs = qualifierEventRefsFor({
      world: ctx.world,
      competition: ctx.competition,
      region,
      seasonIndex: def.seasonIndex,
      week: def.week,
      userSeed: userSeed(region),
      fieldsUser: Boolean(ctx.userTeam) && region === ctx.userRegion,
      careerSeed: ctx.careerSeed,
    });
    field = refs.map((ref) => teamForRef(ref)).filter((t): t is TournamentTeam => t !== null);
  } else if (def.tier === "regional") {
    const region = def.region ?? ctx.userRegion;
    const qualified = ctx.competition.qualifiedRefs?.[region];
    if (qualified && qualified.eventId === def.id) {
      // v2.0 (R30): direct top 8 + the qualifier's 8 (R40: Saturday → Sunday).
      // R40: the user's own regional always fields the user — committed as
      // direct on Monday (or qualified on Saturday) even if today's seeding
      // drifted; the lowest qualified seat makes room. rc.29 review (R1): the
      // selection the event lobby lists too.
      const refs = regionalEventRefsFor({
        world: ctx.world,
        competition: ctx.competition,
        region,
        seasonIndex: def.seasonIndex,
        week: def.week,
        qualified: qualified.refs,
        userSeed: userSeed(region),
        fieldsUser: Boolean(ctx.userTeam) && region === ctx.userRegion,
        careerSeed: ctx.careerSeed,
      });
      field = refs.map((ref) => teamForRef(ref)).filter((t): t is TournamentTeam => t !== null);
    } else {
      const ranked = rankedByPoints(region, ctx.competition.splitPoints[region] ?? {});
      const includeUser = Boolean(ctx.userTeam) && region === ctx.userRegion;
      const take = includeUser ? TOURNAMENT.swiss.teams - 1 : TOURNAMENT.swiss.teams;
      field = ranked.slice(0, take).map((ref) => teamFor(ref));
      // v2.0 (P1): a region short of orgs (C1-2b) — local sides take the empty seats, as in its qualifier.
      if (field.length < take) {
        for (const ref of [...localSceneRefs(region, def.seasonIndex), ...localOverflowRefs(region, def.seasonIndex, take)]) {
          if (field.length >= take) break;
          field.push(localTeam(ref));
        }
      }
      if (includeUser) field.push(ctx.userTeam!);
    }
  } else if (def.tier === "major" || def.tier === "worlds") {
    const refs =
      def.tier === "major"
        ? ctx.competition.majorFieldRefs
        : ctx.competition.worldsFieldRefs;
    if (!refs) throw new Error(`fieldForEvent: ${def.tier} field not announced (${def.id})`);
    field = [];
    let missing = 0;
    for (const ref of refs) {
      if (ref === "user") {
        if (ctx.userTeam) field.push(ctx.userTeam);
        else missing += 1; // defensive: qualified slot with no user team
      } else {
        // RTW-01 (R49): a local side that earned the slot plays it.
        field.push(isLocalRef(ref) ? localTeam(ref) : teamFor(ref));
      }
    }
    if (missing > 0) {
      // Backfill the dangling slot(s) with the best not-included orgs by
      // season points (their own region's table) → prestige → rating.
      const included = new Set(refs);
      const backfill = Object.values(ctx.world.orgs)
        .filter((o) => !included.has(o.ref))
        .sort((a, b) => {
          const pa = ctx.competition.seasonPoints[a.region]?.[a.ref] ?? 0;
          const pb = ctx.competition.seasonPoints[b.region]?.[b.ref] ?? 0;
          return (
            pb - pa ||
            b.prestige - a.prestige ||
            intrinsicRating(teamFor(b.ref)) - intrinsicRating(teamFor(a.ref)) ||
            a.ref.localeCompare(b.ref)
          );
        })
        .slice(0, missing);
      for (const o of backfill) field.push(teamFor(o.ref));
    }
  } else {
    // Unofficials always field the user team.
    if (!ctx.userTeam) {
      throw new Error(`fieldForEvent: ${def.tier} event "${def.id}" requires the user team`);
    }
    const region = def.region ?? ctx.userRegion;
    if (def.tier === "t3") {
      // v2.0 (R23): the local scene around the user — rc.29: t3CupRefsFor, the
      // selection the lobby lists too. R49: its local sides at their season
      // rating (the user's live rating only until the season's anchor freezes).
      const refs = t3CupRefsFor({
        world: ctx.world,
        region,
        seasonIndex: def.seasonIndex,
        careerSeed: ctx.careerSeed,
        difficulty: ctx.difficulty,
        userRating: ctx.userTeam.rating.total,
        teamFor,
      });
      field = [ctx.userTeam, ...refs.map((ref) => (isLocalRef(ref) ? localTeam(ref) : teamFor(ref)))];
    } else {
      // v2.2 ENDLESS: the Legends field, or the Invitational's drawn guests (lobbyField reads the same helper).
      field = [ctx.userTeam, ...invitationalRefsFor(def, ctx.careerSeed, rankedByPoints(region, ctx.competition.seasonPoints[region] ?? {}), SINGLE_ELIM_TEAMS - 1, (r) => rankedByPoints(r, ctx.competition.seasonPoints[r] ?? {}), region).map((ref) => (isLegendRef(ref) ? legendTeamFor(ref.slice(LEGEND_REF_PREFIX.length), ctx.difficulty) : teamFor(ref)))];
    }
  }

  if (def.teamSize && def.tier === "t3") {
    field = field.map((team) => {
      if (team.isUser) return team;
      const org = ctx.world.orgs[team.id];
      const members: MemberView[] = org
        ? org.playerIds.map(id => playerViewById(id, { world: ctx.world, careerSeed: ctx.careerSeed, seasonIndex: def.seasonIndex }))
            .filter((p): p is CareerPlayerView => p !== null)
            .map(p => ({ name: p.name, overall: p.overall, stats: statsFromView(p), lineupId: team.id, orgId: team.id, region: p.region, country: p.country }))
        : team.playerNames.map(name => ({ name, overall: team.rating.avgPlayerOverall, stats: { ...team.stats }, lineupId: team.id, orgId: team.id, region: team.region }));
      const picked = createRng(deriveSeed(ctx.careerSeed, streams.gen("communityLineup", `${def.id}:${team.id}`))).shuffle(members).slice(0, def.teamSize);
      return communityTeamFor(team, picked, ctx.difficulty);
    });
  }
  const want = clubRefs ? clubRefs.length : expectedFieldSize(def);
  if (field.length !== want) {
    throw new Error(
      `fieldForEvent: "${def.id}" needs ${want} teams, built ${field.length}`,
    );
  }
  // rc.37 F6 (lever, off by default): the regional scene's strength by region,
  // regional-level events only. Carried in difficultyShift like the
  // difficulty's own shift, so field quality (intrinsic rating) is unchanged.
  const sceneShift =
    (CAREER_REGION_FIELD.tiers.includes(def.tier)
      ? (CAREER_REGION_FIELD.shift[def.region ?? ctx.userRegion] ?? 0) *
        (CAREER_REGION_FIELD.shiftScaleByDifficulty[ctx.difficulty] ?? 1) +
        // v2.1 M3 (R143): the early regional ramp (EU, NA), fading out by season.
        // v2.2 ORGMODE-2027: a new career's ramp, so counted from the world's start era.
        earlyRegionShift(def.region ?? ctx.userRegion, ctx.difficulty, def.seasonIndex - (ctx.world.eraStart ?? 0))
      : 0) +
    // rc.39 F6 (R102): the top tiers' own shift (the counterpart of chemistry by time together).
    (CAREER_REGION_FIELD.tierShift[def.tier] ?? 0) +
    // rc.37 F6 (lever, off by default): the title defence at the user's Worlds.
    (def.tier === "worlds" && ctx.userTeam && field.includes(ctx.userTeam)
      ? CAREER_TITLE_DEFENSE.worldsShiftPerTitle *
        Math.min(ctx.userWorldsTitles ?? 0, CAREER_TITLE_DEFENSE.maxTitles)
      : 0);
  if (sceneShift !== 0) {
    field = field.map((team) =>
      team.isUser
        ? team
        : {
            ...team,
            rating: {
              ...team.rating,
              total: team.rating.total + sceneShift,
              difficultyShift: team.rating.difficultyShift + sceneShift,
            },
          },
    );
  }

  // v2.1 Etapa 1 close (R146): the early Worlds spread, per AI side by its own region.
  if (def.tier === "worlds") {
    field = field.map((team) => {
      const shift = team.isUser ? 0 : worldsRegionShift(team.region, def.seasonIndex);
      return shift === 0
        ? team
        : {
            ...team,
            rating: {
              ...team.rating,
              total: team.rating.total + shift,
              difficultyShift: team.rating.difficultyShift + shift,
            },
          };
    });
  }

  // rc.39 F6 (R106, lever — off at shiftPerTitle 0): the strongest AI sides of the user's Major /
  // Worlds rise against a dynasty; everyone else, and every other event, is untouched.
  const dynastyShift =
    CAREER_DYNASTY.shiftPerTitle > 0 && CAREER_DYNASTY.tiers.includes(def.tier) && ctx.userTeam && field.includes(ctx.userTeam)
      ? Math.min(CAREER_DYNASTY.maxShift, CAREER_DYNASTY.shiftPerTitle * (ctx.userRecentWorldsTitles ?? 0))
      : 0;
  if (dynastyShift > 0) {
    const rivals = new Set(
      field
        .filter((t) => !t.isUser)
        .sort((a, b) => intrinsicRating(b) - intrinsicRating(a) || a.id.localeCompare(b.id))
        .slice(0, CAREER_DYNASTY.rivals)
        .map((t) => t.id),
    );
    field = field.map((team) =>
      rivals.has(team.id)
        ? {
            ...team,
            rating: {
              ...team.rating,
              total: team.rating.total + dynastyShift,
              difficultyShift: team.rating.difficultyShift + dynastyShift,
            },
          }
        : team,
    );
  }

  const fieldQuality = fieldQualityFor(
    field.map((t) => (t.isUser ? t.rating.total : intrinsicRating(t))),
  );
  return { field, fieldQuality };
}

/**
 * Headless AI-only event (spectator weeks / other regions): builds the field
 * WITHOUT the user and runs it to completion on the event's own seed stream
 * ("evt:" + def.id — def.id IS the stream suffix, stable forever).
 */
export function simulateAiEvent(
  def: CareerEventDef,
  ctx: {
    world: WorldState;
    competition: CompetitionState;
    careerSeed: number;
    difficulty: CareerDifficulty;
    /** R40 review: the user's seeding row when the user holds a seat in this region (FieldCtx.userSeedRow). */
    userSeedRow?: { rating: number; prestige: number } | null;
  },
): TournamentState {
  const { field } = fieldForEvent(def, {
    world: ctx.world,
    competition: ctx.competition,
    userTeam: null,
    userRegion: def.region ?? REGIONS[0], // only the seeding row reads it
    careerSeed: ctx.careerSeed,
    difficulty: ctx.difficulty,
    userSeedRow: ctx.userSeedRow ?? null,
  });
  const rng: Rng = createRng(deriveSeed(ctx.careerSeed, `evt:${def.id}`));
  const state = initFieldTournament(field, def.format, rng, def.layout);
  return fastForward(state, ctx.difficulty, rng);
}

// ---------------------------------------------------------------------------
// Season-boundary world pass
// ---------------------------------------------------------------------------

function growthMultFor(age: number): number {
  const g = CAREER_AGE.growthMult;
  if (age <= 16) return g.u16;
  if (age <= 18) return g.a17_18;
  if (age <= 20) return g.a19_20;
  if (age <= 22) return g.a21_22;
  if (age <= 24) return g.a23_24;
  return g.a25plus;
}

function declineFor(age: number, rate: DeclineRate): number {
  if (age < 22) return 0;
  const d = CAREER_AGE.declineByAge;
  const base = age === 22 ? d.a22 : age <= 24 ? d.a23_24 : age <= 26 ? d.a25_26 : d.a27plus;
  return base * CAREER_AGE.declineRateMult[rate];
}

/** Next unused numeric "fic:{region}:{n}" id across the whole world state. */
export function nextFillerId(region: Region, world: WorldState): string {
  const prefix = `fic:${region}:`;
  let max = -1;
  const scan = (id: string) => {
    if (!id.startsWith(prefix)) return;
    const n = Number(id.slice(prefix.length));
    if (Number.isInteger(n) && n > max) max = n;
  };
  for (const org of Object.values(world.orgs)) {
    org.playerIds.forEach(scan);
    org.reserveIds?.forEach(scan);
  }
  world.freeAgentIds.forEach(scan);
  world.retiredIds.forEach(scan);
  return `${prefix}${max + 1}`;
}

/**
 * The rollover world pass into `toSeasonIndex` (stream world:{i}:rollover):
 *  1. Retirement rolls for every world player (org rosters in sorted-ref
 *     order, then FAs in pool order; user squad skipped). Anchor protection:
 *     a real player can only retire once his LAST dataset card's season order
 *     is < the new season's order (R48: he plays his final real season). The
 *     roll is DEV-02's `retirementChanceFor` on the season just played: the
 *     24–29 window, never before the peak, stars (overall ≥
 *     CAREER_AGE.retirementStarOverallWorld) lingering at retirementStarMult
 *     inside it.
 *  2. Org holes backfill from the FA pool, best regional overall first (a
 *     fresh filler id is minted if a region's pool runs dry).
 *  3. Off-anchor development (ids present in overallDelta — presence in the
 *     delta map IS the un-anchored marker): one season of growth/decline via
 *     the CAREER_AGE/CAREER_TRAINING curves, rng-free. Anchored players stay
 *     absent — they snap to their new season card via anchorOverall.
 *  4. Rookie intake: rookiesPerRegionPerSeason procedural rookies per region
 *     into the FA pool ("rook:{toSeasonIndex}:{region}:{i}"). rc.29: each
 *     rookie's gamertag is picked here and stored (world.rookieNames) — see
 *     pickRookieName.
 */
export function agePassAndIntake(
  world: WorldState,
  toSeasonIndex: number,
  careerSeed: number,
  userSquadIds: string[],
  infinite: boolean,
  /** rc.29: the user's squad names — a rookie never takes one of them. */
  userSquadNames: readonly string[] = [],
): {
  world: WorldState;
  retired: { id: string; name: string }[];
  rookies: { id: string; name: string; region: Region }[];
  /** rc.33 (RTW-04): real free agents whose history is over and who left the scene. */
  left: { id: string; name: string }[];
} {
  const rng = createRng(deriveSeed(careerSeed, streams.rollover(toSeasonIndex)));
  // Views resolve against the INCOMING world — decisions this pass makes are
  // tracked locally and written to `next`.
  const viewCtx = { careerSeed, seasonIndex: toSeasonIndex, world };
  // v2.3.11: the context never changes during the pass, so each player is resolved
  // once. Filling every hole scans the whole free-agent pool, and it was built
  // again for each one (13,700 views for 970 players by the eighth season).
  const views = new Map<string, ReturnType<typeof playerViewById>>();
  const viewOf = (id: string): ReturnType<typeof playerViewById> => {
    if (!views.has(id)) views.set(id, playerViewById(id, viewCtx));
    return views.get(id) ?? null;
  };
  const userSquad = new Set(userSquadIds);
  const orderNow = orderFor(toSeasonIndex);

  const next: WorldState = {
    orgs: {},
    overallDelta: { ...world.overallDelta },
    freeAgentIds: [...world.freeAgentIds],
    retiredIds: [...world.retiredIds],
    version: world.version + 1,
    ...(world.rookieNames ? { rookieNames: { ...world.rookieNames } } : {}),
    ...(world.nameBankVersion !== undefined ? { nameBankVersion: world.nameBankVersion } : {}),
    ...(world.growthModel !== undefined ? { growthModel: world.growthModel } : {}),
    // v2.2 ORGMODE-2027: the era the world was built at outlives the rollover.
    ...(world.eraStart !== undefined ? { eraStart: world.eraStart } : {}),
    // v2.1 M2.1 (R142): the elite renewal's baseline and promoted prodigies outlive the rollover.
    ...(world.eliteBaseline ? { eliteBaseline: { ...world.eliteBaseline } } : {}),
    ...(world.potentialLift ? { potentialLift: { ...world.potentialLift } } : {}),
    // v2.2 board front: the seat the user holds stays his through the rollover.
    ...(world.userOrgRef ? { userOrgRef: world.userOrgRef } : {}),
    ...(world.userBuiltRefs ? { userBuiltRefs: [...world.userBuiltRefs] } : {}),
    // v2.2 (fix): former founders keep resolving after a rollover; the base dropped them here,
    // so a sold founder's buyer fielded a stand-in from the next season on.
    ...(world.formerSquad ? { formerSquad: { ...world.formerSquad } } : {}),
    // The rules of this world stay until the new season sets its own (sagaRollover).
    ...(world.fx ? { fx: world.fx } : {}),
  };
  for (const ref of Object.keys(world.orgs)) {
    next.orgs[ref] = {
      ...world.orgs[ref],
      playerIds: [...world.orgs[ref].playerIds] as [string, string, string],
      ...(world.orgs[ref].reserveIds ? { reserveIds: [...world.orgs[ref].reserveIds!] } : {}),
    };
  }

  // DEV-02 (R48): the decision is whether the season just played was his last
  // (the age he played it at = this season's age − the calendar step), inside
  // the 24–29 window and never before his peak; a season at 30 is never
  // played. rc.32: the age clock steps exactly one year a season (rc.31's
  // was two across 2022-23 → 2024), so the step is 1 at every rollover.
  const calendarStep = seasonYear(toSeasonIndex) - seasonYear(Math.max(0, toSeasonIndex - 1));
  const retireTable = retirementTableOf(world); // v2.2 ORGMODE-2027 (E3): the long window in a last-era world
  const lateWave = CAREER_WORLD.lateIntake;
  const lateWavePending =
    lateWave.enabled && toSeasonIndex >= CAREER_SEASONS.length && toSeasonIndex <= lateWave.atSeasonIndex;
  const rollsRetirement = (view: CareerPlayerView): boolean => {
    if (view.kind === "real") {
      // Anchor protection: a real player plays every season he has a club
      // card for (R48 fixes the off-by-one that let him retire before his
      // final dataset season). Once his history ends, the window applies — a
      // player already past it retires at that first rollover.
      const last = lastDatasetCardOrder(view.id);
      if (last !== undefined && last >= orderNow) return false;
      // rc.39 (R109): a player of the late wave plays its season first.
      if (lateWavePending && lateWavePlayers().has(view.id)) return false;
    }
    const p = retirementChanceFor(
      {
        age: view.age - calendarStep,
        nextAge: view.age,
        peakAge: peakAgeOf(view),
        overall: view.overall,
        starOverall: CAREER_AGE.retirementStarOverallWorld,
      },
      retireTable,
    );
    return p > 0 && rng.chance(p);
  };

  const retired: { id: string; name: string }[] = [];
  const retiredNow = new Set<string>();
  /** rc.33 (RTW-04): real free agents whose history is over and who left the scene (not an age retirement). */
  const left: { id: string; name: string }[] = [];
  const retire = (id: string, name: string, list = retired) => {
    list.push({ id, name });
    retiredNow.add(id);
    next.retiredIds.push(id);
    delete next.overallDelta[id];
    // A retired id never resolves again — its stored name can go (bounded save).
    if (next.rookieNames) delete next.rookieNames[id];
  };

  // 1a. Org rosters (sorted refs → slots in order: stable rng consumption).
  const holes: { ref: string; slot: number }[] = [];
  for (const ref of Object.keys(next.orgs).sort()) {
    const org = next.orgs[ref];
    org.playerIds.forEach((id, slot) => {
      if (userSquad.has(id)) return;
      const view = viewOf(id);
      if (!view || !rollsRetirement(view)) return;
      retire(id, view.name);
      holes.push({ ref, slot });
    });
    // v2.1 M1 (R139): the bench ages out like everyone else (absent off the flag).
    if (org.reserveIds?.length) {
      org.reserveIds = org.reserveIds.filter((id) => {
        const view = viewOf(id);
        if (!view || !rollsRetirement(view)) return true;
        retire(id, view.name);
        return false;
      });
    }
  }
  // 1b. Free agents (pool order).
  // rc.33 (RTW-04): in the dataset era a real free agent whose history is
  // over (no club card this season or later) leaves the scene with
  // CAREER_WORLD.historyOverFreeAgentLeaveChance — a draw of its own per
  // player and season, so the rollover's retirement rolls are unchanged.
  const leavesWithHistory = (view: CareerPlayerView): boolean => {
    if (view.kind !== "real" || toSeasonIndex >= CAREER_SEASONS.length) return false;
    const last = lastDatasetCardOrder(view.id);
    if (last === undefined || last >= orderNow) return false;
    return (
      derivedFloat(careerSeed, streams.gen("historyOverFaLeaves", `${view.id}:${toSeasonIndex}`)) <
      CAREER_WORLD.historyOverFreeAgentLeaveChance
    );
  };
  for (const id of next.freeAgentIds) {
    if (userSquad.has(id)) continue;
    const view = viewOf(id);
    if (!view) continue;
    if (rollsRetirement(view)) retire(id, view.name);
    // He leaves for good like a retiree (his id never resolves again), but it
    // is no age retirement: listed apart, no "hangs up the controller" news.
    else if (leavesWithHistory(view)) retire(id, view.name, left);
  }
  next.freeAgentIds = next.freeAgentIds.filter((id) => !retiredNow.has(id));

  // 2. Backfill org holes: best regional FA by overall (deterministic).
  for (const { ref, slot } of holes) {
    const org = next.orgs[ref];
    // v2.1 M1 (R139): the org's own reserve takes the seat first.
    if (org.reserveIds?.length) {
      const pick = [...org.reserveIds]
        .map((id) => ({ id, ovr: viewOf(id)?.overall ?? 0 }))
        .sort((a, b) => b.ovr - a.ovr || a.id.localeCompare(b.id))[0];
      org.playerIds[slot] = pick.id;
      org.reserveIds = org.reserveIds.filter((id) => id !== pick.id);
      continue;
    }
    let bestId: string | null = null;
    let bestOverall = -Infinity;
    for (const id of next.freeAgentIds) {
      const view = viewOf(id);
      if (!view || view.region !== org.region) continue;
      if (view.overall > bestOverall) {
        bestOverall = view.overall;
        bestId = id;
      }
    }
    if (bestId) {
      org.playerIds[slot] = bestId;
      next.freeAgentIds = next.freeAgentIds.filter((id) => id !== bestId);
    } else {
      org.playerIds[slot] = nextFillerId(org.region, next);
    }
  }

  // 3. Off-anchor development pass (rng-free; sorted for determinism).
  //    v0.3: ALL fictional players (fic:/rook:) develop too — previously only
  //    ids the market had touched (present in overallDelta) ever grew, so
  //    fillers and rookies never reached their potential. Growth is written
  //    into overallDelta (a fictional's first entry initializes at 0).
  //    rc.32 (DEV-01, model 2): the world grows week by week instead
  //    (`worldGrowthWeek`, every Monday) — no lump at the rollover.
  const lumpGrowth = !isGrowthContract(growthModelOf(world));
  const devIds = new Set<string>(lumpGrowth ? Object.keys(next.overallDelta) : []);
  const addFictional = (id: string) => {
    if (lumpGrowth && (id.startsWith("fic:") || id.startsWith("rook:"))) devIds.add(id);
  };
  for (const ref of Object.keys(next.orgs)) {
    next.orgs[ref].playerIds.forEach(addFictional);
    next.orgs[ref].reserveIds?.forEach(addFictional);
  }
  next.freeAgentIds.forEach(addFictional);
  for (const id of [...devIds].sort()) {
    if (userSquad.has(id) || retiredNow.has(id)) continue;
    const view = viewOf(id);
    if (!view) continue;
    if (!(id in next.overallDelta)) next.overallDelta[id] = 0;
    const headroom = Math.max(0, view.potential - view.overall);
    const headroomMult = headroom / (headroom + CAREER_TRAINING.headroomSoftK);
    const raw =
      CAREER_TRAINING.weeklyBase *
      CAREER_CALENDAR.weeksPerSeason *
      growthMultFor(view.age) *
      headroomMult;
    const growth = Math.min(raw, CAREER_TRAINING.maxSeasonGain, headroom);
    const newOverall = clamp(
      view.overall + growth - declineFor(view.age, view.declineRate),
      60,
      99,
    );
    next.overallDelta[id] += newOverall - view.overall;
  }

  // 4. Rookie intake. rc.29 (CAR-01): the gamertag is chosen here, against
  //    every name already held in the rookie's region, and stored.
  const held = heldNamesByRegion(next, toSeasonIndex, careerSeed, userSquadNames);
  const rookies: { id: string; name: string; region: Region }[] = [];
  const rookieNames: Record<string, string> = { ...(next.rookieNames ?? {}) };
  const admit = (region: Region, view: CareerPlayerView) => {
    const name = pickRookieName(
      region,
      view.name,
      held.get(region)!,
      playerNameBankFor(region, next.nameBankVersion, careerSeed),
      next.nameBankVersion,
    );
    held.get(region)!.add(nameKey(name));
    rookieNames[view.id] = name;
    next.freeAgentIds.push(view.id);
    rookies.push({ id: view.id, name, region });
  };
  for (const region of REGIONS) {
    for (let i = 0; i < CAREER_WORLD.rookiesPerRegionPerSeason; i++) {
      admit(region, rookieView(region, toSeasonIndex, i, careerSeed, infinite, undefined, growthModelOf(world)));
    }
  }
  // rc.36 (POL-04): every region's pool keeps its prospects season after season.
  seasonFaProspects(next, toSeasonIndex, careerSeed, infinite, growthModelOf(world), admit);
  next.rookieNames = rookieNames;

  return { world: next, retired, rookies, left };
}

/**
 * rc.36 (POL-04, Miguel on rc.35: "more free agents with potential in the
 * 80s through the seasons, not only at creation"): after a rollover's intake
 * every region's free-agent pool holds at least
 * CAREER_WORLD.seasonFaProspects.perRegion prospects — competitive age,
 * potential `minPotential` or more and `minRoom` still to grow. The missing
 * ones are extra rookies of the new class (ids past
 * rookiesPerRegionPerSeason whose derived potential qualifies, a bounded
 * scan; the skipped ids are never used). rc.35's creation floor
 * (`addCreationFaProspects`) only covered season 0; the AI orgs sign the
 * grown ones, so a thin region's pool could run dry by its second season.
 */
function seasonFaProspects(
  world: WorldState,
  seasonIndex: number,
  careerSeed: number,
  infinite: boolean,
  model: number,
  admit: (region: Region, view: CareerPlayerView) => void,
): void {
  const { perRegion, minPotential, minRoom, scanLimit } = CAREER_WORLD.seasonFaProspects;
  if (perRegion <= 0) return;
  const ctx = { careerSeed, seasonIndex, world };
  const isProspect = (v: CareerPlayerView) =>
    isCompetitiveAge(v.age) && v.potential >= minPotential && v.potential - v.overall >= minRoom;
  const count = new Map<Region, number>();
  for (const id of world.freeAgentIds) {
    const v = playerViewById(id, ctx);
    if (v && isProspect(v)) count.set(v.region, (count.get(v.region) ?? 0) + 1);
  }
  for (const region of REGIONS) {
    let have = count.get(region) ?? 0;
    const first = CAREER_WORLD.rookiesPerRegionPerSeason;
    for (let n = first; have < perRegion && n < first + scanLimit; n++) {
      const view = rookieView(region, seasonIndex, n, careerSeed, infinite, undefined, model);
      if (!isProspect(view)) continue;
      admit(region, view);
      have += 1;
    }
  }
}

/**
 * DEV-01 (rc.32, model 2): one week of the AI world's development, every
 * Monday — the same contract as the user's squad, at CAREER_DEV.worldTrainingMult:
 * the pace toward each player's real peak (potential ± offset) for 1/32 of a
 * year, never past it, the season cap shared out per week, and past his
 * plateau a 1/32 share of his yearly decline (undampened, like rc.31's world).
 * Fictional players and off-script real ones develop (an anchored real player
 * follows his cards); the user's squad is skipped. Rng-free and sorted, so
 * the same world gives the same week. A world on rc.31's model is returned
 * untouched (it develops at the rollover, `agePassAndIntake`).
 */
export function worldGrowthWeek(
  world: WorldState,
  ctx: { seasonIndex: number; week: number; careerSeed: number; userSquadIds: readonly string[] },
): WorldState {
  if (!isGrowthContract(growthModelOf(world))) return world;
  const weeks = CAREER_CALENDAR.weeksPerSeason;
  const viewCtx = { careerSeed: ctx.careerSeed, seasonIndex: ctx.seasonIndex, world };
  const user = new Set(ctx.userSquadIds);
  const ids = new Set<string>(Object.keys(world.overallDelta));
  const addFictional = (id: string) => {
    if (id.startsWith("fic:") || id.startsWith("rook:")) ids.add(id);
  };
  for (const org of Object.values(world.orgs)) {
    org.playerIds.forEach(addFictional);
    org.reserveIds?.forEach(addFictional);
  }
  world.freeAgentIds.forEach(addFictional);

  const delta: Record<string, number> = { ...world.overallDelta };
  let changed = false;
  for (const id of [...ids].sort()) {
    if (user.has(id)) continue;
    const view = playerViewById(id, viewCtx);
    if (!view) continue;
    const profile = developmentProfileOf(id, ctx.careerSeed);
    const exactAge = exactAgeOf(view.age, (ctx.week - 1) * CAREER_CALENDAR.daysPerWeek + 1);
    const target = peakTargetOf(view.potential, profile);
    const pace = growthPacePerYear({
      overall: view.overall,
      target,
      exactAge,
      peakAge: view.peakAge,
      plateauYears: profile.plateauYears,
    });
    const grow = Math.min(
      (pace * CAREER_DEV.worldTrainingMult * youthMult(world, view.age)) / weeks,
      CAREER_DEV.seasonGainCap / weeks,
      Math.max(0, target - view.overall),
    );
    const decline =
      declinePerYearOf({ exactAge, peakAge: view.peakAge, plateauYears: profile.plateauYears, declineRate: view.declineRate }) /
      weeks;
    const next = clamp(view.overall + grow - decline, 60, 99);
    const step = Math.round((next - view.overall) * 10000) / 10000;
    if (step === 0 && id in delta) continue;
    delta[id] = Math.round(((delta[id] ?? 0) + step) * 10000) / 10000;
    changed = true;
  }
  return changed ? { ...world, overallDelta: delta, version: world.version + 1 } : world;
}

/** Case-insensitive name key (accents and punctuation folded). */
function nameKey(name: string): string {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
}

/** Every real nickname in the dataset — a rookie never borrows one (a real
 *  player may debut, or return, after the rookie's intake). */
let realNameKeys: Set<string> | null = null;
function realNicknameKeys(): Set<string> {
  realNameKeys ??= new Set(players.map((p) => nameKey(p.nickname)));
  return realNameKeys;
}

/**
 * rc.29 (CAR-01): the gamertags already in use per region — every org roster
 * and free agent of the region (their views, stored rookie names included)
 * plus the user's squad (held in every region: it meets them all).
 */
function heldNamesByRegion(
  world: WorldState,
  seasonIndex: number,
  careerSeed: number,
  userSquadNames: readonly string[],
): Map<Region, Set<string>> {
  const held = new Map<Region, Set<string>>(REGIONS.map((r) => [r, new Set<string>()]));
  const ctx = { careerSeed, seasonIndex, world };
  for (const org of Object.values(world.orgs)) {
    for (const id of [...org.playerIds, ...(org.reserveIds ?? [])]) {
      const view = playerViewById(id, ctx);
      if (view) held.get(org.region)?.add(nameKey(view.name));
    }
  }
  for (const id of world.freeAgentIds) {
    const view = playerViewById(id, ctx);
    if (view) held.get(view.region)?.add(nameKey(view.name));
  }
  for (const name of userSquadNames) for (const set of held.values()) set.add(nameKey(name));
  return held;
}

/**
 * rc.29 (CAR-01): a rookie's gamertag — the derived bank pick (read through
 * the world's bank) when nobody in the region holds it and no real player
 * carries it, else the next free bank name, else the fillers' own numeral
 * wrap ("Name II"). The bare pick used to collide: in MENA, APAC and SSA every
 * bank name is a filler pro's, and eight picks a season from forty names
 * repeat inside the class.
 */
export function pickRookieName(
  region: Region,
  derived: string,
  held: ReadonlySet<string>,
  bank: readonly string[] = playerNameBankFor(region, 2),
  /** v2.0.34: from name bank 4 a wrapped name is a gamertag variant ("Kimchi7"), not "Kimchi II". */
  nameBankVersion = 2,
): string {
  const real = realNicknameKeys();
  const free = (name: string) => !held.has(nameKey(name)) && !real.has(nameKey(name));
  const start = Math.max(0, PLAYER_NAME_BANK[region].indexOf(derived));
  for (let k = 0; k < bank.length; k++) {
    const name = bank[(start + k) % bank.length];
    if (free(name)) return name;
  }
  for (let wrap = 1; ; wrap++) {
    for (let k = 0; k < bank.length; k++) {
      const base = bank[(start + k) % bank.length];
      const name = nameBankVersion >= 4 ? gamertagVariant(base, wrap) : `${base} ${ROMAN[wrap] ?? String(wrap + 1)}`;
      if (free(name)) return name;
    }
  }
}

/**
 * rc.30 (A4): the one-time repair of a world built before rc.29 (CAR-01),
 * run once by the save migration (careerFlow.migrateSaveToV5). Org refs,
 * player ids, the user's squad, contracts, results and cards are untouched.
 *  1. One roster per player. A Season X player who changed teams sat on two
 *     lineups (Itachi, Erased), and a player the user signed could still be
 *     listed by a second org: the user's squad keeps its players, the first
 *     org in dataset order (then by ref) keeps the rest, and every other seat
 *     signs the best free agent of its region (a fresh filler when the region
 *     has none). No rostered player stays a free agent.
 *  2. One gamertag per player in a region, as rc.29 gives new worlds: the
 *     world moves to nameBankVersion 2 (the bank without real nicknames); a
 *     filler or a pre-rc.29 rookie whose name is already held — by a real
 *     player, by the user's squad (held in every region: it meets them all)
 *     or by an earlier player of the region — or is a real nickname takes the
 *     next free bank name (pickRookieName), stored in `rookieNames`. Real
 *     players and the user's players are never renamed; a filler the user
 *     signed keeps its squad name for good through a stored entry (unless
 *     that name is a real nickname — back in the world, he reads the new bank).
 * Idempotent: a repaired world comes back unchanged.
 */
export function repairLegacyWorld(
  world: WorldState,
  ctx: { seasonIndex: number; careerSeed: number; userSquad: readonly { id: string; name: string }[] },
): { world: WorldState; reseated: number; renamed: number } {
  const next: WorldState = structuredClone(world);
  const userIds = new Set(ctx.userSquad.map((p) => p.id));

  // 1. Rosters — dataset order first (the season-0 builder's order), then by ref.
  const datasetOrder = new Map<string, number>();
  for (const lineup of lineups) {
    if (lineup.seasonId !== CAREER_SEASONS[0].seasonId || lineup.rareSpawn) continue;
    if (!datasetOrder.has(lineup.orgId)) datasetOrder.set(lineup.orgId, datasetOrder.size);
  }
  const orderOf = (ref: string) => datasetOrder.get(ref) ?? Number.MAX_SAFE_INTEGER;
  const refs = Object.keys(next.orgs).sort((a, b) => orderOf(a) - orderOf(b) || a.localeCompare(b));
  const seated = new Set<string>(userIds);
  const holes: { ref: string; slot: number; region: Region }[] = [];
  for (const ref of refs) {
    const org = next.orgs[ref];
    org.playerIds.forEach((id, slot) => {
      if (seated.has(id)) holes.push({ ref, slot, region: org.region });
      else seated.add(id);
    });
  }
  const freeAgents = [...new Set(next.freeAgentIds)].filter((id) => !seated.has(id));
  const viewCtx = { careerSeed: ctx.careerSeed, seasonIndex: ctx.seasonIndex, world: next };
  let pool = freeAgents
    .map((id) => playerViewById(id, viewCtx))
    .filter((v): v is CareerPlayerView => v !== null)
    .sort((a, b) => b.overall - a.overall || a.id.localeCompare(b.id));
  for (const hole of holes) {
    const pick = pool.find((v) => v.region === hole.region);
    if (pick) pool = pool.filter((v) => v.id !== pick.id);
    next.orgs[hole.ref].playerIds[hole.slot] = pick ? pick.id : nextFillerId(hole.region, next);
  }
  const signed = new Set(holes.map((h) => next.orgs[h.ref].playerIds[h.slot]));
  next.freeAgentIds = freeAgents.filter((id) => !signed.has(id));

  // 2. Names — read every name through the new bank, then settle clashes.
  const renames: Record<string, string> = { ...(next.rookieNames ?? {}) };
  const real = realNicknameKeys();
  // A world filler the user signed keeps the name on its squad record (stored;
  // the founders' "fic:{region}:starterN" ids never resolve in the world) —
  // unless it is one of the old bank's real nicknames: back in the world, he
  // then reads the new bank's name instead of meeting the real player.
  for (const p of ctx.userSquad) {
    if (/^fic:[A-Z]+:\d+$/.test(p.id) && !real.has(nameKey(p.name))) renames[p.id] = p.name;
  }
  next.nameBankVersion = Math.max(2, world.nameBankVersion ?? 2);
  next.rookieNames = renames;
  const squadKeys = new Set(ctx.userSquad.map((p) => nameKey(p.name)));
  const held = new Map<Region, Set<string>>(REGIONS.map((r) => [r, new Set(squadKeys)]));
  const worldIds = [...new Set([...Object.values(next.orgs).flatMap((o) => o.playerIds), ...next.freeAgentIds])];
  const views = worldIds
    .map((id) => playerViewById(id, { ...viewCtx, world: next }))
    .filter((v): v is CareerPlayerView => v !== null);
  // Real players hold their names first; generated players settle in id order.
  for (const v of views) if (v.kind === "real") held.get(v.region)?.add(nameKey(v.name));
  let renamed = 0;
  const generated = views.filter((v) => v.kind !== "real").sort((a, b) => a.id.localeCompare(b.id));
  for (const v of generated) {
    const set = held.get(v.region)!;
    const k = nameKey(v.name);
    const clash = set.has(k) || real.has(k);
    // The user's own filler is the squad's player: its name is never moved.
    if (clash && !userIds.has(v.id)) {
      const name = pickRookieName(v.region, v.name, set, playerNameBankFor(v.region, 2));
      renames[v.id] = name;
      set.add(nameKey(name));
      renamed += 1;
    } else {
      set.add(k);
    }
  }
  if (Object.keys(renames).length === 0 && !world.rookieNames) delete next.rookieNames;
  if (holes.length > 0 || renamed > 0 || world.nameBankVersion !== next.nameBankVersion) next.version = world.version + 1;
  return { world: next, reseated: holes.length, renamed };
}

// ---------------------------------------------------------------------------
// Cosmetic org stars
// ---------------------------------------------------------------------------

/**
 * v2.0 (R31) — REAL ORGS ENTER WHEN THEIR SEASON ARRIVES. The season-0 world
 * is built from Season X lineups; every later dataset season brings orgs that
 * did not exist yet (Karmine Corp, Moist, Gen.G, …). At rollover into a
 * dataset season, each such lineup's org replaces the REGION'S WEAKEST FILLER
 * org (by stored rating): the filler's players go to free agency, the real
 * org arrives with the filler roster and the next preseason anchor pass
 * (market.ts) pulls its real players in with the usual fidelity. Regions
 * with no filler left keep their field. Deterministic (sorted scans).
 */
export function realOrgIntake(
  world: WorldState,
  toSeasonIndex: number,
): {
  world: WorldState;
  entered: { ref: string; name: string; region: Region }[];
  /** rc.33 (RTW-03): orgs whose history was over and whose seat an entrant took. */
  left: { ref: string; name: string; region: Region }[];
} {
  // rc.39 (R109): the late wave (RLCS 2027) enters at its infinite-era season.
  const seasonId = intakeSeasonIdFor(toSeasonIndex);
  if (toSeasonIndex <= 0 || !seasonId) return { world, entered: [], left: [] };
  const next: WorldState = {
    ...world,
    orgs: { ...world.orgs },
    freeAgentIds: [...world.freeAgentIds],
    version: world.version,
  };
  const entered: { ref: string; name: string; region: Region }[] = [];
  const left: { ref: string; name: string; region: Region }[] = [];
  const everyOrg = CAREER_WORLD.orgIntake === "everyOrg";
  const seen = new Set<string>();
  for (const lineup of lineups) {
    if (lineup.seasonId !== seasonId || lineup.rareSpawn || lineup.national) continue;
    if (next.orgs[lineup.orgId] || seen.has(lineup.orgId)) continue;
    if (lineup.orgId === world.userOrgRef) continue; // v2.2 board: the user's own seat never re-enters as an AI side
    seen.add(lineup.orgId);
    const weakestFirst = (a: WorldOrgState, b: WorldOrgState) =>
      (a.rating ?? 0) - (b.rating ?? 0) || a.ref.localeCompare(b.ref);
    const inRegion = Object.values(next.orgs).filter((o) => o.region === lineup.region);
    // R31: the region's weakest filler org.
    let victim: WorldOrgState | undefined = inRegion.filter((o) => o.ref.startsWith("fill:") && o.ref !== world.fx?.ghost?.ref).sort(weakestFirst)[0];
    // RTW-03: else the weakest org whose history is over leaves.
    if (!victim && everyOrg) {
      victim = inRegion.filter((o) => orgHistoryOverAt(o.ref, toSeasonIndex)).sort(weakestFirst)[0];
      if (victim) left.push({ ref: victim.ref, name: victim.name, region: victim.region });
    }
    let seat: [string, string, string];
    if (victim) {
      delete next.orgs[victim.ref];
      seat = [...victim.playerIds] as [string, string, string];
    } else if (everyOrg) {
      // RTW-03: no seat to take — the region grows; three fresh filler
      // players keep the new seat warm until the anchor pass.
      const ids: string[] = [];
      for (let i = 0; i < 3; i++) {
        const id = nextFillerId(lineup.region, next);
        ids.push(id);
        next.freeAgentIds.push(id); // reserves the number for the next mint
      }
      next.freeAgentIds = next.freeAgentIds.filter((id) => !ids.includes(id));
      seat = ids as [string, string, string];
    } else continue;
    const coach = lineup.coachId ? coachById.get(lineup.coachId) : undefined;
    const prestige = PRESTIGE_BY_STRENGTH[lineup.historicalStrength];
    const name = orgById.get(lineup.orgId)?.name ?? lineup.name;
    next.orgs[lineup.orgId] = {
      ref: lineup.orgId,
      name,
      region: lineup.region,
      prestige,
      // The seat's roster keeps it warm (a filler's or a departed org's); the
      // preseason anchor pass brings the real lineup in (fidelity-gated, like
      // every anchor) and the players it displaces go to free agency.
      playerIds: seat,
      coachOverall: coach?.overall,
      stars: prestige,
      ...(victim?.rating !== undefined ? { rating: victim.rating } : {}),
    };
    next.version += 1;
    entered.push({ ref: lineup.orgId, name, region: lineup.region });
  }
  return { world: next, entered, left };
}

/**
 * v2.0 (C1) — AN ORG CHANGES REGION WHEN THE DATASET SAYS SO. Each case is
 * read from the org's own lineups: at the rollover into a dataset season, an
 * org already in the world whose lineup that season is in ANOTHER region
 * moves there. What happens to the squad is read from that lineup too:
 *  - `withRoster`: at least two of the players it has are in the new
 *    region's lineup (FURIA's Brazilians in its NA season, and back) — the
 *    whole squad travels with the org;
 *  - otherwise it is a new project in the new region (Elevate's APAC side,
 *    Dignitas in NA, NiP in EU): the squad stays behind as free agents and
 *    three fresh filler players keep the seats warm until the preseason
 *    anchor pass signs the real lineup (as realOrgIntake does).
 * The user's players are never touched. Deterministic (file order).
 */
export interface OrgRelocation {
  ref: string;
  name: string;
  from: Region;
  to: Region;
  withRoster: boolean;
}

export function orgRelocations(
  world: WorldState,
  toSeasonIndex: number,
): { world: WorldState; moved: OrgRelocation[] } {
  const seasonId = intakeSeasonIdFor(toSeasonIndex);
  if (toSeasonIndex <= 0 || !seasonId) return { world, moved: [] };
  const moved: OrgRelocation[] = [];
  let next: WorldState | null = null;
  const seen = new Set<string>();
  for (const lineup of lineups) {
    if (lineup.seasonId !== seasonId || lineup.rareSpawn || lineup.national) continue;
    if (seen.has(lineup.orgId)) continue;
    seen.add(lineup.orgId);
    const org = (next ?? world).orgs[lineup.orgId];
    if (!org || org.region === lineup.region) continue;
    next ??= { ...world, orgs: { ...world.orgs }, freeAgentIds: [...world.freeAgentIds] };
    const wanted = new Set(lineup.playerCardIds.map((cardId) => playerCardById.get(cardId)!.playerId));
    const withRoster = org.playerIds.filter((id) => wanted.has(id)).length >= 2;
    let playerIds = [...org.playerIds] as [string, string, string];
    if (!withRoster) {
      const ids: string[] = [];
      for (let i = 0; i < 3; i++) {
        const id = nextFillerId(lineup.region, next);
        ids.push(id);
        next.freeAgentIds.push(id); // reserves the number for the next mint
      }
      next.freeAgentIds = [...next.freeAgentIds.filter((id) => !ids.includes(id)), ...org.playerIds];
      playerIds = ids as [string, string, string];
    }
    next.orgs[org.ref] = { ...org, region: lineup.region, playerIds };
    next.version += 1;
    moved.push({ ref: org.ref, name: org.name, from: org.region, to: lineup.region, withRoster });
  }
  return { world: next ?? world, moved };
}

/**
 * rc.33 (RTW-03): a real org's dataset name — the label an org that left the
 * world (its seat taken by an entrant) keeps in old results and the wire.
 */
export function datasetOrgName(ref: string): string | undefined {
  return orgById.get(ref)?.name;
}

/** rc.33 (RTW-03): career season index → the orgs with a club lineup that season (memoized). */
let orgsBySeason: Set<string>[] | null = null;
/** rc.39 (R109): the orgs of the late wave (memoized). */
let lateWaveOrgs: Set<string> | null = null;

/**
 * rc.33 (RTW-03): an org's history is over at a season when it has no club
 * lineup that season nor in any later career season — a filler never counts
 * (it has no history; fillers leave first anyway).
 */
export function orgHistoryOverAt(ref: string, seasonIndex: number): boolean {
  if (ref.startsWith("fill:")) return false;
  if (!orgsBySeason) {
    orgsBySeason = CAREER_SEASONS.map((s) => {
      const set = new Set<string>();
      for (const l of lineups) if (l.seasonId === s.seasonId && !l.rareSpawn && !l.national) set.add(l.orgId);
      return set;
    });
  }
  for (let s = Math.max(0, seasonIndex); s < orgsBySeason.length; s++) if (orgsBySeason[s].has(ref)) return false;
  // rc.39 (R109): in the infinite era an org of the late wave still has its
  // season to play. The timeline's own answers are unchanged.
  const late = CAREER_WORLD.lateIntake;
  if (late.enabled && seasonIndex >= orgsBySeason.length && seasonIndex <= late.atSeasonIndex) {
    lateWaveOrgs ??= new Set(
      lineups.filter((l) => l.seasonId === late.seasonId && !l.rareSpawn && !l.national).map((l) => l.orgId),
    );
    if (lateWaveOrgs.has(ref)) return false;
  }
  return true;
}

/**
 * Recompute every org's stars (v0.2: 0-5★ half-steps) via economy.starsFor:
 * intrinsic team rating percentile across the WHOLE live world + a prestige
 * component. AI orgs carry no reputation scalar, so repTier approximates from
 * prestige (prestige + 1, capped at 4) — a real elite org reads as an
 * established brand, a filler as a newcomer.
 */
export function computeStars(
  world: WorldState,
  ctx: { seasonIndex: number; careerSeed: number; difficulty: CareerDifficulty },
): WorldState {
  const ratingByRef: Record<string, number> = {};
  const worldRatings: number[] = [];
  for (const ref of Object.keys(world.orgs).sort()) {
    const team = orgTeamFor(ref, {
      world,
      seasonIndex: ctx.seasonIndex,
      careerSeed: ctx.careerSeed,
      difficulty: ctx.difficulty,
    });
    const rating = intrinsicRating(team);
    ratingByRef[ref] = rating;
    worldRatings.push(rating);
  }
  const orgs: Record<string, WorldOrgState> = {};
  for (const ref of Object.keys(world.orgs)) {
    const org = world.orgs[ref];
    orgs[ref] = {
      ...org,
      rating: ratingByRef[ref],
      stars: starsFor({
        rating: ratingByRef[ref],
        worldRatings,
        repTier: Math.min(4, org.prestige + 1),
      }),
    };
  }
  return { ...world, orgs };
}

/**
 * The user org's star read (v0.2): same percentile scale as the AI world —
 * the user team's intrinsic rating vs the org rating snapshots stored by the
 * last computeStars pass, with the reputation tier as the prestige component.
 * Cheap enough for render-time use (no team assembly).
 */
export function userStarsFor(input: {
  userRating: number;
  world: WorldState;
  repTier: number;
}): number {
  const worldRatings = Object.values(input.world.orgs)
    .map((o) => o.rating)
    .filter((r): r is number => r !== undefined);
  return starsFor({
    rating: input.userRating,
    worldRatings,
    repTier: input.repTier,
  });
}
