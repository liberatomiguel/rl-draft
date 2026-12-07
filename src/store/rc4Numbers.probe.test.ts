/**
 * rc.4 F5 probe (opt-in: F5_PROBE=1): the four numbers Miguel asked to make
 * sense — followers, morale, sponsor pay against wages, season objectives —
 * read season by season off careers the arc bot plays through the real flow.
 *
 *   F5_PROBE=1 F5_MODE=takeover|founded F5_REGIONS=NA,EU,SAM F5_DIFFS=normal,hard \
 *   F5_SEEDS=9100,17019 F5_SEASONS=2 F5_PICK=top,mid F5_POLICY=tuned \
 *   F5_OUT=<file.json> F5_TXT=<file.txt> <staging flags> \
 *   node ../../../node_modules/vitest/vitest.mjs run src/store/rc4Numbers.probe.test.ts --disable-console-intercept
 *
 * takeover: a real org taken over at F5_ERA (default the club era's first
 * season, the 2027 takeover); F5_PICK names which (top = the region's
 * strongest real org on the pick screen, mid = the middle of the list, or an
 * index). founded: a founded club from F5_START (default 0, Season X).
 * F5_LOCKER='{"results":{"favouriteUpShare":0.5}}' deep-merges candidate
 * locker values into CAREER_LOCKER for the run (an arm), and restores them.
 *
 * Per season: followers (start, end), reputation, results, the shown moods
 * by player-week (Mondays), the share of events entered as the favourite,
 * the weekly sponsor pay and wage bill (Monday statements), the wage asks of
 * a prime player by overall band at the season's reputation, the starters'
 * overall, the season goal (target, stretch) and the board's objective.
 */
import { writeFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { CAREER_CLUB, CAREER_LOCKER } from "@/config/balance";
import { dayOfWeekOf, seasonLabelFor, seasonModelOf } from "@/engine/career/calendar";
import { computeSalaryAsk } from "@/engine/career/economy";
import * as Locker from "@/engine/career/lockerRoom";
import { userWasFavourite, seriesOfUser } from "@/engine/career/lockerRoomFacts";
import { realOrgChoicesFor } from "@/engine/career/orgProfile";
import type { CareerDifficulty, CareerSave, SeasonGoalSpec } from "@/engine/career/types";
import { buildWorldAtCreation, computeStars } from "@/engine/career/worldSim";
import type { Region } from "@/engine/types";
import { playArcCareer, type ArcPolicyId } from "./careerArcBot";
import { createCareerSave, weeklyStatementOf } from "./careerFlow";
import { answerLockerTalkFlow } from "./lockerRoomFlow";

const env = process.env;
const ON = env.F5_PROBE === "1";
const MODE = (env.F5_MODE ?? "takeover") as "takeover" | "founded";
const REGIONS = (env.F5_REGIONS ?? "EU").split(",") as Region[];
const DIFFS = (env.F5_DIFFS ?? "normal").split(",") as CareerDifficulty[];
const SEEDS = (env.F5_SEEDS ?? "9100").split(",").map(Number);
const SEASONS = Number(env.F5_SEASONS ?? 2);
const PICKS = (env.F5_PICK ?? "top").split(",");
const POLICY = (env.F5_POLICY ?? "tuned") as ArcPolicyId;
const ERA = Number(env.F5_ERA ?? CAREER_CLUB.fromSeasonIndex);
const START = Number(env.F5_START ?? 0);
const BANDS = [75, 80, 85, 90, 95];
/** How the bot answers the locker room's talks: lapse (the neutral answer after a week) or accept (the yes; a request gets the minutes promise). */
const TALKS = (env.F5_TALKS ?? "lapse") as "lapse" | "accept";

function answerTalks(save: CareerSave): CareerSave {
  if (TALKS === "lapse" || !save.lockerRoom) return save;
  let out = save;
  for (const t of Locker.openTalksOf(save.lockerRoom)) {
    const pick = t.topic === "request" ? t.answers[1] : t.answers[0];
    const r = answerLockerTalkFlow(out, t.id, pick);
    if (!r.error) out = r.save;
  }
  return out;
}

type MoodId = Locker.MoodId;
const MOODS: MoodId[] = ["angry", "unhappy", "neutral", "content", "delighted"];

function takeoverAt(region: Region, difficulty: CareerDifficulty, seed: number, pick: string): { save: CareerSave; org: string } | null {
  const world = computeStars(buildWorldAtCreation(seed, ERA), { seasonIndex: ERA, careerSeed: seed, difficulty });
  const list = realOrgChoicesFor(region, { careerSeed: seed, seasonIndex: ERA, difficulty, world });
  const i = pick === "top" ? 0 : pick === "mid" ? Math.floor(list.length / 2) : pick === "last" ? list.length - 1 : Number(pick);
  const o = list[Math.max(0, Math.min(list.length - 1, i))];
  if (!o) return null;
  const save = createCareerSave(
    {
      identity: { orgName: o.name, abbrev: "ORG", managerName: "Bot", country: o.country, region, crestId: "shield", colors: { primary: "#f97316", secondary: "#fff" }, buffType: "offense" },
      difficulty,
      rosterKey: "balanced",
      realOrgRef: o.ref,
      startSeasonIndex: ERA,
    },
    seed,
  );
  return { save, org: `${o.ref} (#${o.rank} ${o.stature} ${o.rating})` };
}

interface GoalCell {
  kind: string;
  count: number;
  place?: number;
  chance: number;
  club?: boolean | "matchday";
}

interface SeasonRow {
  season: number;
  label: string;
  model: string;
  followersStart: number | null;
  followersEnd: number | null;
  repStart: number;
  repEnd: number;
  rank: number;
  titles: number;
  majors: number;
  worlds: string | null;
  series: number;
  wins: number;
  expected: number;
  events: number;
  favouriteEvents: number;
  moods: Record<MoodId, number>;
  morale: number[];
  results: number[];
  sponsorWeekly: number[];
  payrollWeekly: number[];
  coachWeekly: number[];
  otherWeekly: number[];
  sponsorTierEnd: number;
  balanceEnd: number;
  prize: number;
  asks: Record<number, number>;
  startersOvr: number;
  bestOvr: number;
  target: GoalCell | null;
  stretch: GoalCell | null;
  board: { classification?: GoalCell; packages?: GoalCell[]; met?: boolean | null } | null;
  levelStart: number | null;
  income: Record<string, number>;
  spend: Record<string, number>;
}

const cell = (g: SeasonGoalSpec | null | undefined): GoalCell | null =>
  g ? { kind: g.kind, count: g.count, ...(g.place !== undefined ? { place: g.place } : {}), chance: Math.round(g.chance * 100) / 100, ...(g.club ? { club: g.club } : {}) } : null;

const goalText = (g: GoalCell | null | undefined): string =>
  g ? `${g.kind}${g.count > 1 ? `x${g.count}` : ""}${g.place ? `@${g.place}` : ""}${g.club ? (g.club === "matchday" ? "[md]" : "[club]") : ""} ${Math.round(g.chance * 100)}%` : "-";

function deepMerge(target: Record<string, unknown>, over: Record<string, unknown>): void {
  for (const [k, v] of Object.entries(over)) {
    if (v && typeof v === "object" && !Array.isArray(v) && target[k] && typeof target[k] === "object") deepMerge(target[k] as Record<string, unknown>, v as Record<string, unknown>);
    else target[k] = v;
  }
}

function blank(save: CareerSave): SeasonRow {
  const s = save.clock.seasonIndex;
  return {
    season: s,
    label: seasonLabelFor(s),
    model: seasonModelOf(save),
    followersStart: save.fanFeed?.followers ?? null,
    followersEnd: null,
    repStart: save.reputation,
    repEnd: save.reputation,
    rank: 0,
    titles: 0,
    majors: 0,
    worlds: null,
    series: 0,
    wins: 0,
    expected: 0,
    events: 0,
    favouriteEvents: 0,
    moods: { angry: 0, unhappy: 0, neutral: 0, content: 0, delighted: 0 },
    morale: [],
    results: [],
    sponsorWeekly: [],
    payrollWeekly: [],
    coachWeekly: [],
    otherWeekly: [],
    sponsorTierEnd: 0,
    balanceEnd: 0,
    prize: save.stats.totalPrize,
    asks: Object.fromEntries(
      BANDS.map((ovr) => [
        ovr,
        Math.round(
          computeSalaryAsk({ overall: ovr, age: 21, potential: ovr, rep: save.reputation, seasonIndex: s, lengthSeasons: 2, difficulty: save.difficulty, careerSeed: 1, playerId: "probe" }) / 10.67,
        ),
      ]),
    ),
    startersOvr: 0,
    bestOvr: 0,
    target: null,
    stretch: null,
    board: null,
    levelStart: null,
    income: {},
    spend: {},
  };
}

function runCareer(region: Region, difficulty: CareerDifficulty, seed: number, pick: string) {
  const rows = new Map<number, SeasonRow>();
  const row = (save: CareerSave) => {
    const s = save.clock.seasonIndex;
    let r = rows.get(s);
    if (!r) {
      r = blank(save);
      rows.set(s, r);
    }
    return r;
  };
  let org = "founded";
  let from: CareerSave | undefined;
  if (MODE === "takeover") {
    const t = takeoverAt(region, difficulty, seed, pick);
    if (!t) return null;
    from = t.save;
    org = t.org;
  } else if (START > 0) {
    from = createCareerSave(
      {
        identity: { orgName: "Arc Bot", abbrev: "ARC", managerName: "Bot", country: "BR", region, crestId: "shield", colors: { primary: "#f97316", secondary: "#fde68a" }, buffType: "consistency" },
        difficulty,
        rosterKey: "balanced",
        startSeasonIndex: START,
      },
      seed,
    );
  }
  const t0 = Date.now();
  const career = playArcCareer({
    region,
    difficulty,
    policy: POLICY,
    seed,
    seasons: SEASONS,
    budgetMs: 3_600_000,
    ...(from ? { startFrom: from } : {}),
    ...(TALKS === "accept" ? { lockerDay: answerTalks } : {}),
    onSeason: (moment, save) => {
      const r = row(save);
      if (moment === "start") return;
      r.followersEnd = save.fanFeed?.followers ?? null;
      r.repEnd = save.reputation;
      r.sponsorTierEnd = save.sponsor?.tier ?? 0;
      r.balanceEnd = save.finances.balance;
      r.prize = save.stats.totalPrize - r.prize;
      const starters = save.starterIds.map((id) => save.squad.find((p) => p.id === id)).filter(Boolean) as CareerSave["squad"];
      r.startersOvr = starters.length ? Math.round((starters.reduce((n, p) => n + p.overall, 0) / starters.length) * 10) / 10 : 0;
      r.bestOvr = Math.max(0, ...save.squad.map((p) => p.overall));
      const plan = save.seasonGoals?.plan;
      if (plan && plan.seasonIndex === save.clock.seasonIndex) {
        r.target = cell(plan.target);
        r.stretch = cell(plan.stretch);
      }
      const bs = save.board?.season;
      if (bs && bs.seasonIndex === save.clock.seasonIndex) {
        const chosen = bs.offers.find((o) => o.id === bs.choice);
        r.board = {
          ...(bs.mandate ? { classification: cell(bs.mandate.classification.objective) ?? undefined } : {}),
          ...(bs.mandate ? {} : { packages: bs.offers.map((o) => cell(o.objective)!) }),
          met: bs.met,
        };
        if (chosen && !bs.mandate) r.board.classification = cell(chosen.objective) ?? undefined;
      }
    },
    onEvent: (save) => {
      const ev = save.activeEvent;
      if (!ev || ev.def.teamSize) return;
      const r = row(save);
      r.events += 1;
      if (userWasFavourite(ev.tournament)) r.favouriteEvents += 1;
      for (const s of seriesOfUser(ev.tournament, "user", save.difficulty)) {
        r.series += 1;
        r.wins += s.won ? 1 : 0;
        r.expected += s.p;
      }
    },
    onDay: (save) => {
      const r = row(save);
      if (r.followersStart === null && save.fanFeed) r.followersStart = save.fanFeed.followers;
      if (dayOfWeekOf(save.clock.day) !== 1) return;
      for (const p of save.squad) {
        r.moods[Locker.shownMoodOf(save.lockerRoom, p.id)] += 1;
        r.morale.push(Locker.moraleOf(save.lockerRoom, p.id));
      }
      if (save.lockerRoom?.results !== undefined) r.results.push(save.lockerRoom.results);
      const st = weeklyStatementOf(save);
      r.sponsorWeekly.push(st.sponsorBase);
      r.payrollWeekly.push(st.payroll);
      r.coachWeekly.push(st.coach);
      r.otherWeekly.push(st.staff + st.upkeep + st.psychologist);
    },
  });
  for (const s of career.seasons) {
    const r = rows.get(s.seasonIndex);
    if (!r) continue;
    r.rank = s.regionRank;
    r.titles = s.titles;
    r.majors = s.majorsQualified;
    r.worlds = s.worlds;
    r.income = s.income;
    r.spend = s.spend;
  }
  return {
    region,
    difficulty,
    seed,
    pick,
    org,
    ended: career.ended,
    softlock: career.softlock,
    secs: Math.round((Date.now() - t0) / 1000),
    seasons: [...rows.values()].sort((a, b) => a.season - b.season),
  };
}

const mean = (xs: number[]) => (xs.length ? xs.reduce((a, b) => a + b, 0) / xs.length : 0);
const k = (n: number) => (Math.abs(n) >= 1e6 ? `${(n / 1e6).toFixed(2)}M` : Math.abs(n) >= 1e4 ? `${(n / 1e3).toFixed(1)}k` : `${Math.round(n)}`);

describe.skipIf(!ON)("rc.4 F5 probe: followers, morale, sponsor pay vs wages, season goals", () => {
  it("plays the careers and logs the season rows", () => {
    const L = CAREER_LOCKER as unknown as Record<string, unknown>;
    const saved = structuredClone(L);
    if (env.F5_LOCKER) deepMerge(L, JSON.parse(env.F5_LOCKER) as Record<string, unknown>);
    const out: NonNullable<ReturnType<typeof runCareer>>[] = [];
    const lines: string[] = [];
    const log = (line: string) => {
      lines.push(line);
      console.log(line);
      if (env.F5_TXT) writeFileSync(env.F5_TXT, lines.join("\n") + "\n");
    };
    try {
      for (const region of REGIONS)
        for (const difficulty of DIFFS)
          for (const seed of SEEDS)
            for (const pick of MODE === "takeover" ? PICKS : ["founded"]) {
              const r = runCareer(region, difficulty, seed, pick);
              if (!r) continue;
              out.push(r);
              log(`${region} ${difficulty} ${seed} ${r.org}: ${r.seasons.length} seasons, ended ${r.ended ?? "-"}${r.softlock ? ` softlock ${r.softlock}` : ""}, ${r.secs}s`);
              for (const s of r.seasons) {
                const pw = MOODS.reduce((n, m) => n + s.moods[m], 0) || 1;
                const up = Math.round(((s.moods.content + s.moods.delighted) / pw) * 100);
                const down = Math.round(((s.moods.unhappy + s.moods.angry) / pw) * 100);
                log(
                  `  ${s.label} ${s.model} | fol ${s.followersStart ?? "-"}→${s.followersEnd ?? "-"} rep ${s.repStart}→${s.repEnd} | rank ${s.rank} titles ${s.titles} majors ${s.majors} worlds ${s.worlds ?? "-"} | series ${s.wins}/${s.series} exp ${s.expected.toFixed(1)} fav ${s.favouriteEvents}/${s.events}` +
                    ` | moods c+ ${up}% u- ${down}% (${MOODS.map((m) => `${m[0]}${Math.round((s.moods[m] / pw) * 100)}`).join(" ")}) morale ${mean(s.morale).toFixed(1)} res ${mean(s.results).toFixed(2)}`,
                );
                log(
                  `     money/wk sponsor ${k(mean(s.sponsorWeekly))} payroll ${k(mean(s.payrollWeekly))} coach ${k(mean(s.coachWeekly))} other ${k(mean(s.otherWeekly))} tier ${s.sponsorTierEnd} bal ${k(s.balanceEnd)} prize ${k(s.prize)}` +
                    ` | asks/wk ${BANDS.map((b) => `${b}:${k(s.asks[b])}`).join(" ")} | starters ${s.startersOvr} best ${s.bestOvr}` +
                    ` | goal ${goalText(s.target)} / ${goalText(s.stretch)} | board ${goalText(s.board?.classification)}${s.board?.packages ? ` pk[${s.board.packages.map(goalText).join(", ")}]` : ""} met ${s.board?.met ?? "-"}`,
                );
                const top = (o: Record<string, number>) => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, 7).map(([kk, v]) => `${kk} ${k(v)}`).join(", ");
                log(`     season in: ${top(s.income)} | out: ${top(s.spend)}`);
              }
              if (env.F5_OUT) writeFileSync(env.F5_OUT, JSON.stringify(out, null, 1));
            }
    } finally {
      for (const key of Object.keys(L)) delete L[key];
      Object.assign(L, saved);
    }
    expect(out.length).toBeGreaterThan(0);
  }, 7_200_000);
});
