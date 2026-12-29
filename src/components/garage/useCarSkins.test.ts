import { describe, expect, it } from "vitest";
import { FIRST_CAR } from "@/config/playerGarage";
import type { CarLook } from "@/lib/garage/config";
import { teamLook } from "@/lib/garage/look";
import { skinItems } from "./useCarSkins";

const look: CarLook = {
  ...FIRST_CAR, finish: "pearl", wheels: "halo", wheelColor: "#ef3030", boost: "ion", boostColor: null, goal: "champions", goalColor: "#38bdf8", team: "blue", club: null,
};

describe("the cars of a 3D match", () => {
  it("a car somebody built takes every item of it to the pitch", () => {
    expect(skinItems({ look, built: true })).toEqual({
      finish: "pearl", wheels: "halo", wheelColor: "#ef3030", boost: "ion", boostColor: null, goal: "champions", goalColor: "#38bdf8",
    });
  });
  it("a team's car keeps the stage's wheels, boost and explosion", () => {
    const team = teamLook("team-vitality", { colors: { primary: "#ffe14d", secondary: "#0e1525" }, tag: "VIT" }, "blue");
    expect(skinItems({ look: team })).toEqual({ finish: "gloss" });
  });
});
