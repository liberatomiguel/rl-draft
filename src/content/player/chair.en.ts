/** Player Career strings (EN): the last page, and from player to manager. PT twin: `chair.pt.ts`. */

const list = (names: readonly string[]): string => (names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`);
const many = (n: number, one: string, more: string): string => `${n} ${n === 1 ? one : more}`;

export const CHAIR_EN = {
  /** The page. */
  years: (from: string, to: string, age: number) => `${from} to ${to}, retired at ${age}`,
  another: "Start another career",
  copy: "Copy the summary",
  copied: "Copied",
  copyText: (p: { name: string; ovr: number; worlds: number; majors: number; regionals: number; legacy: number; tier: string }) =>
    `${p.name}, Rocket Draft player career: peak overall ${p.ovr}, ${p.worlds} Worlds, ${p.majors} Majors, ${p.regionals} Regionals, legacy ${p.legacy} (${p.tier}). rocketdraft.app`,
  peak: "Best overall",
  seasons: "Overall by season",
  worldsKey: "World champion",
  seasonBar: (season: string, ovr: number, team: string) => `${season}, overall ${ovr}, ${team}`,
  clubs: "Teams",
  span: (from: string, to: string) => (from === to ? from : `${from} to ${to}`),
  mates: (names: readonly string[]) => `With ${list(names)}`,
  bestRun: "The best season",
  awards: "Awards",
  times: (n: number) => `${n}x`,
  allCards: (n: number) => `Show all ${n} cards`,

  /** The job. */
  title: {
    stayed: (org: string) => `${org} want you as manager`,
    back: (org: string) => `${org} want you back, as manager`,
    own: (org: string) => `Found ${org} and manage it`,
  },
  line: {
    stayed: (season: string) => `You leave the lineup and stay at the club. Your first season in charge is ${season}.`,
    back: (season: string) => `You played there, and the job is open. Your first season in charge is ${season}.`,
    own: (season: string) => `You retire without a club, so you can found your own. Its first season is ${season}.`,
  },
  take: "Take the job",
  found: "Found the club",
  pass: "No, end it here",
  roster: "Your team next season",
  changes: "Changes",
  leave: (names: readonly string[]) => (names.length === 1 ? `${names[0]} leaves` : `${list(names)} leave`),
  join: (names: readonly string[]) => (names.length === 1 ? `${names[0]} joins` : `${list(names)} join`),
  bring: "You bring",
  bringLine: (reputation: number, confidence: number) => `Manager reputation ${reputation}, board confidence ${confidence}`,
  bringRep: (reputation: number) => `Manager reputation ${reputation}`,
  world: "The world",
  worldLine: "The clubs and players of your career, one season on",
  money: "Your money",
  moneyLine: "It stays with you. The club has its own budget.",
  full: (slots: number) => `Your ${slots} manager careers are taken. Free one and come back: the offer waits here.`,
  toSlots: "Open manager careers",

  /** After the answer. */
  works: (org: string) => `You manage ${org}`,
  since: (season: string) => `In charge since ${season}`,
  now: (season: string) => `Now in ${season}`,
  open: "Open the manager career",
  gone: "The manager career you started was deleted. The job is open again.",
  still: { stayed: (org: string) => `${org} still want you as manager`, back: (org: string) => `${org} still want you back, as manager`, own: () => "You can still found your own club" },
  see: "See the offer",
  won: (n: number) => many(n, "title", "titles"),
};
