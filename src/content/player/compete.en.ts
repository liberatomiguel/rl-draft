/** Player Career strings (EN): the Compete and Team screens, and the reports. PT twin: `compete.pt.ts`. */

const n = (v: number) => v.toLocaleString("en-US");
const s = (v: number, one: string, many: string) => `${n(v)} ${v === 1 ? one : many}`;
const nth = (v: number) => `${v}${v % 100 >= 11 && v % 100 <= 13 ? "th" : (["th", "st", "nd", "rd"][v % 10] ?? "th")}`;

type To = "major" | "worlds";
const THE = { major: "the Major", worlds: "Worlds" } as const;
const at = (to: To) => `at ${THE[to]}`;

export const ARENA_EN = {
  // Ranked
  play: (q: string) => `Play ${q}`,
  toWeekend: "Go to the weekend",
  lock: { out: "You are out this week", weekend: "The week is over: the weekend comes first" },
  cost: (v: number) => `Takes ${v} energy`,
  nights: (v: number) => `Your last ${v} nights`,
  heldLabel: "MMR of your level",
  level: (v: string) => `MMR of your level: ${v}`,
  met: (q: string, how: string) => `${how} in ${q}`,
  ladder: (q: string, of: string) => `${q} leaderboard ${of}`,
  toBoard: (v: string, top: number) => `needs ${v} MMR to enter the top ${top}`,

  // Calendar
  notHis: "You do not play this one.",
  now: "Now",
  thisWeekend: "this weekend",
  weeksTo: (v: number): string => (v === 1 ? "week to go" : "weeks to go"),
  yourBest: (p: string) => `Your best here: ${p}`,
  toBeat: "The teams to beat",
  seasonOver: "The season is over",
  seasonOverD: "The awards come next, and then a new year.",
  weekOf: (w: number, all: number) => `week ${w} of ${all}`,
  short: { qualifier: "Qualifier", regional: "Regional", major: "Major", worlds: "Worlds", cup: "Cup", window: "Window" },
  seats: (v: number, the: string) => `${s(v, "seat", "seats")} for ${the}`,
  ratings: "How you played",
  mean: "Average",
  bests: "Your best in the RLCS",
  titles: (v: number) => s(v, "title", "titles"),
  notYet: "Not yet",
  through: (to: To) => `You are in ${THE[to]}`,
  passed: "Through",
  outOf: "Out",
  points: (v: number) => `with ${s(v, "point", "points")}`,
  toCup: (v: number, cup: string) => `${s(v, "more point opens", "more points open")} the ${cup}`,

  // RLCS
  waitAge: (age: number) => `The RLCS opens at ${age}`,
  waitAgeD: (y: number) => `${y === 1 ? "One season" : `${y} seasons`} to go.`,
  waitTeam: "You need a team to play the RLCS",
  waitTeamD: "The Open Qualifier takes teams of three.",
  findTeam: "Look for a team",
  off: "Cancelled",
  offWhy: "Over the pandemic",
  raceOpen: (to: To) => `Every seat ${at(to)} is open`,
  raceOpenD: "The first Regional hands out the points.",
  inside: (to: To) => `Today, you go to ${THE[to]}`,
  outside: (to: To) => `Today, you miss ${THE[to]}`,
  missed: (to: To) => `You missed ${THE[to]}`,
  nextPoints: (ev: string, day: string) => `Next points: ${ev}, ${day}.`,
  gap: (inside: boolean, v: number, slots: number) =>
    inside ? (v ? `${s(v, "point", "points")} ahead of the first team out.` : "Level with the first team out.") : v ? `${s(v, "point", "points")} behind the last of ${s(slots, "seat", "seats")}.` : "Level on points with the last seat.",
  nth,
  pts: (v: number) => s(v, "point", "points"),
  raceLabel: "Which race",
  line: (v: number, to: To) => `${v === 1 ? "The first goes" : `The top ${v} go`} to ${THE[to]}`,
  metRival: (v: number) => (v === 1 ? "One series between you" : `${v} series between you`),
  neverMet: "You have not met in an event yet",

  // News
  moreNews: "Week by week",
  older: "Older stories",
  fresh: "New",
};

export const CLUB_EN = {
  coach: (n: string) => `Coach: ${n}`,
  askedBy: (n: string) => `The asks come from ${n}, the coach.`,
  staff: "Teammates and coach",
  coachRole: "Coach",
  mates: "Who plays with you",
  write: "Message",
  trainTwo: "Train together",
  realOne: "Real player",
  // Team
  alone: "Free to sign",
  aloneD: (day: string) => `The next transfer window opens on ${day}. Lineups can call before that.`,
  plays: (style: string) => `Style: ${style.toLowerCase()}.`,
  titles: (v: number) => `${s(v, "title", "titles")} with you.`,
  strength: (place: string, r: { in: string; of: string }) => `${place} strongest ${r.in}`,
  regionPlace: (place: string, r: { in: string; of: string }) => `${place} ${r.in}`,
  yourSeat: "Plays when you do not",
  scrims: (v: number, weak: boolean) => (weak ? `Scrims: ${v}, the weak spot` : `Scrims: ${v}`),
  noScrims: "No scrims yet",
  kind: { loose: "Team without an org, no salary", org: "Professional org, pays a salary" },
  fix: (f: string) => `The last scrims asked for ${f.toLowerCase()}. Training it now is worth 35% more.`,
  askScrims: "Scrims show what to work on next.",
  train: (f: string) => `Train ${f.toLowerCase()}`,
  cost: (a: number, b: number) => `Practice takes ${a} energy, scrims take ${b}.`,
  bond: "How you fit",
  chem: (v: string) => `${v} strength in every game`,
  chemNone: "No effect on strength yet",
  trustOk: "Your place is safe",
  trustLow: (v: number) => `Under ${v} you lose your place`,
  trustSub: (v: number) => `At ${v} you become a starter`,
  trustUp: "The next window makes you a starter",
  contract: "Your contract",
  lastYear: "Ends this season",
  goalNone: "Not played yet.",
  goalBest: (p: string) => `Best so far: ${p}.`,
  goalLeft: (v: number) => (v === 0 ? "No chances left this season." : `${s(v, "chance", "chances")} left this season.`),
  facility: "in all training",
  free: "You play for yourselves: prizes are split three ways, and you can leave at any time.",

  // Offers
  against: (v: string) => `${v} on your team today`,
  noTerm: "You can leave any time",
  noGoal: "None",
  noFacility: "No club facilities",
  odds: (p: number) => `Asking for more works ${p}% of the time, and a no changes nothing.`,
  declineAll: "Turn them all down",
  toWindow: (w: number): string => (w === 1 ? "week to the window" : "weeks to the window"),

  // Interest
  interestAt: "interest",
  interestOf: (v: number) => `interest, a tryout opens at ${v}`,
  interestHint: (v: number) => `Your level, your name and your ratings move it. At ${v} a club gives you a day of trials, and a good one ends in an offer.`,
  tryoutD: "Three games with them. Play well and there is a contract.",
  todo: { age: "Keep growing until then.", level: "Training is the way: every point of overall counts.", rep: "Results in events make your name.", rating: "Play well in your next events." },
  toEvents: "See the calendar",
  dreamHere: "You play here",
};

export const DEBRIEF_EN = {
  // The time away
  gone: (h: number) => `Away for ${h >= 48 ? `${Math.floor(h / 24)} days` : h === 1 ? "1 hour" : `${h} hours`}`,
  mmrNow: (q: string, v: string) => `${q} MMR, now at ${v}`,
  ovrNow: (v: string) => `overall, now at ${v}`,
  bestAt: (q: string, no: string) => `${q}. ${no}`,
  yourRating: "Your rating",
  stop: "Close the game",
  around: "What went on around you",

  // An event
  of: (team: string, teams: number) => `${team}, among ${teams} teams`,
  rated: (v: string) => `You rated ${v}`,
  rivalHere: "Your rival",
  season: "What it means",
  regional: "You play the Regional",
  regionalD: (day: string) => `It starts on ${day}. It gives points for the Major and for Worlds.`,
  nextQualifier: "This Regional goes on without you",
  nextQualifierD: (day: string) => `The next Open Qualifier is on ${day}.`,
  amateur: (place: string) => `You are ${place} in the amateur ranking`,
  amateurTop: "Every cup is open to you.",
  major: (split: number) => `the Split ${split} Major`,
  worlds: "Worlds",
  going: (to: string) => `You are going to ${to}`,
  notGoing: (to: string) => `You miss ${to}`,
  inside: (to: string) => `You hold a seat for ${to}`,
  outside: (to: string) => `You are out of ${to} for now`,
  over: "The season ends here",
  overD: "The awards come next, and then the transfer window.",
  mvpRace: "The race for the MVP",
  mvpHint: "The rating counts first, and how far the team went counts too.",
  noVotes: "You were not in the race this time.",
  played: "How you played",
  games: (v: number) => s(v, "game", "games"),
  total: "Total",
  perGame: "Per game",
  bestSeries: (opp: string, v: string) => `Your best series was against ${opp}, a ${v}.`,
  cupPoints: "Amateur points",
  rlcsPoints: "RLCS points",
};
