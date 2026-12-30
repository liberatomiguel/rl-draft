/**
 * Player Career: a save from an earlier build in today's shape (PC38). What he
 * earned stays (level, money, titles, team, cards); what the new design dropped
 * goes. A save already in shape comes back untouched. Pure.
 */

import { GEAR, GEAR_IDS, MECH_MOVED, MECHS, NATURAL, ORIGINS, PC_CREATE, PC_MECH, PC_PATH, PC_RANKED, PC_TEAM, PLAY_OF, QUEUES, type GearId, type MechId, type QueueId } from "@/config/playerCareer";
import { storyOf } from "./story";
import { followClub } from "./team";
import type { PcTeam, PlayerSave, QueueLine, StatKey } from "./types";
import { placePath } from "./chapters";
import { openSeries } from "./events";
import { healGarage, newGarage, seeGarage } from "./garage";
import { overallOf } from "./growth";
import { bestPlay, ctxOf } from "./match";
import { moveHome } from "./life";
import { clubName, isClubName } from "./names";
import { mechDef, mechLevel } from "./programs";
import { clampN, round2 } from "./rand";
import { modernMmr, newQueue, oldRank, peakRank, rankIndexOf } from "./ranked";
import { newView, noGear } from "./create";
import { planWeek } from "./week";

type Old = Omit<PlayerSave, "me" | "gear" | "team" | "idle"> & {
  me: Omit<PlayerSave["me"], "q"> & { mmr?: number; peakMmr?: number };
  gear: Partial<Record<GearId, number>>;
  team: (Omit<PcTeam, "kind"> & { kind: PcTeam["kind"] | "academy" }) | null;
  idle: { on: boolean; anchor: number };
};

const isNow = (s: PlayerSave): boolean => s.path !== undefined && s.me.q !== undefined && s.known !== undefined;

/** Every queue on its own ladder (PC55): the MMR of before becomes the same rank, as far into it. */
function newLadders(s: PlayerSave): void {
  if (s.ladder) return;
  s.ladder = 2;
  for (const q of QUEUES) {
    const x = s.me.q[q];
    x.mmr = modernMmr(q, x.mmr);
    x.peak = Math.max(x.mmr, modernMmr(q, x.peak));
    x.trail = x.trail.map((v) => modernMmr(q, v));
  }
  for (const h of [...s.history, ...(s.review ? [s.review.line] : [])]) if (!h.q) Object.assign(h, { q: "3v3", mmr: modernMmr("3v3", h.mmr) });
  if (s.sessionFrom) {
    s.sessionFrom.mmr = modernMmr(s.session?.q ?? "3v3", s.sessionFrom.mmr);
    s.sessionFrom.peak = oldRank(s.sessionFrom.peak);
  }
  // A place in the region's hundred is no place in the world's.
  delete s.records.rank;
  s.idle.report = null;
}

/** Mechanics the stage cannot show went away: their work goes to the one closest to them (PC63). */
function moveMechs(s: PlayerSave): void {
  const { me, plan } = s;
  for (const [id, to] of Object.entries(MECH_MOVED)) {
    const had = me.mechs[id as MechId];
    if (had !== undefined) {
      delete me.mechs[id as MechId];
      if (to) me.mechs[to] = Math.min((me.mechs[to] ?? 0) + had, mechDef(to).cost * PC_MECH.levels);
    }
    if ((plan.mech as string) === id) plan.mech = to ?? null;
    if ((me.sign as string) === id) me.sign = null;
  }
}

/**
 * The stage does only what he has learned (PC63), and the first steps of the tree are new: a career from before
 * gets them by his attributes, and what a mechanic of his grows from is at its level at least.
 */
function firstSteps(s: PlayerSave): void {
  const { mechs, attrs } = s.me;
  const raise = (id: MechId, level: number) => {
    if (level > mechLevel(s, id)) mechs[id] = round2(mechDef(id).cost * Math.min(PC_MECH.levels, level));
  };
  for (const id of PC_MECH.old.ids) {
    const over = Math.min(...Object.entries(mechDef(id).need).map(([k, v]) => attrs[k as StatKey] - (v as number)));
    if (over >= 0) raise(id, 1 + Math.floor(over / PC_MECH.old.per));
  }
  // The deepest of a branch first, so its level goes all the way down.
  for (const m of [...MECHS].reverse()) if (m.after) raise(m.after, mechLevel(s, m.id));
}

/** A save in today's shape from before the third pass: the same object, with what is new filled in. */
function refit(s: PlayerSave): PlayerSave {
  // The sessions saved up went away, and a report in the old words with them.
  delete (s.idle as { bank?: unknown }).bank;
  if (s.idle.report && !("lived" in s.idle.report)) s.idle.report = null;
  // One thing at a time became a plan with both (PC117).
  if (!s.idle.qs) Object.assign(s.idle, { mix: "both", p: null, qs: [...QUEUES] });
  // Notes of the newsroom from before they were numbered.
  if (s.wire?.some((x) => !x.no)) s.wire = [];
  // How games are shown: the ones to watch, at what speed.
  if (!s.view?.pace) s.view = newView();
  const old = !s.ladder;
  newLadders(s);
  // The ranks he already had are no news.
  s.view.ranks ??= Object.fromEntries(QUEUES.map((q) => [q, rankIndexOf(q, s.me.q[q].peak)])) as Record<QueueId, number>;
  strangers(s);
  followClub(s);
  // An org is called like one (PC138).
  for (const o of Object.values(s.scene.orgs)) {
    if (o.real || isClubName(o.n)) continue;
    o.n = clubName(o.n);
    if (s.team?.org === o.ref) s.team.name = o.n;
  }
  // Six games a night, always (PC57).
  delete (s.plan as { games?: unknown }).games;
  if (s.session?.kind === "ranked") s.session.total = Math.max(s.session.games.length, PC_RANKED.full);
  // A scene that is not told any more (PC82) leaves with its question.
  if (s.story.pending && !storyOf(s.story.pending.id)) s.story.pending = null;
  healGarage(s);
  // Retirement was the eighth chapter until there was one more to play (PC159).
  if (s.phase === "retired" && s.path.ch < PC_PATH.retired) {
    s.path.ch = PC_PATH.retired;
    const last = s.path.at.at(-1);
    if (last?.n === PC_PATH.retired - 1) last.n = PC_PATH.retired;
  }
  // An attribute at 99 was the goal that is 95 overall now: whoever met it keeps it.
  if ((s.path.done as string[]).includes("attribute99") && !s.path.done.includes("overall95")) s.path.done.push("overall95");
  // The house goes with the chapter (PC135).
  moveHome(s);
  s.mail ??= [];
  const { plan } = s;
  // The week plans itself unless he had changed it (PC125).
  if (plan.own === undefined) {
    plan.own = !plan.blocks.every((b, i) => b.p === undefined && (b.a === ["train", "ranked", "train"][i] || (i === 2 && b.a === "rest")) && (b.q ?? "3v3") === "3v3");
    planWeek(s);
  }
  moveMechs(s);
  if (old) firstSteps(s);
  // The manager's three plays: what he had picked becomes one of them.
  const suits = bestPlay(ctxOf(s));
  for (const p of [plan.call, s.series?.plan, s.series?.tip, s.session?.plan]) if (p) p.prio = PLAY_OF[p.prio] ?? suits;
  return s;
}

/** Up to rc.16 every rank brought fans, from Diamond on: the ones no rank brings any more leave (PC65). */
function strangers(s: PlayerSave): void {
  if (s.ladder === 3) return;
  s.ladder = 3;
  const start = rankIndexOf("3v3", PC_RANKED.start["3v3"] + (ORIGINS[s.me.origin].mmr ?? 0));
  let extra = 0;
  for (let r = start + 1; r <= peakRank(s); r++) extra += 9 * Math.pow(r, 1.7) - (PC_RANKED.rankFans[r] ?? 0);
  s.me.fans = Math.max(0, Math.round(s.me.fans - extra));
}

export function heal(s: PlayerSave): PlayerSave {
  // In shape already, or too little of a save to convert: left as it is, never dropped.
  if (!s.clock) return s;
  if (isNow(s)) return refit(s);
  const o = s as unknown as Old;
  const top = o.me.mmr ?? 1090;
  const peak = Math.max(top, o.me.peakMmr ?? top);
  // The one ladder of before becomes the 3v3 queue; the others start a little under it.
  const q = Object.fromEntries(QUEUES.map((id) => [id, id === "3v3" ? { ...newQueue(modernMmr(id, top)), peak: modernMmr(id, peak) } : newQueue(modernMmr(id, top - 40))])) as Record<QueueId, QueueLine>;
  const gear = noGear();
  for (const id of GEAR_IDS) gear[id] = clampN(o.gear?.[id] ?? 0, 0, GEAR[id].price.length - 1);
  const mechs = Object.fromEntries(Object.entries(o.me.mechs ?? {}).map(([id, v]) => [id, Math.min(v ?? 0, (MECHS.find((m) => m.id === id)?.cost ?? 4) * PC_MECH.levels)])) as Partial<Record<MechId, number>>;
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
    plan: { blocks: [{ a: "train" }, { a: "ranked", q: "3v3" }, { a: "rest" }], mech: null, focus: "auto", weekend: "auto", autoRest: true, call: { ...NATURAL } },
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
    history: (o.history ?? []).map((h) => ({ ...h, q: "3v3" as const, mmr: modernMmr("3v3", h.mmr) })),
    cards: o.cards ?? [],
    review: o.review ? { ...o.review, line: { ...o.review.line, q: "3v3" as const, mmr: modernMmr("3v3", o.review.line.mmr) }, gala: [] } : null,
    champions: o.champions ?? [],
    worldsWinners: o.worldsWinners ?? [],
    tally: o.tally ?? {},
    asks: null,
    idle: { on: o.idle.on, anchor: o.idle.anchor, report: null, boost: 0, mix: "both", p: null, qs: [...QUEUES], q: "3v3", all: true },
    ladder: 3,
    retired: o.retired ?? null,
  };
  moveMechs(next);
  firstSteps(next);
  if (next.event?.done) next.event = null;
  if (next.phase === "event") {
    if (next.event) openSeries(next);
    else next.phase = "week";
  }
  if (next.phase === "retired") next.path = { ch: PC_PATH.retired, done: [], fresh: null, at: [{ n: PC_PATH.retired, s: next.clock.s, w: next.clock.w }] };
  else {
    // The chapters he has already lived, without a pop-up or a prize for each.
    const { money, energy, mood } = next.me;
    const earned = [next.season.earned, next.career.earned] as const;
    const ledger = [...next.ledger];
    placePath(next);
    Object.assign(next.me, { money, energy, mood });
    [next.season.earned, next.career.earned] = earned;
    next.ledger = ledger;
    next.news = [];
  }
  healGarage(next);
  seeGarage(next);
  return next;
}
