/**
 * R480 probe (opt-in): the first event of every org a player can take over, as
 * the 16-team stop (old) and as the opening knockout (new).
 * OPENING=1 OPEN_REGIONS=EU OPEN_DIFFS=normal OPEN_SEEDS=6 OPEN_FROM=0 OPEN_TOP=10 npx vitest run src/store/clubOpening.probe.test.ts --disable-console-intercept
 */
import { expect, it } from "vitest";
import { takeoverInputOf } from "@/components/career/takeover/takeoverInput";
import { FEATURES } from "@/config/balance";
import { realOrgChoicesFor } from "@/engine/career/orgProfile";
import type { CareerDifficulty, CareerSave } from "@/engine/career/types";
import { buildWorldAtCreation, computeStars } from "@/engine/career/worldSim";
import type { Region } from "@/engine/types";
import { playArcCareer } from "./careerArcBot";
import { createCareerSave } from "./careerFlow";

const env = process.env;
const ERA = 6;
class Done extends Error {}

function firstEvent(start: CareerSave, region: Region, difficulty: CareerDifficulty, seed: number) {
  const out = { played: 0, champion: false, week: 0, id: "" };
  try {
    playArcCareer({
      region, difficulty, policy: "tuned", seed, seasons: 1, startFrom: start, budgetMs: 60_000,
      onEvent: (save) => {
        const ev = save.activeEvent;
        if (!ev) return;
        const t = ev.tournament;
        out.played = [...t.swiss.rounds, ...(t.playoffs?.rounds ?? [])].flatMap((r) => r.series).filter((s) => s.teamAId === "user" || s.teamBId === "user").length;
        out.champion = t.playoffs?.championTeamId === "user";
        out.week = ev.def.week;
        out.id = ev.def.id;
        throw new Done();
      },
    });
  } catch (e) {
    if (!(e instanceof Done)) throw e;
  }
  return out;
}

it.skipIf(!env.OPENING)("the first event, old and new", { timeout: 900_000 }, () => {
  const f = FEATURES as Record<string, boolean>;
  for (const k of ["matchdayStyles", "worldLife", "matchdayDecisions", "matchdayBoxScore", "realOrgStart", "board", "endlessVariety", "fanFeed", "lockerRoom", "mediaDays", "eventFormats", "clubEra"]) f[k] = true;
  const seeds = Number(env.OPEN_SEEDS ?? 6);
  for (const region of (env.OPEN_REGIONS ?? "EU").split(",") as Region[]) {
    for (const diff of (env.OPEN_DIFFS ?? "normal").split(",") as CareerDifficulty[]) {
      const total = { n: 0, o: 0, w: 0, os: 0, ws: 0 };
      const world = computeStars(buildWorldAtCreation(9100, ERA), { seasonIndex: ERA, careerSeed: 9100, difficulty: diff });
      for (const c of realOrgChoicesFor(region, { careerSeed: 9100, seasonIndex: ERA, difficulty: diff, world }).slice(0, Number(env.OPEN_TOP ?? 99))) {
        const r = { o: 0, w: 0, os: 0, ws: 0 };
        for (let i = 0; i < seeds; i++) {
          const seed = 9100 + (i + Number(env.OPEN_FROM ?? 0)) * 37;
          const start = createCareerSave(takeoverInputOf(c, diff, "Bot", ERA), seed);
          const old = structuredClone(start);
          delete old.competition.club!.opening;
          const a = firstEvent(old, region, diff, seed);
          const b = firstEvent(start, region, diff, seed);
          expect(b.week).toBe(2);
          expect(b.played).toBeGreaterThan(0);
          expect(b.played).toBeLessThanOrEqual(3);
          r.o += Number(a.champion); r.w += Number(b.champion); r.os += a.played; r.ws += b.played;
        }
        console.log(`${region}/${diff} ${c.name.padEnd(22)} ${String(Math.round(c.rating)).padStart(3)} title ${Math.round((100 * r.o) / seeds)}% -> ${Math.round((100 * r.w) / seeds)}%  series ${(r.os / seeds).toFixed(1)} -> ${(r.ws / seeds).toFixed(1)}`);
        total.n += seeds; total.o += r.o; total.w += r.w; total.os += r.os; total.ws += r.ws;
      }
      console.log(`${region}/${diff} ALL n=${total.n} title ${Math.round((100 * total.o) / total.n)}% -> ${Math.round((100 * total.w) / total.n)}% series ${(total.os / total.n).toFixed(1)} -> ${(total.ws / total.n).toFixed(1)}`);
    }
  }
});
