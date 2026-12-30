/**
 * Manager careers with a world, a champion back and a story, through the real
 * flows: SAGA_PROBE=1 SG_R=EU SG_STORY=clock npx vitest run src/store/saga.probe.test.ts
 */
import { appendFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import type { StoryId } from "@/config/sagas";
import type { ArcPolicyId } from "./careerArcBot";
import type { CareerDifficulty, CareerSave } from "@/engine/career/types";
import type { Region } from "@/engine/types";

const env = process.env;
const region = (env.SG_R ?? "EU") as Region;
const N = Number(env.SG_N ?? 1);

describe.skipIf(!env.SAGA_PROBE)("manager sagas", () => {
  it("plays careers", { timeout: 900_000 }, async () => {
    vi.stubEnv("NEXT_PUBLIC_CAREER_SAGAS", "1");
    vi.resetModules();
    const flow = await import("./careerFlow");
    const bot = await import("./careerArcBot");
    const { drawWorld } = await import("@/engine/sagas");
    const { pickEraGoalFlow } = await import("./sagaFlow");
    const { regionalTeamsOf } = { regionalTeamsOf: (s: CareerSave) => Object.values(s.world.orgs) };
    const out: string[] = [];
    for (let i = 0; i < N; i++) {
      const seed = Number(env.SG_SEED ?? 8200) + i * 131;
      const plain = env.SG_PLAIN === "1";
      const rules = plain ? [] : env.SG_RULES ? env.SG_RULES.split(",").map((x) => { const [id, a] = x.split(":"); return { id, ...(id === "rising" ? { region: a } : id === "meta" ? { stat: a } : {}) } as never; }) : drawWorld(seed, "manager");
      const story = env.SG_STORY as StoryId | undefined;
      const save = flow.createCareerSave(
        {
          identity: { orgName: "Test Org", abbrev: "TST", region, managerName: "M", crestId: "c1", colors: { primary: "#000000", secondary: "#ffffff" } } as CareerSave["identity"],
          difficulty: (env.SG_D ?? "normal") as CareerDifficulty,
          rosterKey: "balanced",
          ...(plain ? {} : { saga: { rules, ghost: { name: "Old Kings", region: env.SG_GR as Region ?? region, worlds: 3, crestId: "shield", colors: { primary: "#111111", secondary: "#eeeeee" } }, ...(story ? { story } : {}) } }),
        } as never,
        seed,
      );
      out.push(`${region} [${rules.map((r: { id: string; region?: string; stat?: string }) => r.id + (r.region ?? r.stat ?? "")).join(" ")}] ghost=${save.saga?.ghost?.ref} cap=${save.wageCap} fx=${JSON.stringify(save.world.fx)} cash=${save.finances.balance}`);
      if (save.saga?.ghost?.ref) {
        const top = regionalTeamsOf(save).filter((o) => o.region === save.saga!.ghost!.region).sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
        out.push(`   ghost place in region ${top.findIndex((o) => o.ref === save.saga!.ghost!.ref) + 1}/${top.length}: ${top.slice(0, 4).map((o) => `${o.name} ${o.rating?.toFixed(1)}`).join(", ")}`);
      }
      const years: string[] = [];
      const res = bot.playArcCareer({
        region, difficulty: (env.SG_D ?? "normal") as CareerDifficulty, policy: (env.SG_P ?? "tuned") as ArcPolicyId, seed, seasons: Number(env.SG_S ?? 8), budgetMs: 600_000, startFrom: save,
        lockerDay: (s) => (s.saga?.era && !s.saga.era.goal ? pickEraGoalFlow(s, s.saga.era.offer[0]) : s),
        onSeason: (m, s) => {
          if (m !== "end") return;
          const n = s.clock.seasonIndex;
          const at = s.saga?.ghost?.ref ? Object.values(s.world.orgs).filter((o) => o.region === s.saga!.ghost!.region).sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0)).findIndex((o) => o.ref === s.saga!.ghost!.ref) + 1 : 0;
          const wages = s.squad.reduce((a, p) => a + p.salaryPerSplit, 0);
          const saga = s.saga;
          years.push(`S${n} r${s.stats.titlesRegional} m${s.stats.titlesMajor} w${s.stats.titlesWorlds} ghost#${at} sal=${wages} cash=${Math.round(s.finances.balance / 1000)}k cap=${s.wageCap ?? "-"} fx=${Object.keys(s.world.fx ?? {}).join("+")}${saga?.season?.s === n ? ` one=${saga.season.rule.id}` : ""}${saga?.era ? ` era${saga.era.n}:${saga.era.rule?.id} goal=${saga.era.goal?.id}:${saga.era.goal?.n}${saga.era.goal?.done !== undefined ? "!" : ""}` : ""}${saga?.story ? ` story=${saga.story.state}` : ""}`);
        },
      });
      out.push(`   ${years.join("\n   ")}\n   ended=${res.ended} softlock=${res.softlock}`);
      expect(res.softlock).toBeNull();
    }
    appendFileSync(process.env.SG_OUT ?? "saga-probe.txt", `${out.join("\n")}\n`);
    vi.unstubAllEnvs();
  });
});
