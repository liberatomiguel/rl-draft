/**
 * What the time away adds to a career: PC_SIM=1 npx vitest run src/engine/player/idle.sim.test.ts
 * PC_CASE picks one gap in weeks (0: never away), PC_OUT the report file, PC_HOUR and PC_BACK try a number.
 */
import { appendFileSync } from "node:fs";
import { describe, it } from "vitest";
import { PC_IDLE, QUEUES } from "@/config/playerCareer";
import { awayEvery, botSeason } from "./bot";
import { createSave } from "./create";
import { openSession, playBlock, simSession } from "./flow";
import { overallOf } from "./growth";
import { catchUp, liveStep, nightOf, setIdlePlan, startRun } from "./idle";
import { peakRank } from "./ranked";
import type { IdleReport, PlayerSave } from "./types";

/** A night away after this many weeks of the career; 0: never. */
const cases = process.env.PC_CASE ? process.env.PC_CASE.split(",").map(Number) : [0, 3, 1];
const N = Number(process.env.PC_N ?? 4);
const NIGHT = 9;
const OUT = process.env.PC_OUT ?? "pc-idle.txt";
const born = (n: number): PlayerSave => createSave({ seed: 500 + n * 31, now: 0, name: "Idle", country: "br", region: n % 2 ? "EU" : "NA", archetype: "allround", origin: "grinder", color: "#fff", diff: "normal", mentor: null });
const list = (v: readonly number[], d = 1) => v.map((x) => (x ?? 0).toFixed(d)).join(" ");

describe.skipIf(!process.env.PC_SIM)("the time away", () => {
  Object.assign(PC_IDLE, process.env.PC_HOUR ? { hour: Number(process.env.PC_HOUR) } : {}, process.env.PC_BACK ? { back: Number(process.env.PC_BACK) } : {});

  it.each(cases.map((c) => [c]))("a night every %s weeks", { timeout: 300000 }, (every) => {
    const ovr: number[] = [], mid: number[] = [], mmr: number[] = [], ch: number[] = [];
    // What a night gives, by the overall he had.
    const by = new Map<number, number[]>();
    const seen = (r: IdleReport) => {
      const k = Math.floor(r.before.ovr / 5) * 5;
      by.set(k, [...(by.get(k) ?? []), r.after.ovr - r.before.ovr]);
    };
    for (let n = 0; n < N; n++) {
      const s = born(n);
      const away = awayEvery(every, seen, NIGHT);
      for (let i = 0; i < 8; i++) {
        let half = false;
        botSeason(s, "good", (x) => {
          ovr[i] = (ovr[i] ?? 0) + overallOf(x.me.attrs) / N;
          mmr[i] = (mmr[i] ?? 0) + x.me.q["3v3"].mmr / N;
          ch[i] = (ch[i] ?? 0) + x.path.ch / N;
        }, (x) => {
          away(x);
          if (!half && x.clock.w === 18) {
            half = true;
            mid[i] = (mid[i] ?? 0) + overallOf(x.me.attrs) / N;
          }
        });
      }
    }
    const gains = [...by].sort((a, b) => a[0] - b[0]).map(([k, v]) => `${k}: ${(v.reduce((a, b) => a + b, 0) / v.length).toFixed(2)}`);
    appendFileSync(OUT, [`${every ? `a night every ${every} weeks` : "never away"} (${N} careers, hour ${PC_IDLE.hour}, back ${PC_IDLE.back})`, `  overall, mid season ${list(mid)}`, `  overall, year end   ${list(ovr)}`, `  mmr ${list(mmr, 0)}`, `  chapter ${list(ch)}`, `  a night, by overall: ${gains.join("  ")}`, ""].join("\n"));
  });

  it.skipIf(process.env.PC_CASE)("nothing but the time away", { timeout: 300000 }, () => {
    for (const mix of ["both", "train", "ranked"] as const) {
      const ovr: number[] = [], mmr: number[] = [], peak: number[] = [], won: number[] = [];
      for (let n = 0; n < N; n++) {
        const s = born(n);
        s.path.fresh = null;
        playBlock(s, { a: "train", p: "freeplay" }, 0.8);
        openSession(s, "ranked", { q: "3v3" });
        simSession(s);
        setIdlePlan(s, { mix, qs: [...QUEUES], p: null });
        s.idle.anchor = 0;
        ovr[0] = (ovr[0] ?? 0) + overallOf(s.me.attrs) / N;
        for (let d = 1; d <= 30; d++) {
          s.idle.anchor = d * 24 * 3_600_000;
          // The page closes on the plan he left him at.
          startRun(s);
          liveStep(s, s.idle.anchor);
          catchUp(s, s.idle.anchor + NIGHT * 3_600_000);
          const r = s.idle.report!;
          if (r.ranked) won.push(nightOf(r.ranked.q, r.ranked.line).won / nightOf(r.ranked.q, r.ranked.line).games);
          s.idle.report = null;
          ovr[d] = (ovr[d] ?? 0) + overallOf(s.me.attrs) / N;
          mmr[d] = (mmr[d] ?? 0) + s.me.q["3v3"].mmr / N;
          peak[d] = (peak[d] ?? 0) + peakRank(s) / N;
        }
      }
      const at = [0, 1, 2, 3, 5, 10, 20, 30];
      appendFileSync(OUT, [`thirty nights and nothing else, ${mix}: overall after ${at.join(", ")} nights ${list(at.map((d) => ovr[d]), 2)}`, `  mmr ${list(at.slice(1).map((d) => mmr[d]), 0)}, peak ${list(at.slice(1).map((d) => peak[d]), 0)}, won ${won.length ? (won.reduce((a, b) => a + b, 0) / won.length).toFixed(2) : "-"}`, ""].join("\n"));
    }
  });
});
