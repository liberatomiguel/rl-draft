/**
 * Player Career strings (EN): the RLCS newsroom. PT twin: `wire.pt.ts`.
 * A story has three headlines or more, one picked by its id, and one line of
 * body. Only facts from the save, and never words in a real player's mouth.
 */

import type { WireKind } from "@/engine/player/types";

/** What a story carries, in words (`wireText.ts`): `ev` is an event with its article, `reg` a region. */
export type WireWords = Record<string, string>;
type W = WireWords;
export interface WireEntry {
  t: (p: W) => readonly string[];
  b: (p: W) => string;
}

const s = (v: string, one: string, many: string) => `${v} ${v === "1" ? one : many}`;
/** How an event went: 1 the title, 2 the final, 3 the top eight, 4 less; 5 through the Open Qualifier, which nobody wins. */
const run = (p: W) => (p.kind === "qualifier" ? (Number(p.place) <= 8 ? 5 : 4) : p.place === "1" ? 1 : p.place === "2" ? 2 : Number(p.place) <= 8 ? 3 : 4);

export const WIRE_EN = {
  title: "RLCS newsroom",
  lead: "The story of the week",
  empty: "Nothing on the wire yet.",
  you: "You",
  tag: { rlcs: "RLCS", market: "Transfers", ranked: "Ranked", amateur: "Amateur scene", awards: "Awards" },
  weeksAgo: (n: number) => (n <= 0 ? "This week" : n === 1 ? "Last week" : `${n} weeks ago`),

  region: {
    NA: { n: "North America", the: "North America", in: "in North America", of: "of North America" },
    EU: { n: "Europe", the: "Europe", in: "in Europe", of: "of Europe" },
    SAM: { n: "South America", the: "South America", in: "in South America", of: "of South America" },
    MENA: { n: "MENA", the: "MENA", in: "in MENA", of: "of MENA" },
    OCE: { n: "Oceania", the: "Oceania", in: "in Oceania", of: "of Oceania" },
    APAC: { n: "Asia-Pacific", the: "Asia-Pacific", in: "in Asia-Pacific", of: "of Asia-Pacific" },
    SSA: { n: "Sub-Saharan Africa", the: "Sub-Saharan Africa", in: "in Sub-Saharan Africa", of: "of Sub-Saharan Africa" },
  },
  /** `the`: as a subject. */
  event: (kind: string, split: number, name: string) => {
    const n = kind === "worlds" ? "Worlds" : split && (kind === "regional" || kind === "major" || kind === "qualifier") ? `Split ${split} ${name}` : name;
    const the = kind === "worlds" ? n : `the ${n}`;
    return { n, the, at: `at ${the}`, of: `of ${the}` };
  },

  k: {
    result: {
      t: (p) => [`${p.team} win ${p.ev}`, `${p.Ev} belongs to ${p.team}`, `${p.team} take ${p.ev}${p.vs ? ` past ${p.vs}` : ""}`, `${p.team} lift the trophy ${p.evAt}`],
      b: (p) => (p.vs ? `${p.a}-${p.b} over ${p.vs} in the final.` : `The champions ${p.regOf || "of the event"} are decided.`),
    },
    upset: {
      t: (p) => [`${p.team} knock over ${p.vs}`, `${p.vs} fall to ${p.team}`, `The shock ${p.evOf}: ${p.team} beat ${p.vs}`, `Nobody had ${p.team} beating ${p.vs}`],
      b: (p) => `${p.a}-${p.b} in the series, the biggest surprise ${p.evOf}.`,
    },
    mvp: {
      t: (p) => [`${p.name} is the MVP ${p.evOf}`, `${p.name}, the best player ${p.evAt}`, `MVP ${p.evOf}: ${p.name}`],
      b: (p) => `An average rating of ${p.rating} for ${p.team}.`,
    },
    through: {
      t: (p) => [`${p.team} lead the way out of the Open Qualifier`, `${p.team} and ${p.vs} are through to the Regional`, `The Open Qualifier has its eight teams`],
      b: (p) => `${p.n} teams ${p.regOf} earn their place in the next Regional.`,
    },
    eve: {
      t: (p) => [`${p.Ev} is this weekend`, `${p.team} go into ${p.ev} as favourites`, `${p.n} teams, one weekend: ${p.evName}`, `${p.team} and ${p.vs} are the names to beat ${p.evAt}`],
      b: (p) => (p.kind === "qualifier" ? `Three series wins take a team to the Regional.` : `${p.team} are the first seed and ${p.vs} the second.`),
    },
    soon: {
      t: (p) => [`${p.Ev} is ${s(p.weeks, "week", "weeks")} away`, `Who goes to ${p.ev} from ${p.reg}`, `The road to ${p.ev} is closing ${p.regIn}`],
      b: (p) => (p.n === "1" ? `As it stands, ${p.team} hold the only place.` : `As it stands, ${p.team}${p.vs ? ` and ${p.vs}` : ""} hold ${p.n === "2" ? "the two places" : `two of the ${p.n} places`}.`),
    },
    cupEve: {
      t: (p) => [`${p.Ev} is on this weekend`, `Amateur teams get ready for ${p.ev}`, `The weekend belongs to ${p.ev}`],
      b: (p) => (p.kind === "invite" ? "The big clubs of the region play for the prize alone." : p.kind === "finals" ? "The best teams without a club, on one stage." : "Sixteen teams, and anybody can enter."),
    },
    window: {
      t: () => ["The transfer window is open", "Clubs start making calls", "Lineups may change this week"],
      b: () => "Clubs and free lineups are looking for players.",
    },
    opening: {
      t: (p) => [`${p.season} begins`, `A new season: ${p.season}`, `${p.season} opens with every team on zero`],
      b: (p) => (p.team ? `${p.team} are the reigning world champions.` : "Seven regions, three splits and one Worlds."),
    },
    race: {
      t: (p) =>
        p.level === "1"
          ? [`${p.team} lead the split ${p.regIn}`, `${p.team} ahead, ${p.vs} behind: the race ${p.regIn}`, `${p.vs} chase ${p.team} ${p.regIn}`]
          : p.level === "2"
            ? [`${p.team} and ${p.vs} are level ${p.regIn}`, `${p.team} and ${p.vs} share the lead ${p.regIn}`, `Nothing between ${p.team} and ${p.vs} ${p.regIn}`]
            : [`${p.level} teams share the lead ${p.regIn}`, `No clear leader ${p.regIn}: ${p.level} teams are level`, `A split wide open ${p.regIn}`],
      b: (p) => (p.level === "1" ? `${p.team} have ${p.pts} RLCS points and ${p.vs} have ${p.vpts}.` : p.level === "2" ? `Both have ${p.pts} RLCS points this split.` : `${p.level} teams have ${p.pts} RLCS points each this split.`),
    },
    world: {
      t: (p) =>
        p.level === "1"
          ? [`${p.team} have the most points in the world`, `The race to Worlds has a leader: ${p.team}`, `${p.team} set the pace, ${p.vs} follow`]
          : p.level === "2"
            ? [`${p.team} and ${p.vs} share the world lead`, `${p.team} and ${p.vs} are level at the top of the world`, `Two teams lead the race to Worlds: ${p.team} and ${p.vs}`]
            : [`${p.level} teams share the world lead`, `The race to Worlds has no leader: ${p.level} teams are level`, `The race to Worlds is wide open`],
      b: (p) => (p.level === "1" ? `${p.pts} points this season against ${p.vpts} for ${p.vs}.` : p.level === "2" ? `Both have ${p.pts} points this season.` : `${p.level} teams have ${p.pts} points each this season.`),
    },
    rising: {
      t: (p) => [`${p.name}, ${p.age}, is one to watch ${p.regIn}`, `${p.team} have a gem in ${p.name}`, `Only ${p.age}, and ${p.name} already starts for ${p.team}`],
      b: (p) => `Few players that young are at this level ${p.regIn}.`,
    },
    ladder: {
      t: (p) => [`${p.name} is number one in ${p.q} ${p.regIn}`, `${p.name} tops the ${p.q} leaderboard`, `The ${p.q} ladder ${p.regIn} belongs to ${p.name}`],
      b: (p) => `${p.mmr} MMR${p.team ? `, from ${p.team}` : ""}.`,
    },
    move: {
      t: (p) => [`${p.name} signs for ${p.team}`, `${p.team} land ${p.name}`, `${p.name} swaps ${p.from} for ${p.team}`],
      b: (p) => `${p.name} played for ${p.from} last season.`,
    },
    lineup: {
      t: (p) => [`${p.team} show a new lineup`, `${p.team} start over with ${p.x}`, `New faces at ${p.team}`],
      b: (p) => `${p.x}, ${p.y} and ${p.z} play for the team this season.`,
    },
    rivalMove: {
      t: (p) => [`${p.name} joins ${p.team}`, `${p.team} bet on ${p.name}`, `${p.name} has a new home: ${p.team}`],
      b: (p) => `Your rival plays this season for ${p.team}.`,
    },
    rivalWin: {
      t: (p) => [`${p.name} wins ${p.ev}`, `${p.name} and ${p.team} take ${p.ev}`, `A title for ${p.name} ${p.evAt}`],
      b: (p) => `Your rival lifts the trophy with ${p.team}.`,
    },
    duel: {
      t: (p) => (p.won === "1" ? [`${p.me} beats ${p.name}`, `${p.me} wins the duel with ${p.name}`, `Round to ${p.me}: ${p.name} goes down`] : [`${p.name} beats ${p.me}`, `${p.name} wins the duel with ${p.me}`, `Round to ${p.name}: ${p.me} goes down`]),
      b: (p) => {
        const series = p.won === "1" ? `${p.a}-${p.b} in the series.` : `${p.b}-${p.a} in the series.`;
        const [w, l] = [Number(p.w), Number(p.l)];
        return `${series} ${w === l ? `Overall the two are level, ${w} series each.` : `Overall, ${w > l ? p.me : p.name} leads ${Math.max(w, l)} to ${Math.min(w, l)}.`}`;
      },
    },
    award: {
      t: (p) => [`${p.name} wins it: ${p.awardName}`, `${p.awardName}: ${p.name}`, `The season's vote goes to ${p.name}`],
      b: (p) => `${p.awardName}, for ${p.team}.`,
    },
    mateMove: {
      t: (p) => [`${p.team} replace ${p.out} with ${p.in}`, `${p.in} comes in at ${p.team}`, `${p.out} leaves ${p.team}`],
      b: (p) => `${p.me} has a new teammate: ${p.in} takes the seat of ${p.out}.`,
    },
    poached: {
      t: (p) => [`${p.name} leaves for a club`, `A club signs ${p.name}`, `${p.name} goes, ${p.by} comes in`],
      b: (p) => `${p.by} takes the seat next to ${p.me}.`,
    },

    meResult: {
      t: (p) =>
        run(p) === 1
          ? p.star === "1"
            ? [`${p.me} does it again: ${p.team} win ${p.ev}`, `${p.me} rules ${p.ev}`, `${p.Ev} is ${p.me}'s`]
            : [`${p.team} win ${p.ev}`, `${p.me} and ${p.team} are the champions ${p.evOf}`, `A trophy for ${p.me}: ${p.team} win ${p.ev}`]
          : run(p) === 2
            ? [`${p.team} stop one step short ${p.evAt}`, `${p.me} plays the final ${p.evOf}`, `Runners-up: ${p.team} lose the final ${p.evOf}`]
            : run(p) === 3
              ? [`${p.team} reach the top ${p.place === "4" ? "four" : "eight"} ${p.evAt}`, `${p.me} goes deep ${p.evAt}`, `A good run for ${p.team} ${p.evAt}`]
              : run(p) === 5
                ? [`${p.team} are through to the Regional`, `${p.me} and ${p.team} qualify for the Regional`, `The Regional awaits ${p.team}`]
              : p.star === "1"
                ? [`An early exit for ${p.me} ${p.evAt}`, `${p.team} disappoint ${p.evAt}`, `${p.me} is out ${p.evOf}`]
                : [`${p.team} are out ${p.evOf}`, `${p.Ev} ends early for ${p.team}`, `${p.me} and ${p.team} learn the hard way ${p.evAt}`],
      b: (p) => (run(p) === 5 ? "Three series won in the Open Qualifier." : p.kind === "qualifier" ? `${p.me}'s team misses the Regional.` : `${p.me} finishes ${p.ev} with ${p.team}: ${p.placeName}.`),
    },
    meUpset: {
      t: (p) => [`${p.me} and ${p.team} bring down ${p.vs}`, `${p.vs} fall to ${p.me}'s ${p.team}`, `The shock ${p.evOf} has a name: ${p.me}`],
      b: (p) => `${p.a}-${p.b} in the series against a far stronger team.`,
    },
    meMvp: {
      t: (p) => [`${p.me} is the MVP ${p.evOf}`, `Nobody played better than ${p.me} ${p.evAt}`, `MVP: ${p.me}`],
      b: (p) => `An average rating of ${p.rating} for ${p.team}.`,
    },
    meSigned: {
      t: (p) =>
        p.renewal === "1"
          ? [`${p.me} stays at ${p.team}`, `${p.team} renew with ${p.me}`, `No goodbye: ${p.me} signs again for ${p.team}`]
          : p.deal === "trio"
            ? [`Three friends, one name: ${p.team}`, `${p.team} are born`, `${p.me} starts a team: ${p.team}`]
            : p.deal === "indie"
              ? [`${p.me} joins the lineup of ${p.team}`, `${p.team} take a chance on ${p.me}`, `No club, big plans: ${p.me} joins ${p.team}`]
              : p.star === "1"
                ? [`${p.me} signs for ${p.team}`, `The signing of the window: ${p.me} to ${p.team}`, `${p.team} get their star: ${p.me}`]
                : [`${p.me} signs for ${p.team}`, `${p.team} bring in ${p.me}`, `A club for ${p.me}: ${p.team}`],
      b: (p) => (p.deal === "trio" ? "A new team in the amateur scene." : p.deal === "indie" ? "Established players without a club, playing for one." : p.role === "sub" ? `${p.me} starts as a reserve.` : `${p.me} is in the starting lineup.`),
    },
    meLeft: {
      t: (p) => [`${p.me} leaves ${p.team}`, `${p.team} and ${p.me} part ways`, `${p.me} is without a team`],
      b: (p) => `The time at ${p.team} is over.`,
    },
    meSeat: {
      t: (p) => (p.up === "1" ? [`${p.me} wins a starting place at ${p.team}`, `${p.team} promote ${p.me}`, `From the bench to the pitch: ${p.me}`] : [`${p.me} loses the starting place at ${p.team}`, `${p.team} put ${p.me} on the bench`, `${p.me} drops to the bench`]),
      b: (p) => (p.up === "1" ? `${p.me} now starts for ${p.team}.` : `${p.team} change their starting three.`),
    },
    meRank: {
      t: (p) => (p.star === "1" ? [`${p.me} reaches ${p.rankName}`, `${p.rankName} for ${p.me}`, `The climb goes on: ${p.me} is ${p.rankName}`] : [`An unknown reaches ${p.rankName}: ${p.me}`, `Who is ${p.me}? A new ${p.rankName}`, `${p.me} climbs to ${p.rankName}`]),
      b: (p) => `For the first time, in ${p.q}.`,
    },
    meLadder: {
      t: (p) => [`${p.me} is number ${p.place} in ${p.q} ${p.regIn}`, `${p.me} is on the ${p.q} leaderboard`, `Top 100 in ${p.q}: ${p.me} is ${p.place}`],
      b: (p) => `Place ${p.place} on the ranked leaderboard ${p.regOf}.`,
    },
    meEligible: {
      t: (p) => [`${p.me} turns 15 and can play the RLCS`, `The RLCS opens its doors to ${p.me}`, `Old enough at last: ${p.me}`],
      b: () => "From this season on, the Open Qualifier is within reach.",
    },
    meAward: {
      t: (p) => (p.won === "1" ? [`${p.me} wins it: ${p.awardName}`, `${p.awardName}: ${p.me}`, `The season's vote goes to ${p.me}`] : [`${p.me} was up for ${p.awardName}`, `${p.me}, among the best of the season`, `A nomination for ${p.me}`]),
      b: (p) => (p.won === "1" ? `${p.me} takes home the prize: ${p.awardName}.` : `${p.awardName}: on the list, without the prize.`),
    },
    meRecord: {
      t: (p) => [`A personal record for ${p.me}`, `${p.me} goes past an old mark`, `${p.me} sets a new best`],
      b: (p) => `${p.recordName}: ${p.vText}.`,
    },
    meTryout: {
      t: (p) => (p.won === "1" ? [`${p.me} passes the tryout at ${p.team}`, `${p.team} like what they see in ${p.me}`, `A good day for ${p.me} at ${p.team}`] : [`${p.team} pass on ${p.me}`, `No deal after the tryout: ${p.me} and ${p.team}`, `${p.me} tried out for ${p.team}`]),
      b: (p) => (p.won === "1" ? "An offer may follow." : "The club goes on looking."),
    },
    meName: {
      t: (p) => (p.place === "1" ? [`${p.me} is the best player ${p.regIn}`, `Nobody ${p.regIn} is above ${p.me}`, `The top ${p.regOf}: ${p.me}`] : [`${p.me} is among the best ${p.regIn}`, `${p.me} is in the top ten ${p.regOf}`, `Few ${p.regIn} are above ${p.me}`]),
      b: (p) => (p.place === "1" ? "First in the region by level." : `Number ${p.place} in the region by level.`),
    },
    meBoard: {
      t: (p) => [`${p.me} is number ${p.place} among the amateurs`, `A name to write down: ${p.me}`, `${p.me} climbs the amateur ranking`],
      b: (p) => `Place ${p.place} in the ranking of the amateur scene.`,
    },
  } satisfies Record<WireKind, WireEntry> as Record<WireKind, WireEntry>,
};
