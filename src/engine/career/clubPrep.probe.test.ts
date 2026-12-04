/**
 * Opt-in (v2.3.0-rc.3 club prep, SPEC-PYRAMID §3; PREP-REPORT.md §2): how far
 * the week's focus and the team talk move a series. Not part of the suite.
 *
 *   PREP_PROBE=1 PREP_N=20000 PREP_OUT=<file.json> node ../../../node_modules/vitest/vitest.mjs run src/engine/career/clubPrep.probe.test.ts --testTimeout=3600000
 *
 * The user side (a = base + gap) against an AI side (b = base), both carrying
 * a style, traits and a playmaker from career-like lineups (match.modes.probe's
 * pool), the same roll range, coach quality PREP_Q (default 0.6) on both sides.
 * Every arm plays the SAME series seeds and lineups (paired), so a shift is the
 * decision's alone. The baseline is the club official series where nobody
 * prepares: both sides "train", no talk, the basic dossier (the probable pair).
 * User-only arms change the user's side; "sym:" arms change both.
 */
import { writeFileSync } from "node:fs";
import { it } from "vitest";
import { CAREER_DEV } from "@/config/balance";
import { createRng } from "@/lib/rng";
import { finishSeries } from "../match";
import type { SeriesOptions } from "../match";
import type { PlayStyleId, SeriesPrep, Stats, TournamentTeam } from "../types";
import { probablePairFor, readsFor, seriesPrepFor, type PrepEvent, type PrepFocus, type TeamTalk } from "./clubPrep";
import { deriveAttrOffsets } from "./development";
import { playmakerIndexOf } from "./matchday";
import { openUserSeries, playOutWithCoach } from "./matchdaySeries";
import { deriveSeed } from "./seeds";
import { PLAY_STYLES, styleBeats, teamStyleFor } from "./styles";
import { playerTraits } from "./traits";
import type { ArchetypeId } from "./types";

const env = process.env;

function fakeTeam(id: string, rating: number, q: number): TournamentTeam {
  return {
    id, name: id, isUser: false, region: "EU",
    rating: { avgPlayerOverall: rating, coachMod: 0, subMod: 0, orgMod: 0, chemMod: 0, specialMod: 0, difficultyShift: 0, total: rating },
    chemistry: { raw: 0, max: 16, percent: 0, tier: "Poor", items: [] },
    stats: { offense: 85, defense: 85, mechanics: 85, consistency: 85, experience: 85, clutch: 85 },
    specialIds: [], playerNames: ["A", "B", "C"], orgId: "",
    rollRange: [-4, 4], careerScoreline: true, matchday: true, coachQuality: q,
  };
}

type Profile = Pick<TournamentTeam, "style" | "traits" | "playmakerIndex" | "playerNames">;
function profilePool(size: number, overall: number): Profile[] {
  const rng = createRng(777);
  const weights = Object.entries(CAREER_DEV.archetypeWeights as Record<string, number>);
  const total = weights.reduce((s, [, w]) => s + w, 0);
  const pick = () => { let u = rng.next() * total; for (const [id, w] of weights) if ((u -= w) < 0) return id; return weights[0][0]; };
  const out: Profile[] = [];
  for (let i = 0; i < size; i++) {
    const players = [0, 1, 2].map((j) => {
      const off = deriveAttrOffsets(`gp${i}-${j}`, 777, pick() as ArchetypeId);
      const stats = {} as Stats;
      for (const k of Object.keys(off) as (keyof Stats)[]) stats[k] = 85 + off[k];
      return { name: `gp${i}-${j}`, stats };
    });
    out.push({
      style: teamStyleFor(players),
      traits: players.map((p) => playerTraits(p.name, overall + rng.int(-3, 3))),
      playmakerIndex: playmakerIndexOf(players),
      playerNames: players.map((p) => p.name),
    });
  }
  return out;
}

interface SideCfg {
  focus: PrepFocus;
  talk: TeamTalk | null;
  /** sharpen: "guess" = the answer to the pair's first style, "known" = the answer to the true natural. */
  sharpen?: "guess" | "known";
}
interface Arm {
  key: string;
  user: SideCfg;
  ai: SideCfg;
  /** The user's coach quality for this arm (default PREP_Q). */
  userQ?: number;
  /** No prep at all (rc.2's club series). */
  none?: boolean;
}

const BASE: SideCfg = { focus: "train", talk: null };
const ARMS: Arm[] = [
  { key: "rc2", user: BASE, ai: BASE, none: true },
  { key: "base", user: BASE, ai: BASE },
  { key: "study", user: { focus: "study", talk: null }, ai: BASE },
  { key: "sharpen?", user: { focus: "sharpen", talk: null, sharpen: "guess" }, ai: BASE },
  { key: "sharpen!", user: { focus: "sharpen", talk: null, sharpen: "known" }, ai: BASE },
  { key: "rest", user: { focus: "rest", talk: null }, ai: BASE },
  { key: "bootcamp", user: { focus: "bootcamp", talk: null }, ai: BASE },
  { key: "calm", user: { focus: "train", talk: "calm" }, ai: BASE },
  { key: "demand", user: { focus: "train", talk: "demand" }, ai: BASE },
  { key: "fire", user: { focus: "train", talk: "fire" }, ai: BASE },
  { key: "study+fire", user: { focus: "study", talk: "fire" }, ai: BASE },
  { key: "study+demand", user: { focus: "study", talk: "demand" }, ai: BASE },
  { key: "rest+fire", user: { focus: "rest", talk: "fire" }, ai: BASE },
  { key: "boot+fire", user: { focus: "bootcamp", talk: "fire" }, ai: BASE },
  { key: "base*", user: BASE, ai: BASE, userQ: 1 },
  { key: "best*", user: { focus: "study", talk: "fire" }, ai: BASE, userQ: 1 },
  { key: "sym:study+fire", user: { focus: "study", talk: "fire" }, ai: { focus: "study", talk: "fire" } },
];

function answerTo(style: PlayStyleId | undefined): PlayStyleId | undefined {
  return style ? PLAY_STYLES.find((s) => styleBeats(s) === style) : undefined;
}

function prepOf(me: TournamentTeam, opp: TournamentTeam, cfg: SideCfg, event: PrepEvent, weight: 1 | 2 | 3, pair: [PlayStyleId, PlayStyleId] | null): SeriesPrep {
  const full = cfg.focus === "study" || cfg.focus === "bootcamp";
  const sharpen = cfg.sharpen === "known" ? answerTo(opp.style?.natural) : cfg.sharpen === "guess" ? answerTo(pair?.[0]) : undefined;
  return seriesPrepFor(
    me,
    opp,
    { focus: cfg.focus, talk: cfg.talk, mood: "neutral", reads: readsFor(full, pair, opp.style?.natural), ...(sharpen ? { sharpen } : {}) },
    event,
    weight,
  );
}

it.skipIf(!env.PREP_PROBE)("club prep: series win-rate shift per focus / talk", () => {
  const n = Number(env.PREP_N ?? 20000);
  const q = Number(env.PREP_Q ?? 0.6);
  const base = 86;
  const pool = profilePool(600, base);
  const settings: { label: string; event: PrepEvent; weight: 1 | 2 | 3; options: SeriesOptions; gaps: number[] }[] = [
    { label: "league Bo5 w1", event: { kind: "league", lan: false, multiOpponent: false }, weight: 1, options: { bestOf: 5, stage: "swiss", difficulty: "normal" }, gaps: [-6, -3, 0, 3, 6] },
    { label: "league Bo5 w2", event: { kind: "league", lan: false, multiOpponent: false }, weight: 2, options: { bestOf: 5, stage: "swiss", difficulty: "normal" }, gaps: [0] },
    { label: "LAN Bo7 w3", event: { kind: "london", lan: true, multiOpponent: true }, weight: 3, options: { bestOf: 7, stage: "playoff", difficulty: "normal" }, gaps: [-3, 0, 3] },
  ];
  const rows: Record<string, number | string>[] = [];
  for (const st of settings) {
    for (const gap of st.gaps) {
      const row: Record<string, number | string> = { setting: st.label, gap };
      let baseRate = 0;
      for (const arm of ARMS) {
        const pr = createRng(31337 + gap);
        let wins = 0;
        for (let i = 0; i < n; i++) {
          const pa = pool[pr.int(0, pool.length - 1)];
          const pb = pool[pr.int(0, pool.length - 1)];
          const lan = st.event.lan ? { lanEvent: true as const } : {};
          let a: TournamentTeam = { ...fakeTeam("user", base + gap, arm.userQ ?? q), ...pa, ...lan };
          let b: TournamentTeam = { ...fakeTeam("b", base, q), ...pb, ...lan };
          if (!arm.none) {
            const pairA = probablePairFor(4242, 6, "user", "b", b.style?.natural);
            const pairB = probablePairFor(4242, 6, "b", "user", a.style?.natural);
            const prepA = prepOf(a, b, arm.user, st.event, st.weight, pairA);
            const prepB = prepOf(b, a, arm.ai, st.event, st.weight, pairB);
            a = { ...a, prep: prepA };
            b = { ...b, prep: prepB };
          }
          const seed = deriveSeed(4242 + gap, `s${i}`);
          const ctl = { userSide: "a" as const, userQuality: arm.userQ ?? q };
          const opened = openUserSeries(a, b, st.options, seed, ctl);
          const done = playOutWithCoach(opened.state, opened.rngState, a, b, ctl);
          if (finishSeries(done.state, a, b).winnerTeamId === "user") wins++;
        }
        const rate = Math.round((wins / n) * 1000) / 10;
        if (arm.key === "base") baseRate = rate;
        row[arm.key] = arm.key === "rc2" || arm.key === "base" ? rate : Math.round((rate - baseRate) * 10) / 10;
      }
      rows.push(row);
      console.log(JSON.stringify(row));
    }
  }
  if (env.PREP_OUT) writeFileSync(env.PREP_OUT, JSON.stringify({ n, q, rows }, null, 1));
}, 3_600_000);
