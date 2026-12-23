/** The tick engine against the win curve: PC_SIM=1 npx vitest run src/engine/player/match.sim.test.ts */
import { writeFileSync } from "node:fs";
import { describe, it } from "vitest";
import { PC_MATCH as M } from "@/config/playerCareer";
import { createSave } from "./create";
import { ctxOf, newGame, autoTick, startSeries, takeOver, autoStance } from "./match";
import { trioOffers, acceptOffer } from "./offers";

describe.skipIf(!process.env.PC_SIM)("tick engine", () => {
  it("fits the curve", { timeout: 300000 }, () => {
    const s = createSave({ seed: 5, now: 0, name: "Tester", country: "br", region: "EU", archetype: "allround", origin: "grinder", color: "#fff", diff: "normal", mentor: null });
    s.offers = trioOffers(s);
    acceptOffer(s, s.offers[1].id);
    s.team!.chem = 50;
    const out: string[] = [];
    const N = 3000;
    for (const [label, take, stance] of [["neutral", false, "balanced"], ["take", true, "balanced"], ["attack", false, "attack"], ["defend", false, "defend"]] as const)
      for (const gap of [-20, -10, -5, 0, 5, 10, 20]) {
        let w = 0, goals = 0, ot = 0, my = 0, foc = 0, shots = 0, saves = 0;
        for (let i = 0; i < N; i++) {
          const x = startSeries(s, { id: "cup:1", n: "Opp", r: "EU", s: 0, st: "counter" }, `cal:${gap}:${i}`, 5, "swiss", 1);
          x.sides[1].s = x.sides[0].s - gap;
          x.sides[1].players.forEach((p) => { const d = x.sides[1].s - p.o; p.o += d; p.off += d; p.def += d; });
          x.focus = 80;
          const ctx = { ...ctxOf(s, x), mechs: [], attrs: { ...s.me.attrs }, hands: { ...ctxOf(s, x).hands, mechs: [] } };
          // Neutral: cancel the table by moving the opponent.
          x.sides[1].s += M.stanceVs.counter[stance] + M.priorityVs.counter.passing;
          const g = newGame(x);
          while (!g.over) {
            if (take && !g.taken && g.tick >= 13) takeOver(g, []);
            autoTick(x, g, { stance: take ? autoStance(g, stance) : stance, prio: "passing" }, ctx);
          }
          w += g.score[0] > g.score[1] ? 1 : 0;
          goals += g.score[0] + g.score[1];
          ot += g.ot ? 1 : 0;
          my += g.box[0][0][0];
          shots += g.box[0].reduce((a, r) => a + r[3], 0) + g.box[1].reduce((a, r) => a + r[3], 0);
          saves += g.box[0][0][2];
          foc += g.focus;
        }
        const want = 1 / (1 + Math.exp(-M.k * gap));
        out.push(`${label.padEnd(8)} gap ${String(gap).padStart(4)}  win ${(w / N).toFixed(3)} want ${want.toFixed(3)}  goals ${(goals / N).toFixed(2)} shots ${(shots / N).toFixed(1)} ot ${(ot / N).toFixed(2)} mine ${(my / N).toFixed(2)} saves ${(saves / N).toFixed(2)} focus ${(foc / N).toFixed(0)}`);
      }
    writeFileSync(process.env.PC_OUT ?? "pc-match.txt", out.join("\n"));
  });
});
