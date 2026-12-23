/** The world by season: PC_SIM=1 npx vitest run src/engine/player/world.sim.test.ts */
import { writeFileSync } from "node:fs";
import { describe, it } from "vitest";
import { REGIONS_PC } from "@/config/playerCareer";
import { buildScene, evolveScene, orgStrength } from "./scene";

describe.skipIf(!process.env.PC_SIM)("the world", () => {
  it("keeps its level", { timeout: 300000 }, () => {
    const out: string[] = [];
    const SEEDS = [11, 22, 33];
    const rows: number[][][] = [];
    for (const seed of SEEDS) {
      const scene = buildScene(seed);
      for (let s = 0; s < 18; s++) {
        if (s) evolveScene(scene, seed, s, []);
        rows[s] ??= [];
        const all = Object.values(scene.orgs).map((o) => ({ r: o.r, v: orgStrength(scene, o) })).sort((a, b) => b.v - a.v);
        const line = [all[0].v, all[3].v, all[7].v, all[15].v];
        for (const r of REGIONS_PC) {
          const l = all.filter((x) => x.r === r);
          line.push(l[0].v, l.slice(0, 8).reduce((a, x) => a + x.v, 0) / 8, l[l.length - 1].v);
        }
        rows[s].push(line);
        if (seed === 11) for (const o of Object.values(scene.orgs)) if (o.ids.length !== 3) throw new Error(`${o.ref} ${o.ids.length}`);
      }
    }
    out.push(["s", "#1", "#4", "#8", "#16", ...REGIONS_PC.flatMap((r) => [`${r}1`, "m8", "min"])].map((x) => x.padStart(6)).join(""));
    rows.forEach((r, s) => out.push([String(s), ...r[0].map((_, i) => (r.reduce((a, x) => a + x[i], 0) / r.length).toFixed(1))].map((x) => x.padStart(6)).join("")));
    writeFileSync(process.env.PC_OUT ?? "pc-world.txt", out.join("\n"));
  });
});
