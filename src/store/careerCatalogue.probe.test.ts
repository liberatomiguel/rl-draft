/** Opt-in, read-only audit of the real career flow and historical event layouts.
 * See docs/balance for production-flag invocation. No gameplay override here.
 */
import { mkdirSync, writeFileSync } from "node:fs";
import { expect, it } from "vitest";
import { FEATURES } from "@/config/balance";
import { lineupById, playerCards, seasonById } from "@/data";
import { finalOverall } from "@/engine/cards";
import { officialEventDefsForWeek } from "@/engine/career/calendar";
import { compileEventResult } from "@/engine/career/careerResults";
import { playerViewById } from "@/engine/career/development";
import type { CareerDifficulty, CareerSave } from "@/engine/career/types";
import { fieldForEvent } from "@/engine/career/worldSim";
import { fastForward, initFieldTournament } from "@/engine/tournament";
import { createRng } from "@/lib/rng";
import type { Region } from "@/engine/types";
import { playArcCareer } from "./careerArcBot";

it.skipIf(!process.env.CATALOG_AUDIT_OUT)("measures historical fields, rosters and international results", () => {
  const cards = new Map<string, typeof playerCards>();
  for (const card of playerCards) {
    if (lineupById.get(card.lineupId)?.national) continue;
    const key = `${card.playerId}/${seasonById.get(card.seasonId)?.order}`;
    const group = cards.get(key) ?? []; group.push(card); cards.set(key, group);
  }
  const ambiguous = [...cards.entries()].map(([key, group]) => ({ key, min: Math.min(...group.map(finalOverall)), max: Math.max(...group.map(finalOverall)), cards: group.map(c => ({ id: c.id, lineup: c.lineupId, overall: finalOverall(c) })) })).filter(x => x.max !== x.min);
  const rows: unknown[] = [];
  const reps = Number(process.env.CATALOG_AUDIT_REPS ?? 100);
  const seeds = Number(process.env.CATALOG_AUDIT_SEEDS ?? 3);
  const difficulty=(process.env.CATALOG_AUDIT_DIFFICULTY ?? "normal") as CareerDifficulty;
  for (const region of (process.env.CATALOG_AUDIT_REGIONS ?? "NA,EU,SAM,MENA").split(",") as Region[]) for (let k=0;k<seeds;k++) {
    const seed=9100+7919*k, seen=new Set<string>();
    const observe=(save:CareerSave)=>{
      for(const actual of save.eventResults) {
        if((actual.tier!=="worlds"&&actual.tier!=="major")||seen.has(actual.eventId))continue;
        const def=officialEventDefsForWeek(actual.seasonIndex,actual.week).find(d=>d.id===actual.eventId);
        if(!def)continue;
        const refs=def.tier==="worlds"?save.competition.worldsFieldRefs:save.competition.majorFieldRefs;
        if(!refs)continue;
        seen.add(def.id);
        const {field,fieldQuality}=fieldForEvent(def,{world:save.world,competition:save.competition,userTeam:null,userRegion:region,careerSeed:seed,difficulty});
        const wins:Record<string,number>={},orgWins:Record<string,number>={},finals:Record<string,number>={},top4:Record<string,number>={};
        for(let r=0;r<reps;r++) {
          const rng=createRng(83000+r);
          const state=fastForward(initFieldTournament(field,def.format,rng,def.layout),difficulty,rng);
          const result=compileEventResult(def,state,{difficulty,fieldQuality,nameOf:ref=>ref});
          for(const row of result.rows) {
            if(row.placement==="champion") {const team=field.find(t=>t.id===row.ref)!;wins[team.region]=(wins[team.region]??0)+1;orgWins[row.ref]=(orgWins[row.ref]??0)+1;}
            if(["champion","runner_up"].includes(row.placement))finals[row.ref]=(finals[row.ref]??0)+1;
            if(["champion","runner_up","third","fourth","top4"].includes(row.placement))top4[row.ref]=(top4[row.ref]??0)+1;
          }
        }
        rows.push({region,seed,difficulty,season:def.seasonIndex,tier:def.tier,split:def.split,eventId:def.id,format:def.format,layout:def.layout,field:field.map(t=>({id:t.id,region:t.region,rating:t.rating,playerNames:t.playerNames,coach:save.world.orgs[t.id]?.coachOverall,players:(save.world.orgs[t.id]?.playerIds??[]).map(id=>{const v=playerViewById(id,{world:save.world,seasonIndex:def.seasonIndex,careerSeed:seed});return {id,overall:v?.overall};})})).sort((a,b)=>b.rating.total-a.rating.total),wins,orgWins,finals,top4,actual:actual.rows.slice(0,4)});
      }
    };
    const out=playArcCareer({region,seed,difficulty,policy:"tuned",seasons:6,budgetMs:300_000,onDay:observe,onSeason(moment,save){
      if(moment==="end")observe(save);
      if(moment==="start"&&save.clock.seasonIndex===2&&process.env.CATALOG_AUDIT_SAVE_DIR){
        mkdirSync(process.env.CATALOG_AUDIT_SAVE_DIR,{recursive:true});
        writeFileSync(`${process.env.CATALOG_AUDIT_SAVE_DIR}/${region}-${seed}-${difficulty}.json`,JSON.stringify(save));
      }
    }});
    expect(out.softlock).toBeNull();
    expect(rows.filter((r)=>{const row=r as {region:Region;seed:number;tier:string};return row.region===region&&row.seed===seed&&row.tier==="worlds";})).toHaveLength(5);
    writeFileSync(process.env.CATALOG_AUDIT_OUT!,JSON.stringify({features:FEATURES,reps,difficulty,ambiguous,rows},null,2));
  }
},2_400_000);
