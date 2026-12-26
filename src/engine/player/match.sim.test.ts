/** The tick engine against the win curve: PC_SIM=1 PC_OUT=file npx vitest run src/engine/player/match.sim.test.ts */
import { writeFileSync } from "node:fs";
import { describe, it } from "vitest";
import { PC_MATCH as M, STANCES } from "@/config/playerCareer";
import { createSave } from "./create";
import { ctxOf, playGame, playVs, stanceVs, startSeries } from "./match";
import { acceptOffer, trioOffers } from "./offers";

describe.skipIf(!process.env.PC_SIM)("tick engine", () => {
  it("fits the curve", { timeout: 300000 }, () => {
    const s = createSave({ seed: 5, now: 0, name: "Tester", country: "br", region: "EU", archetype: "allround", origin: "grinder", color: "#fff", diff: "normal", mentor: null });
    s.offers = trioOffers(s);
    acceptOffer(s, s.offers[1].id);
    s.team!.chem = 50;
    const out: string[] = [];
    const N = 1500;
    for (const stance of STANCES)
      for (const gap of [-20, -10, -5, 0, 5, 10, 20]) {
        let w = 0, goals = 0, ot = 0, mine = 0, saves = 0, rating = 0;
        for (let i = 0; i < N; i++) {
          const x = startSeries(s, { id: "cup:1", n: "Opp", r: "EU", s: 0, st: "counter" }, `cal:${gap}:${i}`, 5, "swiss", 1);
          x.sides[1].s = x.sides[0].s - gap;
          x.sides[1].players.forEach((p) => { const d = x.sides[1].s - p.o; p.o += d; p.off += d; p.def += d; });
          const ctx = { ...ctxOf(s, x), mechs: [], traits: [], sign: null };
          // The plan's own edge is cancelled by moving the opponent.
          x.sides[1].s += M.edge * (stanceVs("counter", stance) + playVs("counter", "passing"));
          const g = playGame(x.sides, ctx, { stance, prio: "passing" }, x.key, 1);
          w += g.score[0] > g.score[1] ? 1 : 0;
          goals += g.score[0] + g.score[1];
          ot += g.ot ? 1 : 0;
          mine += g.box[0][0][0];
          saves += g.box[0][0][2];
          rating += g.rating;
        }
        const want = 1 / (1 + Math.exp(-M.k * gap));
        out.push(`${stance.padEnd(8)} gap ${String(gap).padStart(4)}  win ${(w / N).toFixed(3)} want ${want.toFixed(3)}  goals ${(goals / N).toFixed(2)} ot ${(ot / N).toFixed(2)} mine ${(mine / N).toFixed(2)} saves ${(saves / N).toFixed(2)} rating ${(rating / N).toFixed(2)}`);
      }
    writeFileSync(process.env.PC_OUT ?? "pc-match.txt", out.join("\n"));
  });
});
