#!/usr/bin/env node
/**
 * v2.3.0-rc.12: the match viewer's goal replay and kickoff, patched into the built bundle.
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
import { readFileSync, writeFileSync, unlinkSync } from "node:fs";
import { join } from "node:path";

const DIR = "public/match-viewer";
const manifest = JSON.parse(readFileSync(join(DIR, "manifest.json"), "utf8"));
if (manifest.version !== "0.7.1") {
  console.error(`patch-match-viewer: expects viewer 0.7.1, found ${manifest.version}`);
  process.exit(1);
}
let src = readFileSync(join(DIR, manifest.viewer), "utf8");

/** Replay timing and camera numbers (world units: the arena is 8192 x 10240, uu). */
const R = {
  slow: 0.25, // world speed at the touch, as a share of the replay's own pace
  slowBefore: 0.3, // slow-motion holds from this long before the touch...
  slowAfter: 0.4, // ...to this long after it
  ramp: 0.3, // eased in and out over this long
  touchLead: 1.3, // a touch earlier than the usual 3.6 s build-up pulls the start back to show it...
  maxBack: 6, // ...but never more than this before the goal
  minRate: 0.35, // the playback clock never runs slower than this during a replay
};

// The new renderer methods (class `al`), inserted before worldTime().
const METHODS = `segAt(e,t){let s=this.segStart;if(!s||!s.length)return 0;let f=Math.floor(t*e.hz);f=f<0?0:f>=s.length?s.length-1:f;return s[f]}replayAt(e){let t=this.replays;for(let n=0;n<t.length;n+=8)if(e>=t[n]&&e<t[n+1])return n;return-1}rateAt(e){if(this.reduced)return 1;let n=this.replayAt(e);return n<0?1:this.replays[n+5]}sinceReplay(e){let t=this.replays;for(let n=0;n<t.length;n+=8)if(e>=t[n+1]&&e<t[n+1]+.6)return e-t[n+1];return-1}replayCam(e,t){let g=this.rgoal;if(!g||!e)return!1;let n=this.cam,W=this.w,H=this.h,asp=W/H,o=this.tmp3,s0=this.segAt(e,t),bx=0,by=0,bz=0,a=0;for(let l=0;l<10;l++){let c=Math.exp(-l*.06/.18),q=t-l*.06;q<s0&&(q=s0),xu(e,q,o),bx+=o[0]*c,by+=o[1]*c,bz+=o[2]*c,a+=c}bx/=a,by/=a,bz/=a;let sg=g.y!==void 0?g.y>=0?1:-1:(g.team??0)===0?1:-1,gy=sg*Ae.backY,ny=sg*(Ae.backY+Ae.goalDepth+600),dx=bx,dy=by-ny,dl=Math.hypot(dx,dy)||1;dx/=dl,dy/=dl;let ax=dx*.5,ay=dy*.5-sg,al2=Math.hypot(ax,ay)||1;ax/=al2,ay/=al2;let far=Math.min(1,dl/5200),dist=(2650+1700*far)*(asp<1?.78:1),cx=bx+ax*dist-bx*.18,cy=by+ay*dist,cz=700+bz*.4+420*far;cx=cx>3650?3650:cx<-3650?-3650:cx,cy=cy>4850?4850:cy<-4850?-4850:cy,cz=cz>1750?1750:cz;let k=.32+.1*(1-far),tx=bx+(0-bx)*k,ty=by+(gy-by)*k,tz=bz*.65+280*.35;this.tx=bx,this.ty=by,this.tz=0;let fv=46*Cu,S=asp<16/9?Math.pow(16/9/asp,.5):1;n.set(cx,cy,cz,tx,ty,tz,0,0,1,2*Math.atan(Math.tan(fv/2)*S),W,H);return!0}`;

// The replay windows: [from, to, goal t, w0, w1, rate, warp index, goal index] per goal, with a warp
// table each (world time at evenly spaced replay progress). Inserted before u_().
const BUILD = `function rdReplays_(s,e,R){let t=[],w=[];for(let gi=0;gi<e.length;gi++){let n=e[gi],i=Math.max(0,Math.min(s.frames-1,Math.ceil(n.t*s.hz)));for(;i<s.frames&&s.phase[i]===2;)i++;if(i>=s.frames||s.phase[i]!==0)continue;let r=n.t+Ki.from,o=i/s.hz;if(o-r<Ki.min)continue;let tl=NaN;if(n.car!==void 0)for(let j=s.events.length-1;j>=0;j--){let v=s.events[j];if(v.type!=="touch"||v.t>n.t+.05)continue;if(v.t<n.t-R.maxBack)break;if(v.car===n.car){tl=v.t;break}}let w0=n.t-Ki.back,w1=n.t+Ki.after;tl===tl&&tl-R.touchLead<w0&&(w0=Math.max(n.t-R.maxBack,tl-R.touchLead));let sl=tl===tl&&tl>=w0+.3,N=480,C=new Float64Array(N+1),du=(w1-w0)/N;for(let j=1;j<=N;j++){let u=w0+(j-.5)*du,v=1;if(sl){let a=tl-R.slowBefore,b=tl+R.slowAfter,m=u<a?(u<a-R.ramp?0:.5-.5*Math.cos(Math.PI*(u-(a-R.ramp))/R.ramp)):u<=b?1:u<b+R.ramp?.5+.5*Math.cos(Math.PI*(u-b)/R.ramp):0;v=1-(1-R.slow)*m}C[j]=C[j-1]+du/v}let tot=C[N],M=241,T=new Float32Array(M),j=0;for(let q=0;q<M;q++){let c=tot*q/(M-1);for(;j<N-1&&C[j+1]<c;)j++;let f=(c-C[j])/((C[j+1]-C[j])||1);T[q]=w0+(j+(f<0?0:f>1?1:f))*du}let k=Math.max(R.minRate,Math.min(1,(o-r)/tot));t.push(r,o,n.t,w0,w1,k,w.length,gi),w.push(T)}return{r:new Float64Array(t),w}}function rdSeg_(s){let n=s.frames,q=new Float32Array(n),c=0;for(let i=0;i<n;i++)s.phase[i]===0&&(i===0||s.phase[i-1]!==0)&&(c=i/s.hz),q[i]=c;return q}`;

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
  // Player: the clock runs at the replay's rate during a replay (both modes).
  [
    "this.paused||(this.time=Math.min(this.time+e*this.speed,Math.min(a.to,r)))",
    "this.paused||(this.time=Math.min(this.time+e*this.speed*this.renderer.rateAt(this.time),Math.min(a.to,r)))",
  ],
  [
    "this.buffering=!1,this.paused||(this.time=Math.min(r,this.time+e*this.speed))}",
    "this.buffering=!1,this.paused||(this.time=Math.min(r,this.time+e*this.speed*this.renderer.rateAt(this.time)))}",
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
unlinkSync(join(DIR, manifest.viewer));
const next = { ...manifest, version: "0.7.2", viewer: name };
writeFileSync(join(DIR, "manifest.json"), JSON.stringify(next, null, 2) + "\n");
console.log(`patch-match-viewer: ${manifest.viewer} -> ${name} (0.7.2)`);
