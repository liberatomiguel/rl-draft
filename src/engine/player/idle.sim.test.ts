/** What the time away adds to a career: PC_SIM=1 npx vitest run src/engine/player/idle.sim.test.ts */
import { writeFileSync } from "node:fs";
import { describe, it } from "vitest";
import { PC_IDLE } from "@/config/playerCareer";
import { awayEvery, botSeason } from "./bot";
import { createSave } from "./create";
import { overallOf } from "./growth";
import { topMmr } from "./ranked";

/** A day away after this many weeks of the career; 0: never. */
const cases = [0, 10, 3, 1] as const;
const N = Number(process.env.PC_N ?? 4);

describe.skipIf(!process.env.PC_SIM)("the time away", () => {
  it("adds to a career without carrying it", { timeout: 300000 }, () => {
    // Try a number without editing the config: PC_PACE, PC_SAVED (a week).
    Object.assign(PC_IDLE, process.env.PC_PACE ? { pace: Number(process.env.PC_PACE) } : {}, process.env.PC_SAVED ? { perWeek: Number(process.env.PC_SAVED) } : {});
    const out: string[] = [`pace ${PC_IDLE.pace}, ${PC_IDLE.maxSteps} an absence, ${PC_IDLE.perWeek} a week`];
    for (const every of cases) {
      const ovr: number[] = [], mmr: number[] = [], ch: number[] = [];
      let gain = 0, visits = 0;
      for (let n = 0; n < N; n++) {
        const s = createSave({ seed: 500 + n * 31, now: 0, name: "Idle", country: "br", region: n % 2 ? "EU" : "NA", archetype: "allround", origin: "grinder", color: "#fff", diff: "normal", mentor: null });
        const away = awayEvery(every, (r) => {
          gain += r.after.ovr - r.before.ovr;
          visits += 1;
        });
        for (let i = 0; i < 8; i++)
          botSeason(s, "good", (x) => {
            ovr[i] = (ovr[i] ?? 0) + overallOf(x.me.attrs) / N;
            mmr[i] = (mmr[i] ?? 0) + topMmr(x) / N;
            ch[i] = (ch[i] ?? 0) + x.path.ch / N;
          }, away);
      }
      out.push(`${every ? `a day away every ${every} weeks` : "never away"}: ${visits ? `${(gain / visits).toFixed(2)} a visit` : ""}`);
      out.push(`  ovr ${ovr.map((v) => v.toFixed(1)).join(" ")}`, `  mmr ${mmr.map((v) => v.toFixed(0)).join(" ")}`, `  chapter ${ch.map((v) => v.toFixed(1)).join(" ")}`);
    }
    writeFileSync(process.env.PC_OUT ?? "pc-idle.txt", out.join("\n"));
  });
});
