/**
 * The public RLCS database (v2.0, WEB-01): the dataset as plain, serializable
 * records for the /rlcs pages — every season, team and player with the rosters
 * and overalls the game uses. SERVER ONLY: it reads the dataset JSON directly
 * (not the `@/data` barrel, which also builds the special cards) and is
 * imported only by Server Components and `generateStaticParams`, so none of it
 * reaches a client bundle. The pages receive what they show as props.
 *
 * What stays out, on purpose:
 *  - national teams (their cards are the national album's collectibles) and
 *    the rare-spawn easter egg: finding them is part of the game;
 *  - special cards, for the same reason (the collection keeps them as ???).
 * Region-only rosters are in: they are real lineups, and the regional depth is
 * what the site is about.
 */
import lineupsJson from "@/data/lineups.json";
import orgsJson from "@/data/orgs.json";
import playerCardsJson from "@/data/playerCards.json";
import playersJson from "@/data/players.json";
import seasonsJson from "@/data/seasons.json";
import coachesJson from "@/data/coaches.json";
import subsJson from "@/data/subs.json";

type RawLineup = {
  id: string;
  name: string;
  seasonId: string;
  orgId: string;
  region: string;
  playerCardIds: string[];
  coachId?: string;
  subId?: string;
  samOnly?: boolean;
  national?: boolean;
  rareSpawn?: boolean;
};
type RawCard = { id: string; playerId: string; orgId: string; lineupId: string; seasonId: string; overall: number };
type RawPlayer = { id: string; nickname: string; country: string; region: string };
type RawOrg = { id: string; name: string; region: string };
type RawSeason = { id: string; label: string; shortLabel: string; year: string; order: number };
type RawStaff = { id: string; name: string; lineupId: string; overall: number };

export type DbPlayerRef = { id: string; nickname: string; country: string; overall: number };
export type DbLineup = {
  id: string;
  name: string;
  region: string;
  season: { slug: string; label: string };
  team: { id: string; name: string };
  players: DbPlayerRef[];
  /** Mean overall of the three players, rounded. */
  average: number;
  coach: string | null;
  sub: string | null;
  /** A roster that plays only in its region's Region-Locked Draft. */
  regionOnly: boolean;
};
export type DbSeason = { slug: string; id: string; label: string; year: string; order: number; lineups: DbLineup[] };
export type DbTeam = { id: string; name: string; region: string; lineups: DbLineup[]; best: number };
export type DbPlayerEntry = {
  season: { slug: string; label: string };
  team: { id: string; name: string };
  overall: number;
  /** v2.2.13: the other players of that roster (the player page links them). */
  teammates: { id: string; nickname: string }[];
};
export type DbPlayer = {
  id: string;
  nickname: string;
  country: string;
  region: string;
  entries: DbPlayerEntry[];
  peak: number;
};

/** "rlcs-2021-22" → "2021-22", "rlcs-s1" → "s1": the season's URL segment. */
const seasonSlug = (id: string): string => id.replace(/^rlcs-/, "");

const rawSeasons = [...(seasonsJson as RawSeason[])].sort((a, b) => a.order - b.order);
const seasonRaw = new Map(rawSeasons.map((s) => [s.id, s]));
const orgRaw = new Map((orgsJson as RawOrg[]).map((o) => [o.id, o]));
const playerRaw = new Map((playersJson as RawPlayer[]).map((p) => [p.id, p]));
const cardRaw = new Map((playerCardsJson as RawCard[]).map((c) => [c.id, c]));
const coachByLineup = new Map((coachesJson as RawStaff[]).map((c) => [c.lineupId, c.name]));
const subByLineup = new Map((subsJson as RawStaff[]).map((s) => [s.lineupId, s.name]));

function toLineup(l: RawLineup): DbLineup | null {
  const season = seasonRaw.get(l.seasonId);
  if (!season) return null;
  const players: DbPlayerRef[] = [];
  for (const cardId of l.playerCardIds) {
    const card = cardRaw.get(cardId);
    const player = card ? playerRaw.get(card.playerId) : undefined;
    if (!card || !player) return null; // an incomplete roster is not shown
    players.push({ id: player.id, nickname: player.nickname, country: player.country, overall: card.overall });
  }
  if (players.length === 0) return null;
  return {
    id: l.id,
    name: l.name,
    region: l.region,
    season: { slug: seasonSlug(season.id), label: season.label },
    team: { id: l.orgId, name: orgRaw.get(l.orgId)?.name ?? l.name },
    players,
    average: Math.round(players.reduce((sum, p) => sum + p.overall, 0) / players.length),
    coach: coachByLineup.get(l.id) ?? null,
    sub: subByLineup.get(l.id) ?? null,
    regionOnly: Boolean(l.samOnly),
  };
}

const seasonOrder = new Map(rawSeasons.map((s) => [seasonSlug(s.id), s.order]));
const bySeasonThenName = (a: DbLineup, b: DbLineup): number =>
  (seasonOrder.get(a.season.slug) ?? 0) - (seasonOrder.get(b.season.slug) ?? 0) || a.name.localeCompare(b.name, "en");

/** Every roster the public pages show, oldest season first. */
export const DB_LINEUPS: DbLineup[] = (lineupsJson as RawLineup[])
  .filter((l) => !l.national && !l.rareSpawn)
  .map(toLineup)
  .filter((l): l is DbLineup => l !== null)
  .sort(bySeasonThenName);

/** Seasons that have at least one public roster, oldest first. */
export const DB_SEASONS: DbSeason[] = rawSeasons
  .map((s) => ({
    slug: seasonSlug(s.id),
    id: s.id,
    label: s.label,
    year: s.year,
    order: s.order,
    lineups: DB_LINEUPS.filter((l) => l.season.slug === seasonSlug(s.id)).sort(
      (a, b) => b.average - a.average || a.name.localeCompare(b.name, "en"),
    ),
  }))
  .filter((s) => s.lineups.length > 0);

/** Teams (organizations) with at least one public roster, by name. */
export const DB_TEAMS: DbTeam[] = [...new Set(DB_LINEUPS.map((l) => l.team.id))]
  .map((id) => {
    const lineups = DB_LINEUPS.filter((l) => l.team.id === id);
    // An organization can field rosters in several regions over the years
    // (Dignitas in EU and NA): it is listed under the one it played most in,
    // the latest on a tie. Each roster card still shows its own region.
    const count = new Map<string, number>();
    for (const l of lineups) count.set(l.region, (count.get(l.region) ?? 0) + 1);
    const top = Math.max(...count.values());
    const region = [...lineups].reverse().find((l) => count.get(l.region) === top)!.region;
    return {
      id,
      name: lineups[lineups.length - 1].team.name,
      region,
      lineups,
      best: Math.max(...lineups.map((l) => l.average)),
    };
  })
  .sort((a, b) => a.name.localeCompare(b.name, "en"));

/** Players with at least one public roster, by nickname. */
export const DB_PLAYERS: DbPlayer[] = (() => {
  const entries = new Map<string, DbPlayerEntry[]>();
  for (const l of DB_LINEUPS) {
    for (const p of l.players) {
      const list = entries.get(p.id) ?? [];
      list.push({
        season: l.season,
        team: l.team,
        overall: p.overall,
        teammates: l.players.filter((o) => o.id !== p.id).map((o) => ({ id: o.id, nickname: o.nickname })),
      });
      entries.set(p.id, list);
    }
  }
  return [...entries.entries()]
    .map(([id, list]) => {
      const raw = playerRaw.get(id)!;
      return {
        id,
        nickname: raw.nickname,
        country: raw.country,
        region: raw.region,
        entries: list,
        peak: Math.max(...list.map((e) => e.overall)),
      };
    })
    .sort((a, b) => a.nickname.localeCompare(b.nickname, "en", { sensitivity: "base" }));
})();

/**
 * The newest season's label when the team has a roster in it ("RLCS 2027"),
 * else undefined. v2.0.33: an active team's title names its current roster,
 * the way roster searches are worded ("gentle mates rocket league roster 2027").
 */
export function currentSeasonOf(team: DbTeam): string | undefined {
  const latest = DB_SEASONS[DB_SEASONS.length - 1];
  return latest && team.lineups.some((l) => l.season.slug === latest.slug) ? latest.label : undefined;
}

/** What a team page says first (v2.2.16): the roster of the newest season, by name. */
export type DbTeamNow = { season: string; players: string[]; coach: string | null; sub: string | null };

/**
 * The team's roster in the newest season, or undefined when it has none. A
 * regional-draft roster only stands in when the team has no main one.
 */
export function teamNow(team: DbTeam): DbTeamNow | undefined {
  const latest = DB_SEASONS[DB_SEASONS.length - 1];
  const current = team.lineups.filter((l) => l.season.slug === latest?.slug);
  const lineup = current.find((l) => !l.regionOnly) ?? current[0];
  return lineup
    ? { season: lineup.season.label, players: lineup.players.map((p) => p.nickname), coach: lineup.coach, sub: lineup.sub }
    : undefined;
}

/**
 * What a player page says first (v2.2.16): the player's most recent roster (the
 * team, its season, whether it is the newest season, the teammates) and the
 * last different team before it. "What team is zen on" is how people search.
 */
export type DbPlayerLatest = {
  team: string;
  season: string;
  current: boolean;
  teammates: string[];
  before?: { team: string; season: string };
};

export function playerLatest(player: DbPlayer): DbPlayerLatest | undefined {
  const last = player.entries[player.entries.length - 1];
  if (!last) return undefined;
  const prior = [...player.entries].reverse().find((e) => e.team.id !== last.team.id);
  return {
    team: last.team.name,
    season: last.season.label,
    current: last.season.slug === DB_SEASONS[DB_SEASONS.length - 1]?.slug,
    teammates: last.teammates.map((t) => t.nickname),
    before: prior ? { team: prior.team.name, season: prior.season.label } : undefined,
  };
}

export const dbSeason = (slug: string): DbSeason | undefined => DB_SEASONS.find((s) => s.slug === slug);
export const dbTeam = (id: string): DbTeam | undefined => DB_TEAMS.find((t) => t.id === id);
export const dbPlayer = (id: string): DbPlayer | undefined => DB_PLAYERS.find((p) => p.id === id);

// ───────────── v2.2.13 (#323): which pages search engines index, and what each one adds ─────────────

const latestSeasonSlug = (): string | undefined => DB_SEASONS[DB_SEASONS.length - 1]?.slug;

/**
 * Is this team's page in the index and the sitemap? A page that holds a single
 * historical roster repeats what its season page shows, in a template, so it
 * stays on the site (and linked) as `noindex, follow`. Every team with two or
 * more rosters, or a roster in the newest season (what roster searches look
 * for), is indexed.
 */
export function isIndexedTeam(team: DbTeam): boolean {
  const latest = latestSeasonSlug();
  return team.lineups.length > 1 || team.lineups.some((l) => l.season.slug === latest);
}

/** Same rule for a player: two or more seasons, or a roster in the newest season. */
export function isIndexedPlayer(player: DbPlayer): boolean {
  const latest = latestSeasonSlug();
  return new Set(player.entries.map((e) => e.season.slug)).size > 1 || player.entries.some((e) => e.season.slug === latest);
}

export type DbTeamFacts = {
  rosters: number;
  players: number;
  /** The roster with the highest team average (the latest on a tie). */
  strongest: { season: { slug: string; label: string }; average: number };
  /** Players with two or more rosters for the organization, most first (at most five). */
  core: { id: string; nickname: string; rosters: number; first: string; last: string }[];
};

export function teamFacts(team: DbTeam): DbTeamFacts {
  const seen = new Map<string, { id: string; nickname: string; rosters: number; first: string; last: string; lastOrder: number }>();
  team.lineups.forEach((l, i) => {
    for (const p of l.players) {
      const row = seen.get(p.id);
      if (row) {
        row.rosters++;
        row.last = l.season.label;
        row.lastOrder = i;
      } else {
        seen.set(p.id, { id: p.id, nickname: p.nickname, rosters: 1, first: l.season.label, last: l.season.label, lastOrder: i });
      }
    }
  });
  const strongest = team.lineups.reduce((best, l) => (l.average >= best.average ? l : best), team.lineups[0]);
  return {
    rosters: team.lineups.length,
    players: seen.size,
    strongest: { season: strongest.season, average: strongest.average },
    core: [...seen.values()]
      .filter((r) => r.rosters >= 2)
      .sort((a, b) => b.rosters - a.rosters || b.lastOrder - a.lastOrder || a.nickname.localeCompare(b.nickname, "en"))
      .slice(0, 5)
      .map(({ id, nickname, rosters, first, last }) => ({ id, nickname, rosters, first, last })),
  };
}

/** One change of roster from a season to the next (v2.4.10): who came in, who left. */
export type DbTeamMove = { season: { slug: string; label: string }; before: string; joined: string[]; left: string[] };
/** Where a player of the newest roster came from: the team before this one, and since when in this team. */
export type DbTeamOrigin = { id: string; nickname: string; overall: number; since: string; from?: { team: string; season: string } };
export type DbTeamStory = {
  season: string;
  region: string;
  origins: DbTeamOrigin[];
  /** Newest first. */
  moves: DbTeamMove[];
  /** The other teams of the region in the same season, strongest first. */
  rivals: { id: string; name: string; average: number }[];
};

const STORY_RIVALS = 8;

/** A team's main roster of each season, oldest first (a regional-draft roster only where it is alone). */
function mainLineups(team: DbTeam): DbLineup[] {
  const bySeason = new Map<string, DbLineup>();
  for (const l of team.lineups) {
    const held = bySeason.get(l.season.slug);
    if (!held || (held.regionOnly && !l.regionOnly)) bySeason.set(l.season.slug, l);
  }
  return [...bySeason.values()];
}

/**
 * What a team page tells beyond its roster cards (v2.4.10, #454): where each
 * player of the newest roster came from, who joined and left between two
 * rosters, and the rest of the region that season. Read from the rosters alone.
 */
export function teamStory(team: DbTeam): DbTeamStory {
  const main = mainLineups(team);
  const last = main[main.length - 1];
  const moves: DbTeamMove[] = [];
  for (let i = main.length - 1; i > 0; i--) {
    const now = main[i];
    const was = main[i - 1];
    const nowIds = new Set(now.players.map((p) => p.id));
    const wasIds = new Set(was.players.map((p) => p.id));
    // A starter who became the substitute or the coach did not leave.
    const staff = new Set([now.sub, now.coach].filter(Boolean));
    moves.push({
      season: now.season,
      before: was.season.label,
      joined: now.players.filter((p) => !wasIds.has(p.id)).map((p) => p.nickname),
      left: was.players.filter((p) => !nowIds.has(p.id) && !staff.has(p.nickname)).map((p) => p.nickname),
    });
  }
  const origins = last.players.map((p): DbTeamOrigin => {
    const entries = dbPlayer(p.id)?.entries ?? [];
    let start = entries.findLastIndex((e) => e.team.id === team.id && e.season.slug === last.season.slug);
    while (start > 0 && entries[start - 1].team.id === team.id) start--;
    const prior = entries[start - 1];
    return {
      id: p.id,
      nickname: p.nickname,
      overall: p.overall,
      since: entries[start]?.season.label ?? last.season.label,
      ...(prior ? { from: { team: prior.team.name, season: prior.season.label } } : {}),
    };
  });
  const rivals = DB_LINEUPS.filter((l) => l.season.slug === last.season.slug && l.region === last.region && l.team.id !== team.id && !l.regionOnly)
    .sort((a, b) => b.average - a.average || a.name.localeCompare(b.name, "en"))
    .slice(0, STORY_RIVALS)
    .map((l) => ({ id: l.team.id, name: l.team.name, average: l.average }));
  return { season: last.season.label, region: last.region, origins, moves, rivals };
}

export type DbPlayerStory = {
  first: { team: string; season: string };
  /** The newest season's overall and its place among the region's players that season. */
  rank: { season: string; overall: number; place: number; of: number; region: string };
  /** The overall of the season before it, when there is one. */
  before?: { season: string; overall: number };
  /** The team with the most rosters, when it has two or more. */
  longest?: { team: string; rosters: number };
  /** Players of the same region and season with the closest overalls. */
  close: { id: string; nickname: string; team: string; overall: number }[];
};

const STORY_CLOSE = 6;

/** Every player of a season and region once, with the best overall there. */
const fieldOf = (() => {
  const cache = new Map<string, DbPlayerStory["close"]>();
  return (season: string, region: string): DbPlayerStory["close"] => {
    const key = `${season}|${region}`;
    const held = cache.get(key);
    if (held) return held;
    const field = new Map<string, DbPlayerStory["close"][number]>();
    for (const l of DB_LINEUPS) {
      if (l.season.slug !== season || l.region !== region) continue;
      for (const p of l.players) {
        if ((field.get(p.id)?.overall ?? -1) < p.overall) field.set(p.id, { id: p.id, nickname: p.nickname, team: l.team.name, overall: p.overall });
      }
    }
    const list = [...field.values()];
    cache.set(key, list);
    return list;
  };
})();

/** What a player page tells beyond its table (v2.4.10, #454), read from the rosters alone. */
export function playerStory(player: DbPlayer): DbPlayerStory {
  const first = player.entries[0];
  const last = player.entries[player.entries.length - 1];
  const lineup = DB_LINEUPS.find((l) => l.season.slug === last.season.slug && l.team.id === last.team.id && l.players.some((p) => p.id === player.id));
  const region = lineup?.region ?? player.region;
  const others = fieldOf(last.season.slug, region).filter((p) => p.id !== player.id);
  const spells = new Map<string, number>();
  for (const e of player.entries) spells.set(e.team.name, (spells.get(e.team.name) ?? 0) + 1);
  const longest = [...spells.entries()].sort((a, b) => b[1] - a[1])[0];
  const before = [...player.entries].reverse().find((e) => e.season.slug !== last.season.slug);
  return {
    first: { team: first.team.name, season: first.season.label },
    rank: {
      season: last.season.label,
      overall: last.overall,
      place: 1 + others.filter((p) => p.overall > last.overall).length,
      of: others.length + 1,
      region,
    },
    ...(before ? { before: { season: before.season.label, overall: before.overall } } : {}),
    ...(longest && longest[1] > 1 ? { longest: { team: longest[0], rosters: longest[1] } } : {}),
    close: others
      .sort((a, b) => Math.abs(a.overall - last.overall) - Math.abs(b.overall - last.overall) || b.overall - a.overall || a.nickname.localeCompare(b.nickname, "en"))
      .slice(0, STORY_CLOSE),
  };
}

/** The newest season's rosters by region, for the top of the teams index (v2.4.10). */
export type DbSeasonField = {
  slug: string;
  label: string;
  teams: number;
  groups: { region: string; teams: { id: string; name: string; players: string[] }[] }[];
};

export function currentField(): DbSeasonField {
  const latest = DB_SEASONS[DB_SEASONS.length - 1];
  return {
    slug: latest.slug,
    label: latest.label,
    teams: latest.lineups.length,
    groups: DB_REGIONS.map((region) => ({
      region,
      teams: latest.lineups
        .filter((l) => l.region === region)
        .map((l) => ({ id: l.team.id, name: l.name, players: l.players.map((p) => p.nickname) })),
    })).filter((g) => g.teams.length > 0),
  };
}

export type DbPlayerFacts = {
  seasons: number;
  teams: number;
  peak: number;
  /** Teammates on two or more of the player's rosters, most first (at most five). */
  frequent: { id: string; nickname: string; together: number }[];
};

export function playerFacts(player: DbPlayer): DbPlayerFacts {
  const together = new Map<string, { id: string; nickname: string; together: number; lastIndex: number }>();
  player.entries.forEach((e, i) => {
    for (const t of e.teammates) {
      const row = together.get(t.id);
      if (row) {
        row.together++;
        row.lastIndex = i;
      } else together.set(t.id, { id: t.id, nickname: t.nickname, together: 1, lastIndex: i });
    }
  });
  return {
    seasons: new Set(player.entries.map((e) => e.season.slug)).size,
    teams: new Set(player.entries.map((e) => e.team.id)).size,
    peak: player.peak,
    frequent: [...together.values()]
      .filter((r) => r.together >= 2)
      .sort((a, b) => b.together - a.together || b.lastIndex - a.lastIndex || a.nickname.localeCompare(b.nickname, "en"))
      .slice(0, 5)
      .map(({ id, nickname, together: n }) => ({ id, nickname, together: n })),
  };
}

/** The regions, largest scene first (the order the hub and the indexes use). */
export const DB_REGIONS: string[] = [...new Set(DB_LINEUPS.map((l) => l.region))].sort(
  (a, b) => DB_LINEUPS.filter((l) => l.region === b).length - DB_LINEUPS.filter((l) => l.region === a).length,
);

/** One region's numbers, for the regional content pages (`{NA.lineups}` …). */
export function regionFacts(region: string): Record<string, string> {
  const lineups = DB_LINEUPS.filter((l) => l.region === region);
  const perTeam = new Map<string, number>();
  for (const l of lineups) perTeam.set(l.team.name, (perTeam.get(l.team.name) ?? 0) + 1);
  const topOrgs = [...perTeam.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "en"))
    .slice(0, 6)
    .map(([name]) => name);
  const seasons = DB_SEASONS.filter((s) => s.lineups.some((l) => l.region === region));
  return {
    lineups: String(lineups.length),
    orgs: String(perTeam.size),
    players: String(new Set(lineups.flatMap((l) => l.players.map((p) => p.id))).size),
    seasons: String(seasons.length),
    firstSeason: seasons[0]?.label ?? "",
    lastSeason: seasons[seasons.length - 1]?.label ?? "",
    topOrgs: topOrgs.join(", "),
  };
}

/** Totals for the hub page and the metadata. */
export const DB_TOTALS = {
  lineups: DB_LINEUPS.length,
  teams: DB_TEAMS.length,
  players: DB_PLAYERS.length,
  seasons: DB_SEASONS.length,
};

/** What a regional page shows from the database: its best rosters, its longest-running teams, its top players. */
export type DbRegionShowcase = {
  region: string;
  rosters: { team: { id: string; name: string }; season: { slug: string; label: string }; average: number }[];
  teams: { id: string; name: string; rosters: number }[];
  players: { id: string; nickname: string; peak: number }[];
};

export function regionShowcase(region: string): DbRegionShowcase {
  const lineups = DB_LINEUPS.filter((l) => l.region === region);
  const byName = (a: string, b: string) => a.localeCompare(b, "en");
  return {
    region,
    rosters: [...lineups]
      .sort((a, b) => b.average - a.average || byName(a.name, b.name))
      .slice(0, 6)
      .map((l) => ({ team: l.team, season: l.season, average: l.average })),
    teams: DB_TEAMS.filter((t) => t.region === region)
      .sort((a, b) => b.lineups.length - a.lineups.length || byName(a.name, b.name))
      .slice(0, 8)
      .map((t) => ({ id: t.id, name: t.name, rosters: t.lineups.length })),
    players: DB_PLAYERS.filter((p) => p.region === region)
      .sort((a, b) => b.peak - a.peak || byName(a.nickname, b.nickname))
      .slice(0, 8)
      .map((p) => ({ id: p.id, nickname: p.nickname, peak: p.peak })),
  };
}

/** The standout numbers of a region, for the regional pages' prose (`{NA.bestRoster}` …). */
export function regionHighlights(region: string): Record<string, string> {
  const show = regionShowcase(region);
  const best = show.rosters[0];
  const veteran = DB_PLAYERS.filter((p) => p.region === region)
    .map((p) => ({ nickname: p.nickname, seasons: new Set(p.entries.map((e) => e.season.slug)).size }))
    .sort((a, b) => b.seasons - a.seasons || a.nickname.localeCompare(b.nickname, "en"))[0];
  return {
    bestRoster: best?.team.name ?? "",
    bestSeason: best?.season.label ?? "",
    bestAverage: String(best?.average ?? ""),
    topPlayer: show.players[0]?.nickname ?? "",
    topOverall: String(show.players[0]?.peak ?? ""),
    mostTeam: show.teams[0]?.name ?? "",
    mostCount: String(show.teams[0]?.rosters ?? ""),
    veteran: veteran?.nickname ?? "",
    veteranSeasons: String(veteran?.seasons ?? ""),
  };
}
