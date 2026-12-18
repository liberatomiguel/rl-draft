// Integration test of the rooms Worker: node rooms-test.mjs ws://127.0.0.1:8789 [origin]
const BASE = process.argv[2];
const ORIGIN = process.argv[3] ?? "http://localhost:3000";
const ROOM = "t" + Math.random().toString(36).slice(2, 8).padEnd(6, "0");
// Over the internet (wss) every wait is longer than on a local server.
const SLOW = BASE.startsWith("wss:") ? 3 : 1;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms * SLOW));
const results = [];
const check = (name, ok, extra = "") => { results.push(`${ok ? "PASS" : "FAIL"} ${name}${extra ? " — " + extra : ""}`); };

function client(id, key, origin = ORIGIN) {
  const c = { id, got: [], closed: null, ok: false, online: [] };
  c.ws = new WebSocket(`${BASE}/r/${ROOM}`, { headers: { Origin: origin } });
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

for (const c of [G, G2, H2]) c.ws.close();
await sleep(200);
console.log(`room ${ROOM}`);
console.log(results.join("\n"));
process.exit(results.some((r) => r.startsWith("FAIL")) ? 1 : 0);
