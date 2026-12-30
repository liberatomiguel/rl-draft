/** Player careers with a world and a story: SAGA_PROBE=1 PC_STORY=trio npx vitest run src/engine/player/saga.probe.test.ts */
import { appendFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import type { StoryId } from "@/config/sagas";
import { drawWorld, type SagaRule } from "@/engine/sagas";
import { botSeason } from "./bot";
import { createSave } from "./create";
import { pickEraGoal } from "./saga";
import type { Region } from "./types";

const env = process.env;
const N = Number(env.PC_N ?? 3);
const stories = (env.PC_STORY ?? "none,lateStart,oneShirt,trio,flash,shadow,farAway").split(",");
const plain = env.PC_PLAIN === "1";

describe.skipIf(!env.SAGA_PROBE)("player sagas", () => {
  it.each(stories.map((x) => [x]))("%s", { timeout: 600000 }, (story) => {
    const out: string[] = [];
    for (let i = 0; i < N; i++) {
      const seed = 5100 + i * 97;
      const region = (story === "farAway" ? (["OCE", "MENA", "APAC"] as Region[]) : (["NA", "EU", "SAM"] as Region[]))[i % 3];
      const rules: SagaRule[] = plain ? [] : drawWorld(seed, "player");
      const s = createSave({ seed, now: 0, name: "Tester", country: "br", region, archetype: "allround", origin: "grinder", color: "#fff", diff: "normal", mentor: null, ...(plain ? {} : { saga: { rules, ghost: { name: "Oldie", region: "EU", worlds: 2 }, ...(story === "none" ? {} : { story: story as StoryId }) } }) });
      const years: string[] = [];
      for (let y = 0; y < Number(env.PC_S ?? 14) && s.phase !== "retired"; y++) {
        const era = s.saga?.era;
        if (era && !era.goal) pickEraGoal(s, era.offer[0]);
        botSeason(s, "good", (x) => {
          const l = x.review!.line;
          const w = (k: string) => x.titles.filter((t) => t.s === l.s && t.kind === k).length;
          years.push(`${l.age}:${l.ovr.toFixed(0)}/${x.team?.kind?.[0] ?? "-"}/${x.path.ch}/r${w("regional")}m${w("major")}w${w("worlds")}`);
        });
      }
      expect(JSON.stringify(s)).not.toContain("null,null,null,null");
      out.push(`${story} ${region} [${rules.map((r) => r.id + (r.region ?? r.stat ?? "")).join(" ")}] story=${s.saga?.story?.state ?? "-"}@${s.saga?.story?.at ?? ""} eras=${s.saga?.eras ?? 0} met=${s.saga?.met.map((m) => m.id).join(",") ?? ""} rival=${s.rival.name} ${s.rival.w}-${s.rival.l}\n   ${years.join("  ")}`);
    }
    appendFileSync(process.env.SG_OUT ?? "saga-probe.txt", `${out.join("\n")}\n`);
  });
});
