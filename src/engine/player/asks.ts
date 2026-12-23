/** Player Career: what is asked of him. Three goals a stretch of the season, one a series. Pure (a draft save is changed). */

import { PC_CALENDAR, PC_LAB, PC_TIME } from "@/config/playerCareer";
import { PC_ASKS as P, type AskKind } from "@/config/playerPlays";
import type { Ask, Asks, PlayerSave, SeriesLine, SeriesState, TallyId } from "./types";
import { ARCHETYPE_STATS } from "./growth";
import { addFans, pay } from "./life";
import { news } from "./news";
import { clampN, rngOf, round2 } from "./rand";
import { labTarget } from "./week";

export const count = (s: PlayerSave, k: TallyId, by = 1): void => void (s.tally[k] = round2((s.tally[k] ?? 0) + by));

const spanOf = (w: number): number => (PC_CALENDAR.splitStart as readonly number[]).filter((x) => w >= x).length;
const byOf = (s: PlayerSave): Asks["by"] => (!s.team ? "self" : s.team.kind === "trio" ? "captain" : "coach");

/** Where an ask stands. */
export function askNow(s: PlayerSave, a: Ask): number {
  const base = s.asks?.base ?? {};
  const d = (k: TallyId) => (s.tally[k] ?? 0) - (base[k] ?? 0);
  switch (a.k) {
    case "scrims":
      return d("scrim");
    case "trains":
      return d("train");
    case "wins":
      return d("seriesWon");
    case "rating":
      return d("series") >= 3 ? round2(d("ratingSum") / Math.max(1, d("games"))) : 0;
    case "mmr":
      return s.me.mmr;
    default:
      return d(a.k);
  }
}

function draw(s: PlayerSave): Ask[] {
  const rng = rngOf(s.seed, `asks:${s.clock.s}:${spanOf(s.clock.w)}:${byOf(s)}`);
  const weeks = Math.max(3, ([...PC_CALENDAR.splitStart, PC_TIME.weeks].find((x) => x > s.clock.w) ?? PC_TIME.weeks) - s.clock.w);
  const share = clampN(weeks / 10, 0.3, 1.2);
  const n = (x: number) => Math.max(1, Math.round(x * share));
  const plays = s.team !== null && s.team.role === "starter";
  // One of work, one of results, one of his own game.
  const work: Ask[] = [{ k: "trains", to: n(7) }, { k: "grade", to: 2 }];
  if (s.team) work.push({ k: "scrims", to: n(5) }, { k: "scrims", to: n(5) });
  const own = ARCHETYPE_STATS[s.me.archetype];
  const result: Ask[] = plays ? [{ k: "wins", to: n(8) }, { k: "rating", to: 7 }, { k: "top4", to: n(3) }] : [{ k: "mmr", to: Math.round((s.me.mmr + 70 * share) / 10) * 10 }];
  const game: Ask[] = plays ? [own.includes("defense") ? { k: "saves", to: n(28) } : own.includes("experience") ? { k: "assists", to: n(18) } : { k: "goals", to: n(24) }] : [{ k: "trains", to: n(8) }];
  if (labTarget(s) && s.me.loadout.length < PC_LAB.slots) game.push({ k: "mech", to: 1 }, { k: "mech", to: 1 });
  const out: Ask[] = [];
  for (const l of [work, result, game]) {
    const free = l.filter((x) => !out.some((y) => y.k === x.k));
    if (free.length) out.push(rng.pick(free));
  }
  return out;
}

const keyOf = (s: PlayerSave) => `${s.clock.s}:${spanOf(s.clock.w)}:${byOf(s)}:${s.team?.name ?? ""}`;

/** Weekly: close the old list, open the new one, tick what was reached. */
export function checkAsks(s: PlayerSave): void {
  const key = keyOf(s);
  if (s.asks?.key !== key) {
    const old = s.asks;
    // A list left behind with a team, or too young, owes nothing.
    if (old && s.team && old.by === "coach" && old.key.split(":")[3] === s.team.name) for (const a of old.list) if (!a.done) s.team.trust = clampN(s.team.trust + P.missed, 0, 100);
    s.asks = { key, by: byOf(s), list: [], base: { ...s.tally } };
    s.asks.list = draw(s);
  }
  const now = s.asks!;
  for (const a of now.list) {
    if (a.done || askNow(s, a) < a.to) continue;
    a.done = true;
    if (s.team) s.team.trust = clampN(s.team.trust + P.trust, 0, 100);
    pay(s, "goal", P.money + (s.team?.wage ?? 0) * P.wages, "ask");
    addFans(s, P.fans + s.me.fans * P.fansPct);
    news(s, "ask", { ask: a.k, to: a.to });
  }
  if (!now.all && now.list.length > 0 && now.list.every((a) => a.done)) {
    now.all = true;
    s.me.form = round2(clampN(s.me.form + P.allForm, -10, 10));
    s.me.energy = round2(clampN(s.me.energy + P.allEnergy, 0, 100));
    s.idle.boost.train += 1;
    s.idle.boost.lab += 1;
    news(s, "asks", { by: now.by });
  }
}

/** One small thing to do in this series, from the way he plays. */
export function seriesAsk(s: PlayerSave, key: string, bo: number): NonNullable<SeriesState["ask"]> {
  const rng = rngOf(s.seed, `ask:${key}`);
  const own = ARCHETYPE_STATS[s.me.archetype];
  const long = bo >= 7 ? 1 : 0;
  const pool: NonNullable<SeriesState["ask"]>[] = [
    { k: "rating", to: 7 },
    own.includes("defense") ? { k: "saves", to: 4 + long } : { k: "goals", to: 3 + long },
    own.includes("experience") ? { k: "assists", to: 2 + long } : { k: "saves", to: 3 + long },
  ];
  return rng.pick(pool);
}

export function settleSeriesAsk(s: PlayerSave, ask: SeriesState["ask"], l: SeriesLine): boolean {
  if (!ask) return false;
  const v = ask.k === "rating" ? l.rating : l.box[ask.k === "goals" ? 0 : ask.k === "assists" ? 1 : 2];
  if (v < ask.to) return false;
  if (s.team) s.team.trust = clampN(s.team.trust + P.series.trust, 0, 100);
  s.me.form = round2(clampN(s.me.form + P.series.form, -10, 10));
  return true;
}

export type { AskKind };
