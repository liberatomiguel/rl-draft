/** Whole careers, 13 to 36, in every region and difficulty: PC_SIM=1 npx vitest run src/engine/player/soak.sim.test.ts */
import { appendFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { REGIONS_PC } from "@/config/playerCareer";
import { botSeason, type BotStyle } from "./bot";
import { createSave } from "./create";
import { legacyOf, legacyTier } from "./legacy";
import type { PcDifficulty, PlayerSave } from "./types";

const bad = (v: unknown, path: string, out: string[]) => {
  if (typeof v === "number") {
    if (!Number.isFinite(v)) out.push(path);
  } else if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) bad(x, `${path}.${k}`, out);
};

describe.skipIf(!process.env.PC_SIM)("player career soak", () => {
  it.each(REGIONS_PC.filter((r) => !process.env.PC_R || process.env.PC_R.split(",").includes(r)).map((r) => [r]))("%s: ends in retirement, with a clean save", { timeout: 300000 }, (region) => {
    const lines: string[] = [];
    (["easy", "normal", "hard"] as PcDifficulty[]).forEach((diff, d) => {
      const style = (["coach", "good", "careless"] as BotStyle[])[d];
      const s: PlayerSave = createSave({ seed: 900 + d * 31, now: 0, name: "Tester", country: "br", region, archetype: "allround", origin: "grinder", color: "#fff", diff, mentor: null });
      let size = 0;
      let years = 0;
      while (s.phase !== "retired" && years++ < 30) {
        botSeason(s, style);
        const wrong: string[] = [];
        bad(s, "save", wrong);
        expect(wrong).toEqual([]);
        size = Math.max(size, JSON.stringify(s).length);
      }
      expect(s.phase).toBe("retired");
      expect(size).toBeLessThan(260_000);
      lines.push(`${region} ${diff} ${style}: ${s.history.length} seasons, best ${Math.max(...s.history.map((h) => h.ovr)).toFixed(1)}, last ${s.history[0].ovr.toFixed(1)}, legacy ${legacyOf(s)} (tier ${legacyTier(legacyOf(s)).tier}), save ${Math.round(size / 1024)} KB`);
    });
    if (process.env.PC_OUT) appendFileSync(process.env.PC_OUT, `${lines.join("\n")}\n`);
    else console.log(lines.join("\n"));
  });
});
