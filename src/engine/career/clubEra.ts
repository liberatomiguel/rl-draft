/**
 * Club era (R268–R276, docs/club-era/SPEC-ENGINE.md §2): the Club
 * Championship's membership, tables, Club Points and prizes. Pure and
 * deterministic: the store hands in what it knows of the world (refs per
 * region, a strength read) and keeps the returned state in
 * `competition.club`. Who plays each club event is decided here; the event
 * defs themselves are static (calendar.clubEventDef).
 */
import { CAREER_CLUB, CAREER_ECONOMY } from "@/config/balance";
import { simulateSeries } from "../match";
import type { Rng } from "@/lib/rng";
import type { Placement, Region, TournamentState, TournamentTeam } from "../types";
import { clubCupRoundsOf, clubCupTeamsLeftOf, clubEventIdFor, clubLeagueRoundsFor } from "./calendar";
import { isClubCupId, cupFoldRound, directLeagueSeatsOf, emptySeries, seriesFoldStop } from "./clubPyramid";
export { directLeagueSeatsOf } from "./clubPyramid";
import { moneyIndex, quantize } from "./economy";
import { isLocalRef, localOverflowRefs, localSceneRefs } from "./localScene";
import type {
  CareerDifficulty,
  CareerEventDef,
  ClubEventRef,
  ClubOpenState,
  ClubSeasonState,
  ClubSeasonSummary,
  ClubTableRow,
  CompactEventResult,
} from "./types";

const CLUB = CAREER_CLUB;
const REGION_ORDER = Object.keys(CLUB.leagueSize) as Region[];
const PLACEMENT_ORDER: Placement[] = ["champion", "runner_up", "third", "fourth", "top4", "top6", "top8", "top12", "swiss_exit"];
const placementRank = (p: Placement): number => PLACEMENT_ORDER.indexOf(p);

/** A club event id (`{s}:club:…`) — the grammar is additive, classic ids never contain it. */
export function isClubEventId(id: string): boolean {
  return id.includes(":club:");
}

/** A League / Challenger round: no champion, its rows are one matchday. rc.3: a Regional Cup round too (its ties). */
export function isClubRoundId(id: string): boolean {
  return id.includes(":club:league:") || id.includes(":club:chal:") || isClubCupId(id);
}

/** The table key of a League / Challenger League. */
export function clubTableKey(kind: "league" | "chal", region: Region): string {
  return `${kind}:${region}`;
}

// ---------------------------------------------------------------------------
// Season start: partners (2027 real list, R271, R272)
// ---------------------------------------------------------------------------

export interface ClubSeasonInput {
  seasonIndex: number;
  /** Every AI org ref per region, as the world has them now. */
  orgsByRegion: Partial<Record<Region, string[]>>;
  /** A team's strength for seeding (higher = stronger). "user" included. */
  strength: (ref: string) => number;
  user: {
    region: Region;
    /** Takeover: the org the user took over (deleted from the world; its seat is "user"). */
    takenRef: string | null;
    /** Founded club (R271): last season's regional rank (1 = best), null when unknown. */
    lastRegionRank: number | null;
  };
  /** The last club season's summary (R272), null for the first club season. */
  previous: ClubSeasonSummary | null;
}

function emptyClubSeason(seasonIndex: number, previous: ClubSeasonSummary | null): ClubSeasonState {
  return {
    seasonIndex,
    partners: {},
    replaced: {},
    promoted: {},
    opens: {},
    kickoffChampions: {},
    londonSlots: null,
    londonPlacements: null,
    londonWinnerRegion: null,
    league: {},
    challenger: {},
    tables: {},
    challengerChampions: {},
    finaleRefs: null,
    finalePlacements: null,
    settled: [],
    leaderboardPaid: false,
    previous,
  };
}

/**
 * The season's invited clubs. First club season: the real 2027 partners; a
 * taken-over org's seat is the user's; a real partner missing from the world
 * gives its seat to the region's strongest non-partner org; a founded club
 * inside its region's invite quota by last season's rank replaces the
 * region's weakest real invitee (R271). Later seasons (R272): the partners
 * stay, and the four Kick-Off Open champions replace the four lowest on the
 * Club Points ranking.
 */
export function initClubSeason(input: ClubSeasonInput): ClubSeasonState {
  const { seasonIndex, orgsByRegion, strength, user, previous } = input;
  const club = emptyClubSeason(seasonIndex, previous);
  const exists = (ref: string, region: Region) => ref === "user" || (orgsByRegion[region] ?? []).includes(ref);
  const byStrength = (a: string, b: string) => strength(b) - strength(a) || a.localeCompare(b);
  const taken = new Set<string>();
  const bestFree = (region: Region): string | null =>
    [...(orgsByRegion[region] ?? [])].filter((r) => !taken.has(r)).sort(byStrength)[0] ?? null;

  if (!previous) {
    for (const region of REGION_ORDER) {
      for (const ref of CLUB.partners2027[region] ?? []) taken.add(ref);
    }
    for (const region of REGION_ORDER) {
      const list: string[] = [];
      for (const real of CLUB.partners2027[region] ?? []) {
        let ref = real;
        if (user.takenRef === real) ref = "user";
        else if (!exists(real, region)) {
          const sub = bestFree(region);
          if (!sub) continue;
          ref = sub;
          taken.add(sub);
        }
        if (ref !== real) club.replaced[real] = ref;
        list.push(ref);
      }
      club.partners[region] = list;
    }
    // R271: a founded club inside its region's quota replaces the weakest real invitee.
    const quota = CLUB.partnerQuota[user.region] ?? 0;
    const list = club.partners[user.region] ?? [];
    if (!user.takenRef && user.lastRegionRank !== null && user.lastRegionRank <= quota && !list.includes("user") && list.length > 0) {
      const weakest = [...list].sort((a, b) => strength(a) - strength(b) || b.localeCompare(a))[0];
      const real = Object.entries(club.replaced).find(([, v]) => v === weakest)?.[0] ?? weakest;
      club.partners[user.region] = list.map((r) => (r === weakest ? "user" : r));
      club.replaced[real] = "user";
    }
    return club;
  }

  // R272: the partners stay; last season's four Kick-Off champions replace the bottom four.
  const partners = REGION_ORDER.flatMap((region) => (previous.partners[region] ?? []).map((ref) => ({ ref, region })));
  for (const { ref } of partners) taken.add(ref);
  const champions = REGION_ORDER.map((region) => ({ region, ref: previous.kickoffChampions[region] ?? null })).filter(
    (c): c is { region: Region; ref: string } => c.ref !== null && !taken.has(c.ref),
  );
  const ranked = [...partners].sort(
    (a, b) => (previous.clubPoints[a.ref] ?? 0) - (previous.clubPoints[b.ref] ?? 0) || a.ref.localeCompare(b.ref),
  );
  const out = new Set(ranked.slice(0, champions.length).map((p) => p.ref));
  // v2.3.0: a champion that keeps its own seat is reserved first, so a missing partner's substitute
  // (bestFree) can never be that champion too: the same org twice left London one seed short (W9 crash).
  for (const c of champions) if (!isLocalRef(c.ref) && exists(c.ref, c.region)) taken.add(c.ref);
  for (const region of REGION_ORDER) club.partners[region] = [];
  for (const p of partners) {
    if (out.has(p.ref)) continue;
    if (!exists(p.ref, p.region)) {
      const sub = bestFree(p.region);
      if (!sub) continue;
      taken.add(sub);
      club.partners[p.region]!.push(sub);
      continue;
    }
    club.partners[p.region]!.push(p.ref);
  }
  for (const c of champions) {
    // A local side does not become a club: the region's strongest free org takes the seat.
    let ref: string | null = c.ref;
    if (isLocalRef(ref) || !exists(ref, c.region)) ref = bestFree(c.region);
    if (!ref || (club.partners[c.region] ?? []).includes(ref)) continue;
    taken.add(ref);
    club.partners[c.region]!.push(ref);
  }
  // A Challenger champion holds a direct league seat (R270) — never a local side.
  for (const region of REGION_ORDER) {
    const champ = previous.challengerChampions[region];
    if (champ && !isLocalRef(champ) && exists(champ, region) && !(club.partners[region] ?? []).includes(champ)) {
      club.promoted[region] = champ;
    }
  }
  // R451 (P2): a non-partner in its league's top half keeps the seat, inside the seats left after the
  // partners, the coming Kick-Off champion and the Challenger champion.
  const share = CLUB.pyramid.retainRankShare;
  if (share > 0) {
    for (const region of REGION_ORDER) {
      const size = CLUB.leagueSize[region] ?? 8;
      const partnersHere = club.partners[region] ?? [];
      const room = size - partnersHere.length - 1 - (club.promoted[region] ? 1 : 0);
      if (room <= 0) continue;
      const cut = Math.floor(size * share);
      const inRegion = (ref: string) => (ref === "user" ? user.region === region : (orgsByRegion[region] ?? []).includes(ref));
      const kept = Object.entries(previous.leagueRank)
        .filter(([ref, rank]) => rank <= cut && inRegion(ref) && !isLocalRef(ref) && !partnersHere.includes(ref) && club.promoted[region] !== ref)
        .sort((a, b) => a[1] - b[1] || a[0].localeCompare(b[0]))
        .slice(0, room)
        .map(([ref]) => ref);
      if (kept.length) club.retained = { ...(club.retained ?? {}), [region]: kept };
    }
  }
  // rc.3 (§2.3, R282 order): last season's Regional Series Finals champion holds a direct Challenger seat.
  for (const region of REGION_ORDER) {
    const champ = previous.seriesChampions?.[region];
    if (!champ || isLocalRef(champ) || !exists(champ, region)) continue;
    if ((club.partners[region] ?? []).includes(champ) || club.promoted[region] === champ || (club.retained?.[region] ?? []).includes(champ)) continue;
    club.seriesSeat = { ...(club.seriesSeat ?? {}), [region]: champ };
  }
  return club;
}

/** Every region a club ref belongs to this season (partners, Opens, leagues). */
export function clubRegionOf(club: ClubSeasonState, ref: string): Region | null {
  for (const region of REGION_ORDER) {
    if ((club.partners[region] ?? []).includes(ref)) return region;
    if (club.kickoffChampions[region] === ref) return region;
    if ((club.league[region] ?? []).includes(ref) || (club.challenger[region] ?? []).includes(ref)) return region;
  }
  for (const open of Object.entries(club.opens)) {
    if (open[1].entrants.includes(ref)) return (open[0].split(":")[3] as Region) ?? null;
  }
  return null;
}

/** The user's seat this season: partner, league, challenger or none. */
export function clubUserStatus(club: ClubSeasonState, region: Region): "partner" | "league" | "challenger" | "open" {
  if ((club.partners[region] ?? []).includes("user")) return "partner";
  if ((club.league[region] ?? []).includes("user")) return "league";
  if ((club.challenger[region] ?? []).includes("user")) return "challenger";
  return "open";
}

// ---------------------------------------------------------------------------
// Opens (Kick-Off, League): entrants, the user's open phase, Swiss groups
// ---------------------------------------------------------------------------

/** The orgs already holding a seat that an Open cannot take. */
function seatedFor(club: ClubSeasonState, kind: "kopen" | "lopen", region: Region): Set<string> {
  const seated = new Set<string>(club.partners[region] ?? []);
  if (kind === "lopen") for (const ref of directLeagueSeatsOf(club, region)) seated.add(ref);
  return seated;
}

/**
 * An Open's 32: the region's free orgs, strongest first (2027's Kick-Off: the
 * real champions first, R276 favourites), the user when through the open
 * phase (in place of the 32nd), local sides filling a short region.
 */
export function openEntrantsFor(
  club: ClubSeasonState,
  kind: "kopen" | "lopen",
  region: Region,
  input: {
    orgs: string[];
    strength: (ref: string) => number;
    userIn: boolean;
    seasonIndex: number;
    /** rc.3 (R280): AI orgs seeded straight in (the Regional Series top 4 at the W12 cut). */
    forced?: string[];
  },
): string[] {
  const seated = seatedFor(club, kind, region);
  const favourite = kind === "kopen" && club.seasonIndex === CLUB.fromSeasonIndex ? CLUB.realKickoffChampions[region] : undefined;
  const forced = (input.forced ?? []).filter((r) => r !== "user" && !seated.has(r) && input.orgs.includes(r));
  const free = input.orgs.filter((r) => !seated.has(r) && !forced.includes(r)).sort((a, b) => {
    if (a === favourite) return -1;
    if (b === favourite) return 1;
    return input.strength(b) - input.strength(a) || a.localeCompare(b);
  });
  const seats = CLUB.openEntrants - (input.userIn ? 1 : 0) - forced.length;
  const refs = [...forced, ...free.slice(0, seats)];
  const fill = CLUB.openEntrants - (input.userIn ? 1 : 0);
  if (refs.length < fill) {
    for (const ref of [...localSceneRefs(region, input.seasonIndex), ...localOverflowRefs(region, input.seasonIndex, fill)]) {
      if (refs.length >= fill) break;
      if (!refs.includes(ref)) refs.push(ref);
    }
  }
  if (input.userIn) refs.push("user");
  return refs.sort((a, b) => {
    if (a === favourite) return -1;
    if (b === favourite) return 1;
    return input.strength(b) - input.strength(a) || a.localeCompare(b);
  });
}

/** Two Swiss groups of 16 by snake (seeds 1, 4, 5, 8 … in group 1; 2, 3, 6, 7 … in group 2). */
export function snakeGroups(entrants: string[]): string[][] {
  const groups: string[][] = [[], []];
  entrants.forEach((ref, i) => {
    const lap = Math.floor(i / 2);
    const g = lap % 2 === 0 ? i % 2 : 1 - (i % 2);
    groups[g].push(ref);
  });
  return groups;
}

/**
 * The user's open phase (SPEC §2, R23 pattern): Bo5 series against local
 * sides, out after `lossesOut` losses, through with the rest of the series
 * won. Headless — the result is announced, not played on the event screen.
 */
export function runOpenGate(
  userTeam: TournamentTeam,
  opponents: TournamentTeam[],
  difficulty: CareerDifficulty,
  rng: Rng,
): { passed: boolean; wins: number; losses: number } {
  const g = CLUB.openGate;
  let wins = 0;
  let losses = 0;
  for (const opp of opponents.slice(0, g.series)) {
    const s = simulateSeries(userTeam, opp, { bestOf: g.bestOf, stage: "swiss", difficulty }, rng);
    if (s.winnerTeamId === userTeam.id) wins += 1;
    else losses += 1;
    if (losses >= g.lossesOut || wins > g.series - g.lossesOut) break;
  }
  return { passed: losses < g.lossesOut, wins, losses };
}

export function openStateFor(entrants: string[], gate?: ClubOpenState["gate"]): ClubOpenState {
  return { entrants, groups: snakeGroups(entrants), advanced: [[], []], exits: [[], []], order: null, ...(gate ? { gate } : {}) };
}

/** The finals id an Open's state is filed under. */
export function openKeyFor(seasonIndex: number, kind: "kopen" | "lopen", region: Region): string {
  return clubEventIdFor(seasonIndex, { kind, region, phase: "finals" });
}

// ---------------------------------------------------------------------------
// London (rulebook 2.2.3)
// ---------------------------------------------------------------------------

/** Bracket order of the eight waiting seeds (1 and 2 can only meet in the final). */
const WAITING_ORDER = [1, 8, 4, 5, 2, 7, 3, 6];

/**
 * Club era (stage B, W3 invites): a partner's London seed in 2027, known from
 * the invites on (the real bracket fixes it before the Kick-Off Opens). Seed
 * s (1–8) waits in round 2; round-1 pair k feeds waiting seed s and holds
 * seeds 17−s and 16+s, in that order. Null outside 2027 or for a non-partner.
 */
export function london2027SeedOf(club: ClubSeasonState, ref: string): number | null {
  if (club.seasonIndex !== CLUB.fromSeasonIndex || club.previous) return null;
  const real = (id: string) => club.replaced[id] ?? id;
  const w = CLUB.london2027.waiting.findIndex((id) => real(id) === ref);
  if (w >= 0) return WAITING_ORDER[w];
  for (let k = 0; k < CLUB.london2027.round1.length; k++) {
    const pair = CLUB.london2027.round1[k];
    const s = WAITING_ORDER[k];
    if (!pair[0].startsWith("@") && real(pair[0]) === ref) return 17 - s;
    if (!pair[1].startsWith("@") && real(pair[1]) === ref) return 16 + s;
  }
  return null;
}

/**
 * London's 24 slots. 2027: the real BLAST bracket (a replaced real partner's
 * slot goes to its replacement; "@EU" is EU's Kick-Off champion). Later
 * seasons: seeds by last season's Finale placement, then league rank, then
 * strength; seed s (1–8) waits for round-1 pair (17−s, 16+s).
 */
export function londonSlotsFor(club: ClubSeasonState, strength: (ref: string) => number): string[] {
  const all = [
    ...REGION_ORDER.flatMap((r) => club.partners[r] ?? []),
    ...REGION_ORDER.map((r) => club.kickoffChampions[r]).filter((r): r is string => Boolean(r)),
  ];
  if (club.seasonIndex === CLUB.fromSeasonIndex && !club.previous) {
    const map = (ref: string): string =>
      ref.startsWith("@") ? (club.kickoffChampions[ref.slice(1) as Region] ?? "") : (club.replaced[ref] ?? ref);
    const slots = [...CLUB.london2027.waiting.map(map), ...CLUB.london2027.round1.flatMap(([a, b]) => [map(a), map(b)])];
    // Defensive: a slot whose team is missing takes a member nobody placed.
    const unplaced = all.filter((r) => !slots.includes(r));
    const filled = slots.map((s) => (s && all.includes(s) ? s : (unplaced.shift() ?? s)));
    if (filled.every((s) => s) && new Set(filled).size === filled.length && filled.length === 24) return filled;
  }
  const prev = club.previous;
  const finaleRank = (ref: string) => {
    const p = prev?.finalePlacements[ref];
    return p ? placementRank(p) : 99;
  };
  const seeded = [...new Set(all)].sort(
    (a, b) =>
      finaleRank(a) - finaleRank(b) ||
      (prev?.leagueRank[a] ?? 99) - (prev?.leagueRank[b] ?? 99) ||
      strength(b) - strength(a) ||
      a.localeCompare(b),
  );
  const seed = (n: number) => seeded[n - 1];
  const waiting = WAITING_ORDER.map(seed);
  const round1 = WAITING_ORDER.flatMap((s) => [seed(17 - s), seed(16 + s)]);
  return [...waiting, ...round1];
}

// ---------------------------------------------------------------------------
// League / Challenger League: seats, round robin, tables
// ---------------------------------------------------------------------------

/**
 * After a region's League Open: the League takes the partners (strongest
 * first), the Kick-Off champion, last season's Challenger champion, then the
 * Open's order; the Challenger League takes the next ones (R270). A region
 * short of teams fills with local sides.
 */
export function leagueSeatsFor(
  club: ClubSeasonState,
  region: Region,
  openOrder: string[],
  strength: (ref: string) => number,
): { league: string[]; challenger: string[] } {
  const size = CLUB.leagueSize[region] ?? 8;
  const league = [...(club.partners[region] ?? [])].sort((a, b) => strength(b) - strength(a) || a.localeCompare(b));
  // R451 (P2): with the Kick-Off and Challenger champions, the sides that kept their seat.
  for (const ref of directLeagueSeatsOf(club, region)) if (!league.includes(ref) && league.length < size) league.push(ref);
  const rest = openOrder.filter((r) => !league.includes(r));
  while (league.length < size && rest.length) league.push(rest.shift()!);
  // rc.3 (§2.3, R282 order): last season's Series Finals champion, if the Open gave it no league seat.
  const seat = club.seriesSeat?.[region];
  if (seat && !league.includes(seat)) {
    const at = rest.indexOf(seat);
    if (at >= 0) rest.splice(at, 1);
    rest.unshift(seat);
  }
  const challenger = rest.slice(0, size);
  let k = 0;
  for (const list of [league, challenger]) {
    while (list.length < size) {
      const ref = localOverflowRefs(region, club.seasonIndex, 64 + k + 1)[64 + k];
      k += 1;
      if (!league.includes(ref) && !challenger.includes(ref)) list.push(ref);
    }
  }
  return { league: league.slice(0, size), challenger };
}

/** Round `round` (1-based) of a single round robin over `seats` (circle method; seat 0 fixed). */
export function roundRobinPairs(seats: string[], round: number): [string, string][] {
  const n = seats.length;
  const rest = seats.slice(1);
  const shift = (round - 1) % (n - 1);
  const rotated = [seats[0], ...rest.slice(rest.length - shift), ...rest.slice(0, rest.length - shift)];
  const pairs: [string, string][] = [];
  for (let i = 0; i < n / 2; i++) pairs.push([rotated[i], rotated[n - 1 - i]]);
  return pairs;
}

export function emptyTable(seats: string[]): ClubTableRow[] {
  return seats.map((ref, i) => ({
    ref, seed: i + 1, played: 0, wins: 0, losses: 0, gameWins: 0, gameLosses: 0, goalsFor: 0, goalsAgainst: 0,
  }));
}

/** Fold a played matchday into its table. */
export function foldMatchday(table: ClubTableRow[], state: TournamentState): ClubTableRow[] {
  const rows = new Map(table.map((r) => [r.ref, { ...r }]));
  for (const s of state.playoffs?.rounds[0]?.series ?? []) {
    const a = rows.get(s.teamAId);
    const b = rows.get(s.teamBId);
    if (!a || !b) continue;
    let goalsA = 0;
    let goalsB = 0;
    for (const g of s.games) {
      const [w, l] = g.score;
      if (g.winnerTeamId === s.teamAId) {
        goalsA += w;
        goalsB += l;
      } else {
        goalsB += w;
        goalsA += l;
      }
    }
    for (const [row, mine, theirs, gf, ga, won] of [
      [a, s.score[0], s.score[1], goalsA, goalsB, s.winnerTeamId === s.teamAId],
      [b, s.score[1], s.score[0], goalsB, goalsA, s.winnerTeamId === s.teamBId],
    ] as const) {
      row.played += 1;
      if (won) row.wins += 1;
      else row.losses += 1;
      row.gameWins += mine;
      row.gameLosses += theirs;
      row.goalsFor += gf;
      row.goalsAgainst += ga;
    }
  }
  return table.map((r) => rows.get(r.ref)!);
}

/** Table order (rulebook): match record → game difference → goal difference → initial seed. */
export function sortTable(table: ClubTableRow[]): ClubTableRow[] {
  return [...table].sort(
    (a, b) =>
      b.wins - a.wins ||
      b.gameWins - b.gameLosses - (a.gameWins - a.gameLosses) ||
      b.goalsFor - b.goalsAgainst - (a.goalsFor - a.goalsAgainst) ||
      a.seed - b.seed,
  );
}

/** A table is complete once every team played every round. */
export function tableComplete(table: ClubTableRow[]): boolean {
  return table.length > 0 && table.every((r) => r.played >= table.length - 1);
}

// ---------------------------------------------------------------------------
// The event fields
// ---------------------------------------------------------------------------

/**
 * The refs a club event fields, in slot order (null: not decided yet).
 * Opens' finals interleave the two groups' qualifiers (g1 #1, g2 #1, …).
 */
export function clubFieldRefsFor(def: CareerEventDef, club: ClubSeasonState | null | undefined): string[] | null {
  const ref = def.club;
  if (!ref || !club) return null;
  const region = ref.region as Region;
  switch (ref.kind) {
    case "kopen":
    case "lopen": {
      const open = club.opens[openKeyFor(def.seasonIndex, ref.kind, region)];
      if (!open) return null;
      if (ref.phase === "swiss") return open.groups[(ref.group ?? 1) - 1] ?? null;
      const [a, b] = open.advanced;
      if (a.length === 0 || b.length === 0) return null;
      return a.flatMap((r, i) => (b[i] ? [r, b[i]] : [r]));
    }
    case "london":
      return club.londonSlots;
    case "league":
    case "chal": {
      const seats = (ref.kind === "league" ? club.league : club.challenger)[region];
      if (!seats || seats.length < 2) return null;
      return roundRobinPairs(seats, ref.round ?? 1).flat();
    }
    case "chalpo": {
      const table = club.tables[clubTableKey("chal", region)];
      if (!table || !tableComplete(table)) return null;
      return sortTable(table).slice(0, CLUB.challengerPlayoffTeams).map((r) => r.ref);
    }
    // rc.3 (§2.2–§2.3): a Cup round's ties in pair order; a Series stop's 16; the Finals' 8 in slot order.
    case "cup": {
      const slots = club.cup?.[region]?.rounds[(ref.round ?? 1) - 1];
      return slots && slots.length >= 2 ? slots : null;
    }
    case "series":
      return club.series?.[region]?.fields[String(ref.stop ?? 1)] ?? null;
    case "seriesfin":
      return club.series?.[region]?.finalsRefs ?? null;
    default:
      return club.finaleRefs;
  }
}

/** Every club event of a week that has a field to play (the AI resolution skips the rest). */
export function clubEventPlayable(def: CareerEventDef, club: ClubSeasonState | null | undefined): boolean {
  const refs = clubFieldRefsFor(def, club);
  if (!refs) return false;
  if (def.club?.kind === "league" || def.club?.kind === "chal") {
    return (def.club.round ?? 1) <= clubLeagueRoundsFor(def.club.region as Region);
  }
  if (def.club?.kind === "cup") return (def.club.round ?? 1) <= clubCupRoundsOf(def.club.region as Region);
  return true;
}

// ---------------------------------------------------------------------------
// Results → the club state
// ---------------------------------------------------------------------------

/** The order of an event's teams: placement, then the slot they started in. */
function orderOf(result: CompactEventResult, field: string[]): string[] {
  return [...result.rows]
    .sort(
      (a, b) =>
        placementRank(a.placement) - placementRank(b.placement) ||
        (field.indexOf(a.ref) < 0 ? 99 : field.indexOf(a.ref)) - (field.indexOf(b.ref) < 0 ? 99 : field.indexOf(b.ref)),
    )
    .map((r) => r.ref);
}

/**
 * Fold one played club event into the season's state (immutably). `state`
 * carries the series a matchday folds into its table.
 */
export function applyClubResult(
  club: ClubSeasonState,
  def: CareerEventDef,
  result: CompactEventResult,
  state: TournamentState,
): ClubSeasonState {
  const ref = def.club;
  if (!ref) return club;
  const next: ClubSeasonState = { ...club };
  const region = ref.region as Region;
  switch (ref.kind) {
    case "kopen":
    case "lopen": {
      const key = openKeyFor(def.seasonIndex, ref.kind, region);
      const open = club.opens[key];
      if (!open) return club;
      const o: ClubOpenState = { ...open, advanced: [...open.advanced], exits: [...open.exits] };
      if (ref.phase === "swiss") {
        const g = (ref.group ?? 1) - 1;
        // Rows of a Swiss-only event come in Swiss order (careerResults.compileEventResult).
        o.advanced[g] = result.rows.filter((r) => r.placement !== "swiss_exit").map((r) => r.ref);
        o.exits[g] = result.rows.filter((r) => r.placement === "swiss_exit").map((r) => r.ref);
      } else {
        const field = clubFieldRefsFor(def, club) ?? [];
        const [e1, e2] = o.exits;
        const exits = e1.flatMap((r, i) => (e2[i] ? [r, e2[i]] : [r]));
        o.order = [...orderOf(result, field), ...exits.filter((r) => !field.includes(r))];
        if (ref.kind === "kopen" && state.playoffs?.championTeamId) {
          next.kickoffChampions = { ...club.kickoffChampions, [region]: state.playoffs.championTeamId };
        }
      }
      next.opens = { ...club.opens, [key]: o };
      return next;
    }
    case "league":
    case "chal": {
      const key = clubTableKey(ref.kind, region);
      const seats = (ref.kind === "league" ? club.league : club.challenger)[region] ?? [];
      const table = club.tables[key] ?? emptyTable(seats);
      next.tables = { ...club.tables, [key]: foldMatchday(table, state) };
      return next;
    }
    case "chalpo":
      if (state.playoffs?.championTeamId) {
        next.challengerChampions = { ...club.challengerChampions, [region]: state.playoffs.championTeamId };
      }
      return next;
    // rc.3: a Cup round's winners (the final's champion); a Series stop's points; the Finals' champion.
    case "cup": {
      const cup = club.cup?.[region];
      if (!cup) return club;
      next.cup = { ...club.cup, [region]: cupFoldRound(cup, ref.round ?? 1, region, state) };
      return next;
    }
    case "series": {
      const series = club.series?.[region] ?? emptySeries();
      const champ = state.playoffs?.championTeamId ?? null;
      next.series = { ...club.series, [region]: seriesFoldStop(series, ref.stop ?? 1, club.partners[region] ?? [], result, champ) };
      return next;
    }
    case "seriesfin": {
      const series = club.series?.[region] ?? emptySeries();
      next.series = { ...club.series, [region]: { ...series, champion: state.playoffs?.championTeamId ?? null } };
      return next;
    }
    case "london": {
      next.londonPlacements = Object.fromEntries(result.rows.map((r) => [r.ref, r.placement]));
      const champ = state.playoffs?.championTeamId ?? null;
      next.londonWinnerRegion = champ ? clubRegionOf(club, champ) : null;
      return next;
    }
    default:
      next.finalePlacements = Object.fromEntries(result.rows.map((r) => [r.ref, r.placement]));
      return next;
  }
}

/**
 * The Club Finale's 16: each region's league top N (finaleSlots), one more
 * for London's winning region (R268), in region order.
 */
export function finaleRefsFor(club: ClubSeasonState): string[] {
  const refs: string[] = [];
  for (const region of REGION_ORDER) {
    const slots = (CLUB.finaleSlots[region] ?? 0) + (club.londonWinnerRegion === region ? CLUB.finaleLondonBonus : 0);
    const table = club.tables[clubTableKey("league", region)];
    const ranked = table ? sortTable(table).map((r) => r.ref) : (club.league[region] ?? []);
    refs.push(...ranked.slice(0, slots));
  }
  // No London winner region (defensive): the best league runner-up not in takes the 16th slot.
  if (refs.length < 16) {
    for (const region of REGION_ORDER) {
      const table = club.tables[clubTableKey("league", region)];
      for (const r of table ? sortTable(table) : []) {
        if (refs.length >= 16) break;
        if (!refs.includes(r.ref)) refs.push(r.ref);
      }
    }
  }
  return refs.slice(0, 16);
}

/** Final league rank (1-based) per ref, every region. */
export function leagueRanksOf(club: ClubSeasonState): Record<string, number> {
  const out: Record<string, number> = {};
  for (const region of REGION_ORDER) {
    const table = club.tables[clubTableKey("league", region)];
    if (table) sortTable(table).forEach((r, i) => (out[r.ref] = i + 1));
  }
  return out;
}

// ---------------------------------------------------------------------------
// Club Points (rulebook Attachment C) and prize money (Attachment D)
// ---------------------------------------------------------------------------

/** A placement's value in a table that names fewer placements (third/fourth → top4, top12 → swiss_exit). */
/** The Club Points one London / Club Finale placement pays (display: the lobby's rewards table). */
export function clubEventPoints(kind: "london" | "finale", placement: Placement): number {
  return pick(CLUB.clubPoints[kind], placement);
}

function pick(table: Record<string, number>, p: Placement): number {
  if (table[p] !== undefined) return table[p];
  if ((p === "third" || p === "fourth") && table.top4 !== undefined) return table.top4;
  if (p === "top4" && table.fourth !== undefined) return table.fourth;
  if (p === "top12" && table.swiss_exit !== undefined) return table.swiss_exit;
  return 0;
}

/** Club Points of every partner (London + league rank + Finale). */
export function clubPointsOf(club: ClubSeasonState): Record<string, number> {
  const ranks = leagueRanksOf(club);
  const out: Record<string, number> = {};
  for (const region of REGION_ORDER) {
    const size = CLUB.leagueSize[region] ?? 8;
    const leaguePts = size >= 12 ? CLUB.clubPoints.league12 : CLUB.clubPoints.league8;
    for (const ref of club.partners[region] ?? []) {
      const london = club.londonPlacements?.[ref];
      const finale = club.finalePlacements?.[ref];
      const rank = ranks[ref];
      out[ref] =
        (london ? pick(CLUB.clubPoints.london, london) : 0) +
        (rank ? (leaguePts[rank - 1] ?? 0) : 0) +
        (finale ? pick(CLUB.clubPoints.finale, finale) : 0);
    }
  }
  return out;
}

/** The Club Points leaderboard (partners), best first: points, then league rank, then ref. */
export function clubLeaderboard(club: ClubSeasonState): { ref: string; points: number }[] {
  const pts = clubPointsOf(club);
  const ranks = leagueRanksOf(club);
  return Object.entries(pts)
    .map(([ref, points]) => ({ ref, points }))
    .sort((a, b) => b.points - a.points || (ranks[a.ref] ?? 99) - (ranks[b.ref] ?? 99) || a.ref.localeCompare(b.ref));
}

/** Real dollars → game money (realToGame × the prize index × the difficulty's prize multiplier). */
export function clubMoney(real: number, seasonIndex: number, difficulty: CareerDifficulty): number {
  if (real <= 0) return 0;
  const raw = real * CLUB.prizes.realToGame * moneyIndex(seasonIndex, "prizes") * CAREER_ECONOMY.prizeMult[difficulty];
  return Math.max(CAREER_ECONOMY.roundQuantum, quantize(raw));
}

/** An event's own prize (London, the Finale, an Open's finals, the Challenger playoffs); league rounds pay at the end. */
export function clubEventPrize(ref: ClubEventRef, placement: Placement, seasonIndex: number, difficulty: CareerDifficulty): number {
  // rc.3: the Regional Cup and the Regional Series pay their own tables, not lifted (R295 is the real events').
  if (ref.kind === "cup" || ref.kind === "series" || ref.kind === "seriesfin") {
    return clubMoney(pyramidPrizeReal(ref, placement) * CLUB.pyramid.prizeLift, seasonIndex, difficulty);
  }
  return liftedMoney(clubEventPrizeReal(ref, placement), seasonIndex, difficulty);
}

/**
 * rc.3 (§2.2–§2.3): a Cup tie won pays the round's prize (keyed by the teams
 * left; the final's is the champion's), a lost one nothing; a Series stop and
 * its Finals pay by placement.
 */
function pyramidPrizeReal(ref: ClubEventRef, placement: Placement): number {
  const P = CLUB.pyramid;
  switch (ref.kind) {
    case "cup": {
      if (placement === "swiss_exit") return 0;
      const left = clubCupTeamsLeftOf((ref.region ?? "EU") as Region, ref.round ?? 1);
      return P.cup.prizes[left] ?? 0;
    }
    case "series":
      return pick(P.series.stopPrizes, placement);
    case "seriesfin":
      return pick(P.series.finalsPrizes, placement);
    default:
      return 0;
  }
}

/** R295: a placement prize pays CLUB.prizes.eventLift × its table value (the leaderboard does not). */
function liftedMoney(real: number, seasonIndex: number, difficulty: CareerDifficulty): number {
  return clubMoney(real * CLUB.prizes.eventLift, seasonIndex, difficulty);
}

/** An event's prize in table (real) dollars, before the lift and the money index. */
function clubEventPrizeReal(ref: ClubEventRef, placement: Placement): number {
  const P = CLUB.prizes;
  switch (ref.kind) {
    case "london":
      return pick(P.london, placement);
    case "finale":
      return pick(P.finale, placement);
    case "kopen":
    case "lopen":
      return ref.phase === "finals" ? (P.open[placement] ?? (placement === "third" || placement === "fourth" ? P.open.top4 : 0)) : 0;
    case "chalpo":
      return pick(P.challengerPlayoffs, placement);
    default:
      return 0;
  }
}

/** A League / Challenger League's end-of-table prize for rank `rank` (1-based). */
export function clubTablePrize(kind: "league" | "chal", region: Region, rank: number, seasonIndex: number, difficulty: CareerDifficulty): number {
  const size = CLUB.leagueSize[region] ?? 8;
  const table = size >= 12 ? CLUB.prizes.league12 : CLUB.prizes.league8;
  const real = (table[rank - 1] ?? 0) * (kind === "chal" ? CLUB.prizes.challengerTableShare : 1);
  return liftedMoney(real, seasonIndex, difficulty);
}

/** rc.3 (§2.4): a League / Challenger table's whole prize pool (every rank's `clubTablePrize`). */
export function clubTablePool(kind: "league" | "chal", region: Region, seasonIndex: number, difficulty: CareerDifficulty): number {
  const size = CLUB.leagueSize[region] ?? 8;
  let pool = 0;
  for (let rank = 1; rank <= size; rank++) pool += clubTablePrize(kind, region, rank, seasonIndex, difficulty);
  return pool;
}

/**
 * rc.3 (§2.4): a table's fee unit — `feeShare` of its pool over every unit
 * the season pays (each series pays a win and a loss: winUnits + lossUnits,
 * and a single round robin has n(n−1)/2 series).
 */
export function clubFeeUnit(kind: "league" | "chal", region: Region, seasonIndex: number, difficulty: CareerDifficulty): number {
  const F = CLUB.pyramid.fees;
  const n = CLUB.leagueSize[region] ?? 8;
  const units = ((F.winUnits + F.lossUnits) * n * (n - 1)) / 2;
  return quantize((clubTablePool(kind, region, seasonIndex, difficulty) * F.feeShare) / units);
}

/** rc.3 (§2.4): one series' match fee — a win pays `winUnits`, a loss `lossUnits` (2 : 1). */
export function clubMatchFee(kind: "league" | "chal", region: Region, won: boolean, seasonIndex: number, difficulty: CareerDifficulty): number {
  const F = CLUB.pyramid.fees;
  return clubFeeUnit(kind, region, seasonIndex, difficulty) * (won ? F.winUnits : F.lossUnits);
}

/**
 * rc.3 (§2.4): the end-of-table prize once the fees are paid — the rest of
 * the pool, shared in the table's own proportions; the rounding remainder
 * goes to the top, so fees + end prizes over a whole table = the pool exactly.
 */
export function clubTableEndPrize(kind: "league" | "chal", region: Region, rank: number, seasonIndex: number, difficulty: CareerDifficulty): number {
  const F = CLUB.pyramid.fees;
  const n = CLUB.leagueSize[region] ?? 8;
  if (rank < 1 || rank > n) return 0;
  const pool = clubTablePool(kind, region, seasonIndex, difficulty);
  if (pool <= 0) return 0;
  const fees = (clubFeeUnit(kind, region, seasonIndex, difficulty) * (F.winUnits + F.lossUnits) * n * (n - 1)) / 2;
  const rest = pool - fees;
  const share = (r: number) => quantize((clubTablePrize(kind, region, r, seasonIndex, difficulty) * rest) / pool);
  if (rank > 1) return share(rank);
  let others = 0;
  for (let r = 2; r <= n; r++) others += share(r);
  return rest - others;
}

/** rc.3 (§2.4): the ledger name of a partner-share installment (the screens name it from copy). */
export const CLUB_PARTNER_SHARE_REF = "Partner share";

/** rc.3 (§2.4): one installment of a partner's share (the leaderboard floor advanced in equal parts). */
export function clubShareInstallment(seasonIndex: number, difficulty: CareerDifficulty): number {
  return quantize(clubMoney(CLUB.prizes.leaderboardRest, seasonIndex, difficulty) / CLUB.pyramid.partnerShare.installments);
}

/** rc.3 (§2.4): the weeks a partner's share is paid (W1, 5, 9, …, 29). */
export function clubShareWeeks(): number[] {
  const S = CLUB.pyramid.partnerShare;
  return Array.from({ length: S.installments }, (_, i) => S.firstWeek + i * S.everyWeeks);
}

/** The Club Points leaderboard prize for rank `rank` (1-based; ranks past the paid ones get nothing). */
export function clubLeaderboardPrize(rank: number, seasonIndex: number, difficulty: CareerDifficulty): number {
  const P = CLUB.prizes;
  if (rank < 1 || rank > P.leaderboardPaidRanks) return 0;
  return clubMoney(P.leaderboard[rank - 1] ?? P.leaderboardRest, seasonIndex, difficulty);
}

/** rc.3: final Challenger League rank (1-based) per ref, every region (the next Cup's order of entry). */
export function challengerRanksOf(club: ClubSeasonState): Record<string, number> {
  const out: Record<string, number> = {};
  for (const region of REGION_ORDER) {
    const table = club.tables[clubTableKey("chal", region)];
    if (table) sortTable(table).forEach((r, i) => (out[r.ref] = i + 1));
  }
  return out;
}

/** What a club season leaves for the next (R272, London seeding, promotion; rc.3: the Cup's order, the Series seat). */
/**
 * v2.3.0: a job change at the rollover. Last season's summary calls the club the manager left "user";
 * from the next season on it is an AI org (`leftRef`, or gone when nothing was left behind), and the
 * org he took (`takenRef`) is his. Swaps the two in every ref the next season reads, so the left club
 * keeps its own seat and record, and the manager inherits his new org's.
 */
export function swapClubRefs(summary: ClubSeasonSummary, leftRef: string | null, takenRef: string | null): ClubSeasonSummary {
  const map = (ref: string): string | null => (ref === "user" ? leftRef : takenRef !== null && ref === takenRef ? "user" : ref);
  const byRegion = (rec: Partial<Record<Region, string>>) => {
    const out: Partial<Record<Region, string>> = {};
    for (const region of REGION_ORDER) {
      const ref = rec[region];
      const next = ref === undefined ? null : map(ref);
      if (next !== null) out[region] = next;
    }
    return out;
  };
  const keyed = <T>(rec: Record<string, T>) => {
    const out: Record<string, T> = {};
    for (const [ref, v] of Object.entries(rec)) {
      const next = map(ref);
      if (next !== null) out[next] = v;
    }
    return out;
  };
  const partners: Partial<Record<Region, string[]>> = {};
  for (const region of REGION_ORDER) {
    const refs = summary.partners[region];
    if (refs) partners[region] = refs.map(map).filter((r): r is string => r !== null);
  }
  return {
    ...summary,
    partners,
    clubPoints: keyed(summary.clubPoints),
    kickoffChampions: byRegion(summary.kickoffChampions),
    challengerChampions: byRegion(summary.challengerChampions),
    finalePlacements: keyed(summary.finalePlacements),
    leagueRank: keyed(summary.leagueRank),
    ...(summary.challengerRank ? { challengerRank: keyed(summary.challengerRank) } : {}),
    ...(summary.seriesChampions ? { seriesChampions: byRegion(summary.seriesChampions) } : {}),
  };
}

export function summarizeClubSeason(club: ClubSeasonState): ClubSeasonSummary {
  const seriesChampions: Partial<Record<Region, string>> = {};
  for (const region of REGION_ORDER) {
    const champ = club.series?.[region]?.champion;
    if (champ) seriesChampions[region] = champ;
  }
  return {
    seasonIndex: club.seasonIndex,
    partners: club.partners,
    clubPoints: clubPointsOf(club),
    kickoffChampions: club.kickoffChampions,
    challengerChampions: club.challengerChampions,
    finalePlacements: club.finalePlacements ?? {},
    leagueRank: leagueRanksOf(club),
    ...(club.pyramid ? { challengerRank: challengerRanksOf(club), seriesChampions } : {}),
  };
}
