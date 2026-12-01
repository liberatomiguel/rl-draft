import { CAREER_WORLD, FEATURES } from "@/config/balance";
import { describe, expect, it } from "vitest";
import { careerPlayerCards, seasonById } from "@/data";
import { finalOverall } from "@/engine/cards";
import { anchorOverall, realPlayerView } from "./development";
import { anchorLineupsFor, aiWindowMoves } from "./market";
import { buildWorldAtCreation, realOrgIntake, worldsRegionShift } from "./worldSim";

describe("reviewed career anchors and historical destinations",()=>{
  it("uses the reviewed card exactly, including carry-forward and pre-debut null",()=>{
    const groups=new Map<string,typeof careerPlayerCards>();
    for(const card of careerPlayerCards){const g=groups.get(card.playerId)??[];g.push(card);groups.set(card.playerId,g);}
    for(const [id,cards] of groups){
      cards.sort((a,b)=>seasonById.get(a.seasonId)!.order-seasonById.get(b.seasonId)!.order);
      expect(anchorOverall(id,seasonById.get(cards[0].seasonId)!.order-1),id).toBeNull();
      for(const c of cards)expect(anchorOverall(id,seasonById.get(c.seasonId)!.order),c.id).toBe(finalOverall(c));
      expect(anchorOverall(id,999),id).toBe(finalOverall(cards.at(-1)!));
    }
    expect(anchorOverall("radosin",12)).toBe(95);
    expect(anchorOverall("alpha54",12)).toBe(94);
    expect(anchorOverall("jknaps",11)).toBe(91);
    expect(anchorOverall("trk511",11)).toBe(92);
  });
  it("assigns at most one historical destination per player/season and removes old cuts",()=>{
    for(let s=0;s<=6;s++){
      const targets=anchorLineupsFor(s).flatMap(l=>l.playerIds);
      expect(new Set(targets).size,`season ${s}`).toBe(targets.length);
    }
    const falcons=anchorLineupsFor(1).find(l=>l.orgId==="team-falcons")!;
    expect(falcons.playerIds).toEqual(["ahmad","okhalid","trk511"]);
    expect(anchorLineupsFor(1).find(l=>l.orgId==="sandrock-gaming")!.playerIds).not.toContain("trk511");
    expect(anchorLineupsFor(2).find(l=>l.orgId==="team-vitality")!.playerIds).toEqual(["zen","alpha54","radosin"]);
  });
  it("assembles the full historical trio without ejecting wanted teammates or duplicating a swap",()=>{
    const previous={anchorFidelity:CAREER_WORLD.anchorFidelity,anchorFidelityTop:CAREER_WORLD.anchorFidelityTop};
    Object.assign(CAREER_WORLD,{anchorFidelity:1,anchorFidelityTop:1});
    try {
      const world=buildWorldAtCreation(9131);
      const template=world.orgs["g2-esports"];
      world.orgs={
        "g2-esports":{...template,ref:"g2-esports",playerIds:["jknaps","chicago","dreaz"]},
        "team-envy":{...template,ref:"team-envy",playerIds:["atomic","mist","turbopolsa"]},
      };
      world.freeAgentIds=[];
      const out=aiWindowMoves(world,{seasonIndex:1,windowIdx:0,week:1,careerSeed:9131,userSquadIds:[],isPreseason:true,infinite:false}).world;
      expect(new Set(out.orgs["g2-esports"].playerIds)).toEqual(new Set(["jknaps","chicago","atomic"]));
      expect(new Set(out.orgs["team-envy"].playerIds)).toEqual(new Set(["dreaz","mist","turbopolsa"]));
      const all=Object.values(out.orgs).flatMap(o=>[...o.playerIds,...(o.reserveIds??[])]).concat(out.freeAgentIds);
      expect(new Set(all).size).toBe(all.length);
      expect(out.orgs["g2-esports"].coachOverall).toBe(83);
    } finally {Object.assign(CAREER_WORLD,previous);}
  });
  it("fades historical Worlds compensation to neutrality by 2026",()=>{
    const previous=FEATURES.worldLife;Object.assign(FEATURES,{worldLife:true});
    try {
      expect(worldsRegionShift("EU",1)).toBeLessThan(0);
      expect(worldsRegionShift("MENA",1)).toBeGreaterThan(0);
      for(const region of ["EU","NA","SAM","MENA","OCE","APAC","SSA"] as const){
        expect(Math.abs(worldsRegionShift(region,3))).toBeLessThanOrEqual(Math.abs(worldsRegionShift(region,2)));
        expect(Math.abs(worldsRegionShift(region,4))).toBeLessThanOrEqual(Math.abs(worldsRegionShift(region,3)));
        expect(worldsRegionShift(region,5)).toBe(0);
        expect(worldsRegionShift(region,8)).toBe(0);
      }
    } finally {Object.assign(FEATURES,{worldLife:previous});}
  });
  it("continues old-shaped worlds without touching the user's players or departed user clubs",()=>{
    const original=buildWorldAtCreation(9123);
    const world=realOrgIntake(original,1).world;
    const userIds=["ahmad","okhalid","trk511"];
    const owned="furia";
    world.userBuiltRefs=[owned];
    const before=structuredClone(world);
    const moved=aiWindowMoves(world,{seasonIndex:1,windowIdx:0,week:1,careerSeed:9123,userSquadIds:userIds,isPreseason:true,infinite:false});
    expect(world).toEqual(before);
    expect(moved.transfers.every(t=>!userIds.includes(t.playerId))).toBe(true);
    expect(moved.world.orgs[owned]).toEqual(before.orgs[owned]);
    const view=realPlayerView("ahmad",{world:{...moved.world,overallDelta:{ahmad:2}},seasonIndex:1,careerSeed:9123})!;
    expect(view.overall).toBe(92);
  });
});
