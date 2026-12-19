import { describe, expect, it } from "vitest";
import { EN } from "@/content/copy.en";
import { specialCards } from "@/data";
import { resolveOrg, resolveSpecial } from "@/engine/cards";
import cardSkins from "@/generated/card-skins.json";
import { faceImageUrls } from "./canvasKit";
import { shareFaceOf } from "./runShare";

// v2.3.10: the share image draws a special in its v8 skin, and a Legacy Org
// special with its own +5 (it fell back to the old frame and a "-").
describe("share faces of special cards", () => {
  it("every special carries a skin whose palette the canvas knows", () => {
    for (const sp of specialCards) {
      const face = shareFaceOf(resolveSpecial(sp), "Player", EN);
      expect(face.skin, sp.id).toBeTruthy();
      expect(Object.keys(cardSkins), sp.id).toContain(face.skin!.palette);
      expect(face.skin!.pill.length, sp.id).toBeGreaterThan(0);
    }
  });

  it("a Legacy Org special shows its own buff and its crest", () => {
    const legacy = specialCards.find((s) => s.rarity === "legacy" && s.kind === "org");
    expect(legacy).toBeTruthy();
    const face = shareFaceOf(resolveSpecial(legacy!), "Org", EN);
    expect(face.value).toBe(`+${legacy!.effect.value}`);
    expect(face.skin!.palette).toBe("legacy");
    expect(face.logoUrl).toBeTruthy();
    expect(faceImageUrls(face)).toContain("/cards/skins/legacy.svg");
  });

  it("base cards keep the plain face", () => {
    const org = specialCards.find((s) => s.kind === "org")!;
    const face = shareFaceOf(resolveOrg(org.baseCardId), "Org", EN);
    expect(face.skin).toBeNull();
  });
});
