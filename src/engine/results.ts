/**
 * Run results compilation: placement, highlights, special unlocks,
 * achievements and the XP breakdown (base doc §27, §30).
 */

import { CHEMISTRY, DIFFICULTY, FEATURES, XP } from "@/config/balance";
import { achievementById, playerById, playerCardById, specialCardById } from "@/data";
import { isNationalOrgSpecialId } from "@/data/counts";
import type { Rng } from "@/lib/rng";
import { evaluateRunAchievements, userRunTotals } from "./achievements";
import { draftTeamMarks } from "./onlineGarage";
import { runMarksFor } from "./runMarks";
import { finalOverall } from "./cards";
import { displayTeamOverall } from "./rating";
import { userPlayoffSeries } from "./playoffs";
import { userSwissRecord } from "./swiss";
import { userPlacement } from "./tournament";
import type {
  RunResults,
  RunState,
  SeriesHighlight,
  SeriesResult,
  StageRef,
  TournamentState,
  XpLine,
} from "./types";

interface ProfileSnapshot {
  unlockedSpecialIds: string[];
  achievementIds: string[];
}

interface LabeledSeries {
  label: string;
  ref: StageRef;
  series: SeriesResult;
}

function labeledUserSeries(t: TournamentState): LabeledSeries[] {
  const out: LabeledSeries[] = [];
  for (const round of t.swiss.rounds) {
    for (const series of round.series) {
      if (series.teamAId === "user" || series.teamBId === "user") {
        out.push({ label: `Swiss Round ${round.round}`, ref: { kind: "swiss", round: round.round }, series });
      }
    }
  }
  const playoffLabels: Record<string, string> = {
    ub_quarterfinal: "UB Quarterfinal",
    lb_round1: "LB Round 1",
    ub_semifinal: "UB Semifinal",
    lb_round2: "LB Round 2",
    ub_final: "UB Final",
    lb_semifinal: "LB Semifinal",
    lb_final: "LB Final",
    third_place: "Third Place Match",
    grand_final: "Grand Final",
    quarterfinal: "Quarterfinal",
    semifinal: "Semifinal",
    final: "Final",
  };
  for (const entry of userPlayoffSeries(t.playoffs)) {
    out.push({
      label: playoffLabels[entry.round] ?? entry.round,
      ref: { kind: "playoffs", round: entry.round },
      series: entry.series,
    });
  }
  return out;
}

/** Goals conceded by the user across every game of the run. */
function goalsConcededBy(userId: string, all: LabeledSeries[]): number {
  let conceded = 0;
  for (const { series } of all) {
    for (const game of series.games) {
      // game.score is [winner goals, loser goals].
      conceded += game.winnerTeamId === userId ? game.score[1] : game.score[0];
    }
  }
  return conceded;
}

function highlight(t: TournamentState, entry: LabeledSeries): SeriesHighlight {
  const { series, label, ref } = entry;
  const oppId = series.teamAId === "user" ? series.teamBId : series.teamAId;
  const userFirstScore: [number, number] =
    series.teamAId === "user" ? series.score : [series.score[1], series.score[0]];
  return {
    opponentName: t.teams[oppId]?.name ?? "Unknown",
    score: userFirstScore,
    stage: label,
    stageRef: ref,
  };
}

export function compileResults(
  run: RunState,
  tournament: TournamentState,
  profile: ProfileSnapshot,
  rng: Rng,
): RunResults {
  const placement = userPlacement(tournament);
  const swissRecord = userSwissRecord(tournament.swiss);
  const playoffSeries = userPlayoffSeries(tournament.playoffs);
  const playoffWins = playoffSeries.filter((e) => e.series.winnerTeamId === "user").length;

  const championId = tournament.playoffs?.championTeamId;
  const championName =
    championId && championId !== "user"
      ? tournament.teams[championId]?.name ?? null
      : null;

  // --- Highlights ---
  const all = labeledUserSeries(tournament);
  const wins = all.filter((e) => e.series.winnerTeamId === "user");
  const losses = all.filter((e) => e.series.winnerTeamId !== "user");

  const margin = (s: SeriesResult) => Math.abs(s.score[0] - s.score[1]);

  const biggestWin =
    wins.length > 0
      ? highlight(
          tournament,
          wins.reduce((best, e) => (margin(e.series) > margin(best.series) ? e : best)),
        )
      : null;

  const worstLoss =
    losses.length > 0
      ? highlight(
          tournament,
          losses.reduce((worst, e) => (margin(e.series) > margin(worst.series) ? e : worst)),
        )
      : null;

  const decidingGames = all.filter((e) => {
    const [a, b] = e.series.score;
    return Math.abs(a - b) === 1;
  });
  const closestSeries =
    decidingGames.length > 0
      ? highlight(tournament, decidingGames[decidingGames.length - 1])
      : null;

  // --- Best player: most "star of the game" appearances in won games,
  // with card overall as the tiebreaker ---
  const playerPicks = [run.draft.roster.player1, run.draft.roster.player2, run.draft.roster.player3];
  const userTeam = tournament.teams["user"];
  let bestPlayerCardId: string | null = null;
  if (userTeam && playerPicks.every(Boolean)) {
    const starCounts = new Map<string, number>();
    for (const { series } of all) {
      for (const game of series.games) {
        if (game.winnerTeamId === "user" && game.starName) {
          starCounts.set(game.starName, (starCounts.get(game.starName) ?? 0) + 1);
        }
      }
    }
    let bestScore = -Infinity;
    for (const pick of playerPicks) {
      const special = pick!.specialId ? specialCardById.get(pick!.specialId) : undefined;
      const card = playerCardById.get(pick!.refId);
      const nickname = card ? playerById.get(card.playerId)?.nickname ?? "" : "";
      const overall = special?.overall ?? (card ? finalOverall(card) : 0);
      const score = (starCounts.get(nickname) ?? 0) * 10 + overall + rng.range(0, 2);
      if (score > bestScore) {
        bestScore = score;
        bestPlayerCardId = pick!.refId;
      }
    }
  }

  // --- Special unlocks: drafted special cards unlock on run completion ---
  const draftedSpecials = [
    run.draft.roster.player1,
    run.draft.roster.player2,
    run.draft.roster.player3,
    run.draft.roster.coach,
    run.draft.roster.sub,
    // v2.3.2: a Legacy Org card unlocks like any special (it was left out).
    run.draft.roster.org,
  ]
    .map((p) => p?.specialId)
    // v2.3.2: a national team's org card is a special in play, not a collectible.
    .filter((id): id is string => Boolean(id) && !isNationalOrgSpecialId(id!));
  const unlockedSpecialIds = draftedSpecials.filter(
    (id) => !profile.unlockedSpecialIds.includes(id),
  );

  const goalsConceded = goalsConcededBy("user", all);

  // --- Achievements (run-state: team / in-match / win-conditions). Lifetime
  // counters + collection + rank are evaluated in profileStore.applyRunResults,
  // against the profile AFTER this run is applied. ---
  const newAchievementIds = evaluateRunAchievements(
    run,
    tournament,
    new Set(profile.achievementIds),
  );
  const runTotals = userRunTotals(tournament);

  // --- XP ---
  // rc.30: every line carries a key (+ its count) — the results screen labels it in the
  // player's language; `label` stays the English fallback.
  const lines: XpLine[] = [{ label: "Run completed", amount: XP.completeRun, key: "completeRun" }];
  if (swissRecord.wins > 0) {
    lines.push({
      label: `Swiss wins ×${swissRecord.wins}`,
      amount: swissRecord.wins * XP.swissWin,
      key: "swissWins",
      n: swissRecord.wins,
    });
  }
  if (placement !== "swiss_exit") {
    lines.push({ label: "Qualified for playoffs", amount: XP.qualifyPlayoffs, key: "qualified" });
  }
  if (playoffWins > 0) {
    lines.push({
      label: `Playoff series wins ×${playoffWins}`,
      amount: playoffWins * XP.playoffSeriesWin,
      key: "playoffWins",
      n: playoffWins,
    });
  }
  const placementBonus = XP.placementBonus[placement] ?? 0;
  if (placementBonus > 0) {
    const placementLabel: Record<string, string> = {
      champion: "Tournament champion",
      runner_up: "Grand finalist",
      third: "Third place",
      fourth: "Fourth place",
    };
    lines.push({
      label: placementLabel[placement] ?? "Placement bonus",
      amount: placementBonus,
      key: "placement",
      placement,
    });
  }

  // Daily challenge bonus objective.
  if (run.daily?.objective) {
    const obj = run.daily.objective;
    const chemPct = userTeam?.chemistry.percent ?? 0;
    const teamOvr = userTeam ? displayTeamOverall(userTeam.rating) : 0;
    // Gates track the displayed tier floors (balance.ts CHEMISTRY.tiers), so a
    // "Good+/Great+ chemistry" objective passes exactly when the badge shows
    // that tier — not a separate hardcoded number (v1.2.1).
    const tierMin = (tier: string, fallback: number) =>
      CHEMISTRY.tiers.find((t) => t.tier === tier)?.min ?? fallback;
    const met =
      obj.type === "chemistry_good"
        ? chemPct >= tierMin("Good", 32)
        : obj.type === "chemistry_great"
          ? chemPct >= tierMin("Great", 52)
          : obj.type === "concede_under"
            ? goalsConceded < (obj.value ?? 0)
            : obj.type === "win_title"
              ? placement === "champion"
              : obj.type === "reach_playoffs"
                ? placement !== "swiss_exit"
              : obj.type === "team_overall_under"
                ? placement === "champion" && teamOvr <= (obj.value ?? 0)
                : false;
    if (met) {
      lines.push({ label: `Objective: ${obj.label}`, amount: obj.bonusXp, key: "objective", objective: obj });
    }
  }

  const modeMultiplier = XP.modeMultiplier[run.mode] ?? 1;
  const difficultyFactor = DIFFICULTY[run.difficulty].xpMultiplier;
  const difficultyMultiplier = difficultyFactor * modeMultiplier;
  const hiddenOverallBonus = run.showOverall ? 0 : XP.hiddenOverallBonus;
  const base = lines.reduce((sum, l) => sum + l.amount, 0);

  const achievementXp = newAchievementIds.reduce(
    (sum, id) => sum + (achievementById.get(id)?.xp ?? 0),
    0,
  );
  if (achievementXp > 0) {
    lines.push({ label: "Achievements", amount: achievementXp, key: "achievements" });
  }

  // New special cards grant flat XP by rarity (v0.7.0) — a collection reward,
  // added after the multiplier like achievement XP (never scaled).
  const specialUnlockXp = unlockedSpecialIds.reduce(
    (sum, id) => sum + (XP.specialUnlock[specialCardById.get(id)?.rarity ?? ""] ?? 0),
    0,
  );
  if (specialUnlockXp > 0) {
    lines.push({ label: "New special cards", amount: specialUnlockXp, key: "specials" });
  }

  const total =
    Math.round(base * difficultyMultiplier * (1 + hiddenOverallBonus)) +
    achievementXp +
    specialUnlockXp;

  // Who ended the run: the user's LAST lost series (chronological — Swiss then
  // playoffs), so swiss_exit shows the 3rd-loss opponent and a bracket exit
  // shows the knockout. Champions have no eliminator. Feature-flagged (v0.7.0).
  const eliminatedBy =
    FEATURES.showEliminatorTeam && placement !== "champion" && losses.length > 0
      ? (() => {
          const last = losses[losses.length - 1];
          const oppId =
            last.series.teamAId === "user" ? last.series.teamBId : last.series.teamAId;
          const opp = tournament.teams[oppId];
          if (!opp?.lineupId) return null;
          const h = highlight(tournament, last);
          return {
            lineupId: opp.lineupId,
            name: opp.name,
            stage: h.stage,
            stageRef: h.stageRef,
            score: h.score,
            // Show the BOOSTED overall the team actually played at (rating.total
            // includes the difficulty shift), so players see why a "lower" team
            // could beat them in Legacy / region-locked. The ⚡ marker flags it.
            overall: Math.min(99, Math.round(opp.rating.total)),
            buffed: opp.rating.difficultyShift > 0.05,
            specialIds: opp.specialIds,
          };
        })()
      : null;

  return {
    placement,
    swissRecord,
    playoffWins,
    championName,
    bestPlayerCardId,
    biggestWin,
    closestSeries,
    worstLoss,
    goalsConceded,
    unlockedSpecialIds,
    newAchievementIds,
    runMarks: [...runMarksFor(run, tournament), ...draftTeamMarks(run, tournament)],
    userGoals: runTotals.goals,
    userGameWins: runTotals.gameWins,
    xp: {
      lines,
      difficultyMultiplier,
      factors: { difficulty: difficultyFactor, mode: modeMultiplier },
      hiddenOverallBonus,
      total,
    },
    eliminatedBy,
  };
}
