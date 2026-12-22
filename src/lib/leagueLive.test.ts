/** v2.3.11 (#402): the league's wire notices a connection that died without closing. */
import { afterEach, expect, it, vi } from "vitest";

class FakeSocket {
  static OPEN = 1;
  static CONNECTING = 0;
  static all: FakeSocket[] = [];
  readyState = 1;
  sent: string[] = [];
  onopen?: () => void;
  onmessage?: (e: { data: string }) => void;
  onclose?: (e: { code: number }) => void;
  constructor(public url: string) {
    FakeSocket.all.push(this);
  }
  send(text: string) {
    this.sent.push(text);
  }
  close() {
    this.readyState = 3;
  }
  hello() {
    this.onopen?.();
    this.onmessage?.({ data: JSON.stringify({ t: "_ok", now: Date.now() }) });
  }
}

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

it("answered pings keep the connection; two in a row with no answer open a new one", async () => {
  vi.useFakeTimers();
  vi.stubEnv("NEXT_PUBLIC_ROOMS_URL", "wss://rooms.test");
  vi.stubGlobal("WebSocket", FakeSocket);
  const page = { visibilityState: "visible", addEventListener: () => {}, removeEventListener: () => {} };
  vi.stubGlobal("document", page);
  vi.stubGlobal("window", { ...page, location: { hostname: "localhost" } });
  vi.resetModules();
  const { openLiveRoom, liveRooms } = await import("./leagueLive");
  expect(liveRooms).toBeTruthy();
  const status: string[] = [];
  await openLiveRoom("room", { id: "me", key: "k", name: "Me" }, { onStatus: (s: string) => status.push(s), onOnline: () => {}, onMsg: () => {} } as never);
  const first = FakeSocket.all[0];
  first.hello();
  const pings = () => first.sent.filter((s) => s === "ping").length;
  for (let i = 1; i <= 5; i++) {
    while (pings() < i) await vi.advanceTimersByTimeAsync(1000);
    first.onmessage?.({ data: "pong" });
  }
  expect(FakeSocket.all).toHaveLength(1);
  await vi.advanceTimersByTimeAsync(300_000);
  expect(pings()).toBe(7);
  expect(first.readyState).toBe(3);
  expect(FakeSocket.all.length).toBeGreaterThan(1);
  FakeSocket.all.at(-1)!.hello();
  expect(status.at(-1)).toBe("live");
});
