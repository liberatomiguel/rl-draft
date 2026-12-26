#!/usr/bin/env node
/**
 * Viewer 0.11.0 to 0.11.1: what a player has LEARNED decides the mechanics he does (Player Career).
 *
 * The script's player gets an optional `mechs`: { [mechanic]: level 0..4 }. Without it (every other player, the manager
 * career, the Friends League) the simulation takes the same decisions as before, bit for bit. With it, each mechanic asks
 * `pf.m` (built once in the player's profile) instead of his general skill: 0 never, 1 rarely, 4 very often, and what he
 * learned is not held back by the skill minimums.
 *
 * The ids it reads: wavedash, speedflip, bump, dribble, flick, musty, aerial, airdribble, doubletap, sidewall, flipreset,
 * doublereset, backboard, shadow, infield, redirect (MECHS in src/config/playerCareer.ts). Moves too rare to be a
 * mechanic of their own come with two of them or with the top one: the air dribble that ends on the keeper (air dribble
 * and bump), the ball off his own backboard (double tap), the save from inside the net (backboard), the third reset.
 *
 * The 0.11.0 sources are not on this machine, so this patches the minified worker by exact text: a replacement that does
 * not match the times it says stops the script and nothing is written. Port it to the sim's profile and moves files
 * before the viewer's next build, or that build drops it.
 *
 *   node docs/viewer-patches/2026-12-26-player-mechanics.mjs [out dir]     (from the repo root; default public/match-viewer)
 */
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync, existsSync, unlinkSync } from "node:fs";
import { join } from "node:path";

const DIR = "public/match-viewer";
const OUT = process.argv[2] ?? DIR;
const FROM = "worker.MVIL4VUE.js";
const VERSION = "0.11.1";

/** By level: 0 never, 1 learning, 2 consistent, 3 specialist, 4 master. A pro of the sim is about 1 in `T.trick`. */
const T = {
  /** Times the chance of each aerial move (and of the save from inside the net). */
  trick: [0, 0.15, 0.5, 1.4, 4],
  /** Touches he may meet in the air. */
  aerial: [0, 0.35, 0.65, 0.9, 1],
  /** Windows (distances to the walls) of the aerial moves, by his best one. */
  ease: [1, 1, 1.25, 1.6, 2.2],
  /** Seconds he may be behind the first rival and still go for one of them. */
  slack: [0, 0, 0.05, 0.2, 0.4],
  /** How much he keeps the ball low and high (his habits, on top of what the plan asks). */
  low: [0.5, 0.8, 1, 1.4, 1.9],
  high: [0.6, 0.8, 1, 1.3, 1.7],
  /** Of his air dribbles, the ones that go for the wheels. */
  wheels: [0, 0.15, 0.4, 0.75, 0.95],
  /** Of his air dribbles, the ones that end on the keeper. */
  airbump: [0, 0.2, 0.45, 0.75, 1],
  /** After a reset, a second; after the second, a third. */
  again: [0, 0.25, 0.7, 1.5, 4],
  /** How far he sets the ball off with the first reset, times: the room to turn the wheels to it again. */
  set: [1, 1.2, 1.5, 1.8, 2.1],
  third: [0, 0, 0.3, 1, 3],
  carry: [0, 0.2, 0.5, 1, 2],
  flick: [0, 0.3, 0.6, 0.85, 1],
  /** How still the ball must sit before he flicks it, and the seconds a rival may be away. */
  calm: [140, 140, 200, 280, 360],
  threat: [0.6, 0.7, 0.8, 0.95, 1.1],
  /** Of his flicks, the ones off a backflip. */
  musty: [0, 0.12, 0.3, 0.5, 0.75],
  /** Landings, hops and wall drops turned into a wavedash. */
  wave: [0, 0.12, 0.35, 0.75, 1.2],
  hop: [0, 0.5, 1.5, 4, 8],
  /** Floor flips that are speedflips. */
  flip: [0, 0.2, 0.5, 0.8, 1],
  demo: [0, 0.35, 0.8, 1.1, 1.4],
  shadow: [0, 0.2, 0.45, 0.75, 1],
  mid: [0, 0.25, 0.5, 0.8, 1],
};

const HELPERS =
  `var _T=${JSON.stringify(T)};` +
  // the levels of a script player, each worth its table; a mechanic built on another carries it along
  "function _P(M,air,drb,dem){let L=k=>{let v=M[k];return typeof v===\"number\"&&v>0?Math.min(4,Math.floor(v)):0}," +
  "ad=L(\"airdribble\"),ab=Math.min(ad,L(\"bump\")),dr=L(\"doublereset\"),fr=Math.max(L(\"flipreset\"),dr),tap=L(\"doubletap\"),side=L(\"sidewall\"),psy=tap,red=L(\"redirect\"),fl=L(\"flick\"),mu=L(\"musty\"),wv=L(\"wavedash\")," +
  "best=Math.max(ad,fr,tap,side,psy,red),a=Math.max(L(\"aerial\"),best),h=Q(1-o.trickAirHabit+o.trickAirHabit*air,.6,1.6),k=l=>_T.trick[l]*h;fl=Math.max(fl,mu);" +
  "return{aer:_T.aerial[a],back:_T.aerial[L(\"backboard\")],now:0,any:k(best),ease:_T.ease[best],slack:_T.slack[best],low:Q(drb*_T.low[Math.max(L(\"dribble\"),fl)],.4,2.2),high:Q(air*_T.high[a],.4,2.2),tap:k(tap),side:k(side),psy:k(psy),red:k(red),reset:k(fr),drib:k(ad),wheels:_T.wheels[fr],bump:_T.airbump[ab],set:_T.set[dr],again:_T.again[dr],third:_T.third[dr],rtap:Math.min(k(tap),k(fr)),squ:k(L(\"backboard\"))," +
  "settle:1,carry:_T.carry[Math.max(L(\"dribble\"),fl)]*Q(drb,.6,1.6),flick:_T.flick[fl],calm:_T.calm[fl],threat:_T.threat[fl],musty:_T.musty[mu],wave:_T.wave[wv],hop:_T.hop[wv],flip:_T.flip[L(\"speedflip\")],demo:Math.min(3,_T.demo[L(\"bump\")]*dem),shadow:_T.shadow[L(\"shadow\")],mid:_T.mid[L(\"infield\")]}}" +
  "function _Y(t,k,v){return t.pf.m?t.pf.m[k]:v}" +
  // the wall behind a plain touch: which of his moves he follows it with
  "function _K(t,k){return!t.pf.m||n0(t.trickPick,40+k.length)<t.pf.m[k]/(t.pf.m.any||1)}" +
  // a carry that ends in a flick, or in the ball let down in front of him
  "function _F(t){return!!t.pf.m&&n0(t.carryT,41)>=t.pf.m.flick}" +
  "function _C(t,e){return t.pf.m?t.pf.m.carry<=0||e.t<t.cutNext-.5:t.pf.mech<o.dribbleMinSkill}" +
  "function _M(t,c){return!t.pf.m?c:n0(t.carryT,43)<t.pf.m.musty?5:c>=4&&c<=5?2:c}" +
  "function _A(t){return t.pf.m?t.pf.m.now>0:t.pf.mech>=o.aerialMinSkill}";

/** [old, new, times] */
const R = [
  ["function ye(t){", `${HELPERS}function ye(t){`, 1],
  // the profile: only a player with `mechs` gets `m`
  ["koBump:Math.min(.6,f.koBump+Math.max(0,h(\"demos\")-.3)*Is)}}", "koBump:Math.min(.6,f.koBump+Math.max(0,h(\"demos\")-.3)*Is),...t.mechs?_D(_P(t.mechs,oa(h(\"air\")),oa(h(\"dribble\")),oa(h(\"demos\"))),f.koBump):{}}}function _D(m,b){return{m,demo:m.demo,dribble:m.low,air:m.high,koBump:m.demo>0?Math.min(.6,b+Math.max(0,m.demo-1)*.2):0}}", 1],

  // aerials: one answer for each touch of the ball, and its own in front of his goal (the backboard save)
  ["l=e.boost>=o.aerialMinBoost*i&&e.pf.mech>=o.aerialMinSkill,", "l=(e.pf.m?(e.pf.m.now=W0(t.sim,e,8.31)<(t.sim.ball.y*N(e.team)<-1700?e.pf.m.back:e.pf.m.aer)?1:0)>0:e.pf.mech>=o.aerialMinSkill)&&e.boost>=o.aerialMinBoost*i,", 1],
  ["e.pf.mech>=o.aerialMinSkill&&e.boost>=o.aerialMinBoost+a.iz", "_A(e)&&e.boost>=o.aerialMinBoost+a.iz", 1],
  ["t.boost>=o.wallLaunchBoost&&t.pf.mech>=o.aerialMinSkill", "t.boost>=o.wallLaunchBoost&&_A(t)", 1],
  ["a<=o.aerialReach&&t.pf.mech>=o.aerialMinSkill", "a<=o.aerialReach&&_A(t)", 2],
  ["&&S<=f&&e.pf.mech>=o.aerialMinSkill&&Wt(", "&&S<=f&&_A(e)&&Wt(", 1],
  ["e.boost<o.airChaseBoost||e.pf.mech<o.aerialMinSkill", "e.boost<o.airChaseBoost||!_A(e)", 1],
  ["e.boost<o.wallLaunchBoost||e.pf.mech<o.aerialMinSkill", "e.boost<o.wallLaunchBoost||!_A(e)", 1],

  ["e.boost<o.wallGoBoost||e.pf.mech<o.wallMinSkill", "e.boost<o.wallGoBoost||(e.pf.m?e.pf.m.now<=0:e.pf.mech<o.wallMinSkill)", 1],
  ["n.goalTeam<0&&e.pf.mech>=o.wallMinSkill", "n.goalTeam<0&&(e.pf.m?e.pf.m.now>0:e.pf.mech>=o.wallMinSkill)", 1],

  // the aerial moves chosen before the take-off
  ["!n.live||e.pf.mech<o.trickMinSkill||a.intent===5||a.intent===4)return;let r=ye(e);", "!n.live||!e.pf.m&&e.pf.mech<o.trickMinSkill||a.intent===5||a.intent===4)return;let r=_Y(e,\"any\",ye(e));", 1],
  ["<o.wallDribble*r&&", "<o.wallDribble*_Y(e,\"drib\",r)&&", 1],
  ["<o.liftChance*r&&", "<o.liftChance*_Y(e,\"drib\",r)&&", 1],
  ["<o.redirectChance*r)", "<o.redirectChance*_Y(e,\"red\",r))", 1],
  ["<o.redirectPre*ye(e)&&", "<o.redirectPre*_Y(e,\"red\",ye(e))&&", 1],
  ["C=n.dir.mustScore<0?1+Math.max(0,e.pf.air-1)*o.trickEager:1,", "C=e.pf.m?e.pf.m.ease:n.dir.mustScore<0?1+Math.max(0,e.pf.air-1)*o.trickEager:1,", 1],
  ["l<(k>0?o.trickKeepMargin:o.trickMargin)", "l<(k>0?o.trickKeepMargin:o.trickMargin)-_Y(e,\"slack\",0)", 1],
  ["if(l<o.liftMargin||", "if(l<o.liftMargin-_Y(e,\"slack\",0)||", 1],
  ["<o.sideRead*r)", "<o.sideRead*_Y(e,\"side\",r))", 1],
  ["n.dir.mustScore<0&&e.pf.mech>=o.psychoSkill&&", "n.dir.mustScore<0&&(e.pf.m||e.pf.mech>=o.psychoSkill)&&", 1],
  ["<o.psychoRead*r)", "<o.psychoRead*_Y(e,\"psy\",r))", 1],
  ["k===0&&e.pf.mech>=o.psychoSkill&&", "k===0&&(e.pf.m||e.pf.mech>=o.psychoSkill)&&", 1],
  ["o.psychoQuiet)*r*so(t,e)", "o.psychoQuiet)*_Y(e,\"psy\",r)*so(t,e)", 1],
  ["<o.sideChance*r*so(t,e)", "<o.sideChance*_Y(e,\"side\",r)*so(t,e)", 1],
  ["if(b<o.trickHeadOn&&k===0)return;", "if(b<o.trickHeadOn/_Y(e,\"ease\",1)&&k===0)return;", 1],
  ["R=L&&b>=o.resetHeadOn&&", "R=L&&b>=o.resetHeadOn/_Y(e,\"ease\",1)&&", 1],
  ["L=h*y+m*p>-o.resetBallBack&&Math.abs(m*y-h*p)<o.resetAcross&&", "L=h*y+m*p>-o.resetBallBack*_Y(e,\"ease\",1)&&Math.abs(m*y-h*p)<o.resetAcross*_Y(e,\"ease\",1)&&", 1],
  ["!(s<o.trickRunOn)", "!(s<o.trickRunOn/_Y(e,\"ease\",1))", 1],
  ["-b>=o.psychoRun&&D>=o.psychoWallMin", "-b>=o.psychoRun/_Y(e,\"ease\",1)&&D>=o.psychoWallMin", 1],
  ["l>=o.psychoMargin&&", "l>=o.psychoMargin-_Y(e,\"slack\",0)&&", 1],
  ["S=a.iz>=o.tapMinZ&&", "S=a.iz>=(e.pf.m?Math.max(300,o.tapMinZ/e.pf.m.ease):o.tapMinZ)&&", 1],
  ["f>=o.tapWallMin&&", "f>=o.tapWallMin/_Y(e,\"ease\",1)&&", 1],
  ["e.boost>=o.tapBoost+a.iz*o.tapBoostPerUu,L=", "e.boost>=o.tapBoost/_Y(e,\"ease\",1)+a.iz*o.tapBoostPerUu,L=", 1],
  ["f>=o.sideWallMin&&", "f>=o.sideWallMin/_Y(e,\"ease\",1)&&", 1],
  ["e.boost>=o.sideBoost&&", "e.boost>=o.sideBoost/_Y(e,\"ease\",1)&&", 1],
  ["o.tapShare:1)*r)", "o.tapShare:1)*_Y(e,\"tap\",r))", 1],
  ["!(R&&n0(v,18)<o.resetFirst)&&n0(v,5)<o.airDribChance*r;", "!(R&&_Y(e,\"reset\",1)>0&&n0(v,18)<o.resetFirst)&&n0(v,5)<o.airDribChance*_Y(e,\"drib\",r);", 1],
  ["<o.resetChance*r)", "<o.resetChance*_Y(e,\"reset\",r))", 1],
  ["e.trickEnd=n<o.airDribReset?", "e.trickEnd=n<_Y(e,\"wheels\",o.airDribReset)?", 1],
  ["e.boost<o.wallRunBoost||e.pf.mech<o.wallMinSkill||", "e.boost<o.wallRunBoost||(e.pf.m?e.pf.m.drib<=0:e.pf.mech<o.wallMinSkill)||", 1],
  ["J(t)>=o.wallRun*e.pf.mech*", "J(t)>=o.wallRun*_Y(e,\"drib\",e.pf.mech)*", 1],

  // the air dribble that ends on the keeper
  ["l!==null&&(n.dir.mustScore===e.team||n0(e.trickPick,17)<o.airDribBump*ye(e))", "l!==null&&(!e.pf.m&&n.dir.mustScore===e.team||n0(e.trickPick,17)<(e.pf.m?e.pf.m.bump:o.airDribBump*ye(e)))", 1],

  // resets: a second, a third, one onto the backboard
  ["o.resetAgainSet", "o.resetAgainSet*_Y(e,\"set\",1)", 2],
  ["e.pf.mech<o.resetAgainSkill?\"skill\"", "(e.pf.m?e.pf.m.again<=0:e.pf.mech<o.resetAgainSkill)?\"skill\"", 1],
  [":o.resetAgain)*z?\"draw\"", ":o.resetAgain)*_Y(e,e.trickN>1?\"third\":\"again\",z)?\"draw\"", 1],
  ["<o.resetTap*z&&", "<o.resetTap*_Y(e,\"rtap\",z)&&", 1],

  // on with the ball after a plain touch in the air
  ["e.boost<o.followBoost||e.pf.mech<o.trickMinSkill)return;let r=ye(e),", "e.boost<o.followBoost||!e.pf.m&&e.pf.mech<o.trickMinSkill)return;let r=_Y(e,\"any\",ye(e)),", 1],
  ["e.vy*s<-o.psychoRunIn&&e.pf.mech>=o.psychoSkill&&", "e.vy*s<-o.psychoRunIn&&(e.pf.m?e.pf.m.psy>0:e.pf.mech>=o.psychoSkill)&&", 1],
  ["l>=0&&(e.trickName=0,", "l>=0&&_K(e,l===0?\"tap\":l===1?\"side\":\"psy\")&&(e.trickName=0,", 1],
  ["e.boost>=o.airDribBoost*.6&&(Et(", "e.boost>=o.airDribBoost*.6&&_K(e,\"drib\")&&(Et(", 1],

  // the save from inside the net
  ["e.pf.mech<o.squishySkill||", "(e.pf.m?e.pf.m.squ<=0:e.pf.mech<o.squishySkill)||", 1],
  [">=o.squishy*ye(e)", ">=o.squishy*_Y(e,\"squ\",ye(e))", 1],

  // wavedashes and speedflips
  ["o.wave*Math.min(1,e.pf.mech/o.proLevel)**2", "o.wave*_Y(e,\"wave\",Math.min(1,e.pf.mech/o.proLevel)**2)", 1],
  [">=n*Math.min(1,t.pf.mech/o.proLevel)**2", ">=n*_Y(t,\"hop\",Math.min(1,t.pf.mech/o.proLevel)**2)", 1],
  ["o.waveWall*Math.min(1,t.pf.mech/o.proLevel)**2", "o.waveWall*_Y(t,\"wave\",Math.min(1,t.pf.mech/o.proLevel)**2)", 1],
  ["s=e?1:o.flipDiag*Math.min(1,t.pf.mech/o.proLevel)", "s=_Y(t,\"flip\",e?1:o.flipDiag*Math.min(1,t.pf.mech/o.proLevel))", 1],
  ["Ue(t,a*E1(o.flipSwingMin,o.flipSwingMax,n*7919%1),", "Ue(t,t.pf.m&&n*7919%1>=t.pf.m.flip?0:a*E1(o.flipSwingMin,o.flipSwingMax,n*7919%1),", 1],

  // the ball on the roof, and what ends it
  ["i.intent!==0||e.pf.mech<o.dribbleMinSkill)", "i.intent!==0||_C(e,s))", 1],
  ["a.intent===4||e.pf.mech<o.dribbleMinSkill||e.trick!==0)", "a.intent===4||_C(e,n)||e.trick!==0)", 1],
  ["o.dribbleChance<=0||e.pf.mech<o.dribbleMinSkill||r.reach===0", "o.dribbleChance<=0||_C(e,a)||r.reach===0", 1],
  ["o.dribbleChance*e.pf.dribble", "o.dribbleChance*_Y(e,\"carry\",e.pf.dribble)", 2],
  ["o.catchNose<=0||o.catchNose<1&&J(s)>=o.catchNose||", "!e.pf.m&&(o.catchNose<=0||o.catchNose<1&&J(s)>=o.catchNose)||", 1],
  ["!s&&o.settleAny<=0", "!s&&_Y(e,\"settle\",o.settleAny)<=0", 1],
  ["(s?1:o.settleAny)", "(s?1:_Y(e,\"settle\",o.settleAny))", 1],
  ["u=f>o.carrySettle&&n.t-e.roofT<.05&&w(l.vx-e.vx,l.vy-e.vy)<o.flickCalm,", "u=f>(e.pf.m?.15:o.carrySettle)&&n.t-e.roofT<.05&&w(l.vx-e.vx,l.vy-e.vy)<_Y(e,\"calm\",o.flickCalm),", 1],
  ["else if(d.t<o.flickThreat||f>o.carryMax", "else if(d.t<_Y(e,\"threat\",o.flickThreat)||f>o.carryMax", 1],
  ["if(u){if(A){let k=(o.flickAway>0", "if(u&&_F(e)){if(A||d.t<o.flickThreat||f>o.carryMax||!Ga(e,o.carryRoad)||i<o.flickRange){e2(n),e.cutNext=n.t+2;return}}else if(u){if(A){let k=(o.flickAway>0", 1],
  ["c=nr(n,h,Ot(n,e).t);", "c=_M(e,nr(n,h,Ot(n,e).t));", 1],

  // shadow defence: he waits goal side of the ball instead of going to it
  ["!h&&o.shadowHeld>0&&n.live&&", "!h&&(e.pf.m?W0(n,e,7.77)<e.pf.m.shadow:o.shadowHeld>0)&&n.live&&", 1],
  ["<o.shadowHeld&&w(E.x-e.x,E.y-e.y)>o.shadowNear", "<(e.pf.m?Math.max(1e3,o.shadowHeld):o.shadowHeld)&&w(E.x-e.x,E.y-e.y)>o.shadowNear", 1],
  ["y=o.shadow>0&&s!==void 0", "y=(e.pf.m?W0(n,e,7.77)<e.pf.m.shadow:o.shadow>0)&&s!==void 0", 1],

  // the ball from the wing to the middle, or kept
  ["if(o.alone>0&&!(v<z&&!P)){", "if(e.pf.m&&n.size>1&&p>1500&&Math.abs(e.ix)>1600&&!(v<z&&!P)){if(W0(n,e,6.13)<e.pf.m.mid)a.intent=6,l1(a,e.ix,e.iy,-k*200,r*(g.backY-1250)),a.loft=a.reach===4?.05:.22,a.maxOut=2300,a.power=l<.4;else a.intent=0,l1(a,e.ix,e.iy,k*(g.goalHalfW+200),b-r*400),a.loft=0,a.power=!1,a.maxOut=Math.max(900,w(e.vx,e.vy)+300);return}if(o.alone>0&&!(v<z&&!P)){", 1],
];

let src = readFileSync(join(DIR, FROM), "utf8");
for (const [from, to, times] of R) {
  const found = src.split(from).length - 1;
  if (found !== times) {
    console.error(`player-mechanics: ${found} matches (wanted ${times}) of ${from}`);
    process.exit(1);
  }
  src = src.split(from).join(to);
}

/** Eight letters of the content, as the viewer's own build names its files. */
const digest = createHash("sha256").update(src).digest();
const hash = Array.from(digest.subarray(0, 8), (b) => "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567"[b & 31]).join("");
const file = `worker.${hash}.js`;
const path = join(OUT, "manifest.json");
const manifest = JSON.parse(readFileSync(existsSync(path) ? path : join(DIR, "manifest.json"), "utf8"));
writeFileSync(join(OUT, file), src);
// a re-run after a change of the tables replaces its own last file, never the build's
if (manifest.version === VERSION && manifest.worker !== file && manifest.worker !== FROM && existsSync(join(OUT, manifest.worker))) unlinkSync(join(OUT, manifest.worker));
writeFileSync(path, `${JSON.stringify({ ...manifest, version: VERSION, worker: file }, null, 2)}\n`);
console.log(`${file} (${src.length} chars), viewer ${VERSION}`);
