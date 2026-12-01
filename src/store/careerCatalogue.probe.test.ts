/** Opt-in catalogue audit; replays the actual Worlds field and its actual layout.
 * CATALOG_AUDIT_OUT=/tmp/audit.json NEXT_PUBLIC_WORLD_LIFE=1 NEXT_PUBLIC_EVENT_FORMATS=1 npx vitest run src/store/careerCatalogue.probe.test.ts
 * No save, rating or tournament rule is changed by the observer.
 */
import { writeFileSync } from "node:fs";
import { expect, it } from "vitest";
import { CAREER_CALENDAR, FEATURES } from "@/config/balance";
import { playerCards, lineupById, seasonById } from "@/data";
import { finalOverall } from "@/engine/cards";
import { officialEventDefsForWeek } from "@/engine/career/calendar";
import { fieldForEvent } from "@/engine/career/worldSim";
import { fastForward, initFieldTournament } from "@/engine/tournament";
import { createRng } from "@/lib/rng";
import type { Region } from "@/engine/types";
import { playArcCareer } from "./careerArcBot";

it.skipIf(!process.env.CATALOG_AUDIT_OUT)("measures early Worlds and same-era rating ambiguity", () => {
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
  for (const region of (process.env.CATALOG_AUDIT_REGIONS ?? "NA,SAM,MENA").split(",") as Region[]) for (let k=0;k<seeds;k++) {
    const seed=9100+7919*k;
    const out=playArcCareer({region,seed,difficulty:"normal",policy:"tuned",seasons:6,budgetMs:240_000,onSeason(moment,save) {
      if(moment!=="end")return;
      const def=officialEventDefsForWeek(save.clock.seasonIndex,CAREER_CALENDAR.worldsWeek).find(d=>d.tier==="worlds");
      if(!def)return;
      const {field}=fieldForEvent(def,{world:save.world,competition:save.competition,userTeam:null,userRegion:region,careerSeed:seed,difficulty:"normal"});
      const wins:Record<string,number>={},orgWins:Record<string,number>={};
      for(let r=0;r<reps;r++) {
        const rng=createRng(83000+r);
        const state=fastForward(initFieldTournament(field,def.format,rng,def.layout),"normal",rng);
        const champ=state.playoffs?.championTeamId;
        const team=field.find(t=>t.id===champ)!;
        wins[team.region]=(wins[team.region]??0)+1;orgWins[team.id]=(orgWins[team.id]??0)+1;
      }
      const result=save.eventResults.find(e=>e.seasonIndex===save.clock.seasonIndex&&e.tier==="worlds");
      rows.push({region,seed,season:save.clock.seasonIndex,format:def.format,layout:def.layout,field:field.map(t=>({id:t.id,region:t.region,rating:t.rating})).sort((a,b)=>b.rating.total-a.rating.total),wins,orgWins,actual:result?.rows.slice(0,4)});
    }});
    expect(out.softlock).toBeNull();
    writeFileSync(process.env.CATALOG_AUDIT_OUT!,JSON.stringify({features:FEATURES,reps,ambiguous,rows},null,2));
  }
},1_800_000);
