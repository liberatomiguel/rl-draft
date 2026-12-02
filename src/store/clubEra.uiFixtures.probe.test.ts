/**
 * Club era (stage B, B3): browser fixtures. Off by default; CLUB_UI_FIX=1
 * CLUB_UI_FIX_OUT=<dir> writes career stores (the persisted
 * `rocket-draft:career:v1` shape) at the club season's moments, for the
 * screenshots under docs/club-era/shots/:
 *  - an EU partner takeover (Team Heretics) from day 3 to the season's end;
 *  - SAM and SSA non-partner takeovers on day 3 (the Kick-Off / League Open entries);
 *  - a founded NA club started in 2026, crossing into 2027 and to its story end.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { CAREER_CLUB, FEATURES } from "@/config/balance";
import { realOrgChoicesFor } from "@/engine/career/orgProfile";
import type { CareerSave } from "@/engine/career/types";
import { buildWorldAtCreation, computeStars } from "@/engine/career/worldSim";
import type { Region } from "@/engine/types";
import { playArcCareer } from "./careerArcBot";
import { createCareerSave } from "./careerFlow";

const RUN = process.env.CLUB_UI_FIX === "1";
const OUT = process.env.CLUB_UI_FIX_OUT ?? "";
const ERA: number = CAREER_CLUB.fromSeasonIndex;
const flags = FEATURES as unknown as Record<string, boolean>;
const ON = ["clubEra", "realOrgStart", "board", "worldLife", "lockerRoom", "mediaDays", "fanFeed", "endlessVariety", "eventFormats", "matchdayStyles", "matchdayDecisions", "matchdayBoxScore"];
const before: Record<string, boolean> = {};
beforeAll(() => {
  for (const k of ON) {
    before[k] = flags[k];
    flags[k] = true;
  }
});
afterAll(() => {
  for (const k of ON) flags[k] = before[k];
});

const store = (save: CareerSave) =>
  JSON.stringify({ state: { slots: [save, null, null], activeSlot: 0, achievements: { unlocked: {}, worldsWonOn: {} } }, version: 3 });
const monday = (week: number) => (week - 1) * 7 + 1;

function create(region: Region, ref: string | null | "founded", seed: number, startSeasonIndex = ERA): CareerSave {
  const identity = { orgName: "Orbit Club", abbrev: "ORB", managerName: "Miguel", country: "us", region, crestId: "shield", colors: { primary: "#f97316", secondary: "#fff" }, buffType: "offense" as const };
  if (ref === "founded") return createCareerSave({ identity, difficulty: "normal", rosterKey: "balanced", startSeasonIndex }, seed);
  const world = computeStars(buildWorldAtCreation(seed, startSeasonIndex), { seasonIndex: startSeasonIndex, careerSeed: seed, difficulty: "normal" });
  const list = realOrgChoicesFor(region, { careerSeed: seed, seasonIndex: startSeasonIndex, difficulty: "normal", world });
  const pick = (ref ? list.find((o) => o.ref === ref) : list[list.length - 1])!;
  return createCareerSave(
    { identity: { ...identity, orgName: pick.name, country: pick.country }, difficulty: "normal", rosterKey: "balanced", realOrgRef: pick.ref, startSeasonIndex },
    seed,
  );
}

function capture(start: CareerSave, region: Region, seed: number, seasons: number, at: Record<string, [number, number]>, endName?: string) {
  const got = new Map<string, CareerSave>();
  const wanted = new Map(Object.entries(at).map(([k, [s, d]]) => [`${s}:${d}`, k]));
  playArcCareer({
    region,
    difficulty: "normal",
    policy: "tuned",
    seed,
    seasons,
    startFrom: start,
    budgetMs: 1_800_000,
    onDay: (save) => {
      const k = wanted.get(`${save.clock.seasonIndex}:${save.clock.day}`);
      if (k && !got.has(k)) got.set(k, structuredClone(save));
    },
    onSeason: (moment, save) => {
      if (endName && moment === "end" && save.clock.seasonIndex === seasons - 1 + start.clock.seasonIndex) got.set(endName, structuredClone(save));
    },
  });
  return got;
}

describe.runIf(RUN)("club era UI fixtures", () => {
  it("writes the stores", () => {
    mkdirSync(OUT, { recursive: true });
    const write = (name: string, save: CareerSave | undefined) => {
      if (!save) return console.log(`[fix] missing ${name}`);
      writeFileSync(join(OUT, `${name}.json`), store(save));
      console.log(`[fix] ${name}: S${save.clock.seasonIndex} d${save.clock.day} ${Math.round(store(save).length / 1024)} KB`);
    };
    // The fresh takeover (day 1): advancing two days meets the announcement live.
    write("eu-partner-d1", create("EU", "team-heretics", 9100));
    const eu = capture(create("EU", "team-heretics", 9100), "EU", 9100, 1, {
      "eu-partner-d3": [ERA, 3],
      "eu-partner-w3": [ERA, monday(3)],
      "eu-partner-w9": [ERA, monday(9)],
      "eu-partner-w14": [ERA, monday(14)],
      "eu-partner-w17": [ERA, monday(17) + 2],
      "eu-partner-w24": [ERA, monday(24) + 2],
      "eu-partner-w27": [ERA, monday(27)],
      "eu-partner-w32": [ERA, monday(32)],
    }, "eu-partner-end");
    for (const [k, v] of eu) write(k, v);
    write("sam-open-d1", create("SAM", null, 9200));
    write("ssa-open-d1", create("SSA", null, 9300));
    const sam = capture(create("SAM", null, 9200), "SAM", 9200, 1, { "sam-open-w3": [ERA, monday(3)], "sam-open-w4": [ERA, monday(4) + 2], "sam-open-w17": [ERA, monday(17) + 2] });
    for (const [k, v] of sam) write(k, v);
    // A founded club (Season X onward, classic) crossing from 2026 into the club era.
    const founded = create("NA", "founded", 9400);
    const f = capture(founded, "NA", 9400, ERA + 1 - founded.clock.seasonIndex, {
      "founded-s5-late": [ERA - 1, monday(31)],
      "founded-s6-d1": [ERA, 1],
      "founded-s6-d3": [ERA, 3],
      "founded-s6-w17": [ERA, monday(17) + 2],
    }, "founded-s6-end");
    for (const [k, v] of f) write(k, v);
  }, 3_600_000);
});
