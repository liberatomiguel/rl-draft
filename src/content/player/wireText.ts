/** Player Career: a story of the newsroom in words. Pure; `C` is the copy of the language on screen. */

import { PC_RANKS } from "@/config/playerCareer";
import { seasonLabel } from "@/engine/player/calendar";
import type { WireKind } from "@/engine/player/types";
import { wireRoll, type WireStory } from "@/engine/player/wire";
import type { PlayerCopy } from "../copy.player.en";
import type { WireWords } from "./wire.en";

const cap = (t: string) => t.charAt(0).toUpperCase() + t.slice(1);

/** The desk each kind of story comes from: `C.WIRE.tag`. */
export const WIRE_TAG: Record<WireKind, keyof PlayerCopy["WIRE"]["tag"]> = {
  result: "rlcs", upset: "rlcs", through: "rlcs", eve: "rlcs", soon: "rlcs", opening: "rlcs", race: "rlcs", world: "rlcs", rising: "rlcs", rivalWin: "rlcs", duel: "rlcs",
  meResult: "rlcs", meUpset: "rlcs", meEligible: "rlcs", meName: "rlcs", meRecord: "rlcs",
  mvp: "awards", award: "awards", meMvp: "awards", meAward: "awards",
  window: "market", move: "market", lineup: "market", rivalMove: "market", mateMove: "market", poached: "market", meSigned: "market", meLeft: "market", meSeat: "market", meTryout: "market",
  ladder: "ranked", meRank: "ranked", meLadder: "ranked",
  cupEve: "amateur", meBoard: "amateur",
};

function wordsOf(C: PlayerCopy, x: WireStory): WireWords {
  const { p } = x;
  const num = (v: number, d = 0) => v.toLocaleString(C.NUM.locale, { minimumFractionDigits: d, maximumFractionDigits: d });
  const w: WireWords = Object.fromEntries(Object.entries(p).map(([k, v]) => [k, String(v)]));
  if (p.kind && x.k !== "meSigned") {
    const e = C.WIRE.event(w.kind, Number(p.split ?? 0), C.EVENT[p.kind as keyof PlayerCopy["EVENT"]]);
    Object.assign(w, { evName: e.n, ev: e.the, Ev: cap(e.the), evAt: e.at, evOf: e.of });
  }
  const r = C.WIRE.region[p.region as keyof PlayerCopy["WIRE"]["region"]];
  Object.assign(w, { reg: r?.n ?? "", regIn: r?.in ?? "", regOf: r?.of ?? "", regThe: r?.the ?? "" });
  if (p.rank !== undefined) w.rankName = C.rankName(PC_RANKS[Number(p.rank)].art, PC_RANKS[Number(p.rank)].div);
  if (p.award) w.awardName = C.AWARD[p.award as keyof PlayerCopy["AWARD"]];
  if (p.place) w.placeName = C.place(Number(p.place)).toLowerCase();
  if (p.season !== undefined) w.season = seasonLabel(Number(p.season));
  if (p.rating) w.rating = num(Number(p.rating), 1);
  if (p.mmr) w.mmr = num(Number(p.mmr));
  if (p.id) {
    w.recordName = C.PLAYER.recordName[p.id as keyof PlayerCopy["PLAYER"]["recordName"]];
    w.vText = p.id === "prize" ? `$${num(Number(p.v))}` : num(Number(p.v), p.id === "rating" ? 1 : 0);
  }
  return w;
}

/** The headline and the line under it. The same story always reads the same. */
export function wireText(C: PlayerCopy, x: WireStory): { title: string; body: string } {
  const w = wordsOf(C, x);
  const { t, b } = C.WIRE.k[x.k];
  const list = t(w);
  // A name keeps the capitals its owner gave it: kv1 opens a line as kv1.
  const names = [...x.refs.map((r) => r.n), ...Object.values(x.p).filter((v): v is string => typeof v === "string" && v.length > 1)];
  const open = (line: string) => (names.some((n) => line.startsWith(n)) ? line : cap(line));
  return { title: open(list[wireRoll(x) % list.length]), body: open(b(w)) };
}
