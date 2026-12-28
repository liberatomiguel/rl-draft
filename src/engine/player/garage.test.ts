import { describe, expect, it } from "vitest";
import { COLOR_PRICE, FIRST_CAR, GARAGE_WAYS, ITEM_COLORS, MILESTONES } from "@/config/playerGarage";
import { GARAGE_EN } from "@/content/player/garage.en";
import { ALL_DECAL_IDS, BOOST_IDS, CAR_IDS, decalOfTeam, FINISH_IDS, GOAL_IDS, PAINTS, SIDE_PAINTS, WHEEL_IDS, type CarConfig } from "@/lib/garage/config";
import { RARITIES, rarityRank } from "@/lib/garage/rarity";
import { createSave } from "./create";
import { carOn, clubGift, costOf, fitCar, freshInGarage, owns, paintNear, paintSide, seeGarage, SIDE_PAINT } from "./garage";
import { heal } from "./heal";
import type { PlayerSave } from "./types";

const make = (): PlayerSave =>
  createSave({ seed: 7, now: 0, name: "Kaique", country: "br", region: "SAM", archetype: "mechanical", origin: "grinder", color: "#f97316", diff: "normal", mentor: null });

describe("the garage", () => {
  it("has a way to every item, and gives every milestone something", () => {
    const all = [CAR_IDS.map((x) => `car:${x}`), FINISH_IDS.map((x) => `finish:${x}`), WHEEL_IDS.map((x) => `wheels:${x}`), BOOST_IDS.map((x) => `boost:${x}`), GOAL_IDS.map((x) => `goal:${x}`), ALL_DECAL_IDS.map((x) => `decal:${x}`), PAINTS.map((x) => `paint:${x}`), ITEM_COLORS.flatMap((k) => PAINTS.map((x) => `${k}:${x}`))].flat();
    expect([...GARAGE_WAYS.keys()].sort()).toEqual(all.sort());
    for (const m of MILESTONES) expect([...GARAGE_WAYS.values()]).toContain(m);
    for (const d of ALL_DECAL_IDS) if (!d.startsWith("org:")) expect(GARAGE_EN.decals).toHaveProperty([d]);
  });

  it("starts with a car he owns: a body for each side, and the colour he picked in the details of both", () => {
    const s = make();
    expect([carOn(s.garage, "blue").primary, carOn(s.garage, "orange").primary]).toEqual([SIDE_PAINT.blue, SIDE_PAINT.orange]);
    expect([carOn(s.garage, "blue").secondary, carOn(s.garage, "orange").secondary]).toEqual([paintNear("#f97316"), "#0e1525"]); // orange on orange would not show
    expect(costOf(s, s.garage.config)).toBe(0);
    expect(GARAGE_WAYS.get("wheels:star")).toBeGreaterThan(0);
  });

  it("sells an item once, puts it on, and writes it in the ledger", () => {
    const s = make();
    s.me.money = 100;
    const lines = s.ledger.length;
    expect(fitCar(s, { wheels: "star" })).toBe(true);
    expect(s.garage.config.wheels).toBe("star");
    expect(s.me.money).toBe(60);
    expect(s.ledger).toHaveLength(lines + 1);
    expect(s.ledger).toContainEqual({ s: 0, w: s.clock.w, k: "car", v: -40 });
    expect(fitCar(s, { wheels: "stock" })).toBe(true);
    expect(fitCar(s, { wheels: "star" })).toBe(true);
    expect(s.me.money).toBe(60);
    expect(s.garage.owned.filter((x) => x === "wheels:star")).toHaveLength(1);
  });

  it("sells the colour of an item once, for each thing that takes one, and gives the original back for nothing", () => {
    const s = make();
    s.me.money = 3 * COLOR_PRICE;
    expect(fitCar(s, { wheelColor: "#ffffff" })).toBe(true);
    expect(fitCar(s, { wheelColor: null })).toBe(true);
    expect(fitCar(s, { wheelColor: "#ffffff" })).toBe(true);
    expect(s.me.money).toBe(2 * COLOR_PRICE);
    expect(fitCar(s, { boostColor: "#ffffff", goalColor: "#ffffff" })).toBe(true);
    expect(s.me.money).toBe(0);
    expect(fitCar(s, { boostColor: "#ef3030" })).toBe(false);
  });

  it("leaves a save of before the colours were sold with the ones it has on", () => {
    const s = make();
    s.garage.config.wheelColor = "#ef3030";
    const h = heal(s);
    expect(costOf(h, h.garage.config)).toBe(0);
    expect(heal(structuredClone(h)).garage.owned).toEqual(h.garage.owned);
  });

  it("has every rarity in what is sold, and the dearer is never the more common", () => {
    const sold = [...GARAGE_WAYS].filter((x): x is [string, number] => typeof x[1] === "number").sort((a, b) => a[1] - b[1]);
    const ranks = sold.map(([id]) => rarityRank(id));
    expect(ranks).toEqual([...ranks].sort());
    expect(new Set(ranks).size).toBe(RARITIES.length);
  });

  it("paints each side with its own colours, and the decal with any", () => {
    const s = make();
    const all = [...SIDE_PAINTS.blue, ...SIDE_PAINTS.orange];
    expect(new Set(all).size).toBe(60);
    for (const c of all) expect(PAINTS).toContain(c);
    expect(paintSide(s, "blue", "primary", "#ef3030")).toBe(false);
    expect(paintSide(s, "orange", "primary", "#2f6bff")).toBe(false);
    expect(paintSide(s, "blue", "primary", "#17b26a")).toBe(true);
    expect(paintSide(s, "blue", "secondary", "#ffffff")).toBe(true);
    expect(paintSide(s, "orange", "primary", "#ef3030")).toBe(true);
    expect(paintSide(s, "orange", "secondary", "#2f6bff")).toBe(true);
    expect(carOn(s.garage, "blue")).toMatchObject({ primary: "#17b26a", secondary: "#ffffff" });
    expect(carOn(s.garage, "orange")).toMatchObject({ primary: "#ef3030", secondary: "#2f6bff" });
    const same = structuredClone(s);
    expect(heal(s)).toEqual(same);
  });

  it("moves a paint of before to the closest of its side, and keeps the one decal colour on both", () => {
    const s = make();
    Object.assign(s.garage.config, { primary: "#ef3030", secondary: "#ffffff" });
    s.garage.orange = "#38bdf8";
    delete s.garage.orangeSecond;
    const h = heal(s);
    expect(SIDE_PAINTS.blue).toContain(h.garage.config.primary);
    expect(SIDE_PAINTS.orange).toContain(h.garage.orange);
    expect([carOn(h.garage, "blue").secondary, carOn(h.garage, "orange").secondary]).toEqual(["#ffffff", "#ffffff"]);
  });

  it("sells nothing he cannot pay, and changes nothing", () => {
    const s = make();
    s.me.money = 39;
    const was = structuredClone(s);
    expect(fitCar(s, { wheels: "star" })).toBe(false);
    expect(s).toEqual(was);
  });

  it("gives what a milestone earns, and never sells it", () => {
    const s = make();
    s.me.money = 1e9;
    expect(costOf(s, { wheels: "halo" })).toBeNull();
    expect(fitCar(s, { wheels: "halo" })).toBe(false);
    expect(fitCar(s, { goal: "walkout" })).toBe(false);
    s.titles.push({ kind: "regional", s: 0, split: 0, team: "Kaique", mvp: false });
    expect(freshInGarage(s)).toEqual(["regional"]);
    expect(fitCar(s, { goal: "walkout" })).toBe(true);
    expect(s.me.money).toBe(1e9);
    seeGarage(s);
    expect(freshInGarage(s)).toEqual([]);
  });

  it("keeps the decal of every club he played for", () => {
    const s = make();
    s.history.push({ org: "furia", awards: [] } as unknown as PlayerSave["history"][number]);
    clubGift(s);
    clubGift(s);
    expect(s.garage.owned.filter((x) => x === `decal:${decalOfTeam("furia")}`)).toHaveLength(1);
    expect(decalOfTeam("furia")).toBe("org:furia");
  });

  it("opens an old save with a car, and drops what no build knows", () => {
    const old = make() as Partial<PlayerSave>;
    delete old.garage;
    const s = heal(old as PlayerSave);
    expect(s.garage.config.car).toBe(FIRST_CAR.car);
    expect(owns(s, `paint:${s.garage.config.primary}`)).toBe(true);
    s.garage.config = { ...s.garage.config, wheels: "square", primary: "#123456", wheelColor: "red", decal: "org:nobody" } as unknown as CarConfig;
    s.garage.owned.push("wheels:square");
    const again = heal(s);
    expect(again.garage.config).toMatchObject({ wheels: FIRST_CAR.wheels, primary: FIRST_CAR.primary, wheelColor: null, decal: FIRST_CAR.decal });
    expect(costOf(again, again.garage.config)).toBe(0);
  });
});
