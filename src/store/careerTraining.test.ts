/**
 * rc.34 — DEV-03 training packages (TRAINING-CONTRACT.md §3, the flow tests
 * f1–f8) plus the rules they rest on: the peak is DEV-01's whatever the
 * package (decision 2-A), the ex-pro coach's quality (5-A), no coach = the
 * base (7-A), the load repair for an rc.33 save (T8) and the "approve" hold.
 * R471: a package is a WEEK now (Monday to Friday, one session a day, repeated)
 * and one always runs; the 28-day period only feeds the report.
 * Deterministic: one seed per case, the real flow functions.
 */

import { describe, expect, it } from "vitest";
import { CAREER_CALENDAR, CAREER_COACH_MARKET, CAREER_GAME_PLAN, CAREER_PLAN, CAREER_SCRIM, CAREER_TRAINING, CAREER_WEEK } from "@/config/balance";
import { dayOfWeekOf, weekAt, weekOfDay } from "@/engine/career/calendar";
import {
  ageOf,
  developmentProfileOf,
  peakTargetOf,
  seasonYear,
  trainDay,
} from "@/engine/career/development";
import { coachWageFor } from "@/engine/career/economy";
import { coachCandidatesFor as marketCoaches, exProCoachQuality } from "@/engine/career/market";
import {
  BASE_EFFECT,
  coachAfterSeason,
  coachProfileOf,
  packageEffectFor,
  periodOfDay,
  periodsOfSeason,
  sanitizePackage,
  sessionEffectFor,
} from "@/engine/career/training";
import type { CareerEventDef, CareerSave, CoachState, ScrimLevel, SquadPlayer, TrainingPackage, TrainingSession } from "@/engine/career/types";
import { agePassAndIntake, buildWorldAtCreation, orgTeamFor } from "@/engine/career/worldSim";
import {
  advanceDayFlow,
  advanceToNextStopFlow,
  coachCandidatesFor,
  createCareerSave,
  declineUnofficial,
  finishEvent,
  fireCoachFlow,
  hireCoachFlow,
  isEventPaused,
  migrateSaveToV5,
  resolveInsertFlow,
  rolloverToNextSeason,
  signPlayerFlow,
  simEventToEnd,
  startEvent,
  userSeedRatingFor,
  type CreateCareerInput,
} from "./careerFlow";
import {
  acknowledgeTrainingReportFlow,
  coachImpactFor,
  coachPlansOf,
  recommendedPackageOf,
  recommendedPlanOf,
  setCoachPlansFlow,
  setPlayerWorkFlow,
  squadPlanFitOf,
  STANDARD_PACKAGE,
  trainingWeekOf,
  weekOutlookOf,
  weekPlannerOf,
  trainingReportOf,
  projectTrainingPackage,
  runPackageScrims,
  runTrainingSession,
  setTrainingModeFlow,
  focusPackageOf,
  setTrainingFocusFlow,
  setTrainingPackageFlow,
  trainingDayStart,
  trainingOf,
  trainingSeasonEnd,
} from "./careerTraining";
import { clockHoldOf } from "./careerDecisions";
import { walkPastForTests } from "./careerClockForTests";

const INPUT: CreateCareerInput = {
  identity: {
    orgName: "Plan Org",
    abbrev: "PLN",
    managerName: "Bot",
    country: "BR",
    region: "SAM",
    crestId: "shield",
    colors: { primary: "#f97316", secondary: "#fde68a" },
    buffType: "consistency",
  },
  difficulty: "normal",
  // No auto-entered Community Cups: the calendar of a period is known (f1's projection).
  prefs: { autoEnterUnofficials: false },
  rosterKey: "balanced",
  trainingMode: "manual",
};

const pkgOf = (week: TrainingSession[], scrimLevel: ScrimLevel | "auto" = "auto", workload: TrainingPackage["workload"] = "normal"): TrainingPackage => sanitizePackage({ week, workload, scrimLevel });
/** Growth first, no scrims. */
const DEV: TrainingPackage = pkgOf(["develop", "style", "develop", "plays", "develop"]);
/** A scrim every Tuesday. */
const TUESDAY = (level: ScrimLevel) => pkgOf(["develop", "scrim", "style", "plays", "develop"], level);
/** Scrims on Tuesday, Wednesday and Friday. */
const THREE = pkgOf(["develop", "scrim", "scrim", "style", "scrim"], "even");

function coach(id: string, quality: number, experience: number, specialty: CoachState["specialty"], source: CoachState["source"] = "generated"): CoachState {
  return { id, name: id, overall: quality, bonusType: "mechanics", bonusLevel: "+", salaryPerSplit: 500, source, experience, specialty };
}

/**
 * Today's decisions as the arc bot takes them (the weekly insert: "b"; the
 * user's event: instant sim, a two-day event pauses on Saturday), then one
 * day forward.
 */
function step(input: CareerSave): CareerSave {
  let save = input;
  if (save.pendingInsert && save.pendingInsert.day === save.clock.day) save = resolveInsertFlow(save, "b").save;
  if (save.activeEvent) {
    save = simEventToEnd(save);
    if (!isEventPaused(save) && save.activeEvent?.tournament.stage === "finished") save = finishEvent(save);
  } else if (save.pendingEventDef && save.pendingEventDef.day === save.clock.day) {
    save = simEventToEnd(startEvent(save, false));
    if (!isEventPaused(save) && save.activeEvent?.tournament.stage === "finished") save = finishEvent(save);
  }
  if (save.phase !== "running") return save;
  // rc.34 (front G): bids, offers and invites hold the clock now — answer them as rc.33 walked past.
  return advanceDayFlow(walkPastForTests(save));
}

/** Advance (playing every event, answering every insert) until the clock reaches `day` (or the season stops). */
function playTo(input: CareerSave, day: number, onDay?: (s: CareerSave) => CareerSave): CareerSave {
  let save = input;
  let stuck = 0;
  for (let guard = 0; save.clock.day < day && save.phase === "running" && guard < 1000; guard++) {
    const before = save.clock.day;
    save = step(save);
    if (save.clock.day !== before) {
      stuck = 0;
      if (onDay) save = onDay(save);
    } else if (++stuck > 4) break;
  }
  return save;
}

const sessionsOf = (s: CareerSave) => Object.fromEntries(Object.entries(trainingOf(s).plan!.players).map(([id, e]) => [id, e.sessions]));

// ---------------------------------------------------------------------------
// The rules
// ---------------------------------------------------------------------------

describe("DEV-03 rules (engine)", () => {
  it("T1 (rc.36, Miguel: back to 28 days): a 28-day grid, 8 a season, never crossing one; the split mode is 3 periods", () => {
    const grid = periodsOfSeason("grid");
    expect(CAREER_PLAN.periodDays).toBe(28);
    expect(grid).toHaveLength(8);
    expect(grid[0]).toMatchObject({ startDay: 1, endDay: 28 });
    expect(grid[7]).toMatchObject({ startDay: 197, endDay: 224 });
    for (const p of grid) expect(dayOfWeekOf(p.startDay)).toBe(1); // every period starts on a Monday
    const split = periodsOfSeason("split");
    expect(split.map((p) => [p.startDay, p.endDay])).toEqual([[1, 84], [85, 154], [155, 224]]);
    expect(periodOfDay(15).index).toBe(0);
    expect(periodOfDay(29).index).toBe(1);
  });

  it("decision 7-A / R471: no package = the base, whoever coaches; a session without a coach runs at the coachless rate", () => {
    for (const c of [null, coach("a", 60, 0, "development"), coach("b", 94, 10, "development")]) {
      expect(packageEffectFor(null, coachProfileOf(c), "p")).toBe(BASE_EFFECT);
      expect(sessionEffectFor(null, coachProfileOf(c), "p", 1)).toBe(BASE_EFFECT);
    }
    const none = sessionEffectFor(DEV, null, "p", 1);
    expect(none.sessionMult).toBeCloseTo(1 + CAREER_WEEK.developBoost * CAREER_PLAN.coach.coachless, 6);
    expect(sessionEffectFor(DEV, coachProfileOf(coach("b", 94, 10, "recovery")), "p", 1).sessionMult).toBeGreaterThan(none.sessionMult);
    // The second and third develop days of a week land less (CAREER_WEEK.repeatShare).
    const mults = [1, 3, 5].map((dow) => sessionEffectFor(DEV, null, "p", dow).sessionMult);
    expect(mults[1]).toBeLessThan(mults[0]);
    expect(mults[2]).toBeLessThan(mults[1]);
    // A player told to rest keeps the base, with no wear.
    const rest = packageEffectFor({ ...DEV, tweaks: { p: { rest: true } } }, null, "p");
    expect(rest.sessionMult).toBe(1);
    expect(rest.wearMult).toBe(0);
    // His own attribute grows on a develop day only.
    const own = { ...DEV, tweaks: { p: { focus: "clutch" as const } } };
    expect(sessionEffectFor(own, null, "p", 1).offsets).toEqual({ clutch: CAREER_WEEK.developOffsetPerWeek });
    expect(sessionEffectFor(own, null, "p", 2).offsets).toEqual({});
  });

  it("R471: what each day of the week gives — growth, the game plan, a little of both, or a rest", () => {
    const fx = (kind: TrainingSession) => sessionEffectFor(pkgOf([kind, "develop", "develop", "develop", "develop"]), null, "p", 1);
    expect(fx("style").lesson).toEqual({ game: 1, plays: 0 });
    expect(fx("plays").lesson).toEqual({ game: 0, plays: 1 });
    expect(fx("scrim").lesson).toEqual({ game: CAREER_GAME_PLAN.learn.scrimShare, plays: CAREER_GAME_PLAN.learn.scrimShare });
    for (const kind of ["develop", "study", "rest"] as const) expect(fx(kind).lesson).toEqual({ game: 0, plays: 0 });
    // Only a develop day trains faster than the base; a rest day trains least, and takes wear off.
    for (const kind of ["style", "plays", "scrim"] as const) expect(fx(kind).sessionMult * fx(kind).growthShare).toBe(1);
    expect(fx("rest").growthShare).toBeLessThan(fx("study").growthShare);
    expect(fx("rest").wearFlat).toBeLessThan(0);
    expect(fx("rest").declineMult).toBeLessThan(1);
  });

  it("decision 2-A: a package speeds the road but never moves the peak", () => {
    const base: SquadPlayer = {
      id: "rook:1:SAM:0", kind: "fictional", name: "Kid", region: "SAM", birthYear: seasonYear(1) - 17, archetype: "allround",
      overall: 76, attrOffsets: { offense: 0, defense: 0, mechanics: 0, consistency: 0, experience: 0, clutch: 0 },
      potential: 86, peakAge: 20, declineRate: "normal", role: "starter", salaryPerSplit: 1000, contractEndSeason: 9,
      trainingFocus: "auto", trainingIntensity: "normal", scoutLevel: 0, splitsTogether: 0, joinedSeason: 1,
      gainedThisSplit: 0, gainedThisSeason: 0,
    };
    const target = peakTargetOf(base.potential, developmentProfileOf(base.id, 7));
    const run = (mult: number) => {
      let p = { ...base };
      let max = p.overall;
      for (let s = 1; s <= 8; s++) {
        p = { ...p, gainedThisSeason: 0 };
        for (let w = 1; w <= CAREER_CALENDAR.weeksPerSeason; w++) for (let dow = 1; dow <= CAREER_TRAINING.trainingDaysPerWeek; dow++) {
          const d = (w - 1) * CAREER_CALENDAR.daysPerWeek + dow;
          p = trainDay(p, { seasonIndex: s, coachOverall: null, gearBonus: 0, trainingWeekBonus: false, splitGained: 0, seasonGained: p.gainedThisSeason, model: 2, day: d, careerSeed: 7, aging: true, packageMult: mult }).player;
          max = Math.max(max, p.overall);
        }
      }
      return max;
    };
    const plain = run(1);
    const boosted = run(1.5);
    expect(boosted).toBeLessThanOrEqual(target + 1e-9);
    expect(plain).toBeLessThanOrEqual(target + 1e-9);
    // Observe the full plateau on the real calendar; slower growth need not finish by age 20.
    // The package gets there sooner, without changing the observed peak.
    expect(Math.abs(boosted - plain)).toBeLessThan(0.1);
  });

  it("decision 5-A: an ex-pro coaches from his career-best card at slope 0.8, ±4, inside 64–94", () => {
    // rc.44 (R118): base 66 -> 70.
    expect(exProCoachQuality(75, 0.5)).toBe(70);
    expect(exProCoachQuality(90, 0.5)).toBe(82);
    expect(exProCoachQuality(99, 0.5)).toBe(89);
    expect(exProCoachQuality(99, 1)).toBe(93);
    expect(exProCoachQuality(60, 0)).toBe(CAREER_COACH_MARKET.exPro.range[0]);
    // The market's real coaches: experience 3, an archetype's specialty, the best card, ×1.15 the generic wage.
    const seed = 4_321;
    let world = buildWorldAtCreation(seed);
    for (let s = 1; s <= 4; s++) world = agePassAndIntake(world, s, seed, [], false).world;
    const real = [0, 1, 2, 3]
      .flatMap((w) => marketCoaches({ world, region: "SAM", seasonIndex: 4, windowIdx: w, careerSeed: seed, difficulty: "normal", nameBank: ["A"] }))
      .filter((c) => c.source === "real");
    expect(real.length).toBeGreaterThan(0);
    for (const c of real) {
      expect(c.experience).toBe(CAREER_COACH_MARKET.exPro.experience);
      expect(c.bestCard).toBeGreaterThan(0);
      expect(c.overall).toBeGreaterThanOrEqual(CAREER_COACH_MARKET.exPro.range[0]);
      expect(c.overall).toBeLessThanOrEqual(CAREER_COACH_MARKET.exPro.range[1]);
      expect(Math.abs(c.overall - (CAREER_COACH_MARKET.exPro.base + 0.8 * (c.bestCard! - 75)))).toBeLessThanOrEqual(CAREER_COACH_MARKET.exPro.jitter + 0.5);
      expect(c.salaryPerSplit).toBe(coachWageFor({ quality: c.overall, experience: 3, exPro: true }, 4, "normal"));
      expect(c.salaryPerSplit).toBeGreaterThanOrEqual(coachWageFor({ quality: c.overall, experience: 3, exPro: false }, 4, "normal"));
    }
  });

  it("T4: coaches grow with a season coached — +experience, quality up to the ceiling, more when the specialty ran", () => {
    const c = coach("g", 80, 2, "development");
    const plain = coachAfterSeason(c, false);
    const matched = coachAfterSeason(c, true);
    expect(plain.experience).toBe(3);
    expect(plain.overall).toBeCloseTo(80 + CAREER_COACH_MARKET.growth.qualityPerSeason, 6);
    expect(matched.overall).toBeCloseTo(80 + CAREER_COACH_MARKET.growth.qualityPerSeasonMatched, 6);
    let capped: CoachState = { ...c, ceiling: 81 };
    for (let i = 0; i < 5; i++) capped = coachAfterSeason(capped, true);
    expect(capped.overall).toBe(81);
  });
});

// ---------------------------------------------------------------------------
// The flow (TRAINING-CONTRACT §3)
// ---------------------------------------------------------------------------

describe("DEV-03 flow (TRAINING-CONTRACT §3)", { timeout: 120_000 }, () => {
  it("f1 (R471): a new career trains the standard week from day one, better under a coach; the projection equals what runs", () => {
    const start = createCareerSave(INPUT, 61_001);
    expect(trainingOf(start).plan).toMatchObject({ periodIndex: 0, author: "base", package: STANDARD_PACKAGE });
    const coached = { ...structuredClone(start), coach: coach("c", 88, 6, "development") };
    coached.training = { ...coached.training!, coachPlans: false }; // the same week, his hand on it
    const a = playTo(start, 13);
    const b = playTo(coached, 13);
    const sum = (s: CareerSave) => Object.values(sessionsOf(s)).reduce((n, x) => n + x, 0);
    expect(sum(b)).toBeGreaterThan(sum(a));
    // The projection of the manager's own week is what runs.
    const withPkg = setTrainingPackageFlow(start, DEV).save;
    const card = projectTrainingPackage(withPkg, trainingOf(withPkg).plan!.package, { unsupervised: false });
    expect(card.endDay).toBe(28);
    const s1 = sessionsOf(withPkg);
    const end = playTo(withPkg, 27); // the period's last weekday session ran on Friday 26
    const ran = sessionsOf(end);
    for (const p of card.players) {
      expect(Math.abs(ran[p.id] - s1[p.id] - p.sessions), p.name).toBeLessThanOrEqual(0.011);
    }
    // ... and so is the week the screen reads ahead (growth and proficiency).
    const monday = playTo(withPkg, 7);
    const outlook = weekOutlookOf(monday)!;
    const next = playTo(monday, 14);
    const after = squadPlanFitOf(next);
    expect(outlook.after.game).toBeCloseTo(after.game, 2);
    expect(outlook.after.plays).toBeCloseTo(after.plays, 2);
    // Three develop days a week grow the squad more than the standard two.
    expect(sum(end)).toBeGreaterThan(sum(playTo(start, 27)));
  });

  it("f2: three coach profiles — none < a good generic < an ex-pro, as the hire card claims, in the projection and the summary", () => {
    const start = createCareerSave(INPUT, 61_002);
    const profiles: (CoachState | null)[] = [null, coach("gen", 76, 2, "preparation"), coach("expro", 85, 3, "development", "real")];
    const claims = profiles.map((c) => (c ? coachImpactFor(start, c).perStarter : coachImpactFor(start, coach("x", 60, 0, "recovery")).perStarter));
    const runs = profiles.map((c) => {
      const s = setTrainingPackageFlow({ ...structuredClone(start), coach: c }, DEV).save;
      const proj = projectTrainingPackage(s, DEV, { unsupervised: false });
      const end = playTo(s, 29); // period 2's first day: period 1's summary is filed
      return { proj, summary: trainingOf(end).history[0] };
    });
    // The hire card's ordering (a 60-quality stand-in for "none" — the card always compares two coaches).
    expect(claims[1]).toBeLessThan(claims[2]);
    for (let i = 1; i < runs.length; i++) {
      expect(runs[i].proj.startersAvg).toBeGreaterThan(runs[i - 1].proj.startersAvg);
      const shareA = runs[i - 1].summary.players.reduce((n, p) => n + p.coachShare, 0);
      const shareB = runs[i].summary.players.reduce((n, p) => n + p.coachShare, 0);
      expect(shareB).toBeGreaterThan(shareA);
    }
    expect(runs[0].summary.players.every((p) => p.coachShare === 0)).toBe(true);
  });

  it("f3: three scrim levels — XP easy < even < hard, wear easy < even < hard, chemistry highest on even; practice only, inside the cap", () => {
    const start = createCareerSave(INPUT, 61_003);
    const out = (["easy", "even", "hard"] as const).map((level) => {
      // A heavy week: wear never reads under zero, so an easy scrim only shows against a load.
      const s0 = setTrainingPackageFlow(start, { ...TUESDAY(level), workload: "heavy" }).save;
      const chem0 = s0.squad.map((p) => p.splitsTogether);
      const s = playTo(s0, 14); // the preseason: no event, two Tuesday scrims
      const plan = trainingOf(s).plan!;
      const starters = s.squad.filter((p) => s.starterIds.includes(p.id));
      return {
        s,
        s0,
        xp: starters.reduce((n, p) => n + plan.players[p.id].scrims, 0),
        wear: starters.reduce((n, p) => n + plan.players[p.id].wear, 0),
        chem: starters.reduce((n, p) => n + p.splitsTogether - chem0[s.squad.indexOf(p)], 0),
        capOk: starters.every((p) => plan.players[p.id].scrims <= (plan.scrimCap[p.id] ?? 0) + 1e-6),
        scrims: s.scrimLog.filter((e) => e.level === level).length,
      };
    });
    const [easy, even, hard] = out;
    expect(easy.scrims).toBe(2);
    expect(easy.xp).toBeLessThan(even.xp);
    expect(even.xp).toBeLessThan(hard.xp);
    expect(easy.wear).toBeLessThan(even.wear);
    expect(even.wear).toBeLessThan(hard.wear);
    expect(even.chem).toBeGreaterThan(easy.chem);
    expect(even.chem).toBeGreaterThan(hard.chem);
    for (const o of out) {
      expect(o.capOk).toBe(true);
      // Practice only: no points, prize, reputation, series or achievement flags from scrims.
      expect(o.s.reputation).toBe(o.s0.reputation);
      expect(o.s.competition.seasonPoints).toEqual(o.s0.competition.seasonPoints);
      expect(o.s.stats).toEqual(o.s0.stats);
      expect(o.s.finances.ledger.some((l) => l.kind === "prize")).toBe(false);
      // (the weekly insert rolls its own bookkeeping flags; nothing else is set by a scrim)
      const noInserts = (f: Record<string, boolean>) => Object.keys(f).filter((k) => !k.startsWith("insertRolled:"));
      expect(noInserts(o.s.flags)).toEqual(noInserts(o.s0.flags));
    }
  });

  it("T3: a level always means its gap — an org inside the band, else a local side built at the band's centre", () => {
    for (const region of ["EU", "SAM"] as const) {
      for (const level of ["easy", "even", "hard"] as const) {
        const start = createCareerSave({ ...INPUT, identity: { ...INPUT.identity, region } }, 61_020);
        const s = playTo(setTrainingPackageFlow(start, TUESDAY(level)).save, 3);
        const entry = s.scrimLog.find((e) => e.level === level && e.day === 2)!;
        expect(entry, `${region} ${level}`).toBeDefined();
        const userRating = userSeedRatingFor({ ...s, finances: { ...s.finances, bootcampSharp: 0 } });
        const [lo, hi] = CAREER_SCRIM.levels[level].gap;
        // Each org read live (its roster today, the AI shift out), as the pick reads it.
        const live = (ref: string) => {
          const team = orgTeamFor(ref, { world: s.world, seasonIndex: 0, careerSeed: s.careerSeed, difficulty: s.difficulty });
          return team.rating.total - team.rating.difficultyShift;
        };
        const inBand = Object.values(s.world.orgs).some((o) => o.region === region && live(o.ref) - userRating >= lo && live(o.ref) - userRating <= hi);
        if (!inBand) expect(entry.oppRef.startsWith("local:"), `${region} ${level}`).toBe(true);
        else expect(s.world.orgs[entry.oppRef], `${region} ${level}`).toBeDefined();
      }
    }
  });

  it("f4 (R471): a coach plans every week — no prompt, one report a period, the Majors' weeks sharper, a signing joins with a line", () => {
    let save = createCareerSave({ ...INPUT, trainingMode: "auto" }, 61_004);
    save = { ...save, coach: coach("del", 82, 4, "development"), reputation: 40 };
    save.finances = { ...save.finances, balance: 2_000_000 };
    let signed = false;
    const weeks = new Set<string>();
    save = playTo(save, 141, (s) => {
      expect(clockHoldOf(s)?.kind).not.toBe("training");
      if (dayOfWeekOf(s.clock.day) === 1 && s.clock.day > 7) {
        expect(trainingOf(s).plan, `day ${s.clock.day}`).toMatchObject({ author: "coach" });
        weeks.add(trainingOf(s).plan!.package!.week!.join(","));
      }
      // A window signing mid-period (W11, period 3): a free agent into the squad.
      if (!signed && weekOfDay(s.clock.day) === 11 && dayOfWeekOf(s.clock.day) === 2) {
        const fa = s.world.freeAgentIds.find((id) => id.startsWith("fic:"));
        if (fa) {
          const res = signPlayerFlow(s, fa, { lengthSeasons: 1, releaseId: s.squad.length >= 4 ? s.squad.find((p) => !s.starterIds.includes(p.id))?.id : undefined });
          if (!res.error) {
            signed = true;
            return res.save;
          }
        }
      }
      return s;
    });
    const t = trainingOf(save);
    expect(t.history.length).toBe(5); // 28-day periods 1–5 filed by day 141 (period 6 runs)
    expect(new Set(t.history.map((h) => `${h.seasonIndex}:${h.periodIndex}`)).size).toBe(t.history.length);
    expect(t.history.filter((h) => h.periodIndex > 0).every((h) => h.author === "coach")).toBe(true);
    // The week follows the squad: it is not the same one all season.
    expect(weeks.size).toBeGreaterThan(1);
    // The Majors' periods (W9–12, W17–20) say why he sharpened them.
    const bigWeek = (h: { startDay: number; endDay: number }) =>
      [0, 7, 14, 21].map((o) => h.startDay + o).some((d) => d <= h.endDay && ["major", "worlds"].includes(weekAt(weekOfDay(d)).kind));
    const sharpened = t.history.filter((h) => h.notes.some((n) => n.key === "coachEvent"));
    expect(sharpened.length).toBeGreaterThan(0);
    expect(sharpened.some(bigWeek)).toBe(true);
    // Everybody knows the club's game plan better than when it opened.
    const first = t.history.find((h) => h.periodIndex === 0)!;
    expect(first.fitEnd!.game).toBeGreaterThan(first.fitStart!.game);
    expect(signed).toBe(true);
    expect(t.history.some((h) => h.notes.some((n) => n.key === "joined"))).toBe(true);
  });

  it("f5: a coach change mid-period — the period runs on, each day uses the coach present, the summary splits by days; fired = the coachless rate", () => {
    let save = setTrainingPackageFlow({ ...createCareerSave(INPUT, 61_005), coach: coach("first", 80, 3, "development"), reputation: 50 }, DEV).save;
    save = playTo(save, 9);
    const hire = coachCandidatesFor(save).find((c) => c.id !== save.coach?.id)!;
    save = hireCoachFlow(save, hire).save;
    expect(save.coach?.id).toBe(hire.id);
    save = playTo(save, 11);
    save = fireCoachFlow(save).save;
    expect(trainingOf(save).plan!.package).toEqual(DEV); // the manager's week runs on
    save = playTo(save, 29); // rc.36: the 28-day cycle is filed on day 29
    const summary = trainingOf(save).history[0];
    expect(summary.coaches.map((c) => c.name)).toEqual(["first", hire.name]);
    const [first, second] = summary.coaches;
    // Each session day counts for the coach present: the first runs days 2–5, 8 and 9
    // (hired away after Tuesday 9's session), the second 10 and 11 (fired after its session).
    expect(first.days).toBe(6);
    expect(second.days).toBe(2);
    expect(summary.coaches.reduce((n, c) => n + c.days, 0)).toBe(8);
    expect(first.share).toBeGreaterThan(0);
    expect(second.share).toBeGreaterThan(0);
    expect(summary.notes.map((n) => n.key)).toEqual(expect.arrayContaining(["coachHired", "coachFired"]));
  });

  it("f6: refresh and fast advance — Skip, +1 day and a reload reach the same save; no session, scrim or summary twice", () => {
    const start = setTrainingPackageFlow(createCareerSave(INPUT, 61_006), THREE).save;
    const skipped = advanceToNextStopFlow(start);
    let stepped = start;
    for (let g = 0; g < 60 && stepped.clock.day < skipped.clock.day; g++) stepped = advanceDayFlow(stepped);
    expect(stepped).toEqual(skipped);
    // A reload mid-period (the persisted JSON through the load chain) changes nothing.
    const reloaded = migrateSaveToV5(JSON.parse(JSON.stringify(stepped)))!;
    expect(reloaded.training).toEqual(stepped.training);
    expect(playTo(reloaded, 40)).toEqual(playTo(stepped, 40));
    // The same day twice: nothing runs again.
    const day = playTo(start, 9); // a Tuesday: a session and a scrim ran
    const again = structuredClone(day);
    trainingDayStart(again);
    runTrainingSession(again);
    runPackageScrims(again);
    expect(again).toEqual(day);
    // A summary is filed once (the rollover's filing twice).
    const filed = structuredClone(playTo(start, 40));
    trainingSeasonEnd(filed);
    const n = trainingOf(filed).history.length;
    trainingSeasonEnd(filed);
    expect(trainingOf(filed).history.length).toBe(n);
  });

  it("f7: events in the period — sessions Mon–Fri only, half load on an event week, no scrim on a matchday", () => {
    const start = setTrainingPackageFlow(createCareerSave(INPUT, 61_007), THREE).save;
    const days: { day: number; gain: number; prep: boolean }[] = [];
    let prev = start;
    const end = playTo(start, 56, (s) => {
      const plan = trainingOf(s).plan;
      const before = trainingOf(prev).plan;
      if (plan && before && plan.periodIndex === before.periodIndex && plan.lastSessionDay === s.clock.day) {
        const id = s.starterIds[0];
        days.push({ day: s.clock.day, gain: plan.players[id].sessions - before.players[id].sessions, prep: s.pendingEventDef !== null });
      }
      prev = s;
      return s;
    });
    for (const d of days) expect(dayOfWeekOf(d.day)).toBeLessThanOrEqual(CAREER_TRAINING.trainingDaysPerWeek);
    // An event week trains at matchPrepShare of an open training week (×1.25): ≈ 0.5 / 1.25.
    const prep = days.filter((d) => d.prep && d.gain > 0).map((d) => d.gain);
    const open = days.filter((d) => !d.prep && weekOfDay(d.day) % 2 === 1 && d.gain > 0).map((d) => d.gain);
    const ratio = prep.reduce((a, b) => a + b, 0) / prep.length / (open.reduce((a, b) => a + b, 0) / open.length);
    expect(ratio).toBeGreaterThan(0.3);
    expect(ratio).toBeLessThan(0.5);
    // The week's scrims run on their own weekdays (the matchdays are the weekend)…
    const pkg = end.scrimLog.filter((e) => e.level);
    expect(pkg.length).toBeGreaterThan(0);
    for (const e of pkg) expect([2, 3, 5]).toContain(dayOfWeekOf(e.day));
    // …and never on a day the user plays: a Tuesday that is his matchday runs no scrim.
    const tuesday = playTo(start, 9);
    const matchday = structuredClone(tuesday);
    trainingOf(matchday).plan!.lastScrimDay = 8;
    matchday.pendingEventDef = { ...(tuesday.pendingEventDef ?? { id: "x", seasonIndex: 0, week: 2, tier: "t3", name: "Cup", format: "single" as const }), day: 9 } as typeof matchday.pendingEventDef;
    const logBefore = matchday.scrimLog.length;
    runPackageScrims(matchday);
    expect(matchday.scrimLog.length).toBe(logBefore);
  });

  it("f8: a young reserve keeps base + package growth without series XP; a starter earns series XP", () => {
    let start = createCareerSave(INPUT, 61_008);
    if (start.squad.length < 4) {
      // A young free agent joins as the reserve (the starting three are full).
      start = { ...start, finances: { ...start.finances, balance: 2_000_000 }, reputation: 60 };
      const kid = start.world.freeAgentIds.find((id) => id.startsWith("fic:"))!;
      const res = signPlayerFlow(start, kid, { lengthSeasons: 1 });
      expect(res.error).toBeUndefined();
      start = res.save;
    }
    start = setTrainingPackageFlow(start, DEV).save;
    const reserve = start.squad.find((p) => !start.starterIds.includes(p.id));
    expect(reserve).toBeDefined();
    const end = playTo(start, 29);
    const summary = trainingOf(end).history[0];
    const r = summary.players.find((p) => p.id === reserve!.id)!;
    const starter = summary.players.find((p) => end.starterIds.includes(p.id) && p.series > 0)!;
    expect(r.series).toBe(0);
    expect(r.seriesGain).toBe(0);
    expect(r.sessions).toBeGreaterThan(0);
    expect(packageEffectFor(DEV, null, reserve!.id).sessionMult).toBeGreaterThan(1);
    expect(starter.seriesGain).toBeGreaterThan(0);
    expect(ageOf(reserve!.birthYear, 0)).toBeGreaterThan(0);
  });
});

// ---------------------------------------------------------------------------
// Delegation by preset, the hold, the repair
// ---------------------------------------------------------------------------

describe("DEV-03 delegation, the hold and the load repair", { timeout: 120_000 }, () => {
  it("R471: a week always runs — Easy's staff plans it, Normal suggests one, Hard leaves it to you; nothing holds the clock", () => {
    const easy = createCareerSave({ ...INPUT, difficulty: "easy", trainingMode: undefined }, 1);
    const normal = createCareerSave({ ...INPUT, difficulty: "normal", trainingMode: undefined }, 1);
    const hard = createCareerSave({ ...INPUT, difficulty: "hard", trainingMode: undefined }, 1);
    expect([easy, normal, hard].map((s) => trainingOf(s).mode)).toEqual(["auto", "recommend", "manual"]);
    expect([easy, normal, hard].map(weekPlannerOf)).toEqual(["auto", "manager", "manager"]);
    for (const s of [easy, normal, hard]) {
      expect(s.coach).toBeNull();
      expect(trainingOf(s).plan!.package!.week).toHaveLength(5);
      expect(clockHoldOf(s)).toBeNull();
    }
    for (const s of [normal, hard]) expect(trainingOf(s).plan!.package).toEqual(STANDARD_PACKAGE);
    expect(recommendedPlanOf(easy)).toEqual(recommendedPackageOf(easy).package);
    expect(recommendedPlanOf(normal)).toEqual(recommendedPackageOf(normal).package);
    expect(recommendedPlanOf(hard)).toBeNull();
    const later = playTo(normal, 20);
    expect(later.squad.some((p, i) => p.overall > normal.squad[i].overall)).toBe(true);
  });

  it("R471: a hired coach plans the weeks; the manager's own week takes over at once and repeats; handed back, the coach plans again", () => {
    let save = createCareerSave({ ...INPUT, trainingMode: undefined }, 61_010);
    save = { ...save, coach: coach("run", 80, 2, "development") };
    expect(weekPlannerOf(save)).toBe("coach");
    expect(coachPlansOf(save)).toBe(CAREER_PLAN.coachPlansByDefault);
    save = playTo(save, 10);
    expect(trainingOf(save).plan).toMatchObject({ author: "coach" });
    // A new week, from tomorrow on (today's session has run): the coach stops planning.
    const own = pkgOf(["plays", "develop", "develop", "scrim", "rest"], "hard", "heavy");
    const before = structuredClone(save.squad);
    save = setTrainingPackageFlow(save, own).save;
    expect(save.squad).toEqual(before);
    expect(trainingOf(save).plan).toMatchObject({ author: "user", package: own, packageFromDay: 11 });
    expect(weekPlannerOf(save)).toBe("manager");
    // It repeats, over the period's end too.
    save = playTo(save, 57);
    expect(trainingOf(save).plan).toMatchObject({ periodIndex: 2, author: "user", package: own });
    // Handed back: he plans what is left of this week, and taken back again the week that runs is the manager's.
    save = setCoachPlansFlow(save, true).save;
    expect(trainingOf(save).plan).toMatchObject({ author: "coach" });
    const his = trainingOf(save).plan!.package!;
    save = setCoachPlansFlow(save, false).save;
    expect(trainingOf(save)).toMatchObject({ userPackage: { week: his.week }, plan: { author: "user" } });
    // Fired: nobody plans, the week runs on.
    const fired = fireCoachFlow(setCoachPlansFlow(save, true).save).save;
    expect(weekPlannerOf(fired)).toBe("manager");
    expect(trainingOf(fired).plan!.package!.week).toEqual(his.week);
    expect(setTrainingModeFlow(save, "coach" as never).error).toBe("invalid");
  });

  it("R472: a focus is set once: the coach plans every week inside it, without him its own week repeats, and it takes the manager's week back", () => {
    let save = createCareerSave({ ...INPUT, trainingMode: undefined }, 61_010);
    expect(trainingWeekOf(save).focus).toBe("balanced");
    save = setTrainingFocusFlow(playTo(save, 3), "growth").save;
    expect(trainingWeekOf(save)).toMatchObject({ focus: "growth", planner: "manager", package: { week: focusPackageOf(save, "growth").week } });
    const week = trainingOf(save).plan!.package!.week;
    save = playTo(save, 60);
    expect(trainingOf(save).plan!.package!.week).toEqual(week);
    // A coach comes in: the same focus, his weeks.
    save = setTrainingFocusFlow({ ...save, coach: coach("run", 80, 2, "development") }, "plan").save;
    expect(trainingWeekOf(save)).toMatchObject({ focus: "plan", planner: "coach" });
    save = playTo(save, 75);
    expect(trainingOf(save).plan).toMatchObject({ author: "coach", package: { week: focusPackageOf(save, "plan").week } });
    // A week of the manager's own stands alone, until a focus takes over again.
    save = setTrainingPackageFlow(save, DEV).save;
    expect(trainingWeekOf(save).focus).toBeNull();
    save = setTrainingFocusFlow(save, "balanced").save;
    expect(trainingWeekOf(save)).toMatchObject({ focus: "balanced", planner: "coach" });
    expect(trainingOf(save)).toMatchObject({ userPackage: null });
    expect(trainingOf(save).focus).toBeUndefined();
  });

  it("R471: a player's own attribute stays whoever plans the week, and goes back to the staff's pick", () => {
    let save = createCareerSave({ ...INPUT, trainingMode: undefined }, 61_021);
    save = { ...save, coach: coach("run", 80, 2, "development") };
    const id = save.starterIds[0];
    save = setPlayerWorkFlow(save, id, { focus: "clutch" }).save;
    const from = save.squad.find((p) => p.id === id)!.attrOffsets.clutch;
    save = playTo(save, 30);
    expect(trainingOf(save).plan!.package!.tweaks).toEqual({ [id]: { focus: "clutch" } });
    expect(save.squad.find((p) => p.id === id)!.attrOffsets.clutch).toBeGreaterThan(from);
    save = setTrainingPackageFlow(save, DEV).save;
    expect(trainingOf(save).plan!.package!.tweaks).toEqual({ [id]: { focus: "clutch" } });
    save = setPlayerWorkFlow(save, id, null).save;
    expect(trainingOf(save).plan!.package!.tweaks).toBeUndefined();
    expect(setPlayerWorkFlow(save, "nobody", { focus: "clutch" }).error).toBe("invalid");
  });

  it("R471: the week's board — five days, what has run, and a day already trained never runs twice", () => {
    let save = setTrainingPackageFlow(createCareerSave(INPUT, 61_022), DEV).save;
    save = playTo(save, 10); // a Wednesday
    const view = trainingWeekOf(save);
    expect(view.days.map((d) => d.session)).toEqual(DEV.week);
    expect(view.days.map((d) => d.when)).toEqual(["past", "past", "today", "ahead", "ahead"]);
    expect(view.days.map((d) => d.ran)).toEqual([true, true, true, false, false]);
    // Changing today's session after it ran moves nothing today; what ran stays on the board.
    const changed = setTrainingPackageFlow(save, pkgOf(["rest", "rest", "rest", "rest", "rest"])).save;
    expect(changed.squad).toEqual(save.squad);
    expect(trainingOf(changed).weekLog).toEqual(trainingOf(save).weekLog);
  });

  it("rc.35: an rc.34 save migrates — 'coach' / 'approve' become the preset's meaning, a waiting proposal is dropped, idempotent", () => {
    let save = createCareerSave({ ...INPUT, difficulty: "easy", trainingMode: undefined }, 61_023);
    save = { ...save, coach: coach("old", 80, 2, "development") };
    const old = structuredClone(save) as CareerSave;
    const t = old.training as unknown as Record<string, unknown>;
    t.mode = "approve";
    t.delegatedFrom = "manual";
    delete t.reportSeen;
    old.training!.plan!.author = "base";
    old.training!.plan!.package = null;
    old.training!.proposal = { seasonIndex: 0, periodIndex: 0, day: old.clock.day, package: DEV, coachId: "old", reasonKey: "default" };
    const loaded = migrateSaveToV5(JSON.parse(JSON.stringify(old)))!;
    expect(trainingOf(loaded)).toMatchObject({ mode: "auto", proposal: null, reportSeen: "" });
    expect(trainingOf(loaded).delegatedFrom).toBeUndefined();
    // R471: the standard week runs at once, and the coach in post plans the next one.
    expect(trainingOf(loaded).plan).toMatchObject({ author: "base", package: { week: STANDARD_PACKAGE.week } });
    expect(migrateSaveToV5(JSON.parse(JSON.stringify(loaded)))).toEqual(loaded);
    expect(trainingOf(playTo(loaded, 9)).plan!.author).toBe("coach");
  });

  it("R471: a 28-day package saved mid-cycle becomes its week; what it had held back still lands at its end", () => {
    const save = playTo(createCareerSave({ ...INPUT, trainingMode: undefined }, 61_024), 12);
    const old = structuredClone(save) as CareerSave;
    delete old.training!.tweaks;
    const id = old.starterIds[0];
    old.training!.plan!.author = "user";
    old.training!.plan!.package = { objective: "preparation", focus: "clutch-sets", workload: "heavy", scrimsPerWeek: 2, scrimLevel: "hard", tweaks: { [id]: { focus: "clutch" } } } as TrainingPackage;
    old.training!.plan!.players[id].held = 0.2;
    const loaded = migrateSaveToV5(JSON.parse(JSON.stringify(old)))!;
    const plan = trainingOf(loaded).plan!;
    expect(plan.package).toMatchObject({ week: CAREER_WEEK.fromObjective.preparation, workload: "heavy", scrimLevel: "hard", scrimsPerWeek: 2, tweaks: { [id]: { focus: "clutch" } } });
    expect(trainingOf(loaded).tweaks).toEqual({ [id]: { focus: "clutch" } });
    expect(loaded.squad.map((p) => p.overall)).toEqual(old.squad.map((p) => p.overall));
    expect(migrateSaveToV5(JSON.parse(JSON.stringify(loaded)))).toEqual(loaded);
    const row = trainingOf(playTo(loaded, 29)).history[0].players.find((p) => p.id === id)!;
    expect(row.completion).toBeGreaterThan(0);
  });

  it("rc.35 bug (Miguel): a finished cycle's results modal shows once, survives a reload, never repeats", () => {
    let save = setTrainingPackageFlow(createCareerSave(INPUT, 61_031), DEV).save;
    expect(trainingReportOf(save)).toBeNull();
    save = playTo(save, 29);
    const report = trainingReportOf(save);
    expect(report).toMatchObject({ seasonIndex: 0, periodIndex: 0 });
    expect(report!.players.length).toBeGreaterThan(0);
    // A reload before it is seen: still there.
    const reloaded = migrateSaveToV5(JSON.parse(JSON.stringify(save)))!;
    expect(trainingReportOf(reloaded)).toMatchObject({ periodIndex: 0 });
    const seen = acknowledgeTrainingReportFlow(reloaded).save;
    expect(trainingReportOf(seen)).toBeNull();
    expect(trainingReportOf(migrateSaveToV5(JSON.parse(JSON.stringify(seen)))!)).toBeNull();
    expect(acknowledgeTrainingReportFlow(seen).save).toBe(seen);
    // R471: a week always runs, so every period files its own report, once.
    const later = playTo(seen, 57);
    expect(trainingReportOf(later)).toMatchObject({ periodIndex: 1 });
    // An older save with reports but no seen key: nothing old pops after the update.
    const legacy = structuredClone(later);
    delete legacy.training!.reportSeen;
    expect(trainingReportOf(migrateSaveToV5(JSON.parse(JSON.stringify(legacy)))!)).toBeNull();
  });

  it("T8: an rc.33 save loads on the base — its mode from the preset, its focus as a tweak, nothing twice, no jump", () => {
    let save = createCareerSave({ ...INPUT, trainingMode: undefined }, 61_011);
    save = playTo(save, 10);
    const old = structuredClone(save) as CareerSave & { training?: unknown };
    delete old.training;
    old.prefs = { ...old.prefs, autoTrain: true };
    old.squad[0].trainingFocus = "mechanics";
    old.squad[1].trainingIntensity = "heavy";
    const loaded = migrateSaveToV5(JSON.parse(JSON.stringify(old)))!;
    const t = trainingOf(loaded);
    expect(t.mode).toBe("recommend");
    expect(t.plan).toMatchObject({ periodIndex: 0, package: { week: STANDARD_PACKAGE.week }, author: "base", lastSessionDay: 10 });
    expect(t.tweaks).toEqual({ [old.squad[0].id]: { focus: "mechanics" }, [old.squad[1].id]: { workload: "heavy" } });
    expect(loaded.squad.map((p) => p.overall)).toEqual(old.squad.map((p) => p.overall));
    // Idempotent: a second load changes nothing.
    expect(migrateSaveToV5(JSON.parse(JSON.stringify(loaded)))).toEqual(loaded);
    // It keeps training (the base) on the next day.
    const next = advanceDayFlow(loaded);
    expect(next.clock.day).toBe(11);
    expect(Object.values(trainingOf(next).plan!.players).some((e) => e.sessions > 0)).toBe(true);
  });

  it("rc.34 review: passing a cup (a fresh invite or an accepted one) runs no hidden training day outside the plan", () => {
    const save = createCareerSave(INPUT, 61_030);
    const day = save.clock.day + 5;
    const cup = { id: `0:${weekOfDay(day)}:unofficial`, seasonIndex: 0, week: weekOfDay(day), day, split: 1, format: "single", tier: "t3", name: "Test Cup" } as CareerEventDef;
    const grown = (s: CareerSave) => s.squad.map((p) => ({ overall: p.overall, attrs: p.attrOffsets, split: p.gainedThisSplit, season: p.gainedThisSeason }));
    for (const offered of [
      { ...structuredClone(save), unofficialOffer: cup },
      { ...structuredClone(save), unofficialOffer: cup, pendingEventDef: cup },
    ]) {
      const passed = declineUnofficial(offered);
      expect(passed.unofficialOffer).toBeNull();
      expect(passed.pendingEventDef).toBeNull();
      expect(grown(passed)).toEqual(grown(offered));
      expect(trainingOf(passed).plan).toEqual(trainingOf(offered).plan);
    }
  });

  it("T4: the coach in post grows once at the season's filing (a second call changes nothing) — rc.34 review: only after days of work", () => {
    // Hired and straight to the filing (in the season review, or on the last day): no coach days, no growth.
    const idle = { ...createCareerSave(INPUT, 61_013), coach: coach("idle", 80, 2, "development") };
    trainingSeasonEnd(idle);
    expect(idle.coach).toMatchObject({ overall: 80, experience: 2 });
    // A coach who ran this season's sessions grows.
    const filed = playTo({ ...createCareerSave(INPUT, 61_013), coach: coach("grow", 80, 2, "recovery") }, 8);
    expect(trainingOf(filed).plan!.coaches.find((c) => c.name === "grow")!.days).toBeGreaterThan(0);
    trainingSeasonEnd(filed);
    expect(filed.coach!.experience).toBe(3);
    expect(filed.coach!.overall).toBeCloseTo(80 + CAREER_COACH_MARKET.growth.qualityPerSeason, 6);
    trainingSeasonEnd(filed);
    expect(filed.coach!.experience).toBe(3);
    expect(filed.coach!.overall).toBeCloseTo(80 + CAREER_COACH_MARKET.growth.qualityPerSeason, 6);
  });

  it("the rollover files the last period (8 a season); the manager's week runs on into the next season", () => {
    let save = setTrainingPackageFlow(createCareerSave(INPUT, 61_012), DEV).save;
    save = playTo(save, 224);
    let guard = 0;
    while (save.phase === "running" && guard++ < 20) save = step(save);
    expect(save.phase).toBe("seasonReview");
    const t = trainingOf(rolloverToNextSeason(save));
    const season0 = t.history.filter((h) => h.seasonIndex === 0);
    expect(season0).toHaveLength(8);
    expect(season0.every((h) => h.package !== null && h.author === "user")).toBe(true);
    expect(t.plan).toMatchObject({ seasonIndex: 1, periodIndex: 0, package: DEV, author: "user" });
  });
});
