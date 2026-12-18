/** Opt-in content audit; decision RNG never enters the game's RNG stream. */
import { readFileSync, writeFileSync } from "node:fs";
import { expect, it } from "vitest";
import { coachById, playerById, playerCardById, specialCardById, specialCards, subById } from "@/data";
import { generateDailyConfig } from "@/lib/daily";
import { DAILY_ROTATION_START, dailySeedForDate, seedFromDate } from "@/lib/dailyPlan";
import { createRng } from "@/lib/rng";
import { finalOverall } from "./cards";
import { applyFreeReroll, applyPick, applyReroll, createDraft, drawNextOffer, eventSpecialsFor, slotsForKind } from "./draft";
import { buildUserTeam } from "./teams";
import { fastForward, initTournament } from "./tournament";
import { compileResults } from "./results";
import { createDailyDraft, DailyDraftStepper, scoreRoster } from "./dailyOptimal";
import type { DraftOfferCard, DraftState, RunState } from "./types";
import type { ChallengeAction } from "./testing/challengeReplay";

function attempt(date:string, policy:number, seed=dailySeedForDate(date)) {
  const config=generateDailyConfig(date), rng=createRng(seed), decisions=createRng(policy);
  const ev=eventSpecialsFor(specialCards,date,undefined);
  let draft=drawNextOffer(createDraft(config.difficulty,{mode:"daily",poolLineupIds:config.poolLineupIds,rerollsOverride:config.rerollsOverride,specialChanceMult:config.specialChanceMult,scriptedLineups:config.scriptedLineups,eventSpecials:ev?{active:ev.active,boosted:[]}:undefined}),rng);
  const actions:ChallengeAction[]=[];
  const focus=policy%8, rerollChance=decisions.range(0,0.25), playerPriority=decisions.range(0,20);
  for(let guard=0;!draft.complete && guard<70;guard++) {
    if(!draft.offer?.hasPickableCard){actions.push({kind:"freeReroll"});draft=applyFreeReroll(draft,rng);continue;}
    if(draft.rerollsLeft>0 && decisions.chance(rerollChance)){actions.push({kind:"reroll"});draft=applyReroll(draft,rng);continue;}
    const picked=Object.values(draft.roster).filter(p=>p?.kind==="player").map(p=>playerCardById.get(p!.refId)!);
    const score=(c:DraftOfferCard)=>{
      let v=50;
      if(c.kind==="player") {
        const card=playerCardById.get(c.refId)!, person=playerById.get(card.playerId);
        v=finalOverall(card)+playerPriority;
        if(config.info.templateId==="underdog" && focus<4) v=100-Math.abs(finalOverall(card)-80)+playerPriority;
        if(c.specialId) v+=(specialCardById.get(c.specialId)?.overall??finalOverall(card))-finalOverall(card)+5;
        for(const prev of picked) {
          if(prev.lineupId===card.lineupId)v+=15;
          if(focus>=3 && playerById.get(prev.playerId)?.country===person?.country)v+=22;
          if(focus===4 && prev.seasonId===card.seasonId)v+=22;
          if(focus===5 && playerById.get(prev.playerId)?.region===person?.region)v+=12;
        }
      } else if(c.kind==="coach")v=coachById.get(c.refId)?.overall??50;
      else if(c.kind==="sub")v=subById.get(c.refId)?.overall??50;
      return v+decisions.range(0,focus===7?60:24);
    };
    const card=draft.offer.cards.filter(c=>c.availability==="available"&&slotsForKind(c.kind).some(s=>!draft.roster[s])).map(c=>({c,v:score(c)})).sort((a,b)=>b.v-a.v)[0]?.c;
    if(!card)return null;
    const slot=slotsForKind(card.kind).find(s=>!draft.roster[s])!;
    actions.push({kind:"pick",refId:card.refId,slot,...(card.specialId?{specialId:card.specialId}:{})});
    draft=applyPick(draft,card,slot,rng);
  }
  if(!draft.complete)return null;
  return finish(date,seed,draft,rng.state,actions);
}

function finish(date:string,seed:number,draft:DraftState,rngState:number,actions:ChallengeAction[]) {
  const config=generateDailyConfig(date), rng=createRng(rngState);
  const team=buildUserTeam(draft.roster,config.difficulty,{mode:"daily"});
  const tournament=fastForward(initTournament(team,config.difficulty,rng,{mode:"daily",poolLineupIds:draft.poolLineupIds,opponentRatingBoost:config.info.opponentShift??0}),config.difficulty,rng);
  const run:RunState={runId:"audit",mode:"daily",seed,rngState:rng.state,difficulty:config.difficulty,showOverall:!config.hiddenOverall,phase:"results",startedAt:`${date}T00:00:00Z`,draft,tournament,daily:config.info,challenge:null,results:null};
  const result=compileResults(run,tournament,{achievementIds:[],unlockedSpecialIds:[]},rng);
  return {win:result.placement==="champion",bonus:!config.info.objective||result.xp.lines.some(l=>l.key==="objective"),actions,overall:team.rating.total,chemistry:team.chemistry.percent};
}

/** Keep a recorded path when the current catalogue still offers it and it wins with its bonus. */
function replayRecorded(date:string,seed:number,actions:ChallengeAction[]) {
  try {
    const rng=createRng(seed);
    let draft=createDailyDraft(generateDailyConfig(date),date,rng);
    for(const action of actions) {
      if(action.kind==="freeReroll")draft=applyFreeReroll(draft,rng);
      else if(action.kind==="reroll")draft=applyReroll(draft,rng);
      else {
        const card=draft.offer?.cards.find(c=>c.refId===action.refId&&c.specialId===action.specialId);
        if(!card)return null;
        draft=applyPick(draft,card,action.slot,rng);
      }
    }
    return draft.complete?finish(date,seed,draft,rng.state,actions):null;
  } catch { return null; }
}

/** Past daily seeds are immutable. Search actual legal actions when policy sampling misses a path. */
function searchFixedDaily(date:string,seed:number) {
  const rules=generateDailyConfig(date), stepper=new DailyDraftStepper({date,seed,rules});
  const maxNodes=Number(process.env.DAILY_SEARCH_NODES??250_000);
  let nodes=0;
  function visit(draft:DraftState,rngState:number,actions:ChallengeAction[]):ReturnType<typeof finish>|null {
    if(++nodes>maxNodes||actions.length>70)return null;
    if(draft.complete){
      if(!scoreRoster(draft.roster,rules).eligible)return null;
      const result=finish(date,seed,draft,rngState,actions);
      return result.win&&result.bonus?result:null;
    }
    const offer=draft.offer!;
    if(!offer.hasPickableCard){const next=stepper.draw(draft,rngState);return visit(next.draft,next.rngState,[...actions,{kind:"freeReroll"}]);}
    for(const card of offer.cards){
      if(card.availability!=="available")continue;
      const slot=slotsForKind(card.kind).find(s=>!draft.roster[s]);if(!slot)continue;
      const action:ChallengeAction={kind:"pick",refId:card.refId,slot,...(card.specialId?{specialId:card.specialId}:{})};
      const next=stepper.pick(draft,card,slot,rngState);
      const result=visit(next.draft,next.rngState,[...actions,action]);if(result)return result;
    }
    if(draft.rerollsLeft>0){
      const next=stepper.draw({...draft,rerollsLeft:draft.rerollsLeft-1},rngState);
      return visit(next.draft,next.rngState,[...actions,{kind:"reroll"}]);
    }
    return null;
  }
  return visit(stepper.root,stepper.rootRng,[]);
}

it.skipIf(!process.env.DAILY_AUDIT)("audits legal title and bonus paths over the future calendar",()=>{
  const rows=[];
  const length=Number(process.env.DAILY_DAYS??365), paths=Number(process.env.DAILY_PATHS??200);
  for(let day=0;day<length;day++) {
    const date=new Date(Date.parse(`${DAILY_ROTATION_START}T00:00:00Z`)+day*86400000).toISOString().slice(0,10);
    let win:ReturnType<typeof attempt>=null,bonus:ReturnType<typeof attempt>=null,seen=0;
    for(let policy=1;policy<=paths && (!win||!bonus);policy++) {
      const a=attempt(date,policy);seen++;
      if(a?.win)win=a;
      if(a?.bonus)bonus=a;
    }
    rows.push({date,template:generateDailyConfig(date).info.templateId,seen,win,bonus});
  }
  if(process.env.DAILY_REPORT)writeFileSync(process.env.DAILY_REPORT,JSON.stringify(rows,null,2));
  expect(rows.filter(r=>!r.win||!r.bonus).map(({date,template,win,bonus})=>({date,template,win:!!win,bonus:!!bonus}))).toEqual([]);
},120_000);

it.skipIf(!process.env.DAILY_AUTHOR)("authors a reviewed year of fixed daily seeds and legal win+bonus paths",()=>{
  const seeds:Record<string,number>={}, solutions:Record<string,{seed:number;actions:ChallengeAction[]}>={}, failures:string[]=[], report=[];
  for(let day=0;day<365;day++) {
    const date=new Date(Date.parse(`${DAILY_ROTATION_START}T00:00:00Z`)+day*86400000).toISOString().slice(0,10);
    let found=false, examined=0;
    for(let candidate=0;candidate<100&&!found;candidate++) {
      const seed=candidate===0?seedFromDate(date):seedFromDate(`daily:v2:${date}:${candidate}`);
      for(let policy=1;policy<=40;policy++) {
        const a=attempt(date,policy,seed);examined++;
        if(!a?.win||!a.bonus)continue;
        if(candidate>0)seeds[date]=seed;
        solutions[date]={seed,actions:a.actions};
        report.push({date,template:generateDailyConfig(date).info.templateId,candidate,examined,overall:a.overall,chemistry:a.chemistry});
        found=true;break;
      }
    }
    if(!found)failures.push(date);
  }
  if(process.env.DAILY_REPORT)writeFileSync(process.env.DAILY_REPORT,JSON.stringify({report,failures},null,2));
  expect(failures).toEqual([]);
  writeFileSync("src/generated/daily-seeds-v2.json",JSON.stringify(seeds,null,2)+"\n");
  writeFileSync("src/engine/__fixtures__/daily-solutions-v2.json",JSON.stringify(solutions,null,2)+"\n");
},120_000);

// Catalogue edits may consume an extra special roll and invalidate recorded
// picks. Try existing seeds first; only explicitly authorized FUTURE dates may
// receive a new seed. A failing audit writes neither the seeds nor the replays.
it.skipIf(!process.env.DAILY_REFRESH)("refreshes win+bonus replay paths, retaining past daily seeds",()=>{
  const solutions:Record<string,{seed:number;actions:ChallengeAction[]}>={}, failures:string[]=[];
  const previous=JSON.parse(readFileSync("src/engine/__fixtures__/daily-solutions-v2.json","utf8")) as typeof solutions;
  const refreshed:string[]=[];
  const seeds=JSON.parse(readFileSync("src/generated/daily-seeds-v2.json","utf8")) as Record<string,number>;
  const changed: {date:string;before:number;after:number}[]=[];
  const futureAfter=process.env.DAILY_REFRESH_AFTER;
  for(let day=0;day<365;day++) {
    const date=new Date(Date.parse(`${DAILY_ROTATION_START}T00:00:00Z`)+day*86400000).toISOString().slice(0,10);
    const seed=dailySeedForDate(date);
    const recorded=previous[date];
    const replay=recorded?.seed===seed?replayRecorded(date,seed,recorded.actions):null;
    if(replay?.win&&replay.bonus){solutions[date]=recorded;continue;}
    refreshed.push(date);
    let found=false;
    const policyBudget = futureAfter && date <= futureAfter
      ? Number(process.env.DAILY_PAST_POLICIES ?? process.env.DAILY_POLICIES ?? 200)
      : Number(process.env.DAILY_POLICIES ?? 200);
    for(let policy=1;policy<=policyBudget;policy++) {
      const a=attempt(date,policy,seed);
      if(!a?.win||!a.bonus)continue;
      solutions[date]={seed,actions:a.actions};found=true;break;
    }
    if(!found) {
      const exact=searchFixedDaily(date,seed);
      if(exact){solutions[date]={seed,actions:exact.actions};found=true;}
    }
    if(!found && futureAfter && date>futureAfter) {
      for(let candidate=1;candidate<=100&&!found;candidate++) {
        const nextSeed=seedFromDate(`daily:card-review:${date}:${candidate}`);
        for(let policy=1;policy<=40;policy++) {
          const a=attempt(date,policy,nextSeed);
          if(!a?.win||!a.bonus)continue;
          seeds[date]=nextSeed;solutions[date]={seed:nextSeed,actions:a.actions};
          changed.push({date,before:seed,after:nextSeed});found=true;break;
        }
      }
    }
    if(!found)failures.push(date);
  }
  if(process.env.DAILY_REPORT)writeFileSync(process.env.DAILY_REPORT,JSON.stringify({futureAfter,changed,refreshed,failures},null,2));
  expect(failures).toEqual([]);
  writeFileSync("src/generated/daily-seeds-v2.json",JSON.stringify(seeds,null,2)+"\n");
  writeFileSync("src/engine/__fixtures__/daily-solutions-v2.json",JSON.stringify(solutions,null,2)+"\n");
},360_000);
