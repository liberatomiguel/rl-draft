/** Player Career: what the coach of his club asks for, three things a split. Pure (a draft save is changed). */

import { PC_ASKS as P, type AskKind } from "@/config/playerCareer";
import type { Ask, PlayerSave, Tally, TallyId } from "./types";
import { weekInfo } from "./calendar";
import { addMood, addRep, count, pay } from "./life";
import { post } from "./mail";
import { news } from "./news";
import { canLearn } from "./programs";
import { clampN, rngOf } from "./rand";

const TALLY: Partial<Record<AskKind, TallyId>> = { team: "team", trains: "train", wins: "seriesWon", mech: "mech", top8: "top8", goals: "goals", saves: "saves", assists: "assists" };
const since = (s: PlayerSave, k: TallyId) => (s.tally[k] ?? 0) - (s.asks?.base[k] ?? 0);

/** How far an ask has come, for the bar and the check. */
export function askAt(s: PlayerSave, a: Ask): number {
  if (a.done) return a.to;
  if (a.k === "rating") return since(s, "games") >= 5 ? Math.round((since(s, "ratingSum") / since(s, "games")) * 100) / 100 : 0;
  return Math.min(a.to, since(s, TALLY[a.k]!));
}

const met = (s: PlayerSave, a: Ask) => askAt(s, a) >= a.to;

/** What the coach asks fits who he is: the team first, his own work second, results third. */
function drawAsks(s: PlayerSave, key: string): Ask[] {
  const rng = rngOf(s.seed, `asks:${key}`);
  const own = rng.pick<Ask>([{ k: "team", to: 5 }, { k: "team", to: 6 }]);
  const work = rng.pick<Ask>([{ k: "trains", to: 5 }, { k: "trains", to: 6 }, canLearn(s) ? { k: "mech", to: 1 } : { k: "trains", to: 5 }]);
  const kind = s.me.archetype;
  const result = rng.pick<Ask>([{ k: "wins", to: 5 }, { k: "rating", to: 6.4 }, { k: "top8", to: 1 }, kind === "anchor" ? { k: "saves", to: 24 } : kind === "playmaker" || kind === "veteranmind" ? { k: "assists", to: 14 } : { k: "goals", to: 18 }]);
  return [own, work, result];
}

/** The stretch of the season the asks belong to, or null (no club, or between splits). */
export function askKey(s: PlayerSave): string | null {
  if (s.team?.kind !== "org" || s.path.ch < 4) return null;
  const { split } = weekInfo(s.clock.w, s.clock.s);
  return split ? `${s.clock.s}-${split}-${s.team.org}` : null;
}

/** Settle what was met, close the old stretch, open the new one. */
export function checkAsks(s: PlayerSave): void {
  const now = s.asks;
  if (now) {
    for (const a of now.list) {
      if (a.done || !met(s, a)) continue;
      a.done = true;
      count(s, "asks");
      const v = pay(s, "goal", P.money + (s.team?.wage ?? 0) * P.wages, a.k);
      addRep(s, P.rep);
      if (s.team) s.team.trust = clampN(s.team.trust + P.trust, 0, 100);
      news(s, "ask", { ask: a.k, to: a.to, v });
    }
    if (!now.all && now.list.every((a) => a.done)) {
      now.all = true;
      addMood(s, P.allMood);
      s.me.energy = clampN(s.me.energy + P.allEnergy, 0, 100);
      news(s, "asks", { all: 1 });
    }
  }
  const key = askKey(s);
  if (key === (now?.key ?? null)) return;
  if (now && s.team?.kind === "org") s.team.trust = clampN(s.team.trust + now.list.filter((a) => !a.done).length * P.missed, 0, 100);
  s.asks = key ? { key, list: drawAsks(s, key), base: { ...s.tally } as Tally } : null;
  if (s.asks && s.team) post(s, "asks", Object.fromEntries([["team", s.team.name], ["org", s.team.org ?? ""], ...s.asks.list.flatMap((a, i) => [[`k${i}`, a.k], [`to${i}`, a.to]])]), key ?? undefined);
}
