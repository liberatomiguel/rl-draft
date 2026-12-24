import { describe, expect, it } from "vitest";
import { clubColorOf, crestColorsOnField } from "./orgColor";

describe("clubColorOf", () => {
  const colors = { primary: "#1d4ed8" };
  it("gives a real org its logo's colour, not the placeholder crest's", () => {
    expect(clubColorOf({ realOrgRef: "team-vitality", colors })).toEqual({ field: "#fae100", ink: "#0b0c0f", accent: "#fae100", tone: "dark", mark: "flat" });
  });
  it("gives a founded club its own primary with a readable ink", () => {
    expect(clubColorOf({ colors })).toEqual({ field: "#1d4ed8", ink: "#ffffff", accent: "#1d4ed8", tone: "light", mark: "flat" });
  });
  it("keeps a black club black and writes in its second colour", () => {
    expect(clubColorOf({ colors: { primary: "#000000", secondary: "#d4af37" } })).toEqual({ field: "#000000", ink: "#d4af37", accent: "#d4af37", tone: "light", mark: "flat" });
    expect(clubColorOf({ colors: { primary: "#0a0a0a", secondary: "#101010" } }).ink).toBe("#ffffff");
  });
  it("draws a black club's crest in its second colour on its field", () => {
    expect(crestColorsOnField({ primary: "#000000", secondary: "#d4af37" })).toMatchObject({ primary: "#d4af37", secondary: "#000000" });
    expect(crestColorsOnField({ primary: "#ffffff", secondary: "#1d4ed8" }).primary).toBe("#0b0c0f");
    expect(crestColorsOnField({ primary: "#1d4ed8", secondary: "#ffffff" })).toEqual({ primary: "#1d4ed8", secondary: "#ffffff" });
  });
  it("falls back to paper for an unknown org or a broken colour", () => {
    expect(clubColorOf({ realOrgRef: "no-such-org", colors }).field).toBe("#e6e7ea");
    expect(clubColorOf({ colors: { primary: "red" } }).field).toBe("#e6e7ea");
  });
});
