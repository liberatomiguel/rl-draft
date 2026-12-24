/**
 * The training games' car and ball: pictures of the garage's own 3D models, one
 * WebP atlas in public/drills/ and the rectangles of its pictures in the manifest.
 *
 *   node scripts/build-drill-sprites.mjs --garage <path to rocket-draft-garage> [--chrome <exe>] [--keep]
 *
 * The page is drawn by a headless Chrome (or Edge) with three.js from the garage's
 * own node_modules: nothing 3D enters the game. The car comes twice: whole, with
 * grey paint, and its paint alone, which the game multiplies by the player's colour.
 */
import { build } from "esbuild";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import sharp from "sharp";

const arg = (k, d) => (process.argv.includes(k) ? process.argv[process.argv.indexOf(k) + 1] : d);
const garage = resolve(arg("--garage", "../rocket-draft-garage"));
const chrome = arg("--chrome", ["C:/Program Files/Google/Chrome/Application/chrome.exe", "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe", "/usr/bin/google-chrome"].find(existsSync));
const out = resolve("public/drills");

const PAGE = `
import * as THREE from "three";
import { Car, Materials, applyRim } from "./src/engine/car";
import { parseGlb } from "./src/engine/glb";
import { studio, rig } from "./src/engine/room";
import { flakes } from "./src/engine/flakes";
import { paintLivery } from "./src/engine/livery/livery";
import octane from "./models/octane.glb";
import ballGlb from "./models/ball.glb";

const RAD = Math.PI / 180;
const buf = (u) => u.buffer.slice(u.byteOffset, u.byteOffset + u.byteLength);
const gl = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true, premultipliedAlpha: false });
gl.setPixelRatio(1);
gl.setClearColor(0, 0);
gl.toneMapping = THREE.ACESFilmicToneMapping;
gl.toneMappingExposure = 1.12;
gl.shadowMap.enabled = true;
const scene = new THREE.Scene();
scene.environment = studio(gl);
scene.environmentIntensity = 0.95;
const lights = rig(2048);
scene.add(...lights);

const map = document.createElement("canvas");
map.width = map.height = 2048;
// White paint and near-black accents: multiplied by a colour, the accents stay dark.
const look = { car: "octane", primary: "#e4e6ea", secondary: "#161b28", decal: DECAL, club: null, finish: "gloss", wheels: "stock", wheelColor: null };
paintLivery(map, look);
const tex = new THREE.CanvasTexture(map);
tex.flipY = false;
tex.colorSpace = THREE.SRGBColorSpace;
tex.anisotropy = 8;
const mats = new Materials(tex, tex, flakes(gl).target.texture);
mats.setFinish(look);
applyRim(mats, look);
mats.vent.color.set("#ffffff");
const car = new Car(parseGlb(buf(octane)), "octane", mats);
scene.add(car.group);
const box = new THREE.Box3().setFromObject(car.group);

const SS = 3;
const shots = [];
function shoot(name, w, h, cam) {
  gl.setSize(w * SS, h * SS, false);
  gl.render(scene, cam);
  const c = document.createElement("canvas");
  c.width = w; c.height = h;
  const x = c.getContext("2d");
  x.imageSmoothingQuality = "high";
  x.drawImage(gl.domElement, 0, 0, w, h);
  shots.push({ name, w, h, url: c.toDataURL("image/png") });
}
const isPaint = (m) => m.material === mats.paint;
function both(name, w, h, cam) {
  shoot(name, w, h, cam);
  const was = [];
  car.group.traverse((o) => { if (o.isMesh && !isPaint(o)) { was.push([o, o.material]); o.material = new THREE.MeshBasicMaterial({ colorWrite: false }); } });
  shoot(name + "-paint", w, h, cam);
  for (const [o, m] of was) o.material = m;
}
const ortho = (w, h, from, to, up = [0, 1, 0]) => {
  const c = new THREE.OrthographicCamera(-w / 2, w / 2, h / 2, -h / 2, 0.1, 40);
  c.up.set(...up);
  c.position.set(...from);
  c.lookAt(...to);
  return c;
};
const mid = box.getCenter(new THREE.Vector3());
const size = box.getSize(new THREE.Vector3());
const L = size.z, H = size.y, W = size.x;

// From the side, nose to the right, the camera a little above. The picture spans 1.16 car lengths.
{
  const w = L * 1.16, h = w * 0.55, a = 7 * RAD;
  both("side", 440, 242, ortho(w, h, [mid.x - 10 * Math.cos(a), mid.y + 10 * Math.sin(a), mid.z], mid.toArray()));
}
// From above, nose up.
{
  const h = L * 1.16, w = h * 0.8;
  both("top", 208, 260, ortho(w, h, [mid.x, 12, mid.z], mid.toArray(), [0, 0, 1]));
}
// From behind and above, turned in steps; and coming at him.
const persp = (yaw, pitch, dist) => {
  const c = new THREE.PerspectiveCamera(15.4, 4 / 3, 0.1, 60);
  const y = (180 + yaw) * RAD, p = pitch * RAD;
  c.position.set(Math.sin(y) * Math.cos(p) * dist, Math.sin(p) * dist, Math.cos(y) * Math.cos(p) * dist).add(mid);
  c.lookAt(mid);
  return c;
};
for (const yaw of [-60, -40, -20, 0, 20, 40, 60]) both("back" + yaw, 280, 210, persp(yaw, 13, 7.2));
for (const yaw of [150, 180, 210]) both("front" + yaw, 280, 210, persp(yaw, 9, 7.2));

// The ball, evenly lit: the game adds the light, so it stays in place while the ball rolls.
scene.remove(car.group, ...lights);
scene.environment = null;
gl.toneMapping = THREE.NoToneMapping;
scene.add(new THREE.AmbientLight(0xffffff, 3.1));
const ball = new THREE.Group();
const model = parseGlb(buf(ballGlb));
// Lighter than the kit's: it has to read on a night-blue pitch at 40 pixels.
const BALL = { BodyPaint: "#eef1f7", BallFrameSteel: "#a9b4c8", BallHoneycomb: "#66728c", TrimDark: "#2b3347", BoostGlow: "#ffffff" };
for (const p of model.parts) {
  const m = new THREE.Mesh(p.geometry, new THREE.MeshLambertMaterial({ color: BALL[p.material] }));
  m.position.copy(model.at.get(p.node));
  m.position.y -= 0.532;
  ball.add(m);
}
scene.add(ball);
const bb = new THREE.Box3().setFromObject(ball).getSize(new THREE.Vector3());
const flat = ortho(bb.x * 1.03, bb.x * 1.03, [0, 0, 10], [0, 0, 0]);
// Half a turn, forward: the other half looks the same.
for (let i = 0; i < 12; i++) {
  ball.rotation.set((i / 12) * Math.PI, 0, 0);
  shoot("ball" + i, 160, 160, flat);
}
// Turned off its axes, for the side views, where the game turns the picture itself.
ball.rotation.set(0.62, 0.5, 0.2);
shoot("ball", 200, 200, flat);
document.getElementById("out").textContent = JSON.stringify({ size: [L, H, W], ball: bb.toArray(), parts: model.parts.map((p) => p.material), shots });
document.title = "done";
`;

const tmp = mkdtempSync(join(tmpdir(), "drill-sprites-"));
const js = await build({
  stdin: { contents: PAGE, resolveDir: garage, loader: "ts" },
  bundle: true,
  write: false,
  format: "iife",
  minify: true,
  loader: { ".glb": "binary" },
  define: { DECAL: JSON.stringify(arg("--decal", "stripes")) },
});
writeFileSync(join(tmp, "page.js"), js.outputFiles[0].contents);
writeFileSync(join(tmp, "page.html"), `<!doctype html><meta charset="utf-8"><pre id="out"></pre><script src="page.js"></script>`);
const dom = execFileSync(chrome, ["--headless=new", "--disable-gpu-sandbox", "--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--allow-file-access-from-files", `--user-data-dir=${join(tmp, "profile")}`, "--virtual-time-budget=60000", "--dump-dom", pathToFileURL(join(tmp, "page.html")).href], { maxBuffer: 1 << 28, encoding: "utf8" });
const text = dom.match(/<pre id="out">([\s\S]*?)<\/pre>/)?.[1];
if (!text) throw new Error("The page drew nothing");
const { size, ball, parts, shots } = JSON.parse(text.replaceAll("&amp;", "&"));
console.log("car", size.map((v) => v.toFixed(2)).join(" x "), " ball", ball.map((v) => v.toFixed(2)).join(" x "), new Set(parts));

// Shelves: tallest first.
const WIDE = 1120;
const at = {};
let x = 0, y = 0, row = 0;
for (const s of [...shots].sort((a, b) => b.h - a.h)) {
  if (x + s.w > WIDE) [x, y, row] = [0, y + row + 2, 0];
  at[s.name] = [x, y, s.w, s.h];
  x += s.w + 2;
  row = Math.max(row, s.h);
}
const png = await sharp({ create: { width: WIDE, height: y + row, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
  .composite(shots.map((s) => ({ input: Buffer.from(s.url.split(",")[1], "base64"), left: at[s.name][0], top: at[s.name][1] })))
  .png()
  .toBuffer();
const webp = await sharp(png).webp({ quality: 84, alphaQuality: 90, effort: 6 }).toBuffer();
mkdirSync(out, { recursive: true });
for (const f of readdirSync(out)) if (/^atlas\.[0-9a-f]{8}\.webp$/.test(f)) rmSync(join(out, f));
const file = `atlas.${createHash("sha256").update(webp).digest("hex").slice(0, 8)}.webp`;
writeFileSync(join(out, file), webp);
writeFileSync(join(out, "manifest.json"), `${JSON.stringify({ file, at })}\n`);
if (arg("--png")) writeFileSync(arg("--png"), png);
if (!process.argv.includes("--keep")) rmSync(tmp, { recursive: true, force: true });
console.log(`${file}  ${(webp.length / 1024).toFixed(1)} KB  ${WIDE} x ${y + row}`);
