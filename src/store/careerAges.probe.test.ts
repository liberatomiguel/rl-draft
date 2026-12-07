/**
 * rc4 F6 (opt-in: AGES=1) — who is still playing at 30, and does the world keep renewing its elite?
 * Plays a 2027 takeover (era = LAST_START_ERA) and a founded club with the arc bot and, at every
 * season's end (the season's last day, before the rollover), reads the world as it stands:
 *
 *  - active players (org starters + reserves + free agents + the user's squad): oldest age, mean
 *    age, how many are older than 29 (the bar is zero) and what they are (real / generic, where);
 *  - 88+ and 90+ active players per region;
 *  - the top-4 orgs of each region: stored rating and starters' mean overall (strength);
 *  - coaches: ages of the AI coaches, how many took over this season (retirements), the oldest.
 *
 *   AGES=1 AGES_SEASONS=10 AGES_REGIONS=NA AGES_START=takeover,founded AGES_OUT=file.txt \
 *     npx vitest run src/store/careerAges.probe.test.ts --disable-console-intercept
 *
 * Observers only — the saves are never changed.
 */
import { writeFileSync } from "node:fs";
import { it } from "vitest";
import { playerViewById } from "@/engine/career/development";
import { LAST_START_ERA } from "@/engine/career/era";
import { realOrgChoicesFor } from "@/engine/career/orgProfile";
import type { CareerDifficulty, CareerSave } from "@/engine/career/types";
import { buildWorldAtCreation, computeStars } from "@/engine/career/worldSim";
import type { Region } from "@/engine/types";
import { playArcCareer, type ArcPolicyId } from "./careerArcBot";
import { createCareerSave } from "./careerFlow";

const env = process.env;
const ALL: Region[] = ["NA", "EU", "SAM", "MENA", "OCE", "APAC", "SSA"];
const list = <T extends string>(v: string | undefined, d: T[]): T[] => (v ? (v.split(",") as T[]) : d);
const avg = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0);
const f1 = (n: number) => (Math.round(n * 10) / 10).toString();

interface Row {
  start: string;
  season: number;
  label: string;
  rosteredOldest: number;
  rosteredMean: number;
  faOldest: number;
  over29: string[];
  n88: Record<string, number>;
  n90: Record<string, number>;
  top4Rating: number;
  top4Starters: number;
  coachMax: number;
  coachMean: number;
  coachNew: number;
  coachOver35: number;
  coachCount: number;
  /** coaches replaced this season (age reset) and the mean age they left at. */
  coachLeft: number;
  coachLeftAge: number;
  userOldest: number;
}

function snapshot(save: CareerSave, start: string, label: string, prev: Map<string, number>): Row {
  const season = save.clock.seasonIndex;
  const ctx = { careerSeed: save.careerSeed, seasonIndex: season, world: save.world };
  const userIds = new Set(save.squad.map((p) => p.id));
  const over29: string[] = [];
  const rostered: number[] = [];
  const fa: number[] = [];
  const n88: Record<string, number> = {};
  const n90: Record<string, number> = {};
  const seen = (id: string, where: string) => {
    const v = playerViewById(id, ctx);
    if (!v) return;
    (where === "fa" ? fa : rostered).push(v.age);
    if (v.age > 29) over29.push(`${v.name}(${v.age},${v.overall},${v.kind === "real" ? "real" : "gen"},${where})`);
    if (v.overall >= 88) n88[v.region] = (n88[v.region] ?? 0) + 1;
    if (v.overall >= 90) n90[v.region] = (n90[v.region] ?? 0) + 1;
  };
  const top4: number[] = [];
  const top4Starters: number[] = [];
  for (const region of ALL) {
    const orgs = Object.values(save.world.orgs).filter((o) => o.region === region);
    const rated = orgs.map((o) => ({ o, r: o.rating ?? 70 + o.prestige * 6 })).sort((a, b) => b.r - a.r).slice(0, 4);
    for (const { o, r } of rated) {
      top4.push(r);
      for (const id of o.playerIds) {
        const v = playerViewById(id, ctx);
        if (v) top4Starters.push(v.overall);
      }
    }
    for (const o of orgs) {
      for (const id of o.playerIds) seen(id, `org:${o.ref}`);
      for (const id of o.reserveIds ?? []) seen(id, `res:${o.ref}`);
    }
  }
  for (const id of save.world.freeAgentIds) seen(id, "fa");
  const userAges: number[] = [];
  for (const id of userIds) {
    const v = playerViewById(id, ctx);
    if (v) {
      userAges.push(v.age);
      if (v.overall >= 88) n88[v.region] = (n88[v.region] ?? 0) + 1;
      if (v.age > 29) over29.push(`${v.name}(${v.age},${v.overall},user)`);
    }
  }
  const coaches = Object.values(save.world.orgs).filter((o) => o.coachAge !== undefined);
  const ages = coaches.map((o) => o.coachAge as number);
  const left = coaches.filter((o) => prev.has(o.ref) && (o.coachAge as number) <= (prev.get(o.ref) as number));
  const leftAge = avg(left.map((o) => prev.get(o.ref) as number));
  prev.clear();
  for (const o of coaches) prev.set(o.ref, o.coachAge as number);
  return {
    start,
    season,
    label,
    rosteredOldest: Math.max(0, ...rostered),
    rosteredMean: avg(rostered),
    faOldest: Math.max(0, ...fa),
    over29,
    n88,
    n90,
    top4Rating: avg(top4),
    top4Starters: avg(top4Starters),
    coachMax: Math.max(0, ...ages),
    coachMean: avg(ages),
    coachNew: coaches.filter((o) => o.coachSince === season).length,
    coachOver35: ages.filter((a) => a > 35).length,
    coachLeft: left.length,
    coachLeftAge: leftAge,
    coachCount: ages.length,
    userOldest: Math.max(0, ...userAges),
  };
}

function takeoverAt(region: Region, difficulty: CareerDifficulty, seed: number): CareerSave | null {
  const era = LAST_START_ERA;
  const world = computeStars(buildWorldAtCreation(seed, era), { seasonIndex: era, careerSeed: seed, difficulty });
  const choices = realOrgChoicesFor(region, { careerSeed: seed, seasonIndex: era, difficulty, world });
  const pick = choices[Math.floor(choices.length / 3)];
  if (!pick) return null;
  return createCareerSave(
    { identity: { orgName: pick.name, abbrev: "ORG", managerName: "Bot", country: pick.country, region, crestId: "shield", colors: { primary: "#f97316", secondary: "#fff" }, buffType: "offense" }, difficulty, rosterKey: "balanced", realOrgRef: pick.ref, startSeasonIndex: era },
    seed,
  );
}

it.skipIf(!env.AGES)("rc4 F6: ages, retirement and the elite renewal over 8-10 seasons", () => {
  const regions = list<Region>(env.AGES_REGIONS, ["NA"]);
  const starts = list<string>(env.AGES_START, ["takeover", "founded"]);
  const seasons = Number(env.AGES_SEASONS ?? 9);
  const seeds = Number(env.AGES_SEEDS ?? 1);
  const policy = (env.AGES_POLICY ?? "autopilot") as ArcPolicyId;
  const rows: Row[] = [];
  const lines: string[] = [];
  for (const region of regions)
    for (const start of starts)
      for (let k = 0; k < seeds; k++) {
        const seed = 9100 + 7919 * k;
        const from = start === "takeover" ? takeoverAt(region, "normal", seed) : null;
        if (start === "takeover" && !from) continue;
        const mine: Row[] = [];
        const prevCoach = new Map<string, number>();
        const career = playArcCareer({
          region, difficulty: "normal", policy, seed, seasons, budgetMs: 1_800_000,
          ...(from ? { startFrom: from } : {}),
          onSeason(moment, save) {
            if (moment === "start" && mine.length === 0) mine.push(snapshot(save, `${start}/${region}/${seed}`, `S${save.clock.seasonIndex} start`, prevCoach));
            if (moment === "end") mine.push(snapshot(save, `${start}/${region}/${seed}`, `S${save.clock.seasonIndex} end`, prevCoach));
          },
        });
        rows.push(...mine);
        lines.push(`== ${start} ${region} seed ${seed}: ${career.seasons.length} seasons, softlock=${career.softlock ?? "no"}`);
        lines.push("moment | rostered oldest/mean | FA oldest | >29 | 88+ by region | 90+ by region | top4 rating / starters | coaches max/mean/>35 (n), left (mean age left) | user oldest");
        for (const r of mine) {
          const by = (m: Record<string, number>) => ALL.map((g) => `${g}${m[g] ?? 0}`).join(" ");
          lines.push(`${r.label} | ${r.rosteredOldest}/${f1(r.rosteredMean)} | ${r.faOldest} | ${r.over29.length} | ${by(r.n88)} | ${by(r.n90)} | ${f1(r.top4Rating)} / ${f1(r.top4Starters)} | ${r.coachMax}/${f1(r.coachMean)}/${r.coachOver35} (${r.coachCount}), ${r.coachLeft} (${f1(r.coachLeftAge)}) | ${r.userOldest}`);
          if (r.over29.length) lines.push(`   over 29: ${r.over29.slice(0, 14).join("; ")}${r.over29.length > 14 ? " ..." : ""}`);
        }
        console.log(lines.join("\n"));
        if (env.AGES_OUT) writeFileSync(env.AGES_OUT, lines.join("\n"));
      }
}, 7_200_000);
