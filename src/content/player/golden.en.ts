/** Player Career strings (EN): the world's best, the night of the Golden Boost and the ambition of a season. PT twin: `golden.pt.ts`. */

import type { AmbitionId } from "@/config/playerCareer";

const n = (v: number) => v.toLocaleString("en-US");
const nth = (v: number) => `${v}${v % 100 >= 11 && v % 100 <= 13 ? "th" : (["th", "st", "nd", "rd"][v % 10] ?? "th")}`;

export const GOLDEN_EN = {
  // The list, during the season
  best: "Best in the world",
  bestHint: "Who would win the Golden Boost today. The vote looks at overall, RLCS points, rating, titles and the MVPs of Majors and Worlds.",
  race: "The race for the Golden Boost",
  you: (place: number) => `You are ${nth(place)} today.`,
  notIn: "You join the list when you play the RLCS with a team.",
  soon: (games: number) => `You join the list after ${games} games as a starter this season.`,
  winners: "Golden Boost winners",
  all: "Show 20",
  less: "Show 10",
  // The night
  countdown: "The three best of the season",
  opening: "The vote is closed. Third place comes first.",
  nominees: "Golden Boost nominees",
  nomineesHint: "Only a nominee can win it: the ten named before Worlds, and the world champion if he was not one of them. The result comes on the awards night.",
  per: { attacker: "Goals a game", defender: "Saves a game" },
  and: "And the Golden Boost goes to",
  skip: "Show the winner",
  came: (place: number) => `You came ${nth(place)} in the world.`,
  outside: "You were not among the twenty best this season.",
  times: (v: number) => (v === 1 ? "Your first Golden Boost" : `Your ${nth(v)} Golden Boost`),

  // Contracts
  startsIn: (season: string) => `Starts in ${season}, when you turn 15. Until then you play where you are.`,
  promised: (team: string, season: string) => `You are signed with ${team} from ${season}.`,
  wouldStay: "Today, the club would renew.",
  wouldLeave: "Today, the club would not renew.",
  renewHint: "The club looks at your overall next to the weakest teammate, the coach's trust, your age and the goal of the season. The offer comes in the last weeks of the contract.",
  missedOnce: "The last goal was missed. Missing two in a row can end the contract.",

  // The ambition
  ambition: "Ambition of the season",
  ambitionHint: "Meeting it gives points to your lowest attributes, whatever your overall, and also reputation and legacy. The harder it is, the more it gives.",
  pick: "Choose the ambition of the season",
  gives: (v: string) => `Up to ${v} overall`,
  tier: ["", "Within reach", "Hard", "Very hard"],
  met: "Ambition met",
  notMet: "Ambition not met",
  metLine: (what: string, v: string) => `${what}: ${v} overall.`,
  atEnd: "Counts at the end of the season",
  placeNow: (place: number) => `${nth(place)} today`,
  k: {
    worldTitle: () => "Win the World Championship",
    twoMajors: () => "Win two Majors in the season",
    goldenBoost: () => "Win the Golden Boost",
    oneMajor: () => "Win a Major",
    threeRegionals: () => "Win three Regionals in the season",
    worldBest: (v) => `Finish in the world's top ${v}`,
    ladderTop: (v) => `Reach the world's top ${v} in ranked`,
    goodYear: (v) => `Average a ${v} rating over 40 games`,
    manyGoals: (v) => `Score ${n(v)} goals in the season`,
    oneMind: (v) => `Bring the team's chemistry to ${v}`,
    moreFans: (v) => `Gain ${v}% more followers`,
    clubGoal: () => "Meet the club's goal for the season",
  } as Record<AmbitionId, (v: number) => string>,
};
