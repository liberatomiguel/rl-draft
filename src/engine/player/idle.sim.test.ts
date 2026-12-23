/** Careers lived by idle: PC_SIM=1 npx vitest run src/engine/player/idle.sim.test.ts */
import { writeFileSync } from "node:fs";
import { describe, it } from "vitest";
import { PC_IDLE } from "@/config/playerCareer";
import { createSave } from "./create";
import { advance, dismissReport, finishAuto, stopAt } from "./flow";
import { catchUp, takeFind } from "./idle";
import { overallOf } from "./growth";
import { acceptOffer, declineOffers } from "./offers";
import { answerStory } from "./story";
import { startSeason } from "./season";
import { myTeamStrength } from "./team";

describe.skipIf(!process.env.PC_SIM)("a career by idle", () => {
  it("one or three visits a day", { timeout: 300000 }, () => {
    const out: string[] = [];
    for (const [label, gap, weeks] of [["once a day", 24, 0], ["three times a day", 8, 0], ["once a day and two weeks played", 24, 2]] as const) {
      const rows: { days: number[]; ovr: number[]; idleShare: number[] }[] = [];
      for (let n = 0; n < 3; n++) {
        const s = createSave({ seed: 500 + n, now: 0, name: "Idle", country: "BR", region: "NA", archetype: "allround", origin: "grinder", color: "#fff", diff: "normal", mentor: null });
        s.plan.blocks = ["train", "train", "rest"];
        let now = 0, start = 0, idle = 0, all = 0;
        for (let v = 1; v < 4000 && s.clock.s < 6; v++) {
          now += gap * PC_IDLE.stepMs;
          const day = String(Math.floor(now / 86400000));
          if (catchUp(s, now, day)) {
            idle += s.idle.report!.steps;
            all += s.idle.report!.steps;
            if (s.idle.report!.finds) takeFind(s, s.idle.report!.finds[0]);
            s.idle.report = null;
          }
          for (let k = 0; k < 3 + weeks * 4; k++) {
            if (s.story.pending) answerStory(s, 0);
            if (s.offers.length) {
              const best = [...s.offers].sort((a, b) => b.strength - a.strength)[0];
              if (!s.team || best.strength > myTeamStrength(s) || best.why === "renewal") acceptOffer(s, best.id);
              else declineOffers(s);
            }
            if (s.phase === "review") {
              const r = (rows[s.clock.s] ??= { days: [], ovr: [], idleShare: [] });
              r.days.push((now - start) / 86400000);
              r.ovr.push(overallOf(s.me.attrs));
              r.idleShare.push(idle / Math.max(1, all));
              start = now;
              idle = all = 0;
              startSeason(s, s.review!.traits[0] ?? null);
              continue;
            }
            const stop = stopAt(s);
            if (stop === "official" || stop === "cup" || stop === "offer") {
              advance(s);
              all += 1;
              if (s.phase === "event") finishAuto(s);
              dismissReport(s);
            } else if (k >= 3) {
              advance(s);
              all += 1;
              if (s.phase === "event") finishAuto(s);
              dismissReport(s);
            }
          }
        }
      }
      out.push(label);
      rows.forEach((r, i) => out.push(`  s${i} days ${(r.days.reduce((a, b) => a + b, 0) / r.days.length).toFixed(1)}  ovr ${(r.ovr.reduce((a, b) => a + b, 0) / r.ovr.length).toFixed(1)}  idle share ${(r.idleShare.reduce((a, b) => a + b, 0) / r.idleShare.length).toFixed(2)}`));
    }
    writeFileSync(process.env.PC_OUT ?? "pc-idle.txt", out.join("\n"));
  });
});
