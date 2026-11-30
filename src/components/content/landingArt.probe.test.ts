/**
 * v2.1.2 (#313): the career landing's "Found your club" art, as a static SVG
 * (opt-in: LANDING_ART=1). The same three crest stages as the wizard's door
 * (WayInDoor: navy and gold, the jaguar, the sash), drawn once into
 * `public/landing/career-found-crests.svg`, so the landing shows them without
 * shipping the crest renderer to a search visitor.
 *
 *   LANDING_ART=1 npx vitest run src/components/content/landingArt.probe.test.ts
 */
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { composeCrestId, CREST_WIZARD_KITS, UserCrest } from "@/components/career/UserCrest";

const ON = process.env.LANDING_ART === "1";

const KIT = CREST_WIZARD_KITS.find((k) => k.id === "navy-gold") ?? CREST_WIZARD_KITS[0];
const COLORS = { primary: KIT.primary, secondary: KIT.secondary };
const STAGES = [
  { id: composeCrestId({ shape: "shield", symbol: null }), x: 0, y: 24, size: 64, opacity: 0.35 },
  { id: composeCrestId({ shape: "shield", symbol: "jaguar" }), x: 92, y: 24, size: 64, opacity: 0.65 },
  {
    id: composeCrestId({ shape: "shield", symbol: "jaguar", pattern: "sash", layout: "emblem", iconColor: "tertiary" }),
    x: 184,
    y: 0,
    size: 112,
    opacity: 1,
  },
];

describe.skipIf(!ON)("career landing art", () => {
  it("writes the found-club crests", () => {
    // createElement, not JSX: the suite only collects *.test.ts.
    const markup = renderToStaticMarkup(
      h(
        "svg",
        { xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 296 112", width: 296, height: 112 },
        STAGES.map((s) =>
          h(
            "g",
            { key: s.x, transform: `translate(${s.x} ${s.y}) scale(${s.size / 64})`, opacity: s.opacity },
            h(UserCrest, { crestId: s.id, colors: COLORS, size: "lg" }),
          ),
        ),
      ),
    );
    expect(markup.startsWith("<svg")).toBe(true);
    writeFileSync(join(process.cwd(), "public", "landing", "career-found-crests.svg"), `${markup}\n`);
  });
});
