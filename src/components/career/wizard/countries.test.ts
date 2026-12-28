import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { flagSrc } from "@/lib/assets";
import { WIZARD_COUNTRIES } from "./countries";

describe("the countries of both wizards", () => {
  it("are every one, once, each with a flag that exists", () => {
    const codes = WIZARD_COUNTRIES.map((c) => c.code);
    expect(new Set(codes).size).toBe(codes.length);
    expect(codes.length).toBeGreaterThan(190);
    for (const code of codes) {
      const src = flagSrc(code);
      expect(src && existsSync(join(process.cwd(), "public", src)), code).toBeTruthy();
    }
  });
});
