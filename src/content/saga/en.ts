/** Worlds, stories and eras (docs/SAGAS.md): the words both careers share, English. */

import type { EraGoalId, RuleId, StoryId } from "@/config/sagas";

type Rule = { id: string; region?: string; stat?: string };

const STAT: Record<string, string> = { offense: "offense", defense: "defense", mechanics: "mechanics", consistency: "consistency", experience: "experience", clutch: "clutch" };
const cap = (x: string) => x.charAt(0).toUpperCase() + x.slice(1);

/** `me`: the same rule as a player reads it, when it is not the same. */
const RULE: Record<RuleId, { n: (r: Rule) => string; d: (r: Rule) => string; me?: (r: Rule) => string }> = {
  rising: { n: (r) => `${r.region} rises`, d: (r) => `The best ${r.region} teams now play at the level of the world's best.` },
  youth: { n: () => "Golden generation", d: () => "Players up to 20 grow a third faster, in every team.", me: () => "Until you turn 21, your training is worth a third more." },
  drought: { n: () => "Lean years", d: () => "Every event pays 40% less prize money." },
  boom: { n: () => "Rich season", d: () => "Every event pays 60% more prize money." },
  closed: { n: () => "Closed market", d: () => "One signing per transfer window. A squad under three can always sign." },
  cap: { n: () => "Wage limit", d: () => "The league limits weekly wages. No signing can take you over the limit." },
  hunted: { n: () => "Hunted champion", d: () => "While you hold the world title, every opponent plays better." },
  meta: { n: (r) => `${cap(STAT[r.stat ?? ""] ?? "")} decides`, d: (r) => `Teams strong in ${STAT[r.stat ?? ""]} play above their overall. Teams weak in it play below.`, me: (r) => `The higher your ${STAT[r.stat ?? ""]} is over your overall, the better your team plays. Under it, the worse.` },
  wild: { n: () => "Anything can happen", d: () => "Form swings more, so there are more upsets." },
  short: { n: () => "Short careers", d: () => "Your best years end three years sooner." },
};

const STORY: Record<StoryId, { n: string; d: string }> = {
  clock: { n: "Four seasons", d: "Win Worlds within your first four seasons." },
  sameThree: { n: "The same three", d: "Win a Major or Worlds with the three players you start with. If one leaves, the story is lost." },
  farAway: { n: "Far from the top", d: "Start in OCE, APAC, MENA or SSA and win Worlds." },
  tightBelt: { n: "Half the money", d: "Start with half the money and a strict wage limit. Win a Major or Worlds." },
  academy: { n: "Only the young", d: "Sign nobody over 18. Win Worlds." },
  shadow: { n: "The old champion", d: "The champion of your last career is back, stronger than anyone. Win Worlds twice." },
  lateStart: { n: "Late start", d: "Start at 16 and win Worlds before you turn 22." },
  oneShirt: { n: "One club", d: "Win Worlds with the first club you sign for." },
  trio: { n: "Never signed", d: "Win a Major or Worlds with your friends, without ever signing for a club." },
  flash: { n: "Early peak", d: "Your best years end at 19. Win Worlds." },
};

const GOAL: Record<EraGoalId, (n: number) => string> = {
  regionals: (n) => `Win ${n} regional titles`,
  sameFlag: () => "Win a Major or Worlds with three starters from one country",
  ladder: () => "End a season as the world's number 1 in ranked",
  mentor: () => "Win a Major or Worlds with a teammate aged 17 or under",
  slam: () => "Win a Major and Worlds in the same season",
  kids: () => "Win a Major or Worlds with three starters aged 19 or under",
  newblood: () => "Win Worlds with three starters who are not in your squad today",
  newshirt: () => "Win Worlds with another club",
  halfpay: () => "Win a Major or Worlds with at most half of today's wages",
  boosts: (n) => `Win ${n} Golden Boosts`,
  defend2: () => "Win Worlds two seasons in a row",
};

export const SAGA_EN = {
  rule: RULE,
  story: STORY,
  goal: GOAL,
  start: {
    title: "How does this career start?",
    world: "World",
    worldHint: "Rules that hold for the whole career. They never repeat the ones of your last career.",
    drawn: "New rules",
    drawAgain: "Draw again",
    ordinary: "No special rules",
    ghost: "Back from your last career",
    ghostClub: (region: string, n: number) => `${region}, ${n === 1 ? "1 world title" : `${n} world titles`}. They play in this world too.`,
    ghostPlayer: (n: number) => `${n === 1 ? "1 world title" : `${n} world titles`}. This time you play against them.`,
    story: "Story",
    storyHint: "A special start with one goal. Completing it gives stars, and stars open more stories. Missing it does not end the career.",
    free: "No story",
    freeLine: "Play it your way.",
    needStars: (n: number) => (n === 1 ? "Opens at 1 star" : `Opens at ${n} stars`),
    needGhost: "Win Worlds in a career first",
    kept: "Completed",
    next: "Continue",
  },
  card: {
    title: "This world",
    season: "This season",
    story: "Story",
    storyState: { open: "In progress", done: "Completed", broken: "Lost" },
    ghost: "Returning champion",
    era: (n: number) => `Era ${n}`,
    until: (label: string) => `until ${label}`,
    pick: "Pick a goal for this era",
    pickHint: "An era lasts three seasons. Its goal gives stars.",
    choose: "Choose this goal",
    goal: "Era goal",
    met: "Goal met",
    capLine: (now: string, cap: string) => `Wages ${now} of ${cap} a week`,
    closedLine: (n: number) => (n === 0 ? "No signings left in this window" : n === 1 ? "1 signing left in this window" : `${n} signings left in this window`),
    stars: (n: number) => (n === 1 ? "1 star" : `${n} stars`),
  },
  book: {
    title: "Career book",
    hint: "Your finished and winning careers. A world title gives 1 star, and stories and era goals give 1 to 3.",
    empty: "Win Worlds or finish a career and it is kept here.",
    seasons: (n: number) => (n === 1 ? "1 season" : `${n} seasons`),
    worlds: "Worlds",
    majors: "Majors",
    regionals: "Regionals",
    goals: (n: number) => (n === 1 ? "1 era goal" : `${n} era goals`),
    modes: { manager: "Manager", player: "Player" },
    more: "Show more",
  },
  news: {
    ghost: (name: string, n: number) => `${name} are back, with ${n === 1 ? "a world title" : `${n} world titles`} behind them`,
    ghostPlayer: (name: string) => `${name}, the champion of your last career, starts again too. This time as your rival.`,
    ghostBack: (name: string) => `${name} is back, this time as your rival`,
    ghostBody: "The champion of your last career plays in this world, near the top of the region.",
    era: (n: number, rule: string) => (rule ? `Era ${n} begins: ${rule}` : `Era ${n} begins`),
    eraBody: (d: string) => `${d ? `${d} ` : ""}Pick a goal for the next three seasons.`,
    season: (rule: string) => `This season: ${rule}`,
    kept: (story: string) => `Story completed: ${story}`,
    keptBody: (stars: number) => `This career has ${stars === 1 ? "1 star" : `${stars} stars`} in your career book.`,
    lost: (story: string) => `Story lost: ${story}`,
    lostBody: "The career goes on as before.",
    met: (goal: string) => `Era goal met: ${goal}`,
  },
};

export type SagaCopy = typeof SAGA_EN;
