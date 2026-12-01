import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { buildCareerHistory } from "../../scripts/lib/career-history.mjs";
import generated from "./careerHistory.json";
import { careerLineups, careerPlayerCards, lineups, playerCards, seasons, lineupById, seasonById } from "./index";

const review=JSON.parse(readFileSync(new URL("../../data-sources/career-history.json",import.meta.url),"utf8"));
const build=(p=playerCards,l=lineups,r=review)=>buildCareerHistory({playerCards:p,lineups:l,seasons,review:r});
describe("explicit annual career history",()=>{
  it("covers every club player/season exactly once, independent of catalogue ordering",()=>{
    expect(build()).toEqual(generated);
    expect(build([...playerCards].reverse(),[...lineups].reverse())).toEqual(generated);
    const key=(c:typeof playerCards[number])=>`${c.playerId}/${c.seasonId}`;
    const all=new Set(playerCards.filter(c=>!lineupById.get(c.lineupId)!.national).map(key));
    expect(new Set(careerPlayerCards.map(key))).toEqual(all);
    expect(careerPlayerCards).toHaveLength(all.size);
    expect(new Set(careerLineups.map(l=>`${l.orgId}/${l.seasonId}`)).size).toBe(careerLineups.length);
    expect(careerLineups.every(l=>!l.national&&!l.rareSpawn)).toBe(true);
    expect(careerPlayerCards.every(c=>Number.isInteger(seasonById.get(c.seasonId)!.order))).toBe(true);
  });
  it("rejects an unreviewed, invalid, or stale duplicate reference",()=>{
    const key=Object.keys(review.players)[0];
    const missing=structuredClone(review);delete missing.players[key];
    expect(()=>build(playerCards,lineups,missing)).toThrow(/explicit review/);
    const wrong=structuredClone(review);wrong.players[key].cardId=playerCards.find(c=>`${c.playerId}/${c.seasonId}`!==key)!.id;
    expect(()=>build(playerCards,lineups,wrong)).toThrow(/explicit review/);
    const stale=structuredClone(review);stale.rosters["not-an-org/not-a-season"]={lineupId:"none",reason:"invalid"};
    expect(()=>build(playerCards,lineups,stale)).toThrow(/stale review/);
    const noRoster=structuredClone(review);delete noRoster.rosters[Object.keys(review.rosters)[0]];
    expect(()=>build(playerCards,lineups,noRoster)).toThrow(/explicit review/);
  });
});
