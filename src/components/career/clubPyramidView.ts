/**
 * Club era rc.3 (front C, SPEC-PYRAMID §4): the screens' reads of the regional
 * pyramid and the club money — the Regional Cup as a bracket, the Regional
 * Series as a points table with its cut lines, the user's Series entry, the
 * result of a club series (the table movement and the money) and the ledger's
 * club lines. Pure reads of the save (engine/career/clubPyramid, clubEra);
 * no rule lives here.
 */

import { CAREER_CLUB } from "@/config/balance";
import type { CareerCopy } from "@/content/careerCopy";
import {
  clubCupRoundsOf,
  clubCupSizeOf,
  clubCupTeamsLeftOf,
  clubEventDef,
  clubRefOfEventName,
  dayOfWeekOf,
  firstDayOfWeek,
  weekOfDay,
} from "@/engine/career/calendar";
import {
  CLUB_PARTNER_SHARE_REF,
  clubEventPrize,
  clubMatchFee,
  clubShareInstallment,
  clubShareWeeks,
  clubTableKey,
  clubUserStatus,
  foldMatchday,
  sortTable,
} from "@/engine/career/clubEra";
import { cupBigSideOf, seriesPartnerStop, seriesStandingsOf, seriesUserIn } from "@/engine/career/clubPyramid";
import type { ActiveEventState, CareerSave, ClubEventRef, ClubSeasonState, LedgerEntry } from "@/engine/career/types";
import type { Region } from "@/engine/types";
import { clubSeriesEntryBlockOf, clubStrengthOf, type ClubSeriesEntryBlock } from "@/store/careerFlow";
import { prizeOf } from "@/store/sagaFlow";

const PYR = CAREER_CLUB.pyramid;

// ---------------------------------------------------------------------------
// The Regional Cup bracket
// ---------------------------------------------------------------------------

export interface CupTieView {
  a: string | null;
  b: string | null;
  /** Null until the tie is played. */
  winner: string | null;
  /** A big side (partner or league) knocked out by a side that is not (cupBigSideOf). */
  upset: boolean;
  user: boolean;
  /** rc.5 (R438): a side not known yet, as the two clubs of the tie it comes from (fixed bracket only). */
  fromA?: [string, string] | null;
  fromB?: [string, string] | null;
}

export interface CupRoundView {
  round: number;
  /** Teams left in it (32, 16, 8, 4, 2 = the final). */
  left: number;
  week: number;
  /** The tie day (Wednesday; the final a Saturday). */
  day: number;
  final: boolean;
  drawn: boolean;
  played: boolean;
  ties: CupTieView[];
  /** The clubs in the round before its draw, once the round before is played (empty: not known yet). */
  pool: string[];
}

export type CupUserStatus = "notIn" | "drawPending" | "alive" | "out" | "champion";

export interface CupBracketView {
  region: Region;
  size: number;
  rounds: CupRoundView[];
  champion: string | null;
  /** The draw's day (Monday of the draw week). */
  drawDay: number;
  user: {
    status: CupUserStatus;
    /** Alive: the round it plays next; out: the round it lost (1-based). */
    round: number | null;
  };
}

/** A region's Regional Cup as rounds of ties, the user's path and the upsets marked. Null outside a pyramid season. */
export function cupBracketViewOf(save: CareerSave, club: ClubSeasonState, region: Region): CupBracketView | null {
  if (!club.pyramid) return null;
  const cup = club.cup?.[region];
  const size = clubCupSizeOf(region);
  const total = clubCupRoundsOf(region);
  const big = cupBigSideOf(club, region);
  const s = save.clock.seasonIndex;
  const rounds: CupRoundView[] = [];
  const fixed = PYR.cup.fixedBracket; // rc.5 (R438)
  let prevTies: CupTieView[] = [];
  for (let r = 1; r <= total; r++) {
    const slots = cup?.rounds[r - 1] ?? [];
    const winners = cup?.winners[r - 1] ?? [];
    const n = clubCupTeamsLeftOf(region, r) / 2;
    // Before the draw: the round before's winners are the field; a final of two is already a tie.
    const before = r > 1 ? (cup?.winners[r - 2] ?? []) : [];
    const pool = slots.length === 0 && before.length === n * 2 ? [...before] : [];
    // rc.5 (R438): a fixed bracket knows its pairs as soon as the round before is played.
    const known = pool.length === 2 || (fixed && pool.length > 0) ? pool : slots;
    const ties: CupTieView[] = [];
    // rc.5 (R438): an unknown side reads the tie it comes from (its winner once played, else its two clubs).
    const feed = (i: number): { ref: string | null; from: [string, string] | null } => {
      const t = prevTies[i];
      if (!fixed || !t) return { ref: null, from: null };
      if (t.winner) return { ref: t.winner, from: null };
      return { ref: null, from: t.a && t.b ? [t.a, t.b] : null };
    };
    for (let i = 0; i < n; i++) {
      const fa = known[2 * i] ? null : feed(2 * i);
      const fb = known[2 * i + 1] ? null : feed(2 * i + 1);
      const a = known[2 * i] ?? fa?.ref ?? null;
      const b = known[2 * i + 1] ?? fb?.ref ?? null;
      const winner = winners[i] ?? null;
      const loser = winner ? (winner === a ? b : a) : null;
      ties.push({
        a,
        b,
        winner,
        upset: Boolean(winner && loser && big(loser) && !big(winner)),
        user: a === "user" || b === "user",
        ...(fa?.from ? { fromA: fa.from } : {}),
        ...(fb?.from ? { fromB: fb.from } : {}),
      });
    }
    prevTies = ties;
    const def = clubEventDef(s, { kind: "cup", region, round: r });
    rounds.push({
      round: r,
      left: clubCupTeamsLeftOf(region, r),
      week: def.week,
      day: def.day,
      final: r === total,
      drawn: slots.length > 0 || pool.length === 2 || (fixed && pool.length > 0), // rc.5 (R438): a fixed bracket's pairs are known
      played: winners.length > 0,
      ties,
      pool,
    });
  }
  const entrants = cup?.entrants ?? [];
  let status: CupUserStatus = entrants.length === 0 ? "drawPending" : entrants.includes("user") ? "alive" : "notIn";
  let round: number | null = null;
  if (status === "alive") {
    if (cup?.champion === "user") status = "champion";
    for (const rv of rounds) {
      const tie = rv.ties.find((t) => t.user);
      if (rv.played && tie && tie.winner && tie.winner !== "user") {
        status = "out";
        round = rv.round;
        break;
      }
      if (!rv.played) {
        round = rv.round;
        break;
      }
    }
  }
  return {
    region,
    size,
    rounds,
    champion: cup?.champion ?? null,
    drawDay: firstDayOfWeek(PYR.cup.drawWeek),
    user: { status, round },
  };
}

/** A Cup round's name from its stakes label ("r32" | "r16" | "qf" | "sf" | "final"). */
export function cupRoundNameOf(C: Pick<CareerCopy, "clubEra">, roundLabel: string | undefined): string {
  const left = roundLabel === "final" ? 2 : roundLabel === "sf" ? 4 : roundLabel === "qf" ? 8 : Number(String(roundLabel ?? "").replace(/^r/, "")) || 0;
  return C.clubEra.pyramid.cupRound(left);
}

// ---------------------------------------------------------------------------
// The Regional Series points table
// ---------------------------------------------------------------------------

export interface SeriesRowView {
  ref: string;
  rank: number;
  points: number;
  user: boolean;
  /** Stops won this season. */
  wins: number;
  /** Took a Cup seat (in the Cup's field). */
  cup: boolean;
  /** Seeded into the League Opens' Swiss at the W12 cut. */
  seeded: boolean;
  /** In the Series Finals' eight. */
  finals: boolean;
}

export interface SeriesTableView {
  region: Region;
  rows: SeriesRowView[];
  stopsPlayed: number;
  stopsTotal: number;
  /** The next stop not yet played (null after the last one). */
  next: { stop: number; week: number; day: number } | null;
  /** Projected lines (rank after which the line is drawn) while their cut is still ahead; null once it is made. */
  lines: { cup: number | null; opens: number | null; finals: number | null };
  champion: string | null;
  /** The user's org is a partner: invited to a few stops, scores no points. */
  partner: boolean;
  /** Stops the user's org won (a partner wins invited stops without a row in the table). */
  userWins: number;
}

/** A region's Regional Series: the points table (non-partners), the stops and the three cuts. */
export function seriesTableViewOf(save: CareerSave, club: ClubSeasonState, region: Region): SeriesTableView | null {
  if (!club.pyramid) return null;
  const series = club.series?.[region];
  const order = seriesStandingsOf(series, clubStrengthOf(save));
  const points = series?.points ?? {};
  const winners = series?.winners ?? {};
  const cupIn = new Set(club.cup?.[region]?.entrants ?? []);
  const seeds = new Set(series?.opensSeeds ?? []);
  const finals = new Set(series?.finalsRefs ?? []);
  const wins = (ref: string) => Object.values(winners).filter((w) => w === ref).length;
  const rows = order.map((ref, i) => ({
    ref,
    rank: i + 1,
    points: points[ref] ?? 0,
    user: ref === "user",
    wins: wins(ref),
    cup: cupIn.has(ref),
    seeded: seeds.has(ref),
    finals: finals.has(ref),
  }));
  const weeks = PYR.series.stopWeeks;
  const s = save.clock.seasonIndex;
  // A stop is played once it has a champion (the user's own results hold only the stops it played).
  let stopsPlayed = 0;
  let next: SeriesTableView["next"] = null;
  for (let i = 0; i < weeks.length; i++) {
    if (winners[String(i + 1)]) stopsPlayed += 1;
    else if (!next) next = { stop: i + 1, week: weeks[i], day: clubEventDef(s, { kind: "series", region, stop: i + 1 }).day };
  }
  const cupDrawn = (club.cup?.[region]?.entrants.length ?? 0) > 0;
  return {
    region,
    rows,
    stopsPlayed,
    stopsTotal: weeks.length,
    next,
    lines: {
      cup: cupDrawn ? null : (PYR.cup.circuitSeats[region] ?? 4),
      opens: series?.opensSeeds ? null : PYR.series.opensSeeds,
      finals: series?.finalsRefs ? null : PYR.series.finalsSize,
    },
    champion: series?.champion ?? null,
    partner: clubUserStatus(club, save.identity.region) === "partner",
    userWins: wins("user"),
  };
}

// ---------------------------------------------------------------------------
// The user's Series entry (HQ card)
// ---------------------------------------------------------------------------

export interface SeriesEntryView {
  stop: number;
  week: number;
  /** The stop's day (Sunday). */
  day: number;
  /** The last day to change the choice (the stop week's Friday). */
  deadlineDay: number;
  partner: boolean;
  /** In the stop's field as things stand (entered by default / invitation accepted). */
  entered: boolean;
  /** Why the choice cannot change now (null: it can). */
  block: ClubSeriesEntryBlock | null;
}

/**
 * The next Regional Series stop whose entry the user can still decide, this
 * week or next: a non-partner's stop (entered by default, may withdraw) or a
 * partner's invitation (declined by default, may accept). Null when there is
 * none (a league or Challenger club in its season, no stop ahead).
 */
export function seriesEntryOf(save: CareerSave): SeriesEntryView | null {
  const club = save.competition.club;
  if (save.phase !== "running" || !club?.pyramid || club.seasonIndex !== save.clock.seasonIndex) return null;
  const region = save.identity.region;
  const partner = clubUserStatus(club, region) === "partner";
  const thisWeek = weekOfDay(save.clock.day);
  const dow = dayOfWeekOf(save.clock.day);
  const weeks = PYR.series.stopWeeks;
  for (let i = 0; i < weeks.length; i++) {
    const stop = i + 1;
    const week = weeks[i];
    if (week < thisWeek || week > thisWeek + 1) continue;
    if (week === thisWeek && dow > PYR.series.choiceDeadlineDow) continue;
    if (partner && !seriesPartnerStop(stop)) continue;
    const entered = seriesUserIn(club, region, stop, week);
    const block = clubSeriesEntryBlockOf(save, stop, !entered);
    // A club whose season is the table (not eligible) and a closed stop show nothing.
    if (block === "notEligible" || block === "closed" || block === "notInvited" || block === "invalid" || block === "blocked") continue;
    const def = clubEventDef(save.clock.seasonIndex, { kind: "series", region, stop });
    return {
      stop,
      week,
      day: def.day,
      deadlineDay: firstDayOfWeek(week) + PYR.series.choiceDeadlineDow - 1,
      partner,
      entered,
      block,
    };
  }
  return null;
}

// ---------------------------------------------------------------------------
// A club series' result (the digest): the table movement and the money
// ---------------------------------------------------------------------------

export interface ClubResultView {
  won: boolean;
  /** What the series paid at once: a match fee (table rounds) or the Cup's prize for advancing. */
  money: number;
  moneyKind: "fee" | "cupPrize" | null;
  /** League / Challenger: the place before and after this round (other results of the round included). */
  table: { kind: "league" | "chal"; before: number; after: number; size: number } | null;
  /** Cup: the next round's teams left (null when out, or after the final), a title, an upset. */
  cup: { nextLeft: number | null; champion: boolean; upset: boolean } | null;
}

/** The user's result in a club table round or Cup tie, read before the event settles (the digest). */
export function clubResultOf(save: CareerSave, ev: ActiveEventState): ClubResultView | null {
  const ref = ev.def.club;
  const club = save.competition.club;
  if (!ref || !club?.pyramid || !ref.round) return null;
  if (ref.kind !== "league" && ref.kind !== "chal" && ref.kind !== "cup") return null;
  const series = ev.tournament.playoffs?.rounds[0]?.series.find((s) => s.teamAId === "user" || s.teamBId === "user");
  if (!series || !series.winnerTeamId) return null;
  const won = series.winnerTeamId === "user";
  const region = (ref.region ?? ev.def.region) as Region;
  const s = ev.def.seasonIndex;
  if (ref.kind === "cup") {
    const total = clubCupRoundsOf(region);
    const opp = series.teamAId === "user" ? series.teamBId : series.teamAId;
    const big = cupBigSideOf(club, region);
    return {
      won,
      money: won ? prizeOf(save, clubEventPrize(ref, "champion", s, save.difficulty)) : 0,
      moneyKind: "cupPrize",
      table: null,
      cup: {
        nextLeft: won && ref.round < total ? clubCupTeamsLeftOf(region, ref.round + 1) : null,
        champion: won && ref.round >= total,
        upset: won && big(opp) && !big("user"),
      },
    };
  }
  const rows = club.tables[clubTableKey(ref.kind, region)];
  let table: ClubResultView["table"] = null;
  const mine = rows?.find((r) => r.ref === "user");
  // The table folds at settlement: a row that already counts this round has no "before".
  if (rows && mine && mine.played < ref.round) {
    const before = sortTable(rows).findIndex((r) => r.ref === "user") + 1;
    const after = sortTable(foldMatchday(rows, ev.tournament)).findIndex((r) => r.ref === "user") + 1;
    if (before > 0 && after > 0) table = { kind: ref.kind, before, after, size: rows.length };
  }
  return { won, money: clubMatchFee(ref.kind, region, won, s, save.difficulty), moneyKind: "fee", table, cup: null };
}

/** A Series stop's result for the digest: the stop won (its moment). Null for any other event. */
export function seriesStopWonOf(ev: ActiveEventState): boolean {
  const ref = ev.def.club;
  return (ref?.kind === "series" || ref?.kind === "seriesfin") && ev.tournament.playoffs?.championTeamId === "user";
}

// ---------------------------------------------------------------------------
// The ledger's club lines and the season's club income
// ---------------------------------------------------------------------------

export type ClubLedgerKind = "matchFee" | "partnerShare" | "tablePrize" | "cupPrize" | "seriesPrize" | "eventPrize" | "leaderboard";

/** What a ledger line is in a club season (null: not a club line, the ledger's own kind). */
export function clubLedgerKindOf(entry: Pick<LedgerEntry, "kind" | "refName">): ClubLedgerKind | null {
  if (entry.kind !== "prize" || !entry.refName) return null;
  if (entry.refName === CLUB_PARTNER_SHARE_REF) return "partnerShare";
  if (entry.refName === "Club Points") return "leaderboard";
  const ref = clubRefOfEventName(entry.refName);
  if (!ref) return null;
  if (ref.kind === "league" || ref.kind === "chal") return ref.round ? "matchFee" : "tablePrize";
  if (ref.kind === "cup") return "cupPrize";
  if (ref.kind === "series" || ref.kind === "seriesfin") return "seriesPrize";
  return "eventPrize";
}

export interface ClubIncomeView {
  /** This season's club money so far, every line below added up. */
  total: number;
  parts: { key: ClubLedgerKind; amount: number; count: number }[];
  /** A partner's share: installments paid / due this season, the next one's week. */
  share: { paid: number; of: number; amount: number; nextWeek: number | null } | null;
}

/** The club money this season from the ledger (fees, the partner share, the prizes), for the Finances lead. Null outside a pyramid season. */
export function clubIncomeOf(save: CareerSave): ClubIncomeView | null {
  const club = save.competition.club;
  if (!club?.pyramid || club.seasonIndex !== save.clock.seasonIndex) return null;
  const s = save.clock.seasonIndex;
  const sums = new Map<ClubLedgerKind, { amount: number; count: number }>();
  for (const e of save.finances.ledger) {
    if (e.seasonIndex !== s) continue;
    const k = clubLedgerKindOf(e);
    if (!k) continue;
    const cur = sums.get(k) ?? { amount: 0, count: 0 };
    sums.set(k, { amount: cur.amount + e.amount, count: cur.count + 1 });
  }
  const ORDER: ClubLedgerKind[] = ["matchFee", "partnerShare", "cupPrize", "seriesPrize", "eventPrize", "tablePrize", "leaderboard"];
  const parts = ORDER.flatMap((key) => {
    const v = sums.get(key);
    return v && v.amount > 0 ? [{ key, ...v }] : [];
  });
  const partner = clubUserStatus(club, save.identity.region) === "partner";
  const weeks = clubShareWeeks();
  const paidWeeks = club.shareWeeks ?? [];
  const week = weekOfDay(save.clock.day);
  const share = partner
    ? {
        paid: paidWeeks.length,
        of: weeks.length,
        amount: clubShareInstallment(s, save.difficulty),
        nextWeek: weeks.find((w) => w > week && !paidWeeks.includes(w)) ?? null,
      }
    : null;
  return { total: parts.reduce((t, p) => t + p.amount, 0), parts, share };
}

// ---------------------------------------------------------------------------
// The week strip's short names
// ---------------------------------------------------------------------------

/** A club event's short name for the week strip and the calendar cells ("Cup · QF", "Series · Stop 3"); null: use the full name. */
export function clubShortNameOf(C: Pick<CareerCopy, "clubEra">, def: { club?: ClubEventRef }): string | null {
  const ref = def.club;
  if (!ref) return null;
  const left = ref.kind === "cup" && ref.region && ref.round ? clubCupTeamsLeftOf(ref.region as Region, ref.round) : 0;
  return C.clubEra.pyramid.short(ref.kind, ref.round ?? 0, ref.stop ?? 0, left);
}

/**
 * The user's opponent in a Cup round once the round is drawn (null: not drawn,
 * not in it). The prep card reads it: the store's round opponent covers the
 * league and the Challenger League only.
 */
export function cupTieOpponentOf(save: CareerSave, def: { club?: ClubEventRef } | null): string | null {
  const ref = def?.club;
  const club = save.competition.club;
  if (!ref || ref.kind !== "cup" || !ref.round || !club?.cup) return null;
  const slots = club.cup[(ref.region ?? save.identity.region) as Region]?.rounds[ref.round - 1] ?? [];
  const i = slots.indexOf("user");
  if (i < 0) return null;
  return slots[i % 2 === 0 ? i + 1 : i - 1] ?? null;
}
