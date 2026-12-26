/** Career simulations for tuning: PC_SIM=1 npx vitest run src/engine/player/balance.sim.test.ts */
import { describe, it } from "vitest";
import { writeFileSync } from "node:fs";
import { createSave } from "./create";
import { awayEvery, botSeason, type BotStyle } from "./bot";
import { rankIndexOf } from "./ranked";
import { prospectPlace } from "./events";
import { myTeamStrength } from "./team";
import { legacyOf } from "./legacy";
import type { PcDifficulty, Region } from "./types";

const N = Number(process.env.PC_N ?? 6);
const SEASONS = Number(process.env.PC_S ?? 12);
/** A day away after this many weeks of the career (0: never). */
const AWAY = Number(process.env.PC_AWAY ?? 3);
const regions = (process.env.PC_R ?? "NA,EU,SAM").split(",") as Region[];
const styles = (process.env.PC_B ?? "good").split(",") as BotStyle[];
const diffs = (process.env.PC_D ?? "normal").split(",") as PcDifficulty[];

describe.skipIf(!process.env.PC_SIM)("player career simulations", () => {
  it("plays careers", { timeout: 600000 }, () => {
    const out: string[] = [];
    const avg = (l: number[]) => (l.length ? l.reduce((a, b) => a + b, 0) / l.length : 0);
    for (const style of styles)
      for (const diff of diffs)
        for (const region of regions) {
          const rows: Record<string, number[]>[] = [];
          const add = (i: number, k: string, v: number) => {
            rows[i] ??= {};
            (rows[i][k] ??= []).push(v);
          };
          const t0 = Date.now();
          const when: string[] = [];
          for (let n = 0; n < N; n++) {
            const s = createSave({ seed: 1000 + n * 77, now: 0, name: "Tester", country: "br", region, archetype: (["mechanical", "anchor", "allround", "icecold"] as const)[n % 4], origin: "grinder", color: "#fff", diff, mentor: null });
            const away = awayEvery(AWAY);
            for (let i = 0; i < SEASONS; i++)
              botSeason(s, style, (x) => {
                const l = x.review!.line;
                add(i, "ovr", l.ovr);
                add(i, "mmr", l.mmr);
                add(i, "rank", rankIndexOf(l.q ?? "3v3", l.mmr));
                add(i, "org", x.team?.kind === "org" ? 1 : 0);
                add(i, "indie", x.team?.kind === "indie" ? 1 : 0);
                add(i, "rep", x.me.rep);
                add(i, "mood", x.me.mood);
                add(i, "chem", x.team?.chem ?? 0);
                add(i, "prep", x.team ? (x.team.prep.attack + x.team.prep.defence + x.team.prep.rotation) / 3 : 0);
                add(i, "sub", x.team?.role === "sub" ? 1 : 0);
                add(i, "str", myTeamStrength(x));
                add(i, "wage", x.team?.wage ?? 0);
                add(i, "money", x.me.money);
                add(i, "fans", x.me.fans);
                add(i, "rat", l.rating);
                add(i, "gw", l.stats.games ? l.stats.gamesWon / l.stats.games : 0);
                add(i, "ser", l.stats.series);
                add(i, "pros", prospectPlace(x.prospect));
                add(i, "cups", x.titles.filter((t) => t.s === l.s && !["regional", "major", "worlds"].includes(t.kind)).length);
                add(i, "reg", x.titles.filter((t) => t.s === l.s && t.kind === "regional").length);
                add(i, "maj", x.titles.filter((t) => t.s === l.s && t.kind === "major").length);
                add(i, "wor", x.titles.filter((t) => t.s === l.s && t.kind === "worlds").length);
                add(i, "en", x.me.energy);
                add(i, "chap", x.path.ch);
                add(i, "leg", legacyOf(x));
              }, away);
            when.push(s.path.at.map((x) => `${x.n}:${(x.s + (x.w - 1) / 36).toFixed(2)}`).join(" "));
          }
          out.push(`\n== ${style} ${diff} ${region} (${N} careers, ${Date.now() - t0} ms)`);
          const keys = ["ovr", "mmr", "rank", "indie", "org", "sub", "str", "rat", "gw", "ser", "cups", "pros", "reg", "maj", "wor", "wage", "money", "fans", "rep", "en", "mood", "chem", "prep", "chap", "leg"];
          out.push(["s", ...keys].map((k) => k.padStart(8)).join(""));
          rows.forEach((r, i) => out.push([String(i), ...keys.map((k) => { const v = avg(r[k]); return v >= 1000 ? String(Math.round(v)) : v.toFixed(2); })].map((x) => x.padStart(8)).join("")));
          out.push("chapters (season): " + when.join(" | "));
          out.push(`worlds a career: ${avg(rows[0].wor.map((_, c) => rows.reduce((a, r) => a + (r.wor[c] ?? 0), 0))).toFixed(2)}  majors: ${avg(rows[0].wor.map((_, c) => rows.reduce((a, r) => a + (r.maj[c] ?? 0), 0))).toFixed(2)}  regionals: ${avg(rows[0].wor.map((_, c) => rows.reduce((a, r) => a + (r.reg[c] ?? 0), 0))).toFixed(2)}`);
        }
    writeFileSync(process.env.PC_OUT ?? "pc-sim.txt", out.join("\n"));
  });
});
