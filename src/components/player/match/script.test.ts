/** The player career's game as the 3D stage's script: the sides' ways of playing, and a 1v1 the stage can follow. */

import { describe, expect, it } from "vitest";
import { PC_MATCH, STYLES } from "@/config/playerCareer";
import { createSave } from "@/engine/player/create";
import { startSeries } from "@/engine/player/match";
import { acceptOffer, trioOffers } from "@/engine/player/offers";
import { playSeriesGame } from "@/engine/player/match";
import { newSession, playNext } from "@/engine/player/session";
import type { PlayerSave } from "@/engine/player/types";
import { scriptOf } from "./script";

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
      const { teams } = scriptOf(s, { sides: s.series.sides, line }, "k", 1);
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
    const { teams, size } = scriptOf(s, x.games[0], x.key, 1);
    expect(size).toBe(2);
    expect([teams[1].game, teams[1].plays]).toEqual(["counter", "demos"]);
    expect(teams[0].game).toBeDefined();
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
        for (let i = 1; i < at.length; i++) expect(at[i] - at[i - 1]).toBeGreaterThanOrEqual(PC_MATCH.duelGoalGap);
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
