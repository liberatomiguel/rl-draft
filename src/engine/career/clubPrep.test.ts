/** v2.3.0-rc.3 club prep (SPEC-PYRAMID §3, PREP-REPORT.md): the pure engine in career/clubPrep.ts and its hooks. */
import { describe, expect, it } from "vitest";
import { CAREER_CLUB, CAREER_CLUB_PREP as CP, CAREER_GAME_PLAN as GP, CAREER_MATCHDAY as MD } from "@/config/balance";
import { createRng } from "@/lib/rng";
import { isSeriesOver, playNextGame, startSeries } from "../match";
import type { GameStyleId, PlaysId, TeamStyle, TournamentTeam } from "../types";
import {
  bootcampAllowed,
  bigGameWeight,
  bootcampLanEdgeOf,
  buildDossier,
  coachFocusFor,
  coachReadAfterGame,
  devMultOf,
  facedSetOf,
  foldFaced,
  formOf,
  prepEventOf,
  probablePairFor,
  readTable,
  readsFor,
  rightFocusFor,
  seriesPrepFor,
  stakesFor,
  type PrepEvent,
} from "./clubPrep";
import { coachPlanFor, initMatchday, prepEdgeOf, styleValue, updateMomentum } from "./matchday";
import { GAME_STYLES, gameStyleBeats, PLAYS, playsBeat } from "./styles";
import { bigGameScale, traitGameEffects } from "./traits";
import type { ClubTableRow } from "./types";

/** A side's style: its own on each axis at `own`, the others at `other`. */
const styleOf = (game: GameStyleId, plays: PlaysId, own: number, other: number): TeamStyle => ({
  game: { natural: game, fit: Object.fromEntries(GAME_STYLES.map((s) => [s, s === game ? own : other])) as Record<GameStyleId, number> },
  plays: { natural: plays, fit: Object.fromEntries(PLAYS.map((s) => [s, s === plays ? own : other])) as Record<PlaysId, number> },
});
/** The same side, playing these this series. */
const playing = (style: TeamStyle, game: GameStyleId, plays: PlaysId): TeamStyle => ({ game: { ...style.game, played: game }, plays: { ...style.plays, played: plays } });

function team(id: string, rating: number, extra: Partial<TournamentTeam> = {}): TournamentTeam {
  return {
    id, name: id, isUser: false, region: "EU",
    rating: { avgPlayerOverall: rating, coachMod: 0, subMod: 0, orgMod: 0, chemMod: 0, specialMod: 0, difficultyShift: 0, total: rating },
    chemistry: { raw: 0, max: 16, percent: 0, tier: "Poor", items: [] },
    stats: { offense: 85, defense: 85, mechanics: 85, consistency: 85, experience: 85, clutch: 85 },
    specialIds: [], playerNames: [`${id}1`, `${id}2`, `${id}3`], orgId: "",
    rollRange: [-4, 4], careerScoreline: true, matchday: true, playmakerIndex: 1,
    style: styleOf("pressure", "demos", 0.8, 0.6),
    ...extra,
  };
}

const LEAGUE: PrepEvent = { kind: "league", lan: false, multiOpponent: false };
const LONDON: PrepEvent = { kind: "london", lan: true, multiOpponent: true };
const gameCounter = (s: GameStyleId) => GAME_STYLES.find((x) => gameStyleBeats(x) === s)!;
const playsCounter = (s: PlaysId) => PLAYS.find((x) => playsBeat(x) === s)!;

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

  it("the bootcamp's training gain and its window", () => {
    // R471: a study or a rest session costs its own day in the training week, so only the bootcamp scales the week.
    for (const focus of ["train", "study", "rest"] as const) expect(devMultOf(focus)).toBe(1);
    expect(devMultOf("bootcamp")).toBe(CP.devMult.bootcamp);
    expect(bootcampAllowed(LONDON, 1)).toBe(true);
    expect(bootcampAllowed(LONDON, 2)).toBe(false);
    expect(bootcampAllowed(LEAGUE, 0)).toBe(false);
  });
});

describe("club prep — the dossier", () => {
  it("the probable plays hold the real ones, are stable, and vary per opponent", () => {
    const seen = new Set<string>();
    for (let i = 0; i < 40; i++) {
      const pair = probablePairFor(7, 6, "user", `org${i}`, "passing")!;
      expect(pair).toContain("passing");
      expect(pair[0]).not.toBe(pair[1]);
      expect(probablePairFor(7, 6, "user", `org${i}`, "passing")).toEqual(pair);
      seen.add(pair.join("-"));
    }
    expect(seen.size).toBeGreaterThan(2);
    expect(probablePairFor(7, 6, "user", "x", undefined)).toBeNull();
    // R470: the game style is there to see at any level; the plays need the study.
    const natural = { game: "counter", plays: "passing" } as const;
    expect(readsFor(true, ["passing", "demos"], natural)).toEqual({ game: ["counter"], plays: ["passing"] });
    expect(readsFor(false, ["demos", "passing"], natural)).toEqual({ game: ["counter"], plays: ["demos", "passing"] });
    expect(readsFor(true, null, undefined)).toBeUndefined();
  });

  it("basic shows the pair and only faced players' traits; full shows everything and the coach's likely calls", () => {
    const me = team("me", 88, { stats: { offense: 85, defense: 85, mechanics: 99, consistency: 85, experience: 85, clutch: 85 } });
    const opp = team("op", 87, { traits: [["lan"], ["hotHeaded"], []], style: styleOf("counter", "passing", 0.8, 0.5) });
    const base = { me, opp, theyStudied: true, pair: ["solo", "passing"] as [PlaysId, PlaysId], form: ["W", "L", "W", "W", "L", "W"] as ("W" | "L")[], tablePos: 3, faced: new Set(["op2"]) };
    const basic = buildDossier({ ...base, full: false });
    expect(basic.level).toBe("basic");
    expect(basic.style).toEqual({ game: "counter", plays: ["solo", "passing"] });
    expect(basic.players.map((p) => p.traits)).toEqual([null, ["hotHeaded"], null]);
    expect(basic.form).toHaveLength(CP.formWindow);
    expect(basic.star).toBe("op2");
    expect(basic.likelyKickoff).toBeUndefined();
    expect(basic.theyStudied).toBe(true);
    const full = buildDossier({ ...base, full: true });
    expect(full.style).toEqual({ game: "counter", plays: ["passing"] });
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
    // slowStarter's game-1 penalty grows too.
    const g1 = traitGameEffects(w3, { gameIndex: 1, deciding: false }).shift;
    expect(g1).toBeLessThan(traitGameEffects(plain, { gameIndex: 1, deciding: false }).shift);
  });
});

describe("club prep — the series effects", () => {
  it("the study bonus needs their natural style and our counter, an axis at a time; the edge stays within edgeCap", () => {
    const opp = team("b", 88, { style: styleOf("pressure", "demos", 0.8, 0.6) });
    const own = styleOf("pressure", "demos", 0.8, 0.6);
    const game = gameCounter("pressure");
    const plays = playsCounter("demos");
    const prep = { weight: 1 as const, study: CP.studyBonus };
    const me = team("a", 88, { style: playing(own, game, plays), prep });
    expect(GP.studyShare.game + GP.studyShare.plays).toBeCloseTo(1);
    expect(prepEdgeOf(me, opp)).toBeCloseTo(CP.studyBonus);
    expect(prepEdgeOf({ ...me, style: playing(own, game, "demos") }, opp)).toBeCloseTo(CP.studyBonus * GP.studyShare.game);
    expect(prepEdgeOf({ ...me, style: playing(own, "pressure", plays) }, opp)).toBeCloseTo(CP.studyBonus * GP.studyShare.plays);
    expect(prepEdgeOf({ ...me, style: own }, opp)).toBe(0);
    // They left what was studied: nothing to gain from it.
    const away = playing(opp.style!, GAME_STYLES.find((s) => s !== "pressure" && s !== game)!, PLAYS.find((s) => s !== "demos" && s !== plays)!);
    expect(prepEdgeOf(me, { ...opp, style: away })).toBe(0);
    expect(prepEdgeOf({ ...me, prep: { weight: 1, study: 1, edge: 1 } }, opp)).toBe(CP.edgeCap);
    expect(prepEdgeOf(team("a", 88), opp)).toBe(0);
    // R338: the studied counter is worth the bonus to the planner too.
    const plain = team("a", 88);
    expect(styleValue(me, opp, game, "pressure") - styleValue(plain, opp, game, "pressure")).toBeCloseTo(CP.studyBonus * GP.studyShare.game);
  });

  it("seriesPrepFor: the rest meter, study at a multi-opponent event, the edge cap", () => {
    const me = team("a", 90, { traits: [[], [], ["lan"]] });
    const study = seriesPrepFor(me, { focus: "study" }, LEAGUE, 1);
    expect(study.study).toBe(CP.studyBonus);
    expect(seriesPrepFor(me, { focus: "study" }, LONDON, 2).study).toBeCloseTo(CP.studyBonus * CP.studyFieldShare);
    expect(seriesPrepFor(me, { focus: "rest" }, LEAGUE, 1).meter).toBe(Math.min(MD.momentumMax, CP.restMeter));
    const boot = seriesPrepFor(me, { focus: "bootcamp" }, LONDON, 3);
    expect(bootcampLanEdgeOf(me)).toBeCloseTo(2 * MD.lanBonus * CP.bootcampLanShare);
    expect(boot.edge).toBeCloseTo(Math.min(CP.edgeCap, bootcampLanEdgeOf(me)));
    expect(seriesPrepFor(me, { focus: "bootcamp" }, LEAGUE, 1).edge).toBeUndefined();
    expect(seriesPrepFor(me, { focus: "train" }, LEAGUE, 2)).toEqual({ weight: 2 });
  });

  it("prep.meter opens the series there", () => {
    const a = team("a", 88, { prep: { weight: 1, meter: 1.5 } });
    const b = team("b", 88);
    const st = startSeries(a, b, { bestOf: 5, stage: "swiss", difficulty: "normal" }, createRng(3));
    expect(st.matchday?.momentumA).toBe(1.5);
    expect(st.matchday?.momentumB).toBe(0);
  });

  it("the coach plans against the dossier's reads", () => {
    const me = team("a", 88, { style: styleOf("pressure", "demos", 0.75, 0.72) });
    const opp = team("b", 88, { style: styleOf("counter", "solo", 0.8, 0.5) });
    const full = coachPlanFor({ ...me, prep: { weight: 1, reads: { game: ["counter"], plays: ["solo"] } } }, opp, 1, 1, "user");
    expect(full.game).toBe(gameCounter("counter"));
    expect(full.plays).toBe(playsCounter("solo"));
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
    const a = team("a", 88, { style: styleOf("pressure", "demos", 0.8, 0.75) });
    const theirs = gameCounter("pressure");
    const natural = GAME_STYLES.find((s) => s !== theirs && s !== "pressure")!;
    const b = team("b", 88, { style: styleOf(natural, "demos", 0.8, 0.6) });
    const st = startSeries(a, b, { bestOf: 5, stage: "swiss", difficulty: "normal" }, createRng(4));
    const played = playNextGame(st, a, b, createRng(5));
    const own = { ...played, matchday: { ...played.matchday!, planA: { kickoff: "standard" as const }, planB: { kickoff: "standard" as const } } };
    expect(coachReadAfterGame({ state: own, teamA: a, teamB: b, userSide: "a", subAvailable: false }).some((s) => s.kind === "style")).toBe(false);
    const switched = { ...own, matchday: { ...own.matchday, planB: { kickoff: "standard" as const, game: theirs } } };
    const out = coachReadAfterGame({ state: switched, teamA: a, teamB: b, userSide: "a", subAvailable: false });
    expect(out.find((s) => s.kind === "style")).toEqual({ kind: "style", change: { game: gameCounter(theirs) }, theirs: { game: theirs, plays: "demos" } });
  });
});
