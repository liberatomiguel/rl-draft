/** v2.3.0-rc.3 club prep (SPEC-PYRAMID §3, PREP-REPORT.md): the pure engine in career/clubPrep.ts and its hooks. */
import { describe, expect, it } from "vitest";
import { CAREER_CLUB, CAREER_CLUB_PREP as CP, CAREER_MATCHDAY as MD } from "@/config/balance";
import { createRng } from "@/lib/rng";
import { isSeriesOver, playNextGame, startSeries } from "../match";
import type { PlayStyleId, TournamentTeam } from "../types";
import {
  bigGameWeight,
  bootcampLanEdgeOf,
  buildDossier,
  coachFocusFor,
  coachReadAfterGame,
  coachTalkFor,
  demandEdgeFor,
  devMultOf,
  facedSetOf,
  focusAllowed,
  foldFaced,
  formOf,
  prepEventOf,
  probablePairFor,
  readTable,
  readsFor,
  rightFocusFor,
  rightTalkFor,
  seriesPrepFor,
  stakesFor,
  type PrepEvent,
} from "./clubPrep";
import { coachPlanFor, initMatchday, prepEdgeOf, styleValue, updateMomentum } from "./matchday";
import { PLAY_STYLES, styleBeats } from "./styles";
import { bigGameScale, traitGameEffects } from "./traits";
import type { ClubTableRow } from "./types";

const fits = (nat: PlayStyleId, natFit: number, other: number) =>
  Object.fromEntries(PLAY_STYLES.map((s) => [s, s === nat ? natFit : other])) as Record<PlayStyleId, number>;

function team(id: string, rating: number, extra: Partial<TournamentTeam> = {}): TournamentTeam {
  return {
    id, name: id, isUser: false, region: "EU",
    rating: { avgPlayerOverall: rating, coachMod: 0, subMod: 0, orgMod: 0, chemMod: 0, specialMod: 0, difficultyShift: 0, total: rating },
    chemistry: { raw: 0, max: 16, percent: 0, tier: "Poor", items: [] },
    stats: { offense: 85, defense: 85, mechanics: 85, consistency: 85, experience: 85, clutch: 85 },
    specialIds: [], playerNames: [`${id}1`, `${id}2`, `${id}3`], orgId: "",
    rollRange: [-4, 4], careerScoreline: true, matchday: true, playmakerIndex: 1,
    style: { natural: "pressure", fit: fits("pressure", 0.8, 0.6) },
    ...extra,
  };
}

const LEAGUE: PrepEvent = { kind: "league", lan: false, multiOpponent: false };
const LONDON: PrepEvent = { kind: "london", lan: true, multiOpponent: true };
const counterTo = (s: PlayStyleId) => PLAY_STYLES.find((x) => styleBeats(x) === s)!;

function row(ref: string, seed: number, played: number, wins: number): ClubTableRow {
  return { ref, seed, played, wins, losses: played - wins, gameWins: wins * 3, gameLosses: (played - wins) * 3, goalsFor: 0, goalsAgainst: 0 };
}

describe("club prep — the week's focus", () => {
  it("maps the club refs to official series and leaves the rest out (R335)", () => {
    expect(prepEventOf({ kind: "league" })).toEqual(LEAGUE);
    expect(prepEventOf({ kind: "chalpo" })?.multiOpponent).toBe(false);
    expect(prepEventOf({ kind: "finale" })).toEqual({ kind: "finale", lan: true, multiOpponent: true });
    expect(prepEventOf({ kind: "kopen", phase: "swiss" })).toEqual({ kind: "open", lan: false, multiOpponent: true });
    for (const kind of ["series", "seriesfin", "community", "gate"]) expect(prepEventOf({ kind })).toBeNull();
    expect(prepEventOf(null)).toBeNull();
  });

  it("the coach's focus is the right one with chance q, never a bootcamp, and stable per key", () => {
    expect(rightFocusFor(LEAGUE)).toBe("study");
    expect(rightFocusFor(LONDON)).toBe("rest");
    let right = 0;
    for (let i = 0; i < 2000; i++) {
      const f = coachFocusFor(LEAGUE, 0.6, 99, `k${i}`);
      expect(f === "study" || f === "train").toBe(true);
      expect(coachFocusFor(LEAGUE, 0.6, 99, `k${i}`)).toBe(f);
      if (f === "study") right++;
    }
    expect(right / 2000).toBeGreaterThan(0.55);
    expect(right / 2000).toBeLessThan(0.65);
    expect(coachFocusFor(LONDON, 1, 1, "x")).toBe("rest");
    expect(coachFocusFor(LONDON, 0, 1, "x")).toBe("train");
  });

  it("dev multipliers and the bootcamp's window", () => {
    expect(devMultOf("train")).toBe(1);
    expect(devMultOf("rest")).toBeLessThan(devMultOf("study"));
    expect(focusAllowed("bootcamp", LONDON, 1)).toBe(true);
    expect(focusAllowed("bootcamp", LONDON, 2)).toBe(false);
    expect(focusAllowed("bootcamp", LEAGUE, 0)).toBe(false);
    expect(focusAllowed("study", LEAGUE, 4)).toBe(true);
  });
});

describe("club prep — the dossier", () => {
  it("the probable pair holds the natural style, is stable, and varies per opponent", () => {
    const seen = new Set<string>();
    for (let i = 0; i < 40; i++) {
      const pair = probablePairFor(7, 6, "user", `org${i}`, "counter")!;
      expect(pair).toContain("counter");
      expect(pair[0]).not.toBe(pair[1]);
      expect(probablePairFor(7, 6, "user", `org${i}`, "counter")).toEqual(pair);
      seen.add(pair.join("-"));
    }
    expect(seen.size).toBeGreaterThan(2);
    expect(probablePairFor(7, 6, "user", "x", undefined)).toBeNull();
    expect(readsFor(true, ["counter", "pressure"], "counter")).toEqual(["counter"]);
    expect(readsFor(false, ["pressure", "counter"], "counter")).toEqual(["pressure", "counter"]);
  });

  it("basic shows the pair and only faced players' traits; full shows everything and the coach's likely calls", () => {
    const me = team("me", 88, { stats: { offense: 85, defense: 85, mechanics: 99, consistency: 85, experience: 85, clutch: 85 } });
    const opp = team("op", 87, { traits: [["lan"], ["hotHeaded"], []], style: { natural: "counter", fit: fits("counter", 0.8, 0.5) } });
    const base = { me, opp, theyStudied: true, pair: ["teamplay", "counter"] as [PlayStyleId, PlayStyleId], form: ["W", "L", "W", "W", "L", "W"] as ("W" | "L")[], tablePos: 3, faced: new Set(["op2"]) };
    const basic = buildDossier({ ...base, full: false });
    expect(basic.level).toBe("basic");
    expect(basic.style).toEqual({ probable: ["teamplay", "counter"] });
    expect(basic.players.map((p) => p.traits)).toEqual([null, ["hotHeaded"], null]);
    expect(basic.form).toHaveLength(CP.formWindow);
    expect(basic.star).toBe("op2");
    expect(basic.likelyKickoff).toBeUndefined();
    expect(basic.theyStudied).toBe(true);
    const full = buildDossier({ ...base, full: true });
    expect(full.style).toEqual({ known: "counter" });
    expect(full.players.map((p) => p.traits)).toEqual([["lan"], ["hotHeaded"], []]);
    expect(full.likelyKickoff).toBe("standard");
    expect(full.likelyMark).toBe("me2");
  });

  it("form reads table rounds only, most recent first", () => {
    const results = [
      { eventId: "r1", rows: [{ ref: "x", placement: "top8" }] },
      { eventId: "cup", rows: [{ ref: "x", placement: "swiss_exit" }] },
      { eventId: "r2", rows: [{ ref: "x", placement: "swiss_exit" }] },
    ];
    expect(formOf(results, "x", (id) => id.startsWith("r"))).toEqual(["L", "W"]);
  });

  it("faced names keep the last facedSeasons seasons", () => {
    let f = foldFaced(undefined, 6, ["a", "b"]);
    f = foldFaced(f, 6, ["b", "c"]);
    expect(f).toEqual([{ seasonIndex: 6, names: ["a", "b", "c"] }]);
    f = foldFaced(f, 7, ["d"]);
    expect([...facedSetOf({ seasonIndex: 7, week: 1, faced: f }, 7)].sort()).toEqual(["a", "b", "c", "d"]);
    f = foldFaced(f, 6 + CP.facedSeasons, ["e"]);
    expect(f.some((x) => x.seasonIndex === 6)).toBe(false);
  });
});

describe("club prep — the table and the weight", () => {
  // Eight teams, seven rounds: the user (u) 4–1 with two rounds left, facing o.
  const rows = [row("u", 1, 5, 4), row("o", 2, 5, 4), row("t3", 3, 5, 3), row("t4", 4, 5, 3), row("t5", 5, 5, 2), row("t6", 6, 5, 2), row("t7", 7, 5, 1), row("t8", 8, 5, 1)];

  it("bounds after a win and a loss, and the lines in play late in the table", () => {
    const t = readTable({ rows, userRef: "u", oppRef: "o", tableKind: "league", finaleSlots: 4 })!;
    expect(t.roundsAfter).toBe(1);
    expect(t.now).toBe(1);
    expect(t.after.win[0]).toBe(1);
    expect(t.after.loss[0]).toBe(2);
    expect(t.final.win[0]).toBeLessThanOrEqual(t.final.win[1]);
    expect(t.final.loss[1]).toBeGreaterThanOrEqual(t.final.win[1]);
    const first = t.lines.find((l) => l.label === "firstPlace")!;
    expect(first.crosses).toBe(true);
    expect(bigGameWeight({ event: LEAGUE, stage: "swiss", bestOf: 5, table: t })).toBeGreaterThanOrEqual(2);
  });

  it("an early round with nothing at stake is weight 1; a clinching win is the title (3)", () => {
    const early = [row("u", 1, 1, 1), row("o", 2, 1, 0), row("t3", 3, 1, 1), row("t4", 4, 1, 0), row("t5", 5, 1, 1), row("t6", 6, 1, 0), row("t7", 7, 1, 1), row("t8", 8, 1, 0)];
    const e = readTable({ rows: early, userRef: "u", oppRef: "o", tableKind: "league", finaleSlots: 4 })!;
    expect(e.lines.every((l) => !l.crosses)).toBe(true);
    expect(bigGameWeight({ event: LEAGUE, stage: "swiss", bestOf: 5, table: e })).toBe(1);
    const decider = [row("u", 1, 6, 6), row("o", 2, 6, 5), row("t3", 3, 6, 4), row("t4", 4, 6, 3), row("t5", 5, 6, 3), row("t6", 6, 6, 2), row("t7", 7, 6, 1), row("t8", 8, 6, 0)];
    const d = readTable({ rows: decider, userRef: "u", oppRef: "o", tableKind: "league", finaleSlots: 4 })!;
    expect(d.title).toBe(true);
    expect(bigGameWeight({ event: LEAGUE, stage: "swiss", bestOf: 5, table: d })).toBe(3);
    const chal = readTable({ rows: decider, userRef: "u", oppRef: "o", tableKind: "chal", finaleSlots: 0 })!;
    expect(chal.title).toBe(false);
    expect(chal.lines[0]).toMatchObject({ label: "playoffSlot", line: CAREER_CLUB.challengerPlayoffTeams });
  });

  it("weights for the other events (§3.3)", () => {
    expect(bigGameWeight({ event: { kind: "chalpo", lan: false, multiOpponent: false }, stage: "playoff", bestOf: 5 })).toBe(2);
    const cup: PrepEvent = { kind: "cup", lan: false, multiOpponent: false };
    expect(bigGameWeight({ event: cup, stage: "playoff", bestOf: 5, cupRoundsLeft: 5 })).toBe(1);
    expect(bigGameWeight({ event: cup, stage: "playoff", bestOf: 5, cupRoundsLeft: 3 })).toBe(2);
    expect(bigGameWeight({ event: cup, stage: "playoff", bestOf: 7, cupRoundsLeft: 1 })).toBe(3);
    expect(bigGameWeight({ event: LONDON, stage: "playoff", bestOf: 5 })).toBe(2);
    expect(bigGameWeight({ event: LONDON, stage: "playoff", bestOf: 7 })).toBe(3);
    expect(bigGameWeight({ event: { kind: "finale", lan: true, multiOpponent: true }, stage: "swiss", bestOf: 5 })).toBe(2);
    expect(bigGameWeight({ event: { kind: "open", lan: false, multiOpponent: true }, stage: "playoff", bestOf: 7 })).toBe(1);
  });

  it("the weight scales big-game traits inside traitCap and leaves a side without prep exact", () => {
    const plain = team("a", 88, { traits: [["decisive"], [], ["slowStarter"]] });
    expect(bigGameScale(plain)).toBe(1);
    const w3 = { ...plain, prep: { weight: 3 as const } };
    expect(bigGameScale(w3)).toBeCloseTo(1 + 2 * CP.weightTraitStep);
    const fx1 = traitGameEffects(plain, { gameIndex: 5, deciding: true });
    const fx3 = traitGameEffects(w3, { gameIndex: 5, deciding: true });
    expect(fx3.shift).toBeGreaterThan(fx1.shift);
    expect(fx3.shift).toBeLessThanOrEqual(MD.traitCap);
    expect(fx3.overtime).toBeLessThanOrEqual(Math.max(fx1.overtime, MD.traitCap));
    // slowStarter's game-1 penalty grows; calm keeps it at weight 1.
    const g1 = traitGameEffects(w3, { gameIndex: 1, deciding: false }).shift;
    const g1calm = traitGameEffects({ ...w3, prep: { weight: 3, calm: true } }, { gameIndex: 1, deciding: false }).shift;
    expect(g1).toBeLessThan(g1calm);
    expect(g1calm).toBeCloseTo(traitGameEffects(plain, { gameIndex: 1, deciding: false }).shift);
  });
});

describe("club prep — the series effects", () => {
  it("the study bonus needs their natural style and our counter; the edge stays within edgeCap", () => {
    const opp = team("b", 88, { style: { natural: "pressure", fit: fits("pressure", 0.8, 0.6) } });
    const counter = counterTo("pressure");
    const me = team("a", 88, { style: { natural: "pressure", fit: fits("pressure", 0.8, 0.6), played: counter }, prep: { weight: 1, study: CP.studyBonus } });
    expect(prepEdgeOf(me, opp)).toBeCloseTo(CP.studyBonus);
    expect(prepEdgeOf({ ...me, style: { ...me.style!, played: "pressure" } }, opp)).toBe(0);
    expect(prepEdgeOf(me, { ...opp, style: { ...opp.style!, played: "possession" } })).toBe(0);
    expect(prepEdgeOf({ ...me, prep: { weight: 1, study: 1, edge: 1 } }, opp)).toBe(CP.edgeCap);
    expect(prepEdgeOf(team("a", 88), opp)).toBe(0);
    // R338: the studied counter is worth the bonus to the planner too.
    const plain = team("a", 88);
    expect(styleValue(me, opp, counter, "pressure") - styleValue(plain, opp, counter, "pressure")).toBeCloseTo(CP.studyBonus);
  });

  it("seriesPrepFor: meters, the talk flags, study at a multi-opponent event, the edge cap", () => {
    const me = team("a", 90, { traits: [[], [], ["lan"]] });
    const opp = team("b", 86);
    const study = seriesPrepFor(me, opp, { focus: "study", talk: null, mood: "neutral" }, LEAGUE, 1);
    expect(study.study).toBe(CP.studyBonus);
    expect(seriesPrepFor(me, opp, { focus: "study", talk: null, mood: "neutral" }, LONDON, 2).study).toBeCloseTo(CP.studyBonus * CP.studyFieldShare);
    const restFire = seriesPrepFor(me, opp, { focus: "rest", talk: "fire", mood: "neutral" }, LEAGUE, 1);
    expect(restFire.meter).toBe(Math.min(MD.momentumMax, CP.restMeter + CP.fireMeter));
    expect(restFire.fire).toBe(true);
    const boot = seriesPrepFor(me, opp, { focus: "bootcamp", talk: "demand", mood: "content" }, LONDON, 3);
    expect(bootcampLanEdgeOf(me)).toBeCloseTo(2 * MD.lanBonus * CP.bootcampLanShare);
    expect(boot.edge).toBeCloseTo(Math.min(CP.edgeCap, bootcampLanEdgeOf(me) + CP.demandBonus));
    expect(seriesPrepFor(me, opp, { focus: "bootcamp", talk: null, mood: "neutral" }, LEAGUE, 1).edge).toBeUndefined();
    expect(seriesPrepFor(me, opp, { focus: "train", talk: "calm", mood: "neutral" }, LEAGUE, 2)).toEqual({ weight: 2, calm: true });
  });

  it("demand: + as a favourite in a good mood, − as the underdog or in a low mood, 0 when even", () => {
    const fav = team("a", 90);
    const dog = team("b", 86);
    expect(demandEdgeFor(fav, dog, "neutral")).toBe(CP.demandBonus);
    expect(demandEdgeFor(fav, dog, "unhappy")).toBe(-CP.demandBonus);
    expect(demandEdgeFor(dog, fav, "delighted")).toBe(-CP.demandBonus);
    expect(demandEdgeFor(fav, team("c", 90), "content")).toBe(0);
    expect(rightTalkFor(fav, dog, "neutral", 1)).toBe("demand");
    expect(rightTalkFor(team("a", 88, { traits: [["hotHeaded"], [], []] }), fav, "neutral", 2)).toBe("calm");
    expect(rightTalkFor(dog, fav, "neutral", 1)).toBe("fire");
    expect(coachTalkFor(dog, fav, "neutral", 1, 0, 5, "k")).toBe("calm");
    expect(coachTalkFor(dog, fav, "neutral", 1, 1, 5, "k")).toBe("fire");
  });

  it("the meters: prep.meter opens the series there; calm halves the first drop; fire doubles hot-heads", () => {
    const a = team("a", 88, { prep: { weight: 1, meter: 1.5 } });
    const b = team("b", 88);
    const st = startSeries(a, b, { bestOf: 5, stage: "swiss", difficulty: "normal" }, createRng(3));
    expect(st.matchday?.momentumA).toBe(1.5);
    expect(st.matchday?.momentumB).toBe(0);
    const hot = team("h", 88, { traits: [["hotHeaded"], ["hotHeaded"], []] });
    const rout = { winner: "a" as const, overtime: false, goalDiff: 4, comeback: false, firstLoss: true };
    const plain = updateMomentum(initMatchday(), rout, b, hot).momentumB;
    const fired = updateMomentum(initMatchday(), rout, b, { ...hot, prep: { weight: 1, fire: true } }).momentumB;
    const calm = updateMomentum(initMatchday(), rout, b, { ...hot, prep: { weight: 1, calm: true } }).momentumB;
    expect(plain).toBeLessThan(0);
    expect(fired).toBeLessThan(plain);
    expect(calm).toBeCloseTo(plain * CP.calmFirstDropScale);
    const second = updateMomentum(initMatchday(), { ...rout, firstLoss: false }, b, { ...hot, prep: { weight: 1, calm: true } }).momentumB;
    expect(second).toBeCloseTo(plain);
  });

  it("the coach plans against the dossier's reads", () => {
    const me = team("a", 88, { style: { natural: "pressure", fit: fits("pressure", 0.7, 0.65) } });
    const opp = team("b", 88, { style: { natural: "teamplay", fit: fits("teamplay", 0.8, 0.5) } });
    const full = coachPlanFor({ ...me, prep: { weight: 1, reads: ["teamplay"] } }, opp, 1, 1, "user");
    expect(full.style ?? "pressure").toBe(counterTo("teamplay"));
  });

  it("a series without prep plays bit-identical to one where prep is absent from the object", () => {
    const a = team("a", 88, { traits: [["decisive"], ["hotHeaded"], ["leader"]] });
    const b = team("b", 87, { traits: [["iceCold"], ["slowStarter"], []] });
    const run = (x: TournamentTeam, y: TournamentTeam) => {
      const rng = createRng(77);
      let st = startSeries(x, y, { bestOf: 7, stage: "playoff", difficulty: "normal" }, rng);
      while (!isSeriesOver(st)) st = playNextGame(st, x, y, rng);
      return JSON.stringify(st);
    };
    expect(run({ ...a, prep: undefined }, { ...b, prep: undefined })).toBe(run(a, b));
  });
});

describe("club prep — stakes and the coach's read", () => {
  it("stakes: table labels, Club Points for partners, the Cup prize, the Opens", () => {
    const rows = [row("u", 1, 6, 6), row("o", 2, 6, 5), row("t3", 3, 6, 4), row("t4", 4, 6, 3), row("t5", 5, 6, 3), row("t6", 6, 6, 2), row("t7", 7, 6, 1), row("t8", 8, 6, 0)];
    const table = readTable({ rows, userRef: "u", oppRef: "o", tableKind: "league", finaleSlots: 4 })!;
    const s = stakesFor({ event: LEAGUE, weight: 3, table, partner: true, leaguePoints: CAREER_CLUB.clubPoints.league8, money: { win: 500, loss: 100 } });
    expect(s.label).toBe("title");
    expect(s.money).toEqual({ win: 500, loss: 100 });
    expect(s.clubPoints!.win[1]).toBe(CAREER_CLUB.clubPoints.league8[0]);
    expect(s.clubPoints!.loss[0]).toBeLessThanOrEqual(s.clubPoints!.win[0]);
    expect(stakesFor({ event: LEAGUE, weight: 3, table }).clubPoints).toBeNull();
    const cup = stakesFor({ event: { kind: "cup", lan: false, multiOpponent: false }, weight: 2, cup: { advancePrize: 2000, roundLabel: "QF" } });
    expect(cup).toMatchObject({ label: "cupRound", money: { win: 2000, loss: 0 }, roundLabel: "QF" });
    expect(stakesFor({ event: { kind: "open", lan: false, multiOpponent: true }, weight: 1, openKind: "kopen" }).label).toBe("londonSeat");
    expect(stakesFor({ event: LONDON, weight: 2 }).label).toBe("placement");
  });

  it("the coach's read: a timeout on their meter, the sub on a bad game, at most two", () => {
    const a = team("a", 88);
    const b = team("b", 88);
    const st = startSeries(a, b, { bestOf: 5, stage: "swiss", difficulty: "normal" }, createRng(4));
    expect(coachReadAfterGame({ state: st, teamA: a, teamB: b, userSide: "a", subAvailable: true })).toEqual([]);
    const played = playNextGame(st, a, b, createRng(5));
    const hot = { ...played, matchday: { ...played.matchday!, momentumB: MD.timeoutTrigger } };
    const starters = [
      { id: "p1", name: "One", overall: 85, lastRating: 3.9 },
      { id: "p2", name: "Two", overall: 86, lastRating: 7 },
    ];
    const out = coachReadAfterGame({ state: hot, teamA: a, teamB: b, userSide: "a", subAvailable: true, starters, bench: [{ id: "r1", name: "Res", overall: 84 }] });
    expect(out.map((s) => s.kind)).toEqual(["timeout", "sub"]);
    expect(out[1]).toMatchObject({ outId: "p1", inId: "r1" });
    const noSub = coachReadAfterGame({ state: hot, teamA: a, teamB: b, userSide: "a", subAvailable: true, starters, bench: [{ id: "r1", name: "Res", overall: 80 }] });
    expect(noSub.map((s) => s.kind)).toEqual(["timeout"]);
  });

  it("the coach's read: a style switch when they changed style and now beat ours", () => {
    const a = team("a", 88, { style: { natural: "pressure", fit: fits("pressure", 0.8, 0.6) } });
    const theirs = counterTo("pressure");
    const natural = PLAY_STYLES.find((s) => s !== theirs && s !== "pressure")!;
    const b = team("b", 88, { style: { natural, fit: fits(natural, 0.8, 0.6) } });
    const st = startSeries(a, b, { bestOf: 5, stage: "swiss", difficulty: "normal" }, createRng(4));
    const played = playNextGame(st, a, b, createRng(5));
    const switched = { ...played, matchday: { ...played.matchday!, planB: { ...played.matchday!.planB, style: theirs } } };
    const out = coachReadAfterGame({ state: switched, teamA: a, teamB: b, userSide: "a", subAvailable: false });
    expect(out.find((s) => s.kind === "style")).toMatchObject({ kind: "style", theirs });
  });
});
