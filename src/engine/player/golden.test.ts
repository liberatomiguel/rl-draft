/** Player Career: the contract that can end, the ambition of a season and the vote for the best of the world (PC104 to PC108). */

import { beforeAll, describe, expect, it } from "vitest";
import { AMBITIONS, PC_AMBITION, PC_GOLDEN, PC_OFFERS } from "@/config/playerCareer";
import { ambitionAt, checkAmbition, polish, setAmbition } from "./ambitions";
import { botSeason } from "./bot";
import { createSave } from "./create";
import { overallOf } from "./growth";
import { legacyOf } from "./legacy";
import { acceptOffer, keepPromise, marketValue, renewClubGoal, valueOf, wouldRenew } from "./offers";
import { cupsOpen } from "./events";
import { ME, type Offer, type PlayerSave } from "./types";
import { voteRows, worldBest } from "./vote";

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
  it("the winner is one of the nominees, and the night has three", () => {
    for (const r of reviews) {
      const { top, gala } = r.review!;
      const names = r.shortlist!.names;
      expect(r.shortlist!.s).toBe(r.clock.s);
      // The ten, and the world champion they had left out (PC160).
      expect(names.length - PC_GOLDEN.nominees).toBeOneOf([0, 1]);
      expect(top!.slice(0, 9).every((n) => names.includes(n.me ? ME : n.n))).toBe(true);
      const mvp = gala.find((a) => a.id === "mvp");
      if (mvp) expect(mvp.list).toHaveLength(PC_GOLDEN.stage);
    }
  });
  it("a world title weighs more than a Major, and a Major more than a Regional", () => {
    const s = structuredClone(reviews.at(-1)!);
    const org = Object.values(s.scene.orgs).find((o) => !o.ids.includes(ME))!;
    const vote = (k?: "regional" | "major" | "worlds") => {
      s.champions = k ? [{ k, split: 1, r: null, n: org.n, ref: org.ref }] : [];
      return voteRows(s).find((r) => r.team === org.n)!;
    };
    const none = vote().v;
    const [regional, major, worlds] = (["regional", "major", "worlds"] as const).map((k) => vote(k).v - none);
    expect(regional).toBeGreaterThan(0);
    expect(major).toBeGreaterThan(regional);
    expect(worlds).toBeGreaterThan(2 * major);
    expect(vote("worlds").titles).toBe(1);
  });
  it("tells the nominees once a season: in the news, and by letter from fifteen on", () => {
    const s = createSave({ seed: 4000, now: 0, name: "Kaique", country: "br", region: "EU", archetype: "mechanical", origin: "grinder", color: "#f97316", diff: "normal", mentor: null });
    const seen: string[] = [];
    for (let i = 0; i < 4; i++)
      botSeason(s, "good", undefined, (x) => {
        for (const n of x.wire ?? []) if ((n.k === "shortlist" || n.k === "meShortlist") && !seen.includes(`${n.s}:${n.w}`)) seen.push(`${n.s}:${n.w}`);
      });
    expect(seen).toEqual([0, 1, 2, 3].map((y) => `${y}:${PC_GOLDEN.week}`));
    expect(s.mail!.filter((m) => m.k === "shortlist").map((m) => m.s)).toEqual([3, 2]);
  });
  it("the best attacker and the best defender are two people, each with his figure", () => {
    for (const r of reviews) {
      const [a, d] = (["attacker", "defender"] as const).map((id) => r.review!.gala.find((g) => g.id === id));
      if (!a || !d) continue;
      expect(a.list[0].n).not.toBe(d.list[0].n);
      for (const n of [...a.list, ...d.list]) {
        expect(n.per).toBeGreaterThan(0.2);
        expect(n.per).toBeLessThan(1.4);
        if (n.me) expect(n.per).toBeCloseTo((a.list.includes(n) ? r.season.goals : r.season.saves) / r.season.games, 1);
      }
    }
  });
  it("an amateur season has a cup every weekend or two, and each split its own final", () => {
    const x = structuredClone(kid);
    x.team = { ...x.team!, kind: "trio" };
    x.prospect = 500;
    x.runs = [];
    const weeks = Array.from({ length: 36 }, (_, i) => i + 1).filter((w) => cupsOpen(x, w).length);
    expect(weeks[0]).toBeLessThanOrEqual(4);
    expect(weeks.at(-1)).toBe(36);
    for (let i = 1; i < weeks.length; i++) expect(weeks[i] - weeks[i - 1]).toBeLessThanOrEqual(2);
    expect(weeks.filter((w) => cupsOpen(x, w).includes("rising"))).toEqual([12, 22, 32]);
    // A season from before the finals moved plays them once.
    x.runs = [{ k: "finals", split: 0, w: 34, team: "", place: 4, rating: 6 }];
    expect(cupsOpen(x, 36)).not.toContain("finals");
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
