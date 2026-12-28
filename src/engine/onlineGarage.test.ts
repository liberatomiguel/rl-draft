import { describe, expect, it } from "vitest";
import { GARAGE_MODES, ONLINE_FEATS } from "@/config/onlineGarage";
import { FIRST_CAR } from "@/config/playerGarage";
import { EN } from "@/content/copy.en";
import { PT } from "@/content/copy.pt";
import { CAREER_ACHIEVEMENTS } from "@/data/career/achievements";
import { ALL_DECAL_IDS, BOOST_IDS, CAR_IDS, FINISH_IDS, GOAL_IDS, WHEEL_IDS } from "@/lib/garage/config";
import { onSide, orgMark, strangerLook, teamLook } from "@/lib/garage/look";
import { rarityOf } from "@/lib/garage/rarity";
import { clubDecalEarned } from "./career/clubCar";
import { draftTeamMarks, featProgress, mergeGarage, modeShares, newItems, onlineCar, unlocked, unlockedItems, type GarageFacts } from "./onlineGarage";

const nobody: GarageFacts = { wins: { easy: 0, normal: 0, hard: 0, legacy: 0 }, runsCompleted: 0, goalsScored: 0, challengesCompleted: {}, challengeStars: {} };
const ITEMS = [["car", CAR_IDS], ["finish", FINISH_IDS], ["decal", ALL_DECAL_IDS], ["wheels", WHEEL_IDS], ["boost", BOOST_IDS], ["goal", GOAL_IDS]] as const;

describe("the account's garage", () => {
  it("has a way to every item but the career's own club decal, and nothing else", () => {
    const all = ITEMS.flatMap(([k, ids]) => (ids as readonly string[]).map((id) => `${k}:${id}`));
    for (const id of ONLINE_FEATS.keys()) expect(all).toContain(id);
    const without = all.filter((id) => !ONLINE_FEATS.has(id));
    expect(without.every((id) => id.startsWith("decal:"))).toBe(true);
  });

  it("says every feat in both languages", () => {
    const marks = new Set(CAREER_ACHIEVEMENTS.map((a) => a.id));
    for (const [id, feat] of ONLINE_FEATS) {
      if (!feat) continue;
      for (const T of [EN, PT]) {
        const G = T.GARAGE_UI;
        const text =
          feat.k === "either" ? G.either[feat.what]
          : feat.k === "manager" ? T.ACH_UI.careerItems[feat.mark]?.desc
          : feat.k === "player" ? G.player[feat.what]
          : feat.k === "team" ? G.team("X")
          : G.counts[feat.k]?.(feat.n);
        expect(text, id).toBeTruthy();
      }
      if (feat.k === "manager") expect(marks.has(feat.mark), feat.mark).toBe(true);
    }
  });

  it("starts with the first car and opens with each mode's progress", () => {
    for (const k of ["car", "finish", "decal", "wheels", "boost", "goal"] as const) expect(unlocked(nobody, `${k}:${FIRST_CAR[k]}`)).toBe(true);
    expect(unlockedItems(nobody)).toEqual([]);
    const kinds = new Set([...ONLINE_FEATS.values()].map((f) => f?.k));
    for (const k of ["either", "manager", "player", "team", "titles", "cleared", "stars"] as const) expect(kinds).toContain(k);
    expect(featProgress({ ...nobody, wins: { easy: 9, normal: 0, hard: 0, legacy: 0 } }, { k: "titles", n: 3 })).toEqual([3, 3]);
  });

  it("opens a team's decal in either career, and in the draft on a hard difficulty", () => {
    const decal = "decal:org:team-vitality";
    expect(unlocked(nobody, decal)).toBe(false);
    expect(unlocked({ ...nobody, careerMarks: ["org-team-vitality"] }, decal)).toBe(true);
    const past = [...ONLINE_FEATS].find(([, f]) => f?.k === "team")![0].slice("decal:org:".length);
    const run = (difficulty: string, ref = past) => ({ mode: "classic", difficulty, draft: { roster: { org: { refId: ref } } } }) as unknown as Parameters<typeof draftTeamMarks>[0];
    const won = { playoffs: { championTeamId: "user" } } as unknown as Parameters<typeof draftTeamMarks>[1];
    expect(draftTeamMarks(run("hard"), won)).toEqual([`org-${past}`]);
    expect(draftTeamMarks(run("easy"), won)).toEqual([]);
    expect(draftTeamMarks(run("hard"), { playoffs: { championTeamId: "x" } } as never)).toEqual([]);
  });

  it("every mode opens a fair share, and everybody starts with the three cars and some items", () => {
    const free = [...ONLINE_FEATS].filter(([, f]) => !f).map(([id]) => id);
    expect(free).toEqual(expect.arrayContaining(CAR_IDS.map((c) => `car:${c}`)));
    expect(free.length).toBeGreaterThan(12);
    const shares = modeShares(nobody, 2);
    expect(shares.map((m) => m.mode)).toEqual([...GARAGE_MODES]);
    for (const m of shares) {
      expect(m.has).toBe(0);
      expect(m.next).toHaveLength(2);
      if (m.mode !== "daily") expect(m.of, m.mode).toBeGreaterThanOrEqual(12);
    }
    // The nearest first.
    const [draft] = modeShares({ ...nobody, runsCompleted: 9 }, 1);
    expect(draft.next[0].id).toBe("wheels:gear");
  });

  it("never shows what is locked, and forgets nothing seen", () => {
    const car = { ...FIRST_CAR, decal: "org:team-vitality", primary: "#123456" } as typeof FIRST_CAR;
    expect(onlineCar(nobody, { car, seen: [] })).toEqual(FIRST_CAR);
    expect(onlineCar({ ...nobody, careerMarks: ["org-team-vitality"] }, { car, seen: [] }).decal).toBe("org:team-vitality");
    const p = { ...nobody, runsCompleted: 10 };
    const seen = newItems(p, undefined);
    expect(seen.length).toBeGreaterThan(0);
    expect(newItems(p, { car: FIRST_CAR, seen })).toEqual([]);
    expect(mergeGarage({ car, seen: ["a"] }, { car: FIRST_CAR, seen: ["b", "a"] })).toEqual({ car, seen: ["a", "b"] });
  });
});

describe("the cars of a 3D match", () => {
  it("a stranger keeps his car, mostly of common things", () => {
    expect(strangerLook("Miggy", "blue")).toEqual(strangerLook("Miggy", "blue"));
    const n: Record<string, number> = {};
    for (let i = 0; i < 600; i++) {
      const r = rarityOf(`decal:${strangerLook(`p${i}`, "orange").decal}`);
      n[r] = (n[r] ?? 0) + 1;
    }
    expect(n.common).toBeGreaterThan(n.rare ?? 0);
    expect(n.rare ?? 0).toBeGreaterThan(n.legendary ?? 0);
  });

  it("a real team drives its own decal, one the game made a club decal in its crest", () => {
    const real = orgMark("team-vitality", "VIT");
    expect(real).not.toBeNull();
    expect(teamLook("team-vitality", real!, "blue").decal).toBe("org:team-vitality");
    expect(orgMark("gen:3", "X")).toBeNull();
    const made = teamLook("gen:3", { crest: "c", colors: { primary: "#111111", secondary: "#ffffff" }, tag: "X" }, "blue");
    expect(made.club?.crest).toBe("c");
    expect(onSide(FIRST_CAR, "orange").primary).not.toBe(FIRST_CAR.primary);
  });

  it("the manager's club earns its own", () => {
    const stats = { titlesT3: 0, titlesT2: 0, titlesRegional: 0, titlesMajor: 0, titlesWorlds: 0, majorsQualified: 0 };
    const save = (more = {}) => ({ stats: { ...stats, ...more }, identity: { realOrgRef: "team-vitality" } }) as unknown as Parameters<typeof clubDecalEarned>[0];
    expect(clubDecalEarned(save(), [])).toBe(false);
    expect(clubDecalEarned(save({ titlesT3: 1 }), [])).toBe(true);
    expect(clubDecalEarned(save({ majorsQualified: 1 }), [])).toBe(true);
    expect(clubDecalEarned(save(), ["org-team-vitality"])).toBe(true);
  });
});
