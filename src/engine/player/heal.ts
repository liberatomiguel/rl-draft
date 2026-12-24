/**
 * Player Career: a save from an earlier build in today's shape (PC38). What he
 * earned stays (level, money, titles, team, cards); what the new design dropped
 * goes. A save already in shape comes back untouched. Pure.
 */

import { GEAR, GEAR_IDS, MECHS, NATURAL, PC_CREATE, PC_MECH, PC_RANKED, PC_TEAM, QUEUES, type GearId, type MechId, type QueueId } from "@/config/playerCareer";
import type { PcTeam, PlayerSave, QueueLine } from "./types";
import { checkPath } from "./chapters";
import { openSeries } from "./events";
import { healGarage, newGarage, seeGarage } from "./garage";
import { overallOf } from "./growth";
import { clampN, round2 } from "./rand";
import { newQueue } from "./ranked";
import { newView, noGear } from "./create";

type Old = Omit<PlayerSave, "me" | "gear" | "team" | "idle"> & {
  me: Omit<PlayerSave["me"], "q"> & { mmr?: number; peakMmr?: number };
  gear: Partial<Record<GearId, number>>;
  team: (Omit<PcTeam, "kind"> & { kind: PcTeam["kind"] | "academy" }) | null;
  idle: { on: boolean; anchor: number };
};

const isNow = (s: PlayerSave): boolean => s.path !== undefined && s.me.q !== undefined && s.known !== undefined;

/** A save in today's shape from before the third pass: the same object, with what is new filled in. */
function refit(s: PlayerSave): PlayerSave {
  // The sessions saved up went away, and a report in the old words with them.
  delete (s.idle as { bank?: unknown }).bank;
  if (s.idle.report && !("lived" in s.idle.report)) s.idle.report = null;
  // Notes of the newsroom from before they were numbered.
  if (s.wire?.some((x) => !x.no)) s.wire = [];
  // How games are shown: the ones to watch, at what speed.
  if (!s.view?.pace) s.view = newView();
  healGarage(s);
  return s;
}

export function heal(s: PlayerSave): PlayerSave {
  // In shape already, or too little of a save to convert: left as it is, never dropped.
  if (!s.clock) return s;
  if (isNow(s)) return refit(s);
  const o = s as unknown as Old;
  const top = o.me.mmr ?? 1090;
  const peak = Math.max(top, o.me.peakMmr ?? top);
  // The one ladder of before becomes the 3v3 queue; the others start a little under it.
  const q = Object.fromEntries(QUEUES.map((id) => [id, id === "3v3" ? { ...newQueue(top), peak } : newQueue(top + PC_RANKED.start[id] - PC_RANKED.start["3v3"])])) as Record<QueueId, QueueLine>;
  const gear = noGear();
  for (const id of GEAR_IDS) gear[id] = clampN(o.gear?.[id] ?? 0, 0, GEAR[id].price.length - 1);
  const mechs = Object.fromEntries(Object.entries(o.me.mechs ?? {}).map(([id, v]) => [id, Math.min(v ?? 0, (MECHS.find((m) => m.id === id)?.cost ?? 0) * PC_MECH.levels)])) as Partial<Record<MechId, number>>;
  const played = (o.career?.series ?? 0) > 0 || o.clock.s > 0 || o.clock.w > 2;
  const t = o.team;
  const team: PcTeam | null = t
    ? { ...t, kind: t.kind === "academy" ? "indie" : t.kind, org: t.kind === "org" ? t.org : null, wage: t.kind === "org" ? t.wage : 0, endSeason: t.kind === "org" ? t.endSeason : null, prep: { attack: PC_TEAM.prep.start, defence: PC_TEAM.prep.start, rotation: PC_TEAM.prep.start }, goal: null, report: null }
    : null;
  const me = o.me;
  const next: PlayerSave = {
    v: 1,
    seed: o.seed,
    createdAt: o.createdAt,
    startOvr: o.startOvr,
    diff: o.diff,
    phase: o.phase,
    me: {
      name: me.name, country: me.country, region: me.region, archetype: me.archetype, origin: me.origin, color: me.color, attrs: me.attrs, energy: me.energy, form: me.form,
      mood: PC_CREATE.mood,
      // A name is made of results: read from what he has done.
      rep: round2(clampN((o.titles?.length ?? 0) * 2 + Math.max(0, overallOf(me.attrs) - 62) * 1.6, 0, 85)),
      fans: me.fans, money: me.money, q, peakOvr: me.peakOvr, traits: me.traits ?? [], mechs, sign: null, out: me.out ?? 0, peakAge: me.peakAge,
    },
    clock: o.clock,
    path: { ch: 1, done: [], fresh: null, at: [{ n: 1, s: 0, w: 1 }] },
    plan: { blocks: [{ a: "train" }, { a: "ranked", q: "3v3" }, { a: "rest" }], mech: null, focus: "auto", weekend: "auto", autoRest: true, games: PC_RANKED.full, call: { ...NATURAL } },
    known: played ? { act: ["train", "ranked", ...(team ? (["team", "scrim"] as const) : [])], prog: { freeplay: { n: 4, best: 0 }, shooting: { n: 4, best: 0 }, defending: { n: 4, best: 0 }, aerial: { n: 1, best: 0 } } } : { act: [], prog: {} },
    view: newView(),
    team,
    offers: [],
    contacts: [],
    meet: null,
    wantsOut: false,
    scene: o.scene,
    table: o.table,
    quali: o.quali ?? {},
    prospect: o.prospect ?? 0,
    event: o.event,
    series: null,
    seriesLog: o.event && !o.event.done ? (o.seriesLog ?? []) : [],
    report: null,
    eventGrowth: {},
    eventConceded: 0,
    session: null,
    sessionFrom: null,
    done: null,
    log: [],
    lastLog: [],
    news: [],
    nextNews: o.nextNews ?? 1,
    readNews: o.readNews ?? 0,
    ledger: o.ledger ?? [],
    story: { pending: null, seen: o.story?.seen ?? {}, cd: 2, last: null },
    rival: o.rival,
    gear,
    garage: newGarage(me.color),
    lux: [],
    staff: [],
    deals: { offers: [], live: [] },
    biz: {},
    mentor: o.mentor ?? null,
    scouts: { dream: o.scouts?.dream ?? null, tryAt: 0 },
    campAt: -99,
    proRegional: team?.kind === "org" && (o.bests?.regional ?? 99) <= 16,
    nominated: (o.history ?? []).some((h) => h.awards.some((a) => a !== "prospect")),
    season: o.season,
    career: o.career,
    titles: o.titles ?? [],
    best: o.best ?? null,
    seasonBest: o.seasonBest ?? null,
    bests: o.bests ?? {},
    records: {},
    curve: (o.history ?? []).map((h) => [(h.s + 1) * 36, h.ovr] as [number, number]).reverse(),
    history: o.history ?? [],
    cards: o.cards ?? [],
    review: o.review ? { ...o.review, gala: [] } : null,
    champions: o.champions ?? [],
    worldsWinners: o.worldsWinners ?? [],
    tally: o.tally ?? {},
    asks: null,
    idle: { on: o.idle.on, anchor: o.idle.anchor, report: null, boost: 0, mix: "both", p: null, q: "3v3" },
    retired: o.retired ?? null,
  };
  if (next.event?.done) next.event = null;
  if (next.phase === "event") {
    if (next.event) openSeries(next);
    else next.phase = "week";
  }
  if (next.phase === "retired") next.path = { ch: 8, done: [], fresh: null, at: [{ n: 8, s: next.clock.s, w: next.clock.w }] };
  else {
    // The chapters he has already lived, without a pop-up or a prize for each.
    const { money, energy, mood } = next.me;
    const earned = [next.season.earned, next.career.earned] as const;
    const ledger = [...next.ledger];
    checkPath(next);
    Object.assign(next.me, { money, energy, mood });
    [next.season.earned, next.career.earned] = earned;
    next.ledger = ledger;
    next.news = [];
  }
  healGarage(next);
  seeGarage(next);
  return next;
}
