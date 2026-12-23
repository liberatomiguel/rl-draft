/** Player Career: key plays, asks, scouts, the 1v1, and older saves (docs/PLAYER-CAREER.md, PC19 on). */
import { describe, expect, it } from "vitest";
import { PC_PLAY, PC_SETS, SITUATIONS } from "@/config/playerPlays";
import { checkAsks } from "./asks";
import { createSave } from "./create";
import { advance, playBlock } from "./flow";
import { heal } from "./heal";
import { answerPress, endDuel, endTryout, radar, tryoutLock } from "./people";
import { handsOf, instinct, oddsOf, openSet, playInSet, setScore, settlePlay } from "./plays";
import { rngOf } from "./rand";
import type { PlayerSave } from "./types";

const fresh = (seed = 5): PlayerSave => createSave({ name: "Nova", country: "BR", region: "SAM", color: "#ff6a1a", archetype: "mechanical", origin: "grinder", diff: "normal", mentor: null, seed, now: 0 } as Parameters<typeof createSave>[0]);

describe("key plays", () => {
  it("odds stay inside their limits, and grow with the attribute, the timing and the gap", () => {
    const h = handsOf(fresh());
    for (const x of SITUATIONS)
      for (const o of x.options) {
        for (const gap of [-60, 0, 60]) expect(oddsOf(h, o, gap)).toSatisfy((p: number) => p >= PC_PLAY.min && p <= PC_PLAY.max);
        const p = oddsOf(h, o, 0);
        expect(oddsOf({ ...h, attrs: { ...h.attrs, [o.stat]: h.attrs[o.stat] + 8 } }, o, 0)).toBeGreaterThan(p);
        expect(oddsOf(h, o, 0, false, "perfect")).toBeGreaterThan(oddsOf(h, o, 0, false, "off"));
        expect(oddsOf(h, o, 10)).toBeGreaterThan(p);
      }
  });

  it("no way out is the best one for everybody: each attribute can make an option the pick", () => {
    const h = handsOf(fresh());
    const worth = PC_PLAY.worth;
    for (const x of SITUATIONS)
      x.options.forEach((o, i) => {
        const mine = { ...h, attrs: { ...h.attrs, [o.stat]: h.attrs[o.stat] + 40 } };
        const v = x.options.map((q) => oddsOf(mine, q, 0) * worth[q.win] + (1 - oddsOf(mine, q, 0)) * worth[q.lose]);
        if (o.win !== "keep") expect(v[i], `${x.id} ${i}`).toBe(Math.max(...v));
      });
  });

  it("the same seed gives the same play", () => {
    const s = fresh();
    const a = openSet(s, "ranked", 0, "0:1:0");
    expect(openSet(s, "ranked", 0, "0:1:0")).toEqual(a);
    expect(a.ids).toHaveLength(PC_SETS.ranked.plays);
    expect(playInSet(s, a, 0, 1, "good")).toEqual(playInSet(s, a, 0, 1, "good"));
  });

  it("instinct scores about even, a good hand scores more, neither always", () => {
    const h = handsOf(fresh());
    const run = (hand: boolean) => {
      const rng = rngOf(1, `r:${hand}`);
      const done = Array.from({ length: 4000 }, (_, i) => {
        const id = SITUATIONS[i % SITUATIONS.length].id;
        return settlePlay(rng, h, id, instinct(rng, h, id, 0), 0, false, hand ? "perfect" : undefined);
      });
      return setScore(done);
    };
    expect(run(false)).toBeGreaterThan(0.44);
    expect(run(false)).toBeLessThan(0.64);
    expect(run(true)).toBeGreaterThan(run(false) + 0.06);
    expect(run(true)).toBeLessThan(0.75);
  });
});

describe("blocks by hand", () => {
  it("a good drill teaches more than the routine, within its bonus, and a bad one no less", () => {
    const gain = (perf?: number) => {
      const s = fresh();
      s.plan.focus = "defense";
      return playBlock(s, "train", perf === undefined ? {} : { perf })!.g.defense!;
    };
    expect(gain(1) / gain()).toBeGreaterThan(1.05);
    expect(gain(1) / gain()).toBeLessThan(1.2);
    expect(gain(0)).toBeCloseTo(gain(), 5);
  });

  it("does nothing on a weekend or outside the week", () => {
    const s = fresh();
    s.clock.step = 3;
    expect(playBlock(s, "train", { perf: 1 })).toBeNull();
  });
});

describe("people", () => {
  it("asks: three different goals from the first day, each paid once", () => {
    const s = fresh();
    expect(new Set(s.asks!.list.map((a) => a.k)).size).toBe(3);
    const a = s.asks!.list[0];
    s.asks!.list = [{ k: "trains", to: 1 }, a.k === "mmr" ? { k: "grade", to: 2 } : { k: "mmr", to: 9999 }];
    const money = s.me.money;
    s.tally.train = 1;
    checkAsks(s);
    const paid = s.me.money;
    expect(paid).toBeGreaterThan(money);
    checkAsks(s);
    expect(s.me.money).toBe(paid);
  });

  it("a tryout opens only with interest and age, and a good one brings an offer", () => {
    const s = fresh();
    expect(radar(s).every((x) => tryoutLock(s, x) === "young")).toBe(true);
    s.clock.s = 1;
    s.clock.w = 14;
    for (const k of Object.keys(s.me.attrs) as (keyof typeof s.me.attrs)[]) s.me.attrs[k] = 74;
    s.me.fans = 5000;
    const x = radar(s).find((y) => tryoutLock(s, y) === null)!;
    expect(x).toBeTruthy();
    expect(endTryout(s, x.org.ref, 4)).toBe(true);
    expect(s.offers.some((o) => o.org === x.org.ref)).toBe(true);
    expect(endTryout(s, x.org.ref, 4)).toBe(false);
  });

  it("the 1v1 comes once a split", () => {
    const s = fresh();
    s.clock.w = 8;
    expect(endDuel(s, 5)).toBe(true);
    expect(endDuel(s, 5)).toBeNull();
    expect(s.duel).toMatchObject({ w: 1, l: 0 });
  });

  it("an answer to the press shapes him and closes the question", () => {
    const s = fresh();
    s.press = { id: "title", p: {} };
    answerPress(s, 0);
    expect(s.press).toBeNull();
    expect(s.persona.star).toBeGreaterThan(0);
  });
});

it("a save from rc.1 opens and plays on", () => {
  const old = fresh() as Partial<PlayerSave>;
  for (const k of ["drills", "persona", "tally", "asks", "scouts", "press", "duel"] as const) delete old[k];
  const s = heal(structuredClone(old) as PlayerSave);
  expect(s.me).toEqual(old.me);
  for (let i = 0; i < 12; i++) advance(s);
  expect(s.asks?.list.length).toBe(3);
});
