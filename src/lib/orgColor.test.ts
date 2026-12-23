import { describe, expect, it } from "vitest";
import { clubColorOf } from "./orgColor";

describe("clubColorOf", () => {
  const colors = { primary: "#1d4ed8" };
  it("gives a real org its logo's colour, not the placeholder crest's", () => {
    expect(clubColorOf({ realOrgRef: "team-vitality", colors })).toEqual({ field: "#fae100", ink: "#0b0c0f", tone: "dark", mark: "flat" });
  });
  it("gives a founded club its own primary with a readable ink", () => {
    expect(clubColorOf({ colors })).toEqual({ field: "#1d4ed8", ink: "#ffffff", tone: "light", mark: "flat" });
  });
  it("falls back to paper for an unknown org or a broken colour", () => {
    expect(clubColorOf({ realOrgRef: "no-such-org", colors }).field).toBe("#e6e7ea");
    expect(clubColorOf({ colors: { primary: "red" } }).field).toBe("#e6e7ea");
  });
});
