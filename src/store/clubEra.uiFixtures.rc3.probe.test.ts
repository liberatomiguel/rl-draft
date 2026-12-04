/**
 * Club era rc.3 (front C, screens): browser fixtures for the pyramid and the
 * preparation screens. Off by default; CLUB_RC3_FIX=1 CLUB_RC3_FIX_OUT=<dir>
 * writes career stores (the persisted `rocket-draft:career:v1` shape) on the
 * Mondays the screens need (the prep focus is set on the event week's Monday,
 * R351), with the matchday set to Custom at every series so the pre-series
 * screen and the breaks show:
 *  - an EU partner takeover (Team Heretics): Series invitations, the Cup draw,
 *    Cup ties, London (the bootcamp), league weeks with a Wednesday Cup tie;
 *  - a SAM non-partner takeover: Series stops (enter / withdraw), the circuit
 *    seats, the W12 cut, the Cup.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { afterAll, beforeAll, describe, it } from "vitest";
import { CAREER_CLUB, FEATURES } from "@/config/balance";
import { realOrgChoicesFor } from "@/engine/career/orgProfile";
import type { CareerSave } from "@/engine/career/types";
import { buildWorldAtCreation, computeStars } from "@/engine/career/worldSim";
import type { Region } from "@/engine/types";
import { playArcCareer } from "./careerArcBot";
import { createCareerSave } from "./careerFlow";

const RUN = process.env.CLUB_RC3_FIX === "1";
const OUT = process.env.CLUB_RC3_FIX_OUT ?? "";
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

/** The store with the matchday on Custom at every series (the pre-series screen and the breaks). */
const store = (input: CareerSave) => {
  const save = structuredClone(input);
  save.prefs = { ...save.prefs, matchdayMode: "custom", matchdayStopAt: "every" };
  return JSON.stringify({ state: { slots: [save, null, null], activeSlot: 0, achievements: { unlocked: {}, worldsWonOn: {} } }, version: 3 });
};
/** A week's day: 1 = Monday … 7 = Sunday. */
const dayOf = (week: number, dow = 1) => (week - 1) * 7 + dow;

function create(region: Region, ref: string | null, seed: number): CareerSave {
  const identity = { orgName: "Orbit Club", abbrev: "ORB", managerName: "Miguel", country: "us", region, crestId: "shield", colors: { primary: "#f97316", secondary: "#fff" }, buffType: "offense" as const };
  const world = computeStars(buildWorldAtCreation(seed, ERA), { seasonIndex: ERA, careerSeed: seed, difficulty: "normal" });
  const list = realOrgChoicesFor(region, { careerSeed: seed, seasonIndex: ERA, difficulty: "normal", world });
  const pick = (ref ? list.find((o) => o.ref === ref) : list[list.length - 1])!;
  return createCareerSave(
    { identity: { ...identity, orgName: pick.name, country: pick.country }, difficulty: "normal", rosterKey: "balanced", realOrgRef: pick.ref, startSeasonIndex: ERA },
    seed,
  );
}

/**
 * The saves on the wanted days. `onDay` fires after the bot's day (its events
 * played), so a Monday snapshot is taken on the Sunday before it advances: the
 * bot's `decide` on a Monday would already settle the week's choices. The day
 * key is the day the save is captured on.
 */
function capture(start: CareerSave, region: Region, seed: number, at: Record<string, number>) {
  const got = new Map<string, CareerSave>();
  const wanted = new Map(Object.entries(at).map(([k, d]) => [`${ERA}:${d}`, k]));
  playArcCareer({
    region,
    difficulty: "normal",
    policy: "tuned",
    seed,
    seasons: 1,
    startFrom: start,
    budgetMs: 1_800_000,
    onDay: (save) => {
      const k = wanted.get(`${save.clock.seasonIndex}:${save.clock.day}`);
      if (k && !got.has(k)) got.set(k, structuredClone(save));
    },
  });
  return got;
}

describe.runIf(RUN)("club era rc.3 UI fixtures", () => {
  it("writes the stores", () => {
    mkdirSync(OUT, { recursive: true });
    const write = (name: string, save: CareerSave | undefined) => {
      if (!save) return console.log(`[fix] missing ${name}`);
      const text = store(save);
      writeFileSync(join(OUT, `${name}.json`), text);
      const club = save.competition.club;
      const cup = club?.cup?.[save.identity.region];
      console.log(
        `[fix] ${name}: S${save.clock.seasonIndex} d${save.clock.day} ${Math.round(text.length / 1024)} KB · pending ${save.pendingEventDef?.id ?? "-"} · cup ${cup ? `${cup.entrants.length} in, user ${cup.entrants.includes("user") ? "in" : "out"}, champion ${cup.champion ?? "-"}` : "-"}`,
      );
    };
    // Snapshots are taken on the day itself, after the bot's day: a Sunday
    // snapshot opens on the Sunday evening, one advance from Monday's HQ.
    const eu = capture(create("EU", "team-heretics", 9100), "EU", 9100, {
      "eu-w1-sun": dayOf(1, 7),
      "eu-w5-sun": dayOf(5, 7),
      "eu-w6-tue": dayOf(6, 2),
      "eu-w8-sun": dayOf(8, 7),
      "eu-w9-sun": dayOf(9, 7),
      "eu-w12-sun": dayOf(12, 7),
      "eu-w15-sun": dayOf(15, 7),
      "eu-w16-sun": dayOf(16, 7),
      "eu-w17-sun": dayOf(17, 7),
      "eu-w17-fri": dayOf(17, 5),
      "eu-w21-sun": dayOf(21, 7),
      "eu-w27-sun": dayOf(27, 7),
      "eu-w28-sun": dayOf(28, 7),
    });
    for (const [k, v] of eu) write(k, v);
    const sam = capture(create("SAM", null, 9200), "SAM", 9200, {
      "sam-w1-sun": dayOf(1, 7),
      "sam-w3-sun": dayOf(3, 7),
      "sam-w5-sun": dayOf(5, 7),
      "sam-w6-tue": dayOf(6, 2),
      "sam-w9-sun": dayOf(9, 7),
      "sam-w12-sun": dayOf(12, 7),
      "sam-w13-tue": dayOf(13, 2),
      "sam-w17-sun": dayOf(17, 7),
      "sam-w21-sun": dayOf(21, 7),
    });
    for (const [k, v] of sam) write(k, v);
  }, 3_600_000);
});
