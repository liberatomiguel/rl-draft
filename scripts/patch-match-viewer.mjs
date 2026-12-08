#!/usr/bin/env node
/**
 * v2.3.0-rc.12 to rc.15: the match viewer's goal replay, kickoff, highlights and final whistle, patched into the built bundle.
 *
 * The viewer is built in its own repo (rocket-draft-match-viewer), which is not on this machine, so
 * this script applies the change to the shipped bundle (`public/match-viewer/viewer.*.js`, 0.7.1)
 * as exact text replacements and writes a new content-named file plus the manifest (0.7.2). Every
 * replacement must match exactly once, or nothing is written. Port the same change to the viewer's
 * source (renderer.ts / player.ts) before its next build, or that build will drop it.
 *
 * What it changes (DESIGN-DECISIONS #362):
 *  1. The 3-2-1 camera no longer steps. The broadcast camera follows the ball averaged over the last
 *     3.2 s (16 samples, 0.2 s apart). At a kickoff the ball jumps from the net to the centre, so
 *     each sample crossed that jump at its own moment and the camera moved in 16 steps of up to 700
 *     units, one every 0.2 s of game time, through the whole countdown. Samples are now clamped to
 *     the start of the current kickoff, so the camera is framed on the kickoff at once.
 *  2. The replay ends on the kickoff's first frame (was 0.2 s before, which showed the old goal
 *     scene unfaded for a moment) and the kickoff fades in from it.
 *  3. A replay camera: closer, behind the play and turned toward the goal being scored on, following
 *     the ball over a short window (0.54 s) so it keeps up with the shot.
 *  4. The replay plays the build-up at the chosen speed and slows to a quarter of it around the
 *     scorer's last touch (as in Rocket League). The playback clock runs slower during a replay
 *     (the goal pause is dead time) so the replay has room; nothing else in the game moves.
 *
 *   node scripts/patch-match-viewer.mjs            (from the repo root; idempotent check: refuses a patched file)
 */
import { createHash } from "node:crypto";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync, unlinkSync } from "node:fs";
import { join } from "node:path";

const DIR = "public/match-viewer";
// The patch always starts from the shipped 0.7.1 bundle, read from git history (rc.11), so it can be
// re-run after a tuning change. A viewer newer than this patch's own means the source repo shipped:
// port the change there instead.
const BASE = { rev: "3d4289b7", file: "viewer.SUKAIDES.js", version: "0.7.1" };
const VERSION = "0.7.5";
const manifest = JSON.parse(readFileSync(join(DIR, "manifest.json"), "utf8"));
if (!["0.7.1", "0.7.2", "0.7.3", "0.7.4", VERSION].includes(manifest.version)) {
  console.error(`patch-match-viewer: expects viewer 0.7.1 (or this patch's own), found ${manifest.version}`);
  process.exit(1);
}
let src = execFileSync("git", ["show", `${BASE.rev}:${DIR}/${BASE.file}`], { encoding: "utf8", maxBuffer: 64 << 20 });

/** Replay timing and camera numbers (world units: the arena is 8192 x 10240, uu). */
const R = {
  slow: 0.25, // world speed at the touch, as a share of the replay's own pace
  slowBefore: 0.3, // slow-motion holds from this long before the touch...
  slowAfter: 0.4, // ...to this long after it
  ramp: 0.3, // eased in and out over this long
  back: 5, // the build-up shown before the goal (the viewer's own replay showed 3.6 s)
  touchLead: 2, // a scorer's touch earlier than that pulls the start back to show the touch...
  maxBack: 7.5, // ...but never more than this before the goal
  wallMin: 8, // a replay lasts 8 to 10 s on screen (Miguel, rc.14), whatever the clip's own length...
  wallMax: 10,
  wallAt: 1.5, // ...at this speed and slower; above it, shorter in proportion (2x: 6 to 7.5 s)
};

/** Highlights: the clips (s of game time before / after the moment) and the cut between them. */
const H = {
  before: 10, // a goal clip starts this long before the goal (was 8.5)
  saveBefore: 6, // a save clip (was 4.5 / 1.6)
  saveAfter: 2.6,
  kickoffAfter: 4.5, // the opening kickoff (was 3.2)
  end: 6, // the end of the game (was 4.5)
  restart: 1.3, // after a goal: the replay, the 3-2-1 and this much of the kickoff, then the next clip
  dipOut: 0.32, // the picture fades to dark over this long (s on screen) before a cut...
  dipIn: 0.5, // ...and fades back in over this long...
  dipHold: 0.16, // ...after holding dark for this long
};

/**
 * Replay camera framing. The arena model is unfinished above the walls (stands and roof), so the
 * camera tilts down until the top edge of the picture meets the far wall below `top` (uu: the
 * stands start just above the goal, about 750). The ball always stays in the picture: it wins over the tilt on a high aerial.
 */
const CAM = { top: 950, height: 980, lift: 0.75, maxHeight: 1950, ballMargin: 0.09 };

// The new renderer methods (class `al`), inserted before worldTime().
const METHODS = `segAt(e,t){let s=this.segStart;if(!s||!s.length)return 0;let f=Math.floor(t*e.hz);f=f<0?0:f>=s.length?s.length-1:f;return s[f]}replayAt(e){let t=this.replays;for(let n=0;n<t.length;n+=8)if(e>=t[n]&&e<t[n+1])return n;return-1}rateAt(e,sp){if(this.reduced)return sp;let n=this.replayAt(e);if(n<0)return sp;let t=this.replays;return(t[n+1]-t[n])/(t[n+5]*Math.min(1,${R.wallAt}/sp))}sinceReplay(e){let t=this.replays;for(let n=0;n<t.length;n+=8)if(e>=t[n+1]&&e<t[n+1]+.6)return e-t[n+1];return-1}replayCam(e,t){let g=this.rgoal;if(!g||!e)return!1;let n=this.cam,W=this.w,H=this.h,asp=W/H,o=this.tmp3,s0=this.segAt(e,t),bx=0,by=0,bz=0,a=0;for(let l=0;l<10;l++){let c=Math.exp(-l*.06/.18),q=t-l*.06;q<s0&&(q=s0),xu(e,q,o),bx+=o[0]*c,by+=o[1]*c,bz+=o[2]*c,a+=c}bx/=a,by/=a,bz/=a;let sg=g.y!==void 0?g.y>=0?1:-1:(g.team??0)===0?1:-1,gy=sg*Ae.backY,ny=sg*(Ae.backY+Ae.goalDepth+600),dx=bx,dy=by-ny,dl=Math.hypot(dx,dy)||1;dx/=dl,dy/=dl;let ax=dx*.5,ay=dy*.5-sg,al2=Math.hypot(ax,ay)||1;ax/=al2,ay/=al2;let far=Math.min(1,dl/5200),dist=(2650+1700*far)*(asp<1?.78:1),cx=bx+ax*dist-bx*.18,cy=by+ay*dist,cz=${CAM.height}+bz*${CAM.lift}+420*far;cx=cx>3650?3650:cx<-3650?-3650:cx,cy=cy>4850?4850:cy<-4850?-4850:cy,cz=cz>${CAM.maxHeight}?${CAM.maxHeight}:cz;let k=.32+.1*(1-far),tx=bx+(0-bx)*k,ty=by+(gy-by)*k,tz=bz*.65+280*.35;this.tx=bx,this.ty=by,this.tz=0;let fv=46*Cu,S=asp<16/9?Math.pow(16/9/asp,.5):1,fh=Math.atan(Math.tan(fv/2)*S),hx=tx-cx,hy=ty-cy,h=Math.hypot(hx,hy)||1,p=Math.atan2(cz-tz,h),ux=hx/h,uy=hy/h,dw=Math.abs(uy)>.02?(gy-cy)/uy:1e5;Math.abs(ux)>.02&&(dw=Math.min(dw,((ux>0?Ae.sideX:-Ae.sideX)-cx)/ux));dw<1&&(dw=1);let pm=fh-Math.atan((${CAM.top}-cz)/dw),eb=Math.atan2(bz-cz,Math.hypot(bx-cx,by-cy)||1),px=fh-eb-${CAM.ballMargin};p<pm&&(p=pm),p>px&&(p=px),tz=cz-h*Math.tan(p);n.set(cx,cy,cz,tx,ty,tz,0,0,1,2*fh,W,H);return!0}`;

// The replay windows: [from, to, goal t, w0, w1, rate, warp index, goal index] per goal, with a warp
// table each (world time at evenly spaced replay progress). Inserted before u_().
const BUILD = `function rdReplays_(s,e,R){let t=[],w=[];for(let gi=0;gi<e.length;gi++){let n=e[gi],i=Math.max(0,Math.min(s.frames-1,Math.ceil(n.t*s.hz)));for(;i<s.frames&&s.phase[i]===2;)i++;if(i>=s.frames||s.phase[i]!==0&&s.phase[i]!==3)continue;let r=n.t+Ki.from,o=i/s.hz;if(s.phase[i]===3)for(let v of s.events)v.type==="end"&&v.t<o&&(o=v.t);if(o-r<Ki.min)continue;let tl=NaN;if(n.car!==void 0)for(let j=s.events.length-1;j>=0;j--){let v=s.events[j];if(v.type!=="touch"||v.t>n.t+.05)continue;if(v.t<n.t-R.maxBack)break;if(v.car===n.car){tl=v.t;break}}let w0=n.t-R.back,w1=n.t+Ki.after;tl===tl&&tl-R.touchLead<w0&&(w0=Math.max(n.t-R.maxBack,tl-R.touchLead));let sl=tl===tl&&tl>=w0+.3,N=480,C=new Float64Array(N+1),du=(w1-w0)/N;for(let j=1;j<=N;j++){let u=w0+(j-.5)*du,v=1;if(sl){let a=tl-R.slowBefore,b=tl+R.slowAfter,m=u<a?(u<a-R.ramp?0:.5-.5*Math.cos(Math.PI*(u-(a-R.ramp))/R.ramp)):u<=b?1:u<b+R.ramp?.5+.5*Math.cos(Math.PI*(u-b)/R.ramp):0;v=1-(1-R.slow)*m}C[j]=C[j-1]+du/v}let tot=C[N],M=241,T=new Float32Array(M),j=0;for(let q=0;q<M;q++){let c=tot*q/(M-1);for(;j<N-1&&C[j+1]<c;)j++;let f=(c-C[j])/((C[j+1]-C[j])||1);T[q]=w0+(j+(f<0?0:f>1?1:f))*du}let k=Math.max(R.wallMin,Math.min(R.wallMax,tot));t.push(r,o,n.t,w0,w1,k,w.length,gi),w.push(T)}return{r:new Float64Array(t),w}}function rdSeg_(s){let n=s.frames,q=new Float32Array(n),c=0;for(let i=0;i<n;i++)s.phase[i]===0&&(i===0||s.phase[i-1]!==0)&&(c=i/s.hz),q[i]=c;return q}`;

const edits = [
  // Constants: the replay ends on the kickoff's first frame.
  ["Ki={from:1.8,end:.2,back:3.6,after:.55,fade:.18,min:1.5}", "Ki={from:1.8,end:0,back:3.6,after:.55,fade:.18,min:1.5}"],
  // setRecording: replay windows with their warps, and each frame's kickoff start.
  [
    "this.replays=u_(e,this.goals),",
    `this.replays=(()=>{let q=rdReplays_(e,this.goals,${JSON.stringify(R)});this.rwarp=q.w;return q.r})(),this.segStart=rdSeg_(e),`,
  ],
  // followBall: never average across a kickoff reset.
  [
    "followBall(e,t){let n=0,i=0,r=0;if(e){let o=this.tmp3,a=0;for(let l=0;l<16;l++){let c=Math.exp(-l*.2/.8);xu(e,t-l*.2,o),",
    "followBall(e,t){let n=0,i=0,r=0;if(e){let o=this.tmp3,a=0,s0=this.segAt(e,t);for(let l=0;l<16;l++){let c=Math.exp(-l*.2/.8),q=t-l*.2;q<s0&&(q=s0),xu(e,q,o),",
  ],
  // placeCamera: the replay has its own camera (not in the tactical views).
  [
    "return}this.followBall(e,t);let l=this.tmp3[0],c=this.tmp3[1],h=this.tmp3[2];if(this.mode===\"vertical\")",
    "return}if(this.replayK>=0&&this.replayCam(e,t))return;this.followBall(e,t);let l=this.tmp3[0],c=this.tmp3[1],h=this.tmp3[2];if(this.mode===\"vertical\")",
  ],
  // worldTime: the warped replay clock (slow motion at the scorer's last touch).
  [
    "worldTime(e){if(this.replayK=-1,this.reduced)return e;let t=this.replays;for(let n=0;n<t.length;n+=3){if(e<t[n]||e>=t[n+1])continue;let i=(e-t[n])/(t[n+1]-t[n]);this.replayK=i;let r=i+.3*i*(1-i);return t[n+2]-Ki.back+(Ki.back+Ki.after)*r}return e}",
    METHODS +
      "worldTime(e){if(this.replayK=-1,this.rgoal=null,this.reduced)return e;let n=this.replayAt(e);if(n<0)return e;let t=this.replays,i=(e-t[n])/(t[n+1]-t[n]);this.replayK=i,this.rgoal=this.goals[t[n+7]]??null;let T=this.rwarp[t[n+6]],x=i*(T.length-1),j=Math.floor(x);if(j>=T.length-1)return T[T.length-1];return T[j]+(T[j+1]-T[j])*(x-j)}",
  ],
  // replayWindowLength: the new stride.
  [
    "replayWindowLength(e){let t=this.replays;for(let n=0;n<t.length;n+=3)",
    "replayWindowLength(e){let t=this.replays;for(let n=0;n<t.length;n+=8)",
  ],
  // draw: the kickoff fades in from the replay.
  [
    "M<Ki.fade&&(n.globalAlpha=.9*(1-M/Ki.fade),n.fillStyle=fn.page,n.fillRect(0,0,this.w,this.h),n.globalAlpha=1)}",
    "M<Ki.fade&&(n.globalAlpha=.9*(1-M/Ki.fade),n.fillStyle=fn.page,n.fillRect(0,0,this.w,this.h),n.globalAlpha=1)}else if(!this.reduced){let q=this.sinceReplay(o),F=Ki.fade*1.6;q>=0&&q<F&&(n.globalAlpha=.9*(1-q/F),n.fillStyle=fn.page,n.fillRect(0,0,this.w,this.h),n.globalAlpha=1)}",
  ],
  // The replay builder sits beside the old one (left in place, unused).
  ["function u_(s,e){", BUILD + "function u_(s,e){"],
  // Player: the clock runs at the replay's own rate during a replay (both modes); in highlights the
  // picture dips to dark before a cut.
  [
    "this.paused||(this.time=Math.min(this.time+e*this.speed,Math.min(a.to,r))),this.time>=a.to-1e-6)",
    "this.paused||(this.time=Math.min(this.time+e*this.renderer.rateAt(this.time,this.speed),Math.min(a.to,r))),this.dip(o[this.clipIdx+1]?a.to-this.time:1/0),this.time>=a.to-1e-6)",
  ],
  [
    "this.buffering=!1,this.paused||(this.time=Math.min(r,this.time+e*this.speed))}",
    "this.buffering=!1,this.paused||(this.time=Math.min(r,this.time+e*this.renderer.rateAt(this.time,this.speed)))}",
  ],
  // The cut: a dip to dark (out, hold, in) in place of a flash to dark.
  [
    "cut(){if(typeof matchMedia",
    `dip(e){if(this.dipOff===void 0&&(this.dipOff=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches),this.dipOff)return;let w=e/Math.max(.25,this.speed),v=this.veil;w<${H.dipOut}?(v.style.transition="none",v.style.opacity=String(Math.min(1,1-w/${H.dipOut})),this.dipping=!0):this.dipping&&(v.style.transition="none",v.style.opacity="0",this.dipping=!1)}cut(){this.dipping=!1;if(typeof matchMedia`,
  ],
  [
    'e.style.transition="opacity .32s ease-out",e.style.opacity="0"}',
    `e.style.transition="opacity ${H.dipIn}s ease-out ${H.dipHold}s",e.style.opacity="0"}`,
  ],
  // A new game or a new mode never keeps a half-dark picture.
  [
    "setMode(e){this.mode=e,this.clipIdx=0,this.emit(!0)}",
    'setMode(e){this.mode=e,this.clipIdx=0,this.dipping=!1,this.veil.style.opacity="0",this.emit(!0)}',
  ],
  [
    "load(e,t=this.mode,n){this.stopRun(),",
    'load(e,t=this.mode,n){this.stopRun(),this.dipping=!1,this.veil.style.opacity="0",',
  ],
  // The game ends (and the picture freezes) the moment the ball touches the ground at 0:00, as in
  // Rocket League. The recording runs 2 s past the "end" event (cars and ball still moving), which
  // used to play before the result.
  [
    "get duration(){return this.rec?(this.rec.frames-1)/this.rec.hz:0}",
    'get duration(){return this.rec?rdEnd_(this.rec):0}',
  ],
  [
    "function __(s,e,t){let n=(s.frames-1)/s.hz,",
    'function rdEnd_(s){let e=(s.frames-1)/s.hz,t=s.events;for(let n=t.length-1;n>=0;n--)if(t[n].type==="end")return Math.min(e,t[n].t);return e}function __(s,e,t){let n=rdEnd_(s),',
  ],
  // Highlights: longer clips...
  [
    "Ms={before:8.5,saveBefore:4.5,saveAfter:1.6,kickoffAfter:3.2,end:4.5,merge:1.2,saves:3}",
    `Ms={before:${H.before},saveBefore:${H.saveBefore},saveAfter:${H.saveAfter},kickoffAfter:${H.kickoffAfter},end:${H.end},merge:1.2,saves:3,restart:${H.restart}}`,
  ],
  // ...and a goal clip runs on through its whole replay and the 3-2-1 into the kickoff (it ended 0.2 s
  // before the replay did, so the replay was cut short).
  [
    "let f=u<s.frames?u/s.hz-.2:n;",
    "let f=n;if(u<s.frames){let v=u;for(;v<s.frames&&s.phase[v]===0;)v++;f=Math.min(n,v/s.hz+Ms.restart)}",
  ],
];

for (const [from, to] of edits) {
  const at = src.indexOf(from);
  if (at < 0 || src.indexOf(from, at + 1) >= 0) {
    console.error(`patch-match-viewer: expected exactly one match for:\n  ${from.slice(0, 120)}`);
    process.exit(1);
  }
  src = src.replace(from, () => to);
}

const hash = createHash("sha256").update(src).digest("base64").replace(/[^A-Za-z0-9]/g, "").slice(0, 8).toUpperCase();
const name = `viewer.${hash}.js`;
writeFileSync(join(DIR, name), src);
if (manifest.viewer !== name && existsSync(join(DIR, manifest.viewer))) unlinkSync(join(DIR, manifest.viewer));
const next = { ...manifest, version: VERSION, viewer: name };
writeFileSync(join(DIR, "manifest.json"), JSON.stringify(next, null, 2) + "\n");
console.log(`patch-match-viewer: ${BASE.file} (${BASE.version}) -> ${name} (${VERSION})`);
