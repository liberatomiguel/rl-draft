import { describe, expect, it, vi } from "vitest";
import { useSettings, viewerCameraOf } from "@/store/settingsStore";
import { CAMERAS, choiceRow } from "./ViewerControls";

describe("the match viewer's controls (R474)", () => {
  it("offers the director first, and nothing picked reads as null", () => {
    expect(CAMERAS).toEqual(["director", "3d", "tactical"]);
    expect(useSettings.getState().viewerCamera).toBeNull();
    for (const c of CAMERAS) expect(viewerCameraOf(c)).toBe(c);
  });

  it("a camera this build does not know falls back to the default", () => {
    for (const v of [undefined, null, "player", "drone", 3]) expect(viewerCameraOf(v)).toBeNull();
  });

  it("a row gives the page its own ids back, numbers included", () => {
    const pick = vi.fn();
    const row = choiceRow({ label: "Speed", options: [1, 1.5, 2].map((id) => ({ id, text: `${id}x` })), value: 1.5, pending: 2, onChange: pick });
    expect(row).toMatchObject({ value: "1.5", pending: "2" });
    row.onChange("2");
    expect(pick).toHaveBeenCalledWith(2);
    row.onChange("9");
    expect(pick).toHaveBeenCalledTimes(1);
  });
});
