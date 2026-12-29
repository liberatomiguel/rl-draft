/** Player Career: the contract that can end, the ambition of a season and the vote for the best of the world (PC104 to PC108). */

import { beforeAll, describe, expect, it } from "vitest";
import { AMBITIONS, PC_AMBITION, PC_GOLDEN, PC_OFFERS } from "@/config/playerCareer";
import { ambitionAt, checkAmbition, polish, setAmbition } from "./ambitions";
import { botSeason } from "./bot";
import { createSave } from "./create";
import { overallOf } from "./growth";
import { legacyOf } from "./legacy";
import { acceptOffer, keepPromise, marketValue, renewClubGoal, valueOf, wouldRenew } from "./offers";
import type { Offer, PlayerSave } from "./types";
import { worldBest } from "./vote";

const reviews: PlayerSave[] = [];
let pro: PlayerSave;
let kid: PlayerSave;
beforeAll(() => {
  const s = createSave({ seed: 4000, now: 0, name: "Kaique", country: "br", region: "EU", archetype: "mechanical", origin: "grinder", color: "#f97316", diff: "normal", mentor: null });
  for (let i = 0; i < 9; i++) {
    botSeason(s, "good", (x) => reviews.push(structuredClone(x)));
    if (i === 0) kid = structuredClone(s);
    if (s.team?.kind === "org") pro = structuredClone(s);
  }
}, 60_000);
const copy = () => structuredClone(pro);

describe("the best of the world", () => {
  it("the award and the list are the same vote", () => {
    for (const r of reviews) {
      const { top, gala } = r.review!;
      expect(top).toHaveLength(PC_GOLDEN.places);
      expect(new Set(top!.map((n) => n.n)).size).toBe(top!.length);
      const mvp = gala.find((a) => a.id === "mvp");
      if (mvp) expect(mvp.list.map((n) => n.n)).toEqual(top!.slice(0, mvp.list.length).map((n) => n.n));
      expect(r.golden![0]).toMatchObject({ s: r.clock.s, n: top![0].n });
    }
  });
  it("knows where he stands, on the list or under it", () => {
    const s = reviews[reviews.length - 1];
    const { place, me } = worldBest(s);
    expect(me?.me).toBe(true);
    expect(worldBest(s, Infinity).list[place! - 1].n).toBe(s.me.name);
    expect(worldBest(kid).place).toBeNull();
  });
});

describe("the ambition of a season", () => {
  it("offers one of each tier from nineteen on, and none before", () => {
    for (const r of reviews) {
      const list = r.review!.ambitions!;
      if (r.review!.line.age! + 1 < PC_AMBITION.age) expect(list).toEqual([]);
      else if (list.length) expect(list.map((id) => AMBITIONS[id].tier)).toEqual([1, 2, 3]);
    }
    expect(reviews.some((r) => r.review!.ambitions!.length)).toBe(true);
  });
  it("pays once, at any level, and never past 99", () => {
    const s = copy();
    setAmbition(s, "manyGoals");
    s.season.goals = AMBITIONS.manyGoals.of - 1;
    expect(checkAmbition(s)).toBe(0);
    s.season.goals++;
    const [ovr, legacy] = [overallOf(s.me.attrs), legacyOf(s)];
    expect(checkAmbition(s)).toBeGreaterThan(0);
    expect(overallOf(s.me.attrs)).toBeGreaterThan(ovr);
    expect(legacyOf(s)).toBe(legacy + PC_AMBITION.legacy[1]);
    expect(checkAmbition(s)).toBe(0);
    polish(s.me.attrs, 500);
    expect(overallOf(s.me.attrs)).toBe(99);
  });
  it("a vote and a mean wait for the end of the year", () => {
    const s = copy();
    setAmbition(s, "worldBest");
    expect(ambitionAt(s)).toMatchObject({ v: 0, late: true });
    expect(checkAmbition(s)).toBe(0);
    expect(checkAmbition(s, { place: AMBITIONS.worldBest.of + 1 })).toBe(0);
    expect(checkAmbition(s, { place: AMBITIONS.worldBest.of })).toBeGreaterThan(0);
  });
});

describe("a contract can end", () => {
  it("age takes off what the market pays", () => {
    const s = copy();
    expect(marketValue(s)).toBeCloseTo(valueOf(s), 1);
    const young = marketValue(s);
    s.clock.s = 19;
    expect(marketValue(s)).toBeLessThan(young - 2);
  });
  it("no renewal for who fell behind the others", () => {
    const s = copy();
    s.team!.trust = 90;
    s.team!.missed = 0;
    for (const k of Object.keys(s.me.attrs)) s.me.attrs[k as keyof typeof s.me.attrs] = 99;
    expect(wouldRenew(s)).toBe(true);
    for (const k of Object.keys(s.me.attrs)) s.me.attrs[k as keyof typeof s.me.attrs] = 60;
    expect(wouldRenew(s)).toBe(false);
  });
  it("two goals missed in a row end it at the close of the season", () => {
    const s = copy();
    const t = s.team!;
    for (const k of Object.keys(s.me.attrs)) s.me.attrs[k as keyof typeof s.me.attrs] = 70;
    Object.assign(t, { endSeason: s.clock.s + 2, trust: 40, missed: 0, goal: { id: "major4" } });
    renewClubGoal(s);
    expect(t.endSeason).toBe(s.clock.s + 2);
    t.goal = { id: "major4" };
    renewClubGoal(s);
    expect(t.missed).toBe(PC_OFFERS.release.goals);
    expect(t.endSeason).toBe(s.clock.s);
    expect(s.news.some((n) => n.k === "released")).toBe(true);
  });
});

describe("signed at fourteen", () => {
  const promise = (s: PlayerSave, org: string): Offer => ({ id: "p1", kind: "org", org, name: s.scene.orgs[org].n, region: s.me.region, mates: [], role: "starter", wage: 100, seasons: 2, strength: 70, st: "balanced" as Offer["st"], why: "youth", from: s.clock.s + 1, s: s.clock.s, w: 40 });
  it("he stays where he is until the year he turns fifteen, and is paid once", () => {
    const s = structuredClone(kid);
    const org = Object.values(s.scene.orgs).find((o) => o.r === s.me.region)!.ref;
    s.offers = [promise(s, org)];
    const [team, money] = [s.team?.name, s.me.money];
    expect(acceptOffer(s, "p1")).toBe(true);
    expect(s.team?.name).toBe(team);
    expect(s.me.money).toBeGreaterThan(money);
    const paid = s.me.money;
    keepPromise(s);
    expect(s.promise).not.toBeNull();
    s.clock.s++;
    keepPromise(s);
    expect(s.team).toMatchObject({ kind: "org", org });
    expect(s.promise).toBeNull();
    expect(s.me.money).toBe(paid);
  });
  it("a club that closed its roster lets him go", () => {
    const s = structuredClone(kid);
    const org = Object.values(s.scene.orgs).find((o) => o.r === s.me.region)!.ref;
    s.promise = promise(s, org);
    s.clock.s++;
    delete s.scene.orgs[org];
    keepPromise(s);
    expect(s.team?.kind).not.toBe("org");
    expect(s.news[0].k).toBe("promiseOff");
  });
});
