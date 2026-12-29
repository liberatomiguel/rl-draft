import { describe, expect, it } from "vitest";
import lineupsJson from "@/data/lineups.json";
import { PAGES_EN, PAGES_PT, REGION_PAGES } from "@/content/pages";
import type { PageSlug } from "@/content/pageRoutes";
import {
  DB_LINEUPS,
  DB_PLAYERS,
  DB_REGIONS,
  DB_SEASONS,
  DB_TEAMS,
  dbPlayer,
  dbSeason,
  currentField,
  dbTeam,
  isIndexedPlayer,
  isIndexedTeam,
  playerFacts,
  playerStory,
  regionFacts,
  teamFacts,
  teamStory,
} from "./database";

/**
 * The public RLCS database (v2.0, WEB-01). Dataset-agnostic: it checks the
 * shape and the rules (what stays private, URL safety, cross-links), never a
 * particular team or player.
 */
type Raw = { id: string; national?: boolean; rareSpawn?: boolean };
const raw = lineupsJson as Raw[];

describe("public database", () => {
  it("keeps national teams and the rare spawn out (they are collectibles)", () => {
    const hidden = new Set(raw.filter((l) => l.national || l.rareSpawn).map((l) => l.id));
    expect(hidden.size).toBeGreaterThan(0);
    for (const l of DB_LINEUPS) expect(hidden.has(l.id), l.id).toBe(false);
    // Everything else is shown.
    expect(DB_LINEUPS.length).toBe(raw.length - hidden.size);
  });

  it("every URL segment is safe and unique within its kind", () => {
    const safe = /^[a-z0-9][a-z0-9-]*$/;
    for (const [kind, ids] of [
      ["season", DB_SEASONS.map((s) => s.slug)],
      ["team", DB_TEAMS.map((t) => t.id)],
      ["player", DB_PLAYERS.map((p) => p.id)],
    ] as const) {
      expect(new Set(ids).size, kind).toBe(ids.length);
      for (const id of ids) expect(safe.test(id), `${kind} ${id}`).toBe(true);
    }
    // /rlcs/teams and /rlcs/players are static routes beside /rlcs/[season].
    expect(DB_SEASONS.some((s) => s.slug === "teams" || s.slug === "players")).toBe(false);
  });

  it("every link a page renders resolves to a page", () => {
    for (const l of DB_LINEUPS) {
      expect(dbSeason(l.season.slug), l.id).toBeDefined();
      expect(dbTeam(l.team.id), l.id).toBeDefined();
      for (const p of l.players) expect(dbPlayer(p.id), `${l.id} ${p.id}`).toBeDefined();
      expect(l.players.length).toBeGreaterThan(0);
      expect(l.average).toBeGreaterThan(0);
    }
    for (const p of DB_PLAYERS) {
      expect(p.entries.length, p.id).toBeGreaterThan(0);
      expect(p.peak).toBe(Math.max(...p.entries.map((e) => e.overall)));
    }
    for (const t of DB_TEAMS) expect(DB_REGIONS, t.id).toContain(t.region);
  });

  it("seasons run oldest first and every roster belongs to one", () => {
    const orders = DB_SEASONS.map((s) => s.order);
    expect([...orders].sort((a, b) => a - b)).toEqual(orders);
    expect(DB_SEASONS.reduce((n, s) => n + s.lineups.length, 0)).toBe(DB_LINEUPS.length);
  });
});

describe("indexed pages and page facts (v2.2.13, #323)", () => {
  const latest = DB_SEASONS[DB_SEASONS.length - 1].slug;

  it("a single historical roster stays out of the index; two or more, or the newest season, are in", () => {
    for (const t of DB_TEAMS) {
      const current = t.lineups.some((l) => l.season.slug === latest);
      expect(isIndexedTeam(t), t.id).toBe(t.lineups.length > 1 || current);
    }
    for (const p of DB_PLAYERS) {
      const seasons = new Set(p.entries.map((e) => e.season.slug)).size;
      const current = p.entries.some((e) => e.season.slug === latest);
      expect(isIndexedPlayer(p), p.id).toBe(seasons > 1 || current);
    }
    // Both kinds keep indexed pages and both lose some (the rule is not a no-op).
    for (const [list, rule] of [[DB_TEAMS, isIndexedTeam], [DB_PLAYERS, isIndexedPlayer]] as const) {
      const kept = (list as unknown[]).filter((x) => (rule as (v: unknown) => boolean)(x)).length;
      expect(kept).toBeGreaterThan(0);
      expect(kept).toBeLessThan(list.length);
    }
  });

  it("an entry's teammates are the rest of that roster, never the player", () => {
    for (const p of DB_PLAYERS) {
      for (const e of p.entries) {
        expect(e.teammates.some((t) => t.id === p.id), p.id).toBe(false);
        for (const t of e.teammates) expect(dbPlayer(t.id), `${p.id} → ${t.id}`).toBeDefined();
      }
    }
  });

  it("team facts agree with the team's rosters", () => {
    for (const t of DB_TEAMS) {
      const f = teamFacts(t);
      expect(f.rosters).toBe(t.lineups.length);
      expect(f.strongest.average).toBe(t.best);
      expect(f.core.length).toBeLessThanOrEqual(5);
      for (const c of f.core) {
        expect(c.rosters).toBeGreaterThanOrEqual(2);
        expect(t.lineups.filter((l) => l.players.some((p) => p.id === c.id)).length, `${t.id} ${c.id}`).toBe(c.rosters);
      }
    }
  });

  it("player facts agree with the player's entries", () => {
    for (const p of DB_PLAYERS) {
      const f = playerFacts(p);
      expect(f.peak).toBe(p.peak);
      expect(f.seasons).toBeGreaterThanOrEqual(1);
      expect(f.frequent.length).toBeLessThanOrEqual(5);
      for (const m of f.frequent) {
        expect(m.together).toBeGreaterThanOrEqual(2);
        expect(p.entries.filter((e) => e.teammates.some((t) => t.id === m.id)).length, `${p.id} ${m.id}`).toBe(m.together);
      }
    }
  });
});

describe("regional pages", () => {
  it("every regional page's numbers come from the database", () => {
    for (const [slug, region] of Object.entries(REGION_PAGES) as [PageSlug, string][]) {
      const facts = regionFacts(region);
      expect(Number(facts.lineups), region).toBeGreaterThan(0);
      expect(facts.topOrgs.length, region).toBeGreaterThan(0);
      for (const pages of [PAGES_EN, PAGES_PT]) {
        const text = JSON.stringify(pages[slug]);
        expect(text, `${slug} tokens`).not.toMatch(/\{[\w.]+\}/);
        expect(text, `${slug} lineup count`).toContain(facts.lineups);
      }
    }
  });
});

/** v2.4.10 (#454): what the team and player pages tell beyond their tables. */
describe("team and player stories", () => {
  it("a team's origins are its newest three, and its moves add up", () => {
    for (const team of DB_TEAMS) {
      const story = teamStory(team);
      const newest = team.lineups[team.lineups.length - 1];
      expect(story.origins, team.id).toHaveLength(3);
      expect(story.rivals.map((r) => r.id)).not.toContain(team.id);
      for (const r of story.rivals) expect(dbTeam(r.id), r.id).toBeDefined();
      for (const o of story.origins) {
        expect(dbPlayer(o.id), o.id).toBeDefined();
        // He came from another team, or this is his first.
        expect(o.from?.team).not.toBe(newest.team.name);
      }
      for (const m of story.moves) {
        // Three starters on both sides: nobody leaves without a new one coming in.
        expect(m.left.length, `${team.id} ${m.season.slug}`).toBeLessThanOrEqual(m.joined.length);
        for (const name of m.joined) expect(m.left).not.toContain(name);
      }
    }
  });

  it("a player's rank is inside his region's field, and his neighbours are other players", () => {
    for (const player of DB_PLAYERS) {
      const { rank, close } = playerStory(player);
      expect(rank.place, player.id).toBeGreaterThanOrEqual(1);
      expect(rank.place, player.id).toBeLessThanOrEqual(rank.of);
      const ids = close.map((c) => c.id);
      expect(ids).not.toContain(player.id);
      expect(new Set(ids).size).toBe(ids.length);
      for (const id of ids) expect(dbPlayer(id), id).toBeDefined();
    }
  });

  it("the current field is the newest season, whole", () => {
    const field = currentField();
    const latest = DB_SEASONS[DB_SEASONS.length - 1];
    expect(field.slug).toBe(latest.slug);
    expect(field.groups.flatMap((g) => g.teams)).toHaveLength(latest.lineups.length);
  });
});
