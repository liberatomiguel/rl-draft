/**
 * Club era rc.3 (docs/club-era/SPEC-PYRAMID.md §2, R317–R334): the regional
 * pyramid under the Club League — the Regional Cup (a knockout, every region)
 * and the Regional Series (an open circuit of Sunday stops and its Finals).
 * Both are the game's own competitions. Pure and deterministic: the store
 * (careerFlow's club section) calls these on the right Mondays and after each
 * event; clubEra.ts reads the state for the fields and folds the results.
 *
 * Nothing here runs on an rc.2 club season (`ClubSeasonState.pyramid` unset).
 */
import { CAREER_CLUB } from "@/config/balance";
import type { Rng } from "@/lib/rng";
import type { Placement, Region, TournamentState } from "../types";
import { clubCupRoundsOf, clubCupSizeOf } from "./calendar";
import { isLocalRef, localOverflowRefs, localSceneRefs } from "./localScene";
import { derivedFloat } from "./seeds";
import type { CareerEventDef, ClubCupState, ClubSeasonState, ClubSeriesState, CompactEventResult } from "./types";

const PYR = CAREER_CLUB.pyramid;

/** A Regional Cup round's id (`{s}:club:cup:{r}:r{n}`). */
export function isClubCupId(id: string): boolean {
  return id.includes(":club:cup:");
}

/** A Regional Series stop or its Finals (`{s}:club:series:…`, `{s}:club:seriesfin:…`). */
export function isClubSeriesId(id: string): boolean {
  return id.includes(":club:series:") || id.includes(":club:seriesfin:");
}

/** The orgs of a region the pyramid's fields draw from: its AI orgs, plus the user in the user's region. */
export function pyramidCandidatesOf(orgs: readonly string[], region: Region, userRegion: Region): string[] {
  return region === userRegion && !orgs.includes("user") ? [...orgs, "user"] : [...orgs];
}

/** Strongest first (ties: the ref), the order every pyramid field fills by. */
function byStrength(strength: (ref: string) => number): (a: string, b: string) => number {
  return (a, b) => strength(b) - strength(a) || a.localeCompare(b);
}

/** Local sides to fill a short field (`taken` never repeats; the pool is the region's scene, then overflow). */
function localsFor(region: Region, seasonIndex: number, need: number, taken: ReadonlySet<string>, offset = 0): string[] {
  const out: string[] = [];
  const pool = [...localSceneRefs(region, seasonIndex), ...localOverflowRefs(region, seasonIndex, offset + need + taken.size + 1)];
  for (const ref of pool.slice(offset)) {
    if (out.length >= need) break;
    if (!taken.has(ref) && !out.includes(ref)) out.push(ref);
  }
  return out;
}

// ---------------------------------------------------------------------------
// Regional Cup (§2.2)
// ---------------------------------------------------------------------------

export function emptyCup(): ClubCupState {
  return { entrants: [], rounds: [], winners: [], champion: null };
}

/**
 * A region's Cup field in entry order (§2.2): the partners, last season's
 * league non-partners (by rank), last season's Challenger (by rank), then the
 * strongest remaining orgs — cut to the field less its circuit seats — then
 * the Regional Series leaders after stop 2 not already in, then strength,
 * then local sides. The first club season has no last season.
 */
export function cupEntrantsFor(
  club: ClubSeasonState,
  input: {
    region: Region;
    seasonIndex: number;
    /** The region's orgs (pyramidCandidatesOf). */
    candidates: string[];
    strength: (ref: string) => number;
    /** The Series points leaders, best first (seriesStandingsOf). */
    circuit: string[];
  },
): string[] {
  const { region, candidates, strength } = input;
  const size = clubCupSizeOf(region);
  const circuitSeats = Math.min(size, PYR.cup.circuitSeats[region] ?? 4);
  const pool = new Set(candidates);
  const out: string[] = [];
  // Only this season's orgs: a local side of last season's tables is not a club.
  const add = (ref: string) => {
    if (!out.includes(ref) && pool.has(ref)) out.push(ref);
  };
  const partners = [...(club.partners[region] ?? [])].sort(byStrength(strength));
  for (const ref of partners) add(ref);
  const prev = club.previous;
  const partnerSet = new Set(partners);
  if (prev) {
    const ranked = (ranks: Record<string, number> | undefined) =>
      Object.entries(ranks ?? {})
        .filter(([ref]) => pool.has(ref) && !partnerSet.has(ref))
        .sort((a, b) => a[1] - b[1] || a[0].localeCompare(b[0]))
        .map(([ref]) => ref);
    for (const ref of ranked(prev.leagueRank)) add(ref);
    for (const ref of ranked(prev.challengerRank)) add(ref);
  }
  const rest = candidates.filter((r) => !out.includes(r)).sort(byStrength(strength));
  for (const ref of rest) {
    if (out.length >= size - circuitSeats) break;
    add(ref);
  }
  out.length = Math.min(out.length, size - circuitSeats);
  for (const ref of input.circuit) {
    if (out.length >= size) break;
    add(ref);
  }
  for (const ref of candidates.filter((r) => !out.includes(r)).sort(byStrength(strength))) {
    if (out.length >= size) break;
    add(ref);
  }
  if (out.length < size) out.push(...localsFor(region, input.seasonIndex, size - out.length, new Set(out)));
  return out.slice(0, size);
}

/**
 * Round 1's draw (§2.2): the top half of the entry order against the bottom
 * half shuffled, so a partner meets a smaller club. Slot order: pairs.
 */
export function cupFirstDraw(entrants: string[], rng: Rng): string[] {
  const half = entrants.length / 2;
  const top = entrants.slice(0, half);
  const bottom = rng.shuffle(entrants.slice(half));
  return top.flatMap((ref, i) => [ref, bottom[i]]);
}

/**
 * A later round's pairs. rc.5 (R438): with `cup.fixedBracket` the winners in
 * pair order (the winner of tie 1 meets the winner of tie 2: the bracket is
 * known from round 1); without it, rc.3's open draw (FA Cup style).
 */
export function cupOpenDraw(winners: string[], rng: Rng): string[] {
  return PYR.cup.fixedBracket ? [...winners] : rng.shuffle(winners);
}

/** The round of a Cup to draw next (1-based), or null when every round is drawn or the last one is unplayed. */
export function cupRoundToDraw(cup: ClubCupState | undefined, region: Region): number | null {
  if (!cup || cup.entrants.length === 0) return null;
  const next = cup.rounds.length + 1;
  if (next > clubCupRoundsOf(region)) return null;
  if (next === 1) return 1;
  return cup.winners.length === cup.rounds.length ? next : null;
}

/** A played Cup round folded in: its winners in pair order (a round bracket's series come in pair order), the final's champion. */
export function cupFoldRound(cup: ClubCupState, round: number, region: Region, state: TournamentState): ClubCupState {
  const series = state.playoffs?.rounds[0]?.series ?? [];
  const winners = series.map((s) => s.winnerTeamId);
  const next: ClubCupState = { ...cup, winners: [...cup.winners] };
  next.winners[round - 1] = winners;
  if (round >= clubCupRoundsOf(region) && winners.length === 1) next.champion = winners[0];
  return next;
}

/**
 * A "big" side in the Cup's upset story (§2.5): a partner or a league side
 * (before this season's seats are set: a side of last season's league). A tie
 * a big side loses to a side that is not big is an upset (the news and the
 * bracket read the same rule).
 */
export function cupBigSideOf(club: ClubSeasonState, region: Region): (ref: string) => boolean {
  const prev = club.previous?.leagueRank ?? {};
  const seated = Object.keys(club.league).length > 0;
  return (ref) =>
    (club.partners[region] ?? []).includes(ref) || (club.league[region] ?? []).includes(ref) || (!seated && prev[ref] !== undefined);
}

/** The ties a Cup round lost: [winner, loser] per tie (the upset story reads these). */
export function cupTiesOf(cup: ClubCupState, round: number): [string, string][] {
  const slots = cup.rounds[round - 1] ?? [];
  const winners = cup.winners[round - 1] ?? [];
  const out: [string, string][] = [];
  for (let i = 0; i + 1 < slots.length; i += 2) {
    const w = winners[i / 2];
    if (!w) continue;
    out.push([w, w === slots[i] ? slots[i + 1] : slots[i]]);
  }
  return out;
}

// ---------------------------------------------------------------------------
// Regional Series (§2.3)
// ---------------------------------------------------------------------------

export function emptySeries(): ClubSeriesState {
  return { points: {}, fields: {}, winners: {}, opensSeeds: null, finalsRefs: null, champion: null };
}

/** Is `ref` free to enter a Series stop in `week`: a non-partner, and no League / Challenger seat in W15–25. */
export function seriesEligible(club: ClubSeasonState, region: Region, ref: string, week: number): boolean {
  if ((club.partners[region] ?? []).includes(ref)) return false;
  const [from, to] = PYR.series.leagueBusy;
  if (week >= from && week <= to) {
    if ((club.league[region] ?? []).includes(ref) || (club.challenger[region] ?? []).includes(ref)) return false;
  }
  return true;
}

/** Does a stop invite the partners (W2, W3, W7, W8, W27)? */
export function seriesPartnerStop(stop: number): boolean {
  return PYR.series.partnerStops.includes(stop);
}

/**
 * Is the user in a stop's field (§2.3): entered by default, unless withdrawn.
 * A partner only at the stops that invite the partners; anyone else while
 * eligible. v2.3.0 (R442, Miguel: "a participação já deve ser garantida"): a
 * partner's invitation is no longer accepted one stop at a time (it was
 * declined by default); the old `accepted` list is read by nothing.
 */
export function seriesUserIn(club: ClubSeasonState, region: Region, stop: number, week: number): boolean {
  const choice = club.seriesUser ?? { withdrawn: [], accepted: [] };
  if (choice.withdrawn.includes(stop)) return false;
  if ((club.partners[region] ?? []).includes("user")) return seriesPartnerStop(stop);
  return seriesEligible(club, region, "user", week);
}

/** An AI partner's answer to a stop's invitation (seeded per partner and stop). */
export function aiPartnerAccepts(careerSeed: number, seasonIndex: number, region: Region, stop: number, ref: string): boolean {
  return derivedFloat(careerSeed, `clubseries:${seasonIndex}:${region}:${stop}:${ref}`) < PYR.series.aiPartnerAccept;
}

/** The points table, best first: points (> 0 only), then strength, then the ref. */
export function seriesStandingsOf(series: ClubSeriesState | undefined, strength: (ref: string) => number): string[] {
  const points = series?.points ?? {};
  return Object.keys(points)
    .filter((ref) => (points[ref] ?? 0) > 0)
    .sort((a, b) => points[b] - points[a] || byStrength(strength)(a, b));
}

/**
 * A stop's 16 (§2.3): the invited partners that accept (seeds: prize and
 * form, no points), the user when in, then the eligible orgs by points, then
 * strength, then local sides. `userIn` is the caller's read of the user's
 * choice (entered by default / invitation accepted) AND eligibility.
 */
export function seriesFieldFor(
  club: ClubSeasonState,
  input: {
    region: Region;
    seasonIndex: number;
    stop: number;
    week: number;
    candidates: string[];
    strength: (ref: string) => number;
    careerSeed: number;
    userIn: boolean;
  },
): string[] {
  const { region, stop, week, strength } = input;
  const size = PYR.series.fieldSize;
  const series = club.series?.[region];
  const points = series?.points ?? {};
  const out: string[] = [];
  if (seriesPartnerStop(stop)) {
    const partners = [...(club.partners[region] ?? [])].filter((r) => r !== "user").sort(byStrength(strength));
    for (const ref of partners) {
      if (input.candidates.includes(ref) && aiPartnerAccepts(input.careerSeed, input.seasonIndex, region, stop, ref)) out.push(ref);
    }
  }
  if (input.userIn) out.push("user");
  const eligible = input.candidates
    .filter((r) => r !== "user" && !out.includes(r) && seriesEligible(club, region, r, week))
    .sort((a, b) => (points[b] ?? 0) - (points[a] ?? 0) || byStrength(strength)(a, b));
  for (const ref of eligible) {
    if (out.length >= size) break;
    out.push(ref);
  }
  if (out.length < size) out.push(...localsFor(region, input.seasonIndex, size - out.length, new Set(out), stop * 3));
  return out.slice(0, size);
}

/** R480: the opening knockout of this stop, when the save has one (created with the career, never added later). */
function openingOf(club: ClubSeasonState | null | undefined, region: Region | undefined, stop: number | undefined) {
  const o = club?.opening;
  return o && o.region === region && o.stop === (stop ?? 1) ? o : null;
}

/** R480: the sides a played opening knockout left out of the stop (none for any other stop). */
export function openingOutOf(club: ClubSeasonState, region: Region, stop: number | undefined): readonly string[] {
  return openingOf(club, region, stop)?.out ?? [];
}

/**
 * R480: a Series stop's def as this save plays it. The calendar only knows the
 * 16-team stop; a taken-over club's first one is a knockout of eight, unless
 * the user withdrew (its field is then the usual 16).
 */
export function withClubOpening(def: CareerEventDef, club: ClubSeasonState | null | undefined): CareerEventDef {
  if (def.club?.kind !== "series") return def;
  const region = def.club.region as Region;
  if (!openingOf(club, region, def.club.stop)) return def;
  const field = club?.series?.[region]?.fields[String(def.club.stop ?? 1)];
  if (field && field.length !== PYR.series.opening.fieldSize) return def;
  return { ...def, layout: { stage: "none", bracket: "single8" } };
}

/**
 * R480: the opening knockout's eight, in slot order, out of the stop's 16: one
 * side of each pair by strength (seeded; the favourite always), the user kept. The user's first
 * rival is the side nearest to it in strength, so no club opens against the
 * favourite; the strongest of the others waits in the other half.
 */
export function openingKnockoutFor(field: string[], strength: (ref: string) => number, rng: Rng): { slots: string[]; out: string[] } {
  const ranked = [...field].sort(byStrength(strength));
  const picked: string[] = [];
  for (let i = 0; i + 1 < ranked.length; i += 2) {
    const pair = [ranked[i], ranked[i + 1]];
    // The favourite always plays: a draw without it would hand the title to the next clubs down.
    const draw = rng.next() < 0.5 || i === 0 ? pair[0] : pair[1];
    picked.push(pair.includes("user") ? "user" : draw);
  }
  const mine = strength("user");
  const others = picked.filter((r) => r !== "user");
  const near = [...others].sort((a, b) => Math.abs(strength(a) - mine) - Math.abs(strength(b) - mine) || a.localeCompare(b))[0];
  const rest = others.filter((r) => r !== near);
  return {
    slots: ["user", near, rest[1], rest[4], rest[0], rest[5], rest[2], rest[3]],
    out: ranked.filter((r) => !picked.includes(r)),
  };
}

/** Points for a placement (third / fourth read as top4 where the table has none, and back). */
function pointsFor(table: Record<string, number>, p: Placement): number {
  if (table[p] !== undefined) return table[p];
  if ((p === "third" || p === "fourth") && table.top4 !== undefined) return table.top4;
  if (p === "top4") return table.fourth ?? table.third ?? 0;
  if (p === "top12") return table.swiss_exit ?? 0;
  return 0;
}

/** A Series stop's points per placement (the region's table). */
export function seriesStopPoints(placement: Placement): number {
  return pointsFor(PYR.series.points, placement);
}

/** A played stop folded in: points to the non-partner orgs (local sides earn none), the stop's champion. */
export function seriesFoldStop(
  series: ClubSeriesState,
  stop: number,
  partners: readonly string[],
  result: CompactEventResult,
  champion: string | null,
  /** R480: the sides the opening knockout's short draw left out: the first exit's points, like any of the 16. */
  leftOut: readonly string[] = [],
): ClubSeriesState {
  const points = { ...series.points };
  for (const ref of leftOut) {
    if (partners.includes(ref) || isLocalRef(ref)) continue;
    points[ref] = (points[ref] ?? 0) + seriesStopPoints("swiss_exit");
  }
  for (const row of result.rows) {
    if (partners.includes(row.ref) || isLocalRef(row.ref)) continue;
    const pts = seriesStopPoints(row.placement);
    if (pts > 0) points[row.ref] = (points[row.ref] ?? 0) + pts;
  }
  return { ...series, points, winners: champion ? { ...series.winners, [String(stop)]: champion } : series.winners };
}

/**
 * The non-partners already holding a league seat before the League Open: the Kick-Off champion,
 * last season's Challenger champion (R270) and the sides that kept their seat (R451, P2).
 */
export function directLeagueSeatsOf(club: ClubSeasonState, region: Region): string[] {
  const out: string[] = [];
  const ko = club.kickoffChampions[region];
  if (ko) out.push(ko);
  const promoted = club.promoted[region];
  if (promoted && !out.includes(promoted)) out.push(promoted);
  for (const ref of club.retained?.[region] ?? []) if (!out.includes(ref)) out.push(ref);
  return out;
}

/**
 * The W12 cut (§2.3, R280): the points top 4 that hold no seat yet go
 * straight to the League Open (they skip its open phase). Local sides never.
 */
export function seriesOpensSeedsFor(
  club: ClubSeasonState,
  region: Region,
  strength: (ref: string) => number,
): string[] {
  const seated = new Set<string>([...(club.partners[region] ?? []), ...directLeagueSeatsOf(club, region)]);
  return seriesStandingsOf(club.series?.[region], strength)
    .filter((r) => !seated.has(r) && !isLocalRef(r))
    .slice(0, PYR.series.opensSeeds);
}

/**
 * The Series Finals' 8 (W29): the points top 8 (non-partners), filled by
 * the strongest free orgs, then local sides; in the hybrid bracket's slot
 * order (seeds 1–4 in the upper round: 1v4, 2v3; 5–8 in the lower: 5v8, 6v7).
 */
export function seriesFinalsRefsFor(
  club: ClubSeasonState,
  input: { region: Region; seasonIndex: number; candidates: string[]; strength: (ref: string) => number },
): string[] {
  const { region, strength } = input;
  const size = PYR.series.finalsSize;
  const partners = new Set(club.partners[region] ?? []);
  const ranked = seriesStandingsOf(club.series?.[region], strength).filter((r) => !partners.has(r));
  const seeds = ranked.slice(0, size);
  for (const ref of input.candidates.filter((r) => !partners.has(r) && !seeds.includes(r)).sort(byStrength(strength))) {
    if (seeds.length >= size) break;
    seeds.push(ref);
  }
  if (seeds.length < size) seeds.push(...localsFor(region, input.seasonIndex, size - seeds.length, new Set(seeds), 40));
  const s = seeds.slice(0, size);
  return [s[0], s[3], s[1], s[2], s[4], s[7], s[5], s[6]];
}
