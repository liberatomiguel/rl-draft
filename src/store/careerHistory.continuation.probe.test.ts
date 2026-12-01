/** Opt-in cross-version continuation. Input saves are captured on the immutable parent commit. */
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { expect, it } from "vitest";
import { migrateSaveToV5 } from "./careerFlow";
import { playArcCareer } from "./careerArcBot";

it.skipIf(!process.env.HISTORY_OLD_SAVES)("continues previous-release saves through real season rollovers",()=>{
  const rows:unknown[]=[];
  for(const file of readdirSync(process.env.HISTORY_OLD_SAVES!).filter(f=>f.endsWith(".json")).sort()){
    const old=JSON.parse(readFileSync(join(process.env.HISTORY_OLD_SAVES!,file),"utf8"));
    const save=migrateSaveToV5(old);
    expect(save,file).not.toBeNull();
    expect(save!.careerSeed).toBe(old.careerSeed);
    expect(save!.squad.map(p=>p.id)).toEqual(old.squad.map((p:{id:string})=>p.id));
    const out=playArcCareer({startFrom:save!,region:save!.identity.region,difficulty:save!.difficulty,policy:"tuned",seed:save!.careerSeed,seasons:2,budgetMs:120_000,onSeason(moment,s){
      if(moment!=="end")return;
      const ids=Object.values(s.world.orgs).flatMap(o=>[...o.playerIds,...(o.reserveIds??[])]).concat(s.world.freeAgentIds);
      expect(new Set(ids).size,`${file}: unique world players`).toBe(ids.length);
    }});
    expect(out.softlock,file).toBeNull();
    expect(out.seasons,file).toHaveLength(2);
    rows.push({file,seasons:out.seasons.length,softlock:out.softlock,ended:out.ended});
  }
  expect(rows.length).toBeGreaterThan(0);
  if(process.env.HISTORY_CONTINUATION_OUT)writeFileSync(process.env.HISTORY_CONTINUATION_OUT,JSON.stringify(rows,null,2));
},600_000);
