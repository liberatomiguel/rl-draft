/**
 * Road to Worlds — the club's game plan on a career save (R470): what the
 * Squad screen sets, what a new career starts with, and the load repair of a
 * save from before it. The rules are engine/career/gamePlan.ts and styles.ts.
 *
 * Never imports careerFlow (careerFlow imports this).
 */

import { gamePlanOf, seedGamePlan } from "@/engine/career/gamePlan";
import { coachQualityOf } from "@/engine/career/matchday";
import { convertLegacyStyle, GAME_STYLES, isTeamStyle, PLAYS } from "@/engine/career/styles";
import type { CareerSave, GamePlan } from "@/engine/career/types";
import type { SeriesPlan, TournamentTeam } from "@/engine/types";
import { onGamePlanChanged } from "./careerTraining";

/** A new club's plan: what its three best lean to, known as well as its coach drills it. Nothing when there is one. */
export function seedGamePlanOn(save: CareerSave): void {
  seedGamePlan(save, save.coach ? coachQualityOf(save.coach.overall) : null);
}

/** The manager moved to another club: its squad has its own plan. */
export function reseedGamePlan(save: CareerSave): void {
  delete save.identity.gamePlan;
  for (const p of save.squad) delete p.styleKnow;
  seedGamePlanOn(save);
}

/** The coach may leave the plan to answer an opponent when he makes the calls. */
export function coachAdaptsOf(save: Pick<CareerSave, "identity">): boolean {
  return save.identity.gamePlan?.adapt !== false;
}

const seriesUnderWay = (save: CareerSave): boolean => {
  const us = save.activeEvent?.userSeries;
  return Boolean(us && us.state.games.length > 0);
};

/** A side frozen for the event, playing the club's plan from now on. */
function withPlan(team: TournamentTeam, plan: GamePlan): TournamentTeam {
  if (!team.style) return team;
  return { ...team, style: { game: { ...team.style.game, natural: plan.game }, plays: { ...team.style.plays, natural: plan.plays } } };
}

/**
 * Sets the club's game plan (an absent field keeps what it was). An event in
 * progress plays it from the next series on; refused in the middle of one.
 */
export function setGamePlanFlow(input: CareerSave, change: Partial<GamePlan>): { save: CareerSave; error?: string } {
  if (input.phase === "ended") return { save: input, error: "blocked" };
  if ((change.game && !GAME_STYLES.includes(change.game)) || (change.plays && !PLAYS.includes(change.plays))) return { save: input, error: "invalid" };
  const was = input.identity.gamePlan ?? gamePlanOf(input.identity, input.squad);
  const plan: GamePlan = { ...was, ...change };
  const styleMoves = plan.game !== was.game || plan.plays !== was.plays;
  if (!styleMoves && (plan.adapt ?? true) === ((was as GamePlan).adapt ?? true) && input.identity.gamePlan) return { save: input };
  if (styleMoves && seriesUnderWay(input)) return { save: input, error: "locked" };
  const save = structuredClone(input);
  save.identity.gamePlan = plan;
  const ev = save.activeEvent;
  if (ev && styleMoves) {
    const mine = ev.tournament.teams.user;
    if (mine) ev.tournament.teams.user = withPlan(mine, plan);
  }
  if (styleMoves) onGamePlanChanged(save);
  return { save };
}

/**
 * The load repair (migrateSaveToV5, every load, idempotent, no version bump):
 * a save from before R470 gets its game plan and what its squad knows of it;
 * an event in progress has its five-style sides moved to the two axes; and the
 * club week's old focus goes (the training week holds it now).
 */
export function repairGamePlanOnLoad(save: CareerSave): void {
  if (!save.identity || !Array.isArray(save.squad)) return;
  if (!save.identity.gamePlan && save.squad.length > 0) seedGamePlanOn(save);
  const plan = save.identity.gamePlan;
  const ev = save.activeEvent;
  if (ev?.tournament?.teams) {
    for (const [id, team] of Object.entries(ev.tournament.teams)) {
      if (!team.style || isTeamStyle(team.style)) continue;
      const style = convertLegacyStyle(team.style);
      const next: TournamentTeam = { ...team, style };
      if (!style) delete next.style;
      ev.tournament.teams[id] = id === "user" && plan ? withPlan(next, plan) : next;
    }
    const us = ev.userSeries;
    if (us?.userTeam?.style && !isTeamStyle(us.userTeam.style)) {
      const style = convertLegacyStyle(us.userTeam.style);
      const next: TournamentTeam = { ...us.userTeam, style };
      us.userTeam = plan ? withPlan(next, plan) : next;
    }
    const md = us?.state.matchday;
    if (md) {
      for (const p of [md.planA, md.planB] as (SeriesPlan & { style?: unknown })[]) delete p.style;
      if (md.userLog?.some((e) => e.mine === undefined)) md.userLog = md.userLog.filter((e) => e.mine !== undefined);
    }
  }
  const prep = save.clubPrep as (CareerSave["clubPrep"] & { focus?: unknown; style?: unknown }) | undefined;
  if (prep) {
    delete prep.focus;
    delete prep.style;
  }
}
