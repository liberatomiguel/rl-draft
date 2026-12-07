/**
 * rc.4 F5 (R415–R418): morale that success lifts and the manager can move.
 * Community: "when you start the season as the best team, it's nearly
 * impossible to keep the players happier than just settled"; Miguel: "muito
 * difícil de melhorar o humor dos jogadores".
 */
import { afterEach, describe, expect, it } from "vitest";
import { CAREER_LOCKER as L, FEATURES } from "@/config/balance";
import {
  answerLockerTalk,
  emptyLockerRoom,
  lockerMatchBonusOf,
  lockerStep,
  moraleOf,
  nudgeMorale,
  openTalksOf,
  regionFavouriteOf,
  type LockerRoomState,
  type LockerStepInput,
  type LockerSquadMember,
} from "./lockerRoom";
import type { Placement } from "../types";

const SQUAD: LockerSquadMember[] = [
  { id: "a", overall: 90 },
  { id: "b", overall: 89 },
  { id: "c", overall: 88 },
];
const LINEUP = ["a", "b", "c"];
const SEED = 4100;
let day = 10;
const clock = () => ({ seasonIndex: 0, day });
const step = (st: LockerRoomState, facts: Partial<LockerStepInput>) => lockerStep(st, { clock: clock(), careerSeed: SEED, squad: SQUAD, ...facts }).state;
const event = (placement: Placement, favourite: boolean, series: { won: boolean; p: number }[] = []) => ({
  eventId: `ev${day}`,
  key: `0:ev${day}`,
  tier: "regional",
  placement,
  lineup: LINEUP,
  favourite,
  series,
});

/** `weeks` Mondays, an event every `every` weeks (a title for `title`, else a top 4), the favourite or not. */
function season(weeks: number, opts: { favourite: boolean; every: number; title: boolean; winP?: number }): { st: LockerRoomState; mondays: number[] } {
  let st = emptyLockerRoom();
  const mondays: number[] = [];
  for (let w = 1; w <= weeks; w++) {
    day += 7;
    const events = w % opts.every === 0 ? [event(opts.title ? "champion" : "top4", opts.favourite, [{ won: true, p: opts.winP ?? 0.8 }, { won: true, p: opts.winP ?? 0.8 }])] : [];
    st = step(st, { weeks: 1, events });
    mondays.push(moraleOf(st, "a"));
  }
  return { st, mondays };
}

afterEach(() => {
  (FEATURES as Record<string, unknown>).lockerRoom = false;
  day = 10;
});

describe("success lifts every squad (R415–R416)", () => {
  it("a favourite that keeps winning titles sits content, not just settled", () => {
    const { st, mondays } = season(24, { favourite: true, every: 3, title: true });
    expect(st.success).toBeGreaterThan(0);
    const late = mondays.slice(8);
    expect(late.filter((m) => m >= 60).length / late.length).toBeGreaterThan(0.7);
  });

  it("the favourite's titles count less than an underdog's, but never nothing", () => {
    const fav = step(emptyLockerRoom(), { events: [event("champion", true)] });
    const dog = step(emptyLockerRoom(), { events: [event("champion", false)] });
    expect(fav.success).toBeCloseTo((L.success.titleUnits.regional ?? 1) * L.success.favouriteShare, 6);
    expect(dog.success).toBeCloseTo(L.success.titleUnits.regional ?? 1, 6);
    expect(moraleOf(fav, "a")).toBeGreaterThan(L.neutral + L.played);
  });

  it("wins above the ratings count for the favourite at a share; losses below them in full", () => {
    const beat = step(emptyLockerRoom(), { events: [event("top4", true, [{ won: true, p: 0.6 }, { won: true, p: 0.6 }])] });
    expect(beat.results).toBeCloseTo(0.8 * L.results.favouriteUpShare, 6);
    const flop = step(emptyLockerRoom(), { events: [event("top4", true, [{ won: false, p: 0.6 }])] });
    expect(flop.results).toBeCloseTo(-0.6, 6);
  });

  it("the success memory fades without titles: the room settles back", () => {
    const { st } = season(9, { favourite: true, every: 3, title: true });
    let later = st;
    for (let w = 0; w < 40; w++) {
      day += 7;
      later = step(later, { weeks: 1 });
    }
    expect(later.success ?? 0).toBeLessThan((st.success ?? 0) * 0.1);
    // The pull stops inside its dead band (minGap) around a target that keeps a trace of the results.
    expect(moraleOf(later, "a")).toBeLessThan(moraleOf(st, "a"));
    expect(Math.abs(moraleOf(later, "a") - L.neutral)).toBeLessThanOrEqual(L.pull.minGap + 2);
  });
});

describe("the manager's levers last (R417)", () => {
  it("a request said yes to keeps him above where the weekly pull alone would take him", () => {
    const ctx = () => ({ clock: clock(), careerSeed: SEED });
    const heard = nudgeMorale(emptyLockerRoom(), ctx(), "a", L.answers.heard, "heard").state;
    const plain = nudgeMorale(emptyLockerRoom(), ctx(), "a", L.answers.heard, "settling").state;
    expect(heard.players.a.care).toBe(L.answers.heard * L.care.share);
    expect(plain.players.a.care).toBeUndefined();
    let [h, p] = [heard, plain];
    for (let w = 0; w < 4; w++) {
      day += 7;
      h = step(h, { weeks: 1 });
      p = step(p, { weeks: 1 });
    }
    expect(moraleOf(h, "a")).toBeGreaterThan(moraleOf(p, "a"));
  });

  it("a blunt answer or a broken promise lowers his target the same way; the memory is capped and fades", () => {
    const ctx = { clock: clock(), careerSeed: SEED };
    const blunt = nudgeMorale(emptyLockerRoom(), ctx, "a", -L.bluntDrop, "blunt").state;
    expect(blunt.players.a.care).toBe(-L.bluntDrop * L.care.share);
    let many = emptyLockerRoom();
    for (let i = 0; i < 10; i++) many = nudgeMorale(many, ctx, "a", L.promise.calm, "promiseMade").state;
    expect(many.players.a.care).toBe(L.care.cap);
    day += 7;
    const week = step(many, { weeks: 1 });
    expect(week.players.a.care).toBeCloseTo(L.care.cap * L.care.weeklyDecay, 6);
  });

  it("a talk that lapses keeps its one-off move; the same answer given by the manager lasts", () => {
    let st = emptyLockerRoom();
    for (let w = 0; w < L.asks.loadAt; w++) {
      day += 7;
      st = step(st, { weeks: 1, loads: { a: "heavy" } });
    }
    const talk = openTalksOf(st).find((t) => t.topic === "load");
    expect(talk).toBeDefined();
    const answered = answerLockerTalk(st, talk!.id, "keepLoad", { clock: clock(), careerSeed: SEED, squad: SQUAD }).state;
    expect(answered.players[talk!.playerId].care).toBe(-L.answers.passedOver * L.care.share);
    let lapsed = st;
    for (let w = 0; w < 2; w++) {
      day += 7;
      lapsed = step(lapsed, { weeks: 1 });
    }
    expect(lapsed.talks.find((t) => t.id === talk!.id)).toMatchObject({ answer: "keepLoad", auto: true });
    expect(lapsed.players[talk!.playerId].care ?? 0).toBe(0);
  });

  it("the weekly pull toward a cared-for target never feeds the care memory", () => {
    const ctx = { clock: clock(), careerSeed: SEED };
    let st = emptyLockerRoom();
    for (let i = 0; i < 3; i++) st = nudgeMorale(st, ctx, "a", L.promise.calm, "promiseMade").state;
    st.players.a.morale = L.neutral; // far below the target the memory sets: the pull moves him up, as "heard"
    const before = st.players.a.care!;
    day += 7;
    const week = step(st, { weeks: 1 });
    expect(week.players.a.morale).toBeGreaterThan(L.neutral);
    expect(week.players.a.care).toBeCloseTo(before * L.care.weeklyDecay, 6);
  });

  it("a struggling side is lifted by good management", () => {
    // A losing run below the ratings, with or without the manager answering the squad well every other week.
    const run = (care: boolean) => {
      let st = emptyLockerRoom();
      for (let w = 1; w <= 12; w++) {
        day += 7;
        st = step(st, { weeks: 1, events: w % 2 === 0 ? [event("swiss_exit", false, [{ won: false, p: 0.55 }])] : [] });
        if (care && w % 2 === 1) for (const id of LINEUP) st = nudgeMorale(st, { clock: clock(), careerSeed: SEED }, id, L.answers.heard, "heard").state;
      }
      return LINEUP.reduce((n, id) => n + moraleOf(st, id), 0) / LINEUP.length;
    };
    const neglected = run(false);
    day = 10;
    const managed = run(true);
    expect(managed).toBeGreaterThan(neglected + 8);
  });
});

describe("no snowball from a good mood (R418)", () => {
  it("the region's favourite gets no positive match bonus; a bad room still costs it", () => {
    (FEATURES as Record<string, unknown>).lockerRoom = true;
    const happy = emptyLockerRoom();
    const sad = emptyLockerRoom();
    for (const id of LINEUP) {
      happy.players[id] = { morale: 90, benchRun: 0, lowWeeks: 0 };
      sad.players[id] = { morale: 5, benchRun: 0, lowWeeks: 0 };
    }
    expect(lockerMatchBonusOf(happy, LINEUP, { firstSeason: false })).toBeGreaterThan(0);
    expect(lockerMatchBonusOf(happy, LINEUP, { firstSeason: false, favourite: true })).toBe(0);
    expect(lockerMatchBonusOf(sad, LINEUP, { firstSeason: false, favourite: true })).toBe(lockerMatchBonusOf(sad, LINEUP, { firstSeason: false }));
  });

  it("the favourite is the side no AI org of its region out-rates", () => {
    const rivals = [{ rating: 80, prestige: 1 }, { prestige: 3 }];
    expect(regionFavouriteOf(88.5, rivals)).toBe(true); // prestige 3 reads 88
    expect(regionFavouriteOf(87.9, rivals)).toBe(false);
    expect(regionFavouriteOf(50, [])).toBe(true);
  });
});
