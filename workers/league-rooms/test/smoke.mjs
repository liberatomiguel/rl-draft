// Integration test of the rooms Worker: node rooms-test.mjs ws://127.0.0.1:8789 [origin]
const BASE = process.argv[2];
const ORIGIN = process.argv[3] ?? "http://localhost:3000";
const ROOM = "t" + Math.random().toString(36).slice(2, 8).padEnd(6, "0");
// Over the internet (wss) every wait is longer than on a local server.
const SLOW = BASE.startsWith("wss:") ? 3 : 1;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms * SLOW));
// The Worker's own clocks (the organizer's grace) do not stretch with the network.
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const results = [];
const check = (name, ok, extra = "") => { results.push(`${ok ? "PASS" : "FAIL"} ${name}${extra ? " — " + extra : ""}`); };

function client(id, key, origin = ORIGIN, room = ROOM) {
  const c = { id, got: [], closed: null, ok: false, online: [] };
  c.ws = new WebSocket(`${BASE}/r/${room}`, { headers: { Origin: origin } });
  c.ws.onopen = () => c.ws.send(JSON.stringify({ t: "_hi", id, key, name: id }));
  c.ws.onmessage = (e) => {
    if (e.data === "pong") { c.got.push("pong"); return; }
    const m = JSON.parse(e.data);
    if (m.t === "_ok") { c.ok = true; c.now = m.now; }
    else if (m.t === "_on") c.online = m.ids;
    else c.got.push(m);
  };
  c.ws.onclose = (e) => { c.closed = e.code; };
  c.ws.onerror = () => { c.err = true; };
  c.send = (m) => c.ws.send(JSON.stringify(m));
  return c;
}

const K = (n) => n.repeat(32).slice(0, 32);
const H = client("phost0001", K("h"));
await sleep(400);
const G = client("pguest001", K("g"));
const G2 = client("pguest002", K("x"));
await sleep(500);
check("host and guests accepted", H.ok && G.ok && G2.ok);
check("the room's clock comes with the welcome", typeof H.now === "number" && Math.abs(H.now - Date.now()) < 60_000, String(H.now));
check("presence lists all three", ["phost0001", "pguest001", "pguest002"].every((x) => H.online.includes(x) && G.online.includes(x)), JSON.stringify(G.online));

H.send({ t: "state", from: "phost0001", state: { v: 1, host: "phost0001", invite: "x", rev: 1 } });
await sleep(300);
check("state reaches guests", G.got.some((m) => m.t === "state") && G2.got.some((m) => m.t === "state"));
check("host does not get its own state back", !H.got.some((m) => m.t === "state"));

G.send({ t: "entry", from: "phost0001", name: "g", team: "TEAMSECRET" });
await sleep(300);
const entry = H.got.find((m) => m.t === "entry");
check("entry reaches the organizer", !!entry);
check("sender id is stamped (spoofed from overwritten)", entry?.from === "pguest001", entry?.from);
check("another friend never sees the entry (sealed)", !G2.got.some((m) => m.t === "entry"));

G.send({ t: "ctl", from: "pguest001", step: 3, series: "g1", k: "all" });
await sleep(300);
check("a series control reaches the organizer only", H.got.some((m) => m.t === "ctl" && m.from === "pguest001" && m.k === "all") && !G2.got.some((m) => m.t === "ctl"));

G.send({ t: "set", from: "pguest001", ok: true });
await sleep(300);
check("a lobby ready reaches the organizer only", H.got.some((m) => m.t === "set" && m.from === "pguest001" && m.ok === true) && !G2.got.some((m) => m.t === "set"));

// v2.3.4: a friend who arrives gets the room as last sent, even if the organizer's page cannot answer.
H.send({ t: "state", from: "phost0001", state: { v: 1, host: "phost0001", invite: "x", rev: 2, phase: "lobby" } });
await sleep(300);
const LG = client("plateg001", K("q"));
for (let i = 0; i < 30 && !LG.got.some((m) => m.t === "state"); i++) await sleep(50);
const kept = LG.got.find((m) => m.t === "state");
check("a late friend gets the last room state on arrival", kept?.state?.rev === 2 && kept?.from === "phost0001", JSON.stringify(kept?.state));
check("that late friend got it only once (no hello sent)", LG.got.filter((m) => m.t === "state").length === 1);
LG.ws.close();
await sleep(200);

// v2.3.5: the room's chat. A seated friend's line goes to every screen (theirs included); a socket with no seat
// cannot talk; too fast is dropped; the organizer talks; a late arrival gets the last lines.
H.send({ t: "state", from: "phost0001", state: { v: 1, host: "phost0001", invite: "x", rev: 3, phase: "lobby", seats: [{ id: "phost0001" }, { id: "pguest001" }] } });
await sleep(300);
G.send({ t: "say", from: "phost0001", text: "  gl\u0007 hf  " });
// v2.3.7: a burst of five goes, the sixth waits.
for (let i = 1; i <= 4; i++) G.send({ t: "say", text: `quick ${i}` });
G.send({ t: "say", text: "too fast" });
await sleep(300);
const said = (c) => c.got.filter((m) => m.t === "say");
check("a seated friend's line reaches everyone, theirs included", [H, G, G2].every((c) => said(c).some((m) => m.text === "gl hf" && m.from === "pguest001")), JSON.stringify(said(G2)));
check("a burst of five lines goes through", [1, 2, 3, 4].every((i) => said(H).some((m) => m.text === `quick ${i}`)));
check("the sixth line of a burst is dropped", !said(H).some((m) => m.text === "too fast"));
G2.send({ t: "say", text: "not seated" });
H.send({ t: "say", q: "nice-shot" });
await sleep(6_200);
G.send({ t: "say", text: "x".repeat(500) });
await sleep(300);
check("a socket without a seat cannot talk", !said(H).some((m) => m.text === "not seated"));
check("the organizer's quick chat reaches the friends", said(G).some((m) => m.q === "nice-shot" && m.from === "phost0001"));
check("a long line is cut at 200", said(H).some((m) => m.from === "pguest001" && m.text?.length === 200));
const LC = client("platec001", K("c"));
for (let i = 0; i < 30 && !LC.got.some((m) => m.t === "_chat"); i++) await sleep(50);
const backlog = LC.got.find((m) => m.t === "_chat");
check("a late arrival gets the chat's last lines", backlog?.lines?.length === 7 && backlog.lines[0].text === "gl hf", JSON.stringify(backlog?.lines?.map((l) => l.text ?? l.q)));
LC.ws.close();
await sleep(200);

G2.send({ t: "state", from: "pguest002", state: { v: 1, host: "pguest002", invite: "x", rev: 99 } });
await sleep(300);
check("a friend cannot send room states", !G.got.some((m) => m.t === "state" && m.state.rev === 99) && !H.got.some((m) => m.t === "state"));

const IMP = client("phost0001", K("z"));
for (let i = 0; i < 30 && IMP.closed === null; i++) await sleep(50);
check("impostor with the organizer's id is refused (4003)", IMP.closed === 4003 && !IMP.ok, String(IMP.closed));

const BAD = client("pguest009", K("b"), "https://evil.example");
await sleep(500);
check("foreign origin refused", !BAD.ok && (BAD.err || BAD.closed !== null));

G.ws.send("ping");
await sleep(300);
check("ping answered", G.got.includes("pong"));

H.ws.close();
await sleep(500);
check("organizer leaving updates presence", !G.online.includes("phost0001") && G.online.includes("pguest001"), JSON.stringify(G.online));

const H2 = client("phost0001", K("h"));
for (let i = 0; i < 30 && !(H2.ok && G.online.includes("phost0001")); i++) await sleep(50);
check("organizer comes back with its key", H2.ok && G.online.includes("phost0001"));
check("the organizer is not sent its own kept state", !H2.got.some((m) => m.t === "state"));
G.send({ t: "hello", from: "pguest001" });
await sleep(300);
check("friends' messages reach the returning organizer", H2.got.some((m) => m.t === "hello" && m.from === "pguest001"));

// rate limit
const R = client("prate0001", K("r"));
await sleep(400);
for (let i = 0; i < 200; i++) R.send({ t: "hello" });
// The close can take a moment on a cold Worker: wait for it.
for (let i = 0; i < 30 && R.closed === null; i++) await sleep(100 * SLOW);
check("flooding socket is closed (4029)", R.closed === 4029, String(R.closed));

// v2.3.11 (#399): messages the room drops count against the pace too (no `t`, not JSON, over the size cap).
const R2 = client("prate0002", K("s"));
await sleep(400);
for (let i = 0; i < 200; i++) R2.ws.send(i % 2 ? "not json" : '{"a":1}');
for (let i = 0; i < 30 && R2.closed === null; i++) await sleep(100 * SLOW);
check("a flood of dropped messages is closed too (4029)", R2.closed === 4029, String(R2.closed));

// v2.3.11: one seat holds four sockets at most; the oldest gives way with a code the page does not retry.
const TABS = [];
for (let i = 0; i < 5; i++) {
  TABS.push(client("ptabs0001", K("t")));
  await sleep(150);
}
for (let i = 0; i < 30 && TABS[0].closed === null; i++) await sleep(50);
check("a fifth tab closes the oldest (4003), the rest stay", TABS[0].closed === 4003 && TABS.slice(1).every((t) => t.ok && t.closed === null), TABS.map((t) => t.closed).join());
TABS.forEach((t) => t.ws.close());

// v2.3.11: sockets that never claim a seat cannot keep a friend out of a full room.
const FULL = "f" + Math.random().toString(36).slice(2, 8).padEnd(6, "0");
const silent = Array.from({ length: 40 }, () => new WebSocket(`${BASE}/r/${FULL}`, { headers: { Origin: ORIGIN } }));
await sleep(1_500);
const early = client("pearly001", K("e"), ORIGIN, FULL);
await sleep(500);
check("a full room refuses while its sockets are fresh", !early.ok);
await wait(10_500);
const late = client("plate0001", K("l"), ORIGIN, FULL);
for (let i = 0; i < 30 && !late.ok; i++) await sleep(50);
check("a silent socket gives its place to a friend", late.ok);
silent.forEach((x) => x.close());
late.ws.close();

// The room's end (Miguel, 18/12): the organizer says bye and leaves; after the grace the room closes for everyone.
H2.send({ t: "bye" });
await sleep(100);
H2.ws.close();
await wait(3_000);
check("a bye is not relayed", !G.got.some((m) => m.t === "bye"));
check("friends stay while the organizer's grace runs", G.closed === null && !G.got.some((m) => m.t === "_closed"));
for (let i = 0; i < 60 && G.closed === null; i++) await wait(500);
check("the room closes once the grace is over (4010)", G.closed === 4010 && G.got.some((m) => m.t === "_closed"), String(G.closed));
check("every friend is told", G2.closed === 4010, String(G2.closed));
const LATE = client("plate0001", K("l"));
for (let i = 0; i < 40 && LATE.closed === null; i++) await sleep(100);
check("a late arrival is told and closed", LATE.closed === 4010 && LATE.got.some((m) => m.t === "_closed") && !LATE.ok, String(LATE.closed));
const H3 = client("phost0001", K("h"));
for (let i = 0; i < 40 && H3.closed === null; i++) await sleep(100);
check("the organizer cannot reopen it", H3.closed === 4010, String(H3.closed));

// A reload: bye, back within the grace, the room stays.
const ROOM2 = "u" + Math.random().toString(36).slice(2, 8).padEnd(6, "0");
const A = client("phost0002", K("a"), ORIGIN, ROOM2);
await sleep(400);
const B = client("pguest003", K("c"), ORIGIN, ROOM2);
await sleep(400);
A.send({ t: "state", from: "phost0002", state: { v: 1, host: "phost0002", invite: "y", rev: 1 } });
await sleep(300);
A.send({ t: "bye" });
await sleep(100);
A.ws.close();
await wait(2_000);
const A2 = client("phost0002", K("a"), ORIGIN, ROOM2);
for (let i = 0; i < 40 && !A2.ok; i++) await sleep(100);
await wait(17_000);
check("an organizer back within the grace keeps the room", A2.ok && A2.closed === null && B.closed === null && !B.got.some((m) => m.t === "_closed"), `${A2.closed} ${B.closed}`);

for (const c of [A2, B]) c.ws.close();
await sleep(200);
console.log(`rooms ${ROOM} ${ROOM2}`);
console.log(results.join("\n"));
process.exit(results.some((r) => r.startsWith("FAIL")) ? 1 : 0);
