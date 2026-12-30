/** The player career's game as the 3D stage's script: the sides' ways of playing, and a 1v1 the stage can follow. */

import { describe, expect, it } from "vitest";
import { PC_MATCH, STYLES } from "@/config/playerCareer";
import { createSave } from "@/engine/player/create";
import { startSeries } from "@/engine/player/match";
import { acceptOffer, trioOffers } from "@/engine/player/offers";
import { playSeriesGame } from "@/engine/player/match";
import { newSession, playNext } from "@/engine/player/session";
import type { PlayerSave } from "@/engine/player/types";
import { scriptOf, sideOf } from "./script";

const make = (seed = 5): PlayerSave =>
  createSave({ seed, now: 0, name: "Tester", country: "br", region: "EU", archetype: "allround", origin: "grinder", color: "#fff", diff: "normal", mentor: null });

describe("player career script", () => {
  it("sends each club's way of playing on the two axes, half known", () => {
    const s = make();
    s.offers = trioOffers(s);
    acceptOffer(s, s.offers[1].id);
    const seen = STYLES.map((st) => {
      s.phase = "event";
      s.series = startSeries(s, { id: "org:x", n: "Opp", r: "EU", s: 60, st }, `k:${st}`, 5, "swiss", 1);
      const line = playSeriesGame(s)!;
      const script = scriptOf(s, { sides: s.series.sides, line }, "k", 1);
      const teams = sideOf("k") === 1 ? script.teams : [script.teams[1], script.teams[0]];
      expect(teams[0].fit).toEqual({ game: PC_MATCH.styleFit, plays: PC_MATCH.styleFit });
      // His own team has one too, the same in every game.
      expect(teams[1].game).toBeDefined();
      return `${teams[0].game}+${teams[0].plays ?? "-"}`;
    });
    expect(seen).toEqual(["pressure+solo", "counter+passing", "balanced+passing", "balanced+demos", "counter+solo"]);
  });

  it("puts his plan on the stage in the manager's words", () => {
    const s = make();
    const x = newSession(s, "ranked", { q: "2v2" });
    x.plan = { stance: "defend", prio: "demos" };
    playNext(s, x);
    const { teams: both, size } = scriptOf(s, x.games[0], x.key, 1);
    const teams = sideOf(x.key) === 1 ? both : [both[1], both[0]];
    expect(size).toBe(2);
    expect([teams[1].game, teams[1].plays]).toEqual(["counter", "demos"]);
    expect(teams[0].game).toBeDefined();
  });

  it("only his own man is held to the skill tree, everybody else plays by overall", () => {
    const s = make();
    s.offers = trioOffers(s);
    acceptOffer(s, s.offers[1].id);
    s.phase = "event";
    s.series = startSeries(s, { id: "org:x", n: "Opp", r: "EU", s: 50, st: STYLES[0] }, "k", 5, "swiss", 1);
    const line = playSeriesGame(s)!;
    const men = scriptOf(s, { sides: s.series.sides, line }, "k", 1).teams.flatMap((t) => t.players);
    expect(men).toHaveLength(6);
    expect(men.filter((p) => p.mechs).map((p) => p.name)).toEqual([s.me.name]);
    // He starts at about 50: under the scale's 0, not on it with everybody else.
    expect(men.find((p) => p.mechs)!.skill).toBeLessThan(-0.1);
  });

  it("plays some series in blue and some in orange, his goals always his side's", () => {
    const s = make();
    s.offers = trioOffers(s);
    acceptOffer(s, s.offers[1].id);
    let blue = 0;
    for (let i = 0; i < 60; i++) {
      const key = `${1 + Math.floor(i / 12)}-${10 + Math.floor(i / 6)}-regional-SAM:${1 + (i % 6)}`;
      s.phase = "event";
      s.series = startSeries(s, { id: "org:x", n: "Opp", r: "EU", s: 60, st: STYLES[0] }, key, 5, "swiss", 1);
      const line = playSeriesGame(s)!;
      const mine = sideOf(key);
      const script = scriptOf(s, { sides: s.series.sides, line }, key, 1);
      expect(script.teams[mine].players[0].name).toBe(s.me.name);
      expect(script.goals.filter((g) => g.team === mine)).toHaveLength(line.score[0]);
      if (mine === 0) blue++;
    }
    // Within one event too.
    expect(new Set([1, 2, 3, 4, 5].map((n) => sideOf(`2-13-qualifier-SAM:${n}`))).size).toBe(2);
    expect(blue).toBeGreaterThan(15);
    expect(blue).toBeLessThan(45);
  });

  it("leaves the stage time between two goals of a 1v1, in the order of the clock", () => {
    let goals = 0;
    for (let seed = 1; seed <= 60; seed++) {
      const s = make(seed);
      const x = newSession(s, "ranked", { q: "1v1" });
      for (let i = 0; i < 4; i++) playNext(s, x);
      for (const g of x.games) {
        const at = g.line.ev.filter((e) => e.k === "goal").map((e) => e.t);
        goals += at.length;
        for (let i = 1; i < at.length; i++) expect(at[i] - at[i - 1]).toBeGreaterThanOrEqual(PC_MATCH.duel.goalGap);
        const all = g.line.ev.map((e) => e.t);
        expect([...all].sort((a, b) => a - b)).toEqual(all);
        // A goal of regulation stays in regulation.
        expect(g.line.ev.filter((e) => e.k === "goal" && e.t < 300).length).toBe(g.line.ot ? 2 * Math.min(...g.line.score) : g.line.score[0] + g.line.score[1]);
      }
    }
    expect(goals).toBeGreaterThan(300);
    // 240 whole games: slow when the full suite shares the machine.
  }, 20_000);
});
