/**
 * Club era (SPEC-ENGINE §0, §5.1): the classic seasons are untouched. With
 * FEATURES.clubEra on, a founded career's seasons 0–5 (Season X … RLCS 2026)
 * must be bit-identical to the flag off — the same save hash at the start and
 * the end of every season (R173's method). The only field allowed to differ is
 * the additive `clubEraFrom` (set at creation with the flag on); at the end of
 * 2026 the flag-on save also does not end its story (R275 moves the end to
 * 2027), so that one mark is compared without `end`.
 *
 * Default run (in the suite): one founded career, two seasons.
 * Full run: CLUB_BITEXACT=1 (two founded careers × six seasons).
 *   CLUB_BITEXACT=1 node ../../../node_modules/vitest/vitest.mjs run src/store/clubEra.classic.test.ts
 */
import { describe, expect, it } from "vitest";
import { FEATURES } from "@/config/balance";
import type { CareerSave } from "@/engine/career/types";
import type { Region } from "@/engine/types";
import { playArcCareer } from "./careerArcBot";

const FULL = process.env.CLUB_BITEXACT === "1";
const CAREERS: { region: Region; seed: number }[] = FULL
  ? [
      { region: "EU", seed: 4242 },
      { region: "SAM", seed: 9100 },
    ]
  : [{ region: "NA", seed: 4242 }];
const SEASONS = FULL ? 6 : 2;

/** FNV-1a, 32 bits, hex. */
function fnv1a(text: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(16).padStart(8, "0");
}

function hashOf(save: CareerSave, withoutEnd: boolean): string {
  const { clubEraFrom: _from, end, ...rest } = save as CareerSave & { clubEraFrom?: number };
  void _from;
  return fnv1a(JSON.stringify(withoutEnd ? rest : { ...rest, end }));
}

function marksFor(on: boolean, region: Region, seed: number): string[] {
  const flags = FEATURES as { clubEra: boolean };
  const before = flags.clubEra;
  flags.clubEra = on;
  const marks: string[] = [];
  try {
    const career = playArcCareer({
      region,
      difficulty: "normal",
      policy: "tuned",
      seed,
      seasons: SEASONS,
      budgetMs: 3_600_000,
      onSeason: (moment, save) => {
        const s = save.clock.seasonIndex;
        const lastEnd = moment === "end" && s >= 5;
        marks.push(`S${s} ${moment} ${hashOf(save, lastEnd)}`);
      },
    });
    marks.push(`softlock ${career.softlock ?? "-"}`);
  } finally {
    flags.clubEra = before;
  }
  return marks;
}

describe("club era: classic seasons are bit-identical with the flag on", () => {
  for (const { region, seed } of CAREERS) {
    it(
      `founded ${region} seed ${seed}, ${SEASONS} seasons`,
      () => {
        const off = marksFor(false, region, seed);
        const on = marksFor(true, region, seed);
        expect(off.length).toBe(SEASONS * 2 + 1);
        expect(on).toEqual(off);
      },
      3_600_000,
    );
  }
});
