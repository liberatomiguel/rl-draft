/**
 * Org-mode gameplay review (opt-in, ORG_REVIEW=1): plays takeover careers from
 * RLCS 2027 (the club era) at a real org of each stature, plus the region's
 * weakest org, and writes one JSON row per career with, per season: money in
 * and out by ledger kind, payroll, lowest balance, the club seat (partner /
 * league / challenger / open), every user event by club kind (series won and
 * lost, its week), team rating, region rank, Standing tier, confidence and
 * the mandate's verdicts. Measurement only: changes no balance value.
 *
 * Run with the release gameplay flags (NEXT_PUBLIC_* = 1, see STATUS):
 *   ORG_REVIEW=1 ORG_OUT=<file> ORG_REGIONS=NA,EU,SAM ORG_DIFFS=normal,hard ORG_SEASONS=4 \
 *   ORG_POLICY=tuned ORG_PICKS=elite,contender,mid,underdog,last ORG_SLICE=0/1 \
 *   node node_modules/vitest/vitest.mjs run src/store/orgReview.probe.test.ts --disable-console-intercept
 */
import { writeFileSync } from "node:fs";
import { it } from "vitest";
import { CAREER_CLUB, FEATURES } from "@/config/balance";
import { realOrgChoicesFor, regionOrgsByRating } from "@/engine/career/orgProfile";
import { clubUserStatus } from "@/engine/career/clubEra";
import type { CareerDifficulty, CareerSave } from "@/engine/career/types";
import { buildWorldAtCreation, computeStars } from "@/engine/career/worldSim";
import type { Region } from "@/engine/types";
import { clubGoalInputOf, createCareerSave, fieldDrawOf, sponsorLevelOf } from "./careerFlow";
import { userPlacement } from "@/engine/tournament";
import { ageOf } from "@/engine/career/development";
import { takeoverInputOf } from "@/components/career/takeover/takeoverInput";
import { playArcCareer, type ArcPolicyId } from "./careerArcBot";
import { boardRawGoalsOf } from "./boardFlow";
import { clubGoalReadsOf, seasonGoalProgressOf } from "@/engine/career/seasonGoals";
import type { SeasonGoalSpec } from "@/engine/career/types";

const env = process.env;
const list = <T extends string>(v: string | undefined, d: T[]): T[] => (v ? (v.split(",") as T[]) : d);
const ERA = 6;

interface EventRow { kind: string; week: number; won: number; lost: number; placement?: string }
interface SeasonExtra {
  s: number;
  status: string;
  events: EventRow[];
  stature: string;
  confidence: number;
  dismissed: boolean;
  mandate?: { demand: string; chance?: number; cls: [string, boolean | null]; money: [string, boolean | null]; squad: [string, boolean | null] };
  grant: number;
  budgetMult?: number;
  notice?: boolean;
  ultimatum?: string | null;
  wageRoom: number;
  weekWages: number;
  sponsor: string | null;
  orgName: string;
  leagueRank?: number;
  aiTop?: number[];
}

function weekOf(save: CareerSave): number {
  return Math.floor((save.clock.day - 1) / 7) + 1;
}

function userSeries(save: CareerSave): [number, number] {
  const ev = save.activeEvent;
  if (!ev) return [0, 0];
  const tr = ev.tournament;
  let w = 0;
  let l = 0;
  for (const s of [...tr.swiss.rounds.flatMap((r) => r.series), ...(tr.playoffs?.rounds.flatMap((r) => r.series) ?? [])]) {
    if (s.teamAId !== "user" && s.teamBId !== "user") continue;
    if (!s.winnerTeamId) continue;
    if (s.winnerTeamId === "user") w += 1;
    else l += 1;
  }
  return [w, l];
}

it.skipIf(!env.ORG_REVIEW)("org review probe", () => {
  const f = FEATURES as Record<string, boolean>;
  for (const k of ["matchdayStyles", "worldLife", "matchdayDecisions", "matchdayBoxScore", "realOrgStart", "board", "endlessVariety", "fanFeed", "lockerRoom", "mediaDays", "eventFormats", "clubEra"]) f[k] = true;

  const regions = list<Region>(env.ORG_REGIONS, ["NA", "EU", "SAM"]);
  const diffs = list<CareerDifficulty>(env.ORG_DIFFS, ["normal", "hard"]);
  const picks = list(env.ORG_PICKS, ["elite", "contender", "mid", "underdog", "last"]);
  const seasons = Number(env.ORG_SEASONS ?? 4);
  const policy = (env.ORG_POLICY ?? "tuned") as ArcPolicyId;
  const seeds = list(env.ORG_SEEDS, ["9100"]).map(Number);
  const [si, sn] = (env.ORG_SLICE ?? "0/1").split("/").map(Number);

  const jobs: { region: Region; diff: CareerDifficulty; seed: number; pick: string }[] = [];
  for (const seed of seeds) for (const region of regions) for (const diff of diffs) for (const pick of picks) jobs.push({ region, diff, seed, pick });
  const mine = jobs.filter((_, i) => i % sn === si);
  const rows: unknown[] = [];
  // R451 (B4): ORG_CAL_OUT = every season goal's raw model chance and outcome, keyed by the tier the board held.
  const cal: { stature: string; diff: string; first: boolean; model: number; met: boolean; key: string; goal: string; spec: unknown; lvl: unknown; cup: unknown; club: unknown }[] = [];

  for (const job of mine) {
    const world = computeStars(buildWorldAtCreation(job.seed, ERA), { seasonIndex: ERA, careerSeed: job.seed, difficulty: job.diff });
    const choices = realOrgChoicesFor(job.region, { careerSeed: job.seed, seasonIndex: ERA, difficulty: job.diff, world });
    const partners = CAREER_CLUB.partners2027[job.region] ?? [];
    const c = job.pick === "last" ? choices[choices.length - 1]
      : job.pick.endsWith("Open") ? choices.find((x) => x.stature === job.pick.slice(0, -4) && !partners.includes(x.ref))
      : choices.find((x) => x.stature === job.pick);
    if (!c) {
      console.log(`${job.region}/${job.diff}/${job.pick}: no org`);
      continue;
    }
    const start = createCareerSave(takeoverInputOf(c, job.diff, "Bot", ERA), job.seed);
    const startInfo = {
      balance: start.finances.balance,
      payrollPerSplit: start.squad.reduce((n, p) => n + p.salaryPerSplit, 0) + (start.coach?.salaryPerSplit ?? 0),
      squad: start.squad.map((p) => ({ name: p.name, overall: p.overall, age: ageOf(p.birthYear, ERA), salaryPerSplit: p.salaryPerSplit, contractEnds: p.contractEndSeason })),
      sponsor: start.sponsor ? { id: start.sponsor.sponsorId, basePerSplit: start.sponsor.basePerSplit } : null,
      grantBase: start.board?.grantBase ?? 0,
      wageRoom: start.board?.wageRoom ?? 0,
      weekWages: start.board?.weekWages ?? 0,
      rep: start.reputation,
      choice: { name: c.name, ref: c.ref, stature: c.stature, rank: c.rank, teams: c.teams, rating: c.rating, prestige: c.prestige, money: c.money },
    };
    const extras: SeasonExtra[] = [];
    let events: EventRow[] = [];
    let pool: { s: number; goals: SeasonGoalSpec[]; first: boolean; stature: string; lvl: unknown; cup: unknown; club: unknown } | null = null;
    const out = playArcCareer({
      region: job.region,
      difficulty: job.diff,
      policy,
      seed: job.seed,
      seasons,
      startFrom: start,
      budgetMs: 1_800_000,
      onDay: (save) => {
        const b = save.board;
        if (!b?.season || b.season.seasonIndex !== save.clock.seasonIndex || pool?.s === save.clock.seasonIndex) return;
        pool = { s: save.clock.seasonIndex, goals: boardRawGoalsOf(save), first: save.clock.seasonIndex === b.startSeason, stature: String(b.stature), lvl: sponsorLevelOf(save), cup: fieldDrawOf(save), club: clubGoalInputOf(save) };
      },
      onEvent: (save) => {
        const ev = save.activeEvent;
        if (!ev) return;
        const [won, lost] = userSeries(save);
        const kind = ev.def.club?.kind ?? ev.def.tier;
        const phase = ev.def.club?.phase ? `:${ev.def.club.phase}` : "";
        events.push({ kind: kind + phase, week: weekOf(save), won, lost, placement: (() => { try { return userPlacement(ev.tournament); } catch { return undefined; } })() });
      },
      onSeason: (moment, save) => {
        if (moment === "start") {
          events = [];
          return;
        }
        const b = save.board;
        const club = save.competition.club;
        const se = b?.season;
        if (pool && pool.s === save.clock.seasonIndex) {
          const ctx = {
            seasonIndex: save.clock.seasonIndex,
            today: { seasonIndex: save.clock.seasonIndex, day: save.clock.day },
            results: save.eventResults,
            majorFieldRefs: save.competition.majorFieldRefs,
            worldsFieldRefs: save.competition.worldsFieldRefs,
            club: clubGoalReadsOf(save),
            over: true,
          };
          const key = `${job.region}:${job.seed}:${job.pick}:${save.clock.seasonIndex}:${job.diff}`;
          for (const g of pool.goals) cal.push({ stature: pool.stature, diff: job.diff, first: pool.first, model: g.chance, met: seasonGoalProgressOf(g, ctx).hit, key, goal: `${g.kind}:${g.count}:${g.place ?? ""}`, spec: { kind: g.kind, count: g.count, place: g.place }, lvl: pool.lvl, cup: pool.cup, club: pool.club });
        }
        extras.push({
          s: save.clock.seasonIndex,
          status: club ? clubUserStatus(club, save.identity.region) : "-",
          events,
          stature: String(b?.stature ?? "-"),
          confidence: b?.confidence ?? 0,
          dismissed: b?.dismissedSeason === save.clock.seasonIndex,
          ...(se?.seasonIndex === save.clock.seasonIndex && se.mandate
            ? {
                mandate: {
                  demand: se.mandate.demand,
                  chance: Math.round(se.mandate.classification.objective.chance * 100) / 100,
                  cls: [`${se.mandate.classification.objective.kind}:${se.mandate.classification.objective.count}:${se.mandate.classification.objective.place ?? ""}`, se.mandate.classification.met],
                  money: [se.mandate.money.kind, se.mandate.money.met],
                  squad: [se.mandate.squad.kind, se.mandate.squad.met],
                },
              }
            : {}),
          grant: (b?.grantBase ?? 0) * (b?.budgetMult ?? 1),
          budgetMult: b?.budgetMult ?? 1,
          notice: b?.noticeSeason === save.clock.seasonIndex + 1,
          ultimatum: b?.ultimatum?.issuedSeason === save.clock.seasonIndex ? `${b.ultimatum.status}${b.ultimatum.onGoal ? ":goal" : ""}` : null,
          wageRoom: b?.wageRoom ?? 0,
          weekWages: b?.weekWages ?? 0,
          sponsor: save.sponsor ? `${save.sponsor.sponsorId}:${save.sponsor.basePerSplit}` : null,
          orgName: save.identity.orgName,
          aiTop: regionOrgsByRating(save.world, save.identity.region).filter((o) => o.ref !== save.identity.realOrgRef).slice(0, 4).map((o) => Math.round((o.rating ?? 0) * 10) / 10),
        });
      },
    });
    const row = { ...job, policy, start: startInfo, ended: out.ended, softlock: out.softlock, ms: out.ms, seasons: out.seasons.map((s, i) => ({ ...s, squad: s.squad, training: undefined, extra: extras[i] })) };
    rows.push(row);
    const tag = `${job.region}/${job.diff}/${job.pick}`;
    console.log(
      `${tag.padEnd(22)} ${c.name.padEnd(24)} ${out.ended ?? "ok"} | ` +
        out.seasons
          .map((s, i) => `S${i + 1}:${extras[i]?.status ?? "?"} r${s.teamRating} #${s.regionRank} $${Math.round(s.balanceEnd / 1000)}k min${Math.round(s.balanceMin / 1000)}k ${extras[i]?.stature?.slice(0, 3)}${extras[i]?.confidence}`)
          .join(" "),
    );
    if (env.ORG_OUT) writeFileSync(env.ORG_OUT, JSON.stringify(rows));
    if (env.ORG_CAL_OUT) writeFileSync(env.ORG_CAL_OUT, JSON.stringify(cal));
  }
}, 86_400_000);

/**
 * R451 (B4): fits the club-era goal model on ORG_CAL_OUT files (ORG_FIT=<comma list>): the Regional Cup's
 * series curve (CAREER_SEASON_GOAL.cupSeries) by grid on its rows, then CAREER_BOARD.clubCalibration
 * (logit(p) = a + b*logit(model) + first per stature x difficulty, ridge toward the identity) on every
 * row re-read with that curve, plus a reliability table per stated band and per goal.
 *   ORG_FIT=a.json,b.json node node_modules/vitest/vitest.mjs run src/store/orgReview.probe.test.ts -t fit --disable-console-intercept
 */
it.runIf(Boolean(env.ORG_FIT))("fit: the club-era goal model and its calibration", async () => {
  const { readFileSync } = await import("node:fs");
  const { CAREER_SEASON_GOAL } = await import("@/config/balance");
  const { seasonGoalChance } = await import("@/engine/career/seasonGoals");
  type Row = { stature: string; diff: string; first: boolean; model: number; met: boolean; goal: string; spec: SeasonGoalSpec; lvl: never; cup: never; club: never };
  const rows: Row[] = env.ORG_FIT!.split(",").flatMap((f) => JSON.parse(readFileSync(f, "utf8")) as Row[]).filter((r) => r.lvl);
  const lg = (p: number) => { const q = Math.min(0.99, Math.max(0.01, p)); return Math.log(q / (1 - q)); };
  const sig = (z: number) => 1 / (1 + Math.exp(-z));
  const loss = (ps: number[], ys: boolean[]) => ps.reduce((n, p, i) => { const q = Math.min(0.99, Math.max(0.01, p)); return n - (ys[i] ? Math.log(q) : Math.log(1 - q)); }, 0) / Math.max(1, ps.length);
  const withCup = (mid: number, scale: number) => ({ ...CAREER_SEASON_GOAL, clubCupSeries: { mid, scale } }) as unknown as typeof CAREER_SEASON_GOAL;
  const chanceOf = (r: Row, cfg = CAREER_SEASON_GOAL) => seasonGoalChance(r.spec, r.lvl, r.cup, cfg, r.club);
  const drift = rows.filter((r) => Math.abs(chanceOf(r) - r.model) > 6e-4).length;
  console.log(`rows ${rows.length}, re-read differs from the recorded model on ${drift} (0 when the battery ran this code)`);

  // 1. The Cup's curve.
  const cupRows = rows.filter((r) => r.spec.kind === "clubCup");
  let best: { mid: number; scale: number; l: number } = { mid: CAREER_SEASON_GOAL.clubCupSeries.mid, scale: CAREER_SEASON_GOAL.clubCupSeries.scale, l: Infinity };
  const fixed = env.ORG_FIT_CUP ? env.ORG_FIT_CUP.split(",").map(Number) : null;
  for (let mid = -4; mid <= 1.01; mid += 0.2) for (let scale = 1.2; scale <= 5.01; scale += 0.2) {
    if (fixed && (Math.abs(mid - fixed[0]) > 1e-6 || Math.abs(scale - fixed[1]) > 1e-6)) continue;
    const cfg = withCup(mid, scale);
    const l = loss(cupRows.map((r) => chanceOf(r, cfg)), cupRows.map((r) => r.met));
    if (l < best.l) best = { mid: Math.round(mid * 10) / 10, scale: Math.round(scale * 10) / 10, l };
  }
  const cfg = fixed ? withCup(fixed[0], fixed[1]) : withCup(best.mid, best.scale);
  console.log(`clubCupSeries now ${JSON.stringify(CAREER_SEASON_GOAL.clubCupSeries)} loss ${loss(cupRows.map((r) => chanceOf(r)), cupRows.map((r) => r.met)).toFixed(4)}; best ${JSON.stringify(cfg.clubCupSeries)} loss ${best.l.toFixed(4)}`);

  // 2. The calibration on the re-read model.
  const model = rows.map((r) => chanceOf(r, cfg));
  const ridge = Number(env.ORG_FIT_RIDGE ?? 2);
  const cells = new Map<string, number[]>();
  rows.forEach((r, i) => { if (model[i] > 0) { const k = `${r.stature}|${r.diff}`; (cells.get(k) ?? cells.set(k, []).get(k)!).push(i); } });
  const table: Record<string, Record<string, { a: number; b: number; first: number }>> = {};
  // Per-goal shifts (logit), keyed kind:count:place: fitted with the cells, alternating (ORG_FIT_SHIFTS=0 turns them off).
  const shiftKey = (r: Row) => `${r.spec.kind}:${r.spec.count}:${r.spec.place ?? ""}`;
  const shifts: Record<string, number> = {};
  const shiftRidge = Number(env.ORG_FIT_SHIFT_RIDGE ?? 8);
  const useShifts = env.ORG_FIT_SHIFTS !== "0";
  for (let round = 0; round < (useShifts ? 6 : 1); round++) {
  for (const [k, idx] of [...cells].sort()) {
    const prior = [0, 1, 0];
    let w = [0, 1, 0];
    for (let it = 0; it < 60; it++) {
      const g = [0, 1, 2].map((j) => -ridge * (w[j] - prior[j]));
      const H = [[ridge, 0, 0], [0, ridge, 0], [0, 0, ridge]];
      for (const i of idx) {
        const x = [1, lg(model[i]), rows[i].first ? 1 : 0];
        const p = sig(w[0] + w[1] * x[1] + w[2] * x[2] + (shifts[shiftKey(rows[i])] ?? 0));
        for (let a = 0; a < 3; a++) { g[a] += ((rows[i].met ? 1 : 0) - p) * x[a]; for (let b = 0; b < 3; b++) H[a][b] += p * (1 - p) * x[a] * x[b]; }
      }
      const det = (m: number[][]) => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
      const D = det(H);
      const d = [0, 1, 2].map((c) => det(H.map((row, i) => row.map((v, j) => (j === c ? g[i] : v)))) / D);
      w = w.map((v, i) => v + d[i]);
      if (Math.max(...d.map(Math.abs)) < 1e-7) break;
    }
    const [st, df] = k.split("|");
    const r2 = (x: number) => Math.round(x * 100) / 100;
    (table[st] ??= {})[df] = { a: r2(w[0]), b: r2(Math.max(0.2, w[1])), first: r2(w[2]) };
    if (round === (useShifts ? 5 : 0)) console.log(`${k.padEnd(18)} n=${String(idx.length).padStart(5)} met ${(100 * idx.filter((i) => rows[i].met).length / idx.length).toFixed(0)}% -> ${JSON.stringify(table[st][df])}`);
  }
  if (!useShifts) break;
  // The shifts given the cells: a 1-D Newton per goal, ridge toward 0.
  const zOf = (i: number) => { const c = table[rows[i].stature]?.[rows[i].diff]; return c ? c.a + c.b * lg(model[i]) + (rows[i].first ? c.first : 0) : lg(model[i]); };
  const byKey = new Map<string, number[]>();
  rows.forEach((r, i) => { if (model[i] > 0) (byKey.get(shiftKey(r)) ?? byKey.set(shiftKey(r), []).get(shiftKey(r))!).push(i); });
  for (const [key, idx] of byKey) {
    let t = shifts[key] ?? 0;
    for (let it = 0; it < 30; it++) {
      let g = -shiftRidge * t;
      let h = shiftRidge;
      for (const i of idx) { const p = sig(zOf(i) + t); g += (rows[i].met ? 1 : 0) - p; h += p * (1 - p); }
      t += g / h;
      if (Math.abs(g / h) < 1e-7) break;
    }
    shifts[key] = Math.round(t * 100) / 100;
  }
  }
  console.log("CLUBCAL " + JSON.stringify(table).replace(/"([a-z]+)":/g, "$1: ").replace(/"/g, ""));
  if (useShifts) console.log("CLUBSHIFT " + JSON.stringify(Object.fromEntries(Object.entries(shifts).filter(([, v]) => Math.abs(v) >= 0.05).sort())));
  const cal = (i: number) => {
    const c = table[rows[i].stature]?.[rows[i].diff];
    return !c || !(model[i] > 0) ? model[i] : Math.min(0.99, Math.max(0.01, sig(c.a + c.b * lg(model[i]) + (rows[i].first ? c.first : 0) + (useShifts ? shifts[shiftKey(rows[i])] ?? 0 : 0))));
  };
  const bands = [[0, 0.25], [0.25, 0.45], [0.45, 0.65], [0.65, 0.8], [0.8, 1.01]];
  for (const [name, f] of [["recorded", (i: number) => rows[i].model], ["re-read", (i: number) => model[i]], ["calibrated", cal]] as const) {
    const lines = bands.map(([lo, hi]) => {
      const idx = rows.map((_, i) => i).filter((i) => model[i] > 0 && f(i) >= lo && f(i) < hi);
      if (!idx.length) return "";
      const st = idx.reduce((n, i) => n + f(i), 0) / idx.length;
      const me = idx.filter((i) => rows[i].met).length / idx.length;
      return `${(100 * st).toFixed(0)}%->${(100 * me).toFixed(0)}% (${idx.length})`;
    });
    console.log(`${name.padEnd(11)} ${lines.join("  ")}`);
  }
  const byGoal = new Map<string, { n: number; met: number; raw: number; cal: number }>();
  rows.forEach((r, i) => {
    if (!(model[i] > 0)) return;
    const k = `${r.goal}|${r.stature}`;
    const t = byGoal.get(k) ?? { n: 0, met: 0, raw: 0, cal: 0 };
    t.n++; t.met += r.met ? 1 : 0; t.raw += model[i]; t.cal += cal(i);
    byGoal.set(k, t);
  });
  for (const [k, t] of [...byGoal].sort()) if (t.n >= 10) console.log(`${k.padEnd(30)} n${String(t.n).padStart(4)} model ${(100 * t.raw / t.n).toFixed(0).padStart(3)}% stated ${(100 * t.cal / t.n).toFixed(0).padStart(3)}% met ${(100 * t.met / t.n).toFixed(0).padStart(3)}%`);
}, 600_000);
