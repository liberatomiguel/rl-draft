/** What a career asks of him against what he does: PC_SIM=1 PC_OUT=file npx vitest run src/engine/player/goals.sim.test.ts */
import { describe, it } from "vitest";
import { writeFileSync } from "node:fs";
import { createSave } from "./create";
import { botSeason, type BotStyle } from "./bot";
import { CHAPTERS, chapterGoals } from "./chapters";
import { askAt } from "./asks";
import { isCup } from "./events";
import { PC_TIME } from "@/config/playerCareer";
import { weekNo } from "./calendar";
import { peakRank } from "./ranked";
import type { PlayerSave, Region } from "./types";

const N = Number(process.env.PC_N ?? 4);
const SEASONS = Number(process.env.PC_S ?? 9);
const regions = (process.env.PC_R ?? "SAM,EU").split(",") as Region[];
const styles = (process.env.PC_B ?? "good,coach").split(",") as BotStyle[];

describe.skipIf(!process.env.PC_SIM)("goals of a career", () => {
  it("plays careers", { timeout: 600000 }, () => {
    const out: string[] = [];
    for (const style of styles)
      for (const region of regions) {
        const c: Record<string, [number, number]> = {};
        const hit = (k: string, ok: boolean) => {
          const x = (c[k] ??= [0, 0]);
          x[0] += ok ? 1 : 0;
          x[1]++;
        };
        const weeks: Record<number, number[]> = {};
        const cash: Record<number, number[]> = {};
        const fans: Record<number, string[]> = {};
        const offers: Record<number, number> = {};
        const deals: Record<number, number> = {};
        const mail: Record<string, number> = {};
        const first: Record<string, number[]> = {};
        for (let n = 0; n < N; n++) {
          const s = createSave({ seed: 1000 + n * 77, now: 0, name: "Tester", country: "br", region, archetype: (["mechanical", "anchor", "allround", "icecold"] as const)[n % 4], origin: "grinder", color: "#fff", diff: "normal", mentor: null });
          let ch = 1, asks: PlayerSave["asks"] = null, snap = "", offerId = "", dealId = "", seat = "", runs = 0, letter = 0, base = "";
          const seen = (x: PlayerSave) => {
            if (x.path.ch !== ch) {
              for (let k = ch; k < x.path.ch; k++) for (const g of chapterGoals(x, k)) hit(`goal ${k} ${g.id}`, g.done);
              const at = weekNo(x.clock.s, x.clock.w);
              (weeks[ch] ??= []).push(at - (x.path.at.length > 1 ? weekNo(x.path.at.at(-2)!.s, x.path.at.at(-2)!.w) : 0));
              (cash[x.path.ch] ??= []).push(x.me.money);
              (fans[x.path.ch] ??= []).push(`${x.me.fans}f/${Math.round(x.me.rep)}r/${peakRank(x).toFixed(0)}`);
              ch = x.path.ch;
            }
            for (const [k, g] of CHAPTERS.flatMap((d) => d.goals.map((y) => [d.n, y] as const))) if (x.path.done.includes(g.id)) {
              const key = `${k} ${g.id}`;
              const seen = (first[key] ??= []);
              if (seen[n] === undefined) seen[n] = weekNo(x.clock.s, x.clock.w);
            }
            if (asks && x.asks?.key !== asks.key) for (const [i, a] of asks.list.entries()) hit(`ask ${a.k}`, snap.split(",")[i] === "1");
            asks = x.asks ? { ...x.asks, list: x.asks.list.map((a) => ({ ...a })) } : null;
            snap = x.asks ? x.asks.list.map((a) => (a.done || askAt(x, a) >= a.to ? "1" : "0")).join(",") : "";
            if (x.offers.length && x.offers[0].id !== offerId) { offerId = x.offers[0].id; offers[x.offers.length] = (offers[x.offers.length] ?? 0) + 1; }
            if (x.deals.offers.length && x.deals.offers[0].id !== dealId) { dealId = x.deals.offers[0].id; deals[x.deals.offers.length] = (deals[x.deals.offers.length] ?? 0) + 1; }
            const list = (x.runs ?? []).filter((r) => !isCup(r.k));
            if (list.length > runs) for (const r of list.slice(runs)) hit(`${x.team?.role ?? "none"} plays its RLCS events`, r.rating > 0);
            runs = list.length;
            if (x.clock.w === PC_TIME.weeks && x.clock.step === 3 && x.team?.kind === "org") hit(`club goal ${x.team.goal?.id} (${x.team.role})`, Boolean(x.team.goal?.done));
            const now = `${x.team?.org}:${x.team?.role}`;
            if (now !== seat) { if (seat.endsWith(":sub")) hit(`a reserve becomes a starter in the same club`, now === seat.replace(":sub", ":starter")); seat = now; base = seat; }
            for (const m of x.mail ?? []) if (m.id > letter) mail[m.k] = (mail[m.k] ?? 0) + 1;
            letter = Math.max(letter, x.mail?.[0]?.id ?? 0);
          };
          for (let i = 0; i < SEASONS; i++) botSeason(s, style, undefined, seen);
          void base;
        }
        const avg = (l: (number | undefined)[]) => { const y = l.filter((v): v is number => v !== undefined); return y.length ? (y.reduce((a, b) => a + b, 0) / y.length).toFixed(1) : "-"; };
        out.push(`\n== ${style} ${region}`);
        out.push("weeks by chapter: " + Object.entries(weeks).map(([k, l]) => `${k}: ${l.join("/")} (${avg(l)})`).join("  "));
        out.push("money on opening: " + Object.entries(cash).map(([k, l]) => `${k}: ${l.join("/")}`).join("  "));
        out.push("fans/rep/rank on opening: " + Object.entries(fans).map(([k, l]) => `${k}: ${l.join(" ")}`).join("  "));
        out.push("offers at once: " + JSON.stringify(offers) + "  deals at once: " + JSON.stringify(deals));
        out.push("mail: " + JSON.stringify(mail));
        for (const k of Object.keys(c).sort()) out.push(`  ${k.padEnd(52)} ${c[k][0]}/${c[k][1]}  ${k.startsWith("goal") ? `first at week ${avg(first[k.slice(5)] ?? [])}` : ""}`);
      }
    writeFileSync(process.env.PC_OUT ?? "pc-goals.txt", out.join("\n"));
  });
});
