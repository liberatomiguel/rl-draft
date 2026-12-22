import { describe, expect, it } from "vitest";
import { catalogProblems } from "./analyticsCatalog";
import { createShiftMeter, createTapMeter, elementLabel } from "./pageFeel";

const shift = (startTime: number, value: number, hadRecentInput = false) => ({ startTime, value, hadRecentInput, sources: [] });
const tap = (interactionId: number, duration: number, run = 0) => ({ interactionId, duration, startTime: 100, processingStart: 110, processingEnd: 110 + run });

describe("the layout-jump meter", () => {
  it("keeps the worst burst and the route it happened on, and leaves out jumps after a tap", () => {
    const m = createShiftMeter();
    m.add(shift(0, 0.1), "/");
    m.add(shift(500, 0.1), "/");
    m.add(shift(4000, 0.15), "/play");
    m.add(shift(4200, 0.9, true), "/play");
    expect(m.worst().value).toBeCloseTo(0.2);
    expect(m.worst().route).toBe("/");
    m.add(shift(4500, 0.3), "/career");
    expect(m.worst().value).toBeCloseTo(0.45);
    expect(m.worst().route).toBe("/career");
  });

  it("closes a burst after five seconds even when the jumps never stop", () => {
    const m = createShiftMeter();
    for (let t = 0; t < 10_000; t += 500) m.add(shift(t, 0.01), "/");
    expect(m.worst().value).toBeCloseTo(0.1);
  });
});

describe("the tap meter", () => {
  it("counts an interaction once, at its slowest event, split into wait, code and drawing", () => {
    const m = createTapMeter();
    m.add(tap(1, 80), "/", "a");
    m.add(tap(1, 200, 120), "/", "button");
    m.add(tap(1, 90), "/", "b");
    m.add({ ...tap(0, 900) }, "/", "scroll");
    expect(m.count()).toBe(1);
    expect(m.slow()).toMatchObject({ ms: 200, wait: 10, run: 120, paint: 70, el: "button" });
  });

  it("reads the worst tap, then leaves one out for every fifty", () => {
    const m = createTapMeter();
    expect(m.slow()).toBeNull();
    m.add(tap(1, 500), "/", "worst");
    m.add(tap(2, 300), "/", "second");
    expect(m.slow()?.el).toBe("worst");
    for (let i = 3; i <= 50; i++) m.add(tap(i, 48), "/", "quick");
    expect(m.slow()?.el).toBe("second");
  });
});

describe("the element label", () => {
  const node = (over: Record<string, unknown> = {}) =>
    ({
      nodeType: 1,
      tagName: "BUTTON",
      textContent: "Sign Miguel for $2M",
      getAttribute: (k: string) => (k === "class" ? "flex  min-h-11 w-full px-4 text-ink" : null),
      closest: () => null,
      ...over,
    }) as unknown as Node;

  it("is the tag and the first four classes, never the text", () => {
    expect(elementLabel(node())).toBe("button.flex.min-h-11.w-full.px-4");
    expect(elementLabel(node({ closest: () => ({ getAttribute: () => "hub-day" }) }))).toBe("hub-day>button.flex.min-h-11.w-full.px-4");
    expect(elementLabel(null)).toBeNull();
  });
});

it("the event it sends matches the catalogue, with and without a tap", () => {
  const feel = { actionId: "page_feel", cls: 0.12, clsRoute: "/play", clsPart: null, inp: null, slowTaps: 0 };
  expect(catalogProblems("quality_page_feel", feel)).toEqual([]);
  expect(catalogProblems("quality_page_feel", { ...feel, inp: 240, inpRoute: "/", inpPart: "a", inpWait: 1, inpRun: 200, inpPaint: 39, slowTaps: 3 })).toEqual([]);
});
