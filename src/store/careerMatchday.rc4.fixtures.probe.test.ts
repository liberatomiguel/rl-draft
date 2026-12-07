/**
 * rc4 F2 (the managed series flow): browser fixtures. Off by default;
 * MD_RC4_FIX=1 MD_RC4_FIX_OUT=<dir> writes career stores (the persisted
 * `rocket-draft:career:v1` shape) on the morning of the user's matchdays, the
 * event not entered yet (its lobby), with the matchday level on Manage, so
 * every event kind can be played through the series room in the browser:
 *  - an EU partner takeover (Karmine Corp, 2027): the Kick-Off Open, London,
 *    the Regional Cup ties and final, the league rounds, the Finale;
 *  - a SAM non-partner takeover (2027): the Kick-Off Open's Swiss, the
 *    Regional Series stops, the Challenger League;
 *  - a founded club (classic calendar): the qualifier, the regional, a cup,
 *    a Major.
 * Each kind is captured once (its first occurrence) per career.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { afterAll, beforeAll, describe, it } from "vitest";
import { CAREER_CLUB, FEATURES } from "@/config/balance";
import { clubCupRoundsOf } from "@/engine/career/calendar";
import { realOrgChoicesFor } from "@/engine/career/orgProfile";
import type { CareerEventDef, CareerSave } from "@/engine/career/types";
import { buildWorldAtCreation, computeStars } from "@/engine/career/worldSim";
import type { Region } from "@/engine/types";
import { playArcCareer } from "./careerArcBot";
import { createCareerSave } from "./careerFlow";

const RUN = process.env.MD_RC4_FIX === "1";
const OUT = process.env.MD_RC4_FIX_OUT ?? "";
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

/** The store with the matchday level on Manage (custom, every series, watched). */
const store = (input: CareerSave) => {
  const save = structuredClone(input);
  save.prefs = { ...save.prefs, matchdayMode: "custom", matchdayStopAt: "every", playbackDefault: "full" };
  return JSON.stringify({ state: { slots: [save, null, null], activeSlot: 0, achievements: { unlocked: {}, worldsWonOn: {} } }, version: 3 });
};

function takeover(region: Region, ref: string | null, seed: number): CareerSave {
  const identity = { orgName: "Orbit Club", abbrev: "ORB", managerName: "Miguel", country: "us", region, crestId: "shield", colors: { primary: "#f97316", secondary: "#fff" }, buffType: "offense" as const };
  const world = computeStars(buildWorldAtCreation(seed, ERA), { seasonIndex: ERA, careerSeed: seed, difficulty: "normal" });
  const list = realOrgChoicesFor(region, { careerSeed: seed, seasonIndex: ERA, difficulty: "normal", world });
  const pick = (ref ? list.find((o) => o.ref === ref) : list[list.length - 1])!;
  return createCareerSave(
    { identity: { ...identity, orgName: pick.name, country: pick.country }, difficulty: "normal", rosterKey: "balanced", realOrgRef: pick.ref, startSeasonIndex: ERA },
    seed,
  );
}

function founded(region: Region, seed: number): CareerSave {
  return createCareerSave(
    {
      identity: { orgName: "Orbit Club", abbrev: "ORB", managerName: "Miguel", country: "br", region, crestId: "shield", colors: { primary: "#f97316", secondary: "#fff" }, buffType: "offense" },
      difficulty: "normal",
      rosterKey: "balanced",
    },
    seed,
  );
}

/** The fixture key of a matchday's event (one file per kind). */
function kindOf(def: CareerEventDef): string {
  const c = def.club;
  if (!c) return def.tier === "t3" || def.tier === "t2" ? "cup-unofficial" : def.tier;
  if (c.kind === "kopen" || c.kind === "lopen") return `${c.kind}-${c.phase}`;
  if (c.kind === "cup") return (c.round ?? 1) >= clubCupRoundsOf(c.region ?? "EU") ? "cup-final" : "cup-tie";
  return c.kind;
}

/** Plays the career with the bot; on each matchday's morning (before the bot plays it) a store is kept per kind. */
function capture(name: string, start: CareerSave, region: Region, seed: number, seasons = 1): Map<string, CareerSave> {
  const got = new Map<string, CareerSave>();
  playArcCareer({
    region,
    difficulty: "normal",
    policy: "tuned",
    seed,
    seasons,
    startFrom: start,
    budgetMs: 1_200_000,
    lockerDay: (save) => {
      const def = save.pendingEventDef;
      if (def && def.day === save.clock.day && !save.activeEvent) {
        const k = `${name}-${kindOf(def)}`;
        if (!got.has(k)) got.set(k, structuredClone(save));
      }
      return save;
    },
  });
  return got;
}

describe.runIf(RUN)("rc4 F2 matchday fixtures", () => {
  it("writes the stores", () => {
    mkdirSync(OUT, { recursive: true });
    const write = (key: string, save: CareerSave) => {
      const text = store(save);
      writeFileSync(join(OUT, `${key}.json`), text);
      const def = save.pendingEventDef!;
      console.log(`[fix] ${key}: S${save.clock.seasonIndex} d${save.clock.day} ${def.id} ${def.tier}/${def.format}${def.layout ? `/${def.layout.stage}+${def.layout.bracket}` : ""} ${Math.round(text.length / 1024)} KB`);
    };
    for (const [k, v] of capture("kc", takeover("EU", "karmine-corp", 9300), "EU", 9300)) write(k, v);
    for (const [k, v] of capture("sam", takeover("SAM", null, 9200), "SAM", 9200)) write(k, v);
    for (const [k, v] of capture("classic", founded("EU", 9400), "EU", 9400)) write(k, v);
  }, 3_600_000);
});
