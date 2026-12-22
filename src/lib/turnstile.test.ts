import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

/** The least page the module needs: a head that takes the script, and the widget's API. */
function page(script: "loads" | "blocked", solve?: (o: Record<string, (x?: string) => unknown>) => void) {
  const removed: string[] = [];
  const srcs: string[] = [];
  const win: Record<string, unknown> = {};
  vi.stubGlobal("window", win);
  vi.stubGlobal("document", {
    createElement: () => ({ remove() {} }),
    head: {
      append(el: { src: string; onload(): void; onerror(): void }) {
        srcs.push(el.src);
        if (script === "blocked") return queueMicrotask(() => el.onerror());
        win.turnstile = {
          render: (_: unknown, o: Record<string, (x?: string) => unknown>) => {
            solve?.(o);
            return "w1";
          },
          remove: (id: string) => removed.push(id),
        };
        queueMicrotask(() => el.onload());
      },
    },
  });
  return { removed, srcs };
}
const box = {} as HTMLElement;

describe("#403: the email sign-in's Turnstile token", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.useFakeTimers();
  });
  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it("answers the token, takes the widget away and loads the script once", async () => {
    const { removed, srcs } = page("loads", (o) => o.callback("tok"));
    const { captchaToken } = await import("./turnstile");
    expect(await captchaToken(box, "pt")).toBe("tok");
    vi.runAllTimers();
    expect(removed).toEqual(["w1"]);
    expect(await captchaToken(box, "pt")).toBe("tok");
    expect(srcs).toHaveLength(1);
  });

  it("a blocked script, a failed challenge or one nobody answers never holds the request", async () => {
    const blocked = page("blocked");
    let m = await import("./turnstile");
    expect(await m.captchaToken(box, "en")).toBeUndefined();
    expect(await m.captchaToken(box, "en")).toBeUndefined();
    expect(blocked.srcs).toHaveLength(2); // tried again

    vi.resetModules();
    page("loads", (o) => o["error-callback"]());
    m = await import("./turnstile");
    expect(await m.captchaToken(box, "en")).toBeUndefined();

    vi.resetModules();
    page("loads");
    m = await import("./turnstile");
    const silent = m.captchaToken(box, "en");
    await vi.advanceTimersByTimeAsync(60_000);
    expect(await silent).toBeUndefined();
  });
});
