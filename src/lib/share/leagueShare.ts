/**
 * Share kit: a finished Friends League → the data of its share image and text (Miguel, 18/12: "a share image, to
 * make people share the game"). The image is the run's (`renderRunImage`): the place on the slab, the road through
 * the league, the team's figures and its cards. A friend shares their own result; a screen with no seat (a replay
 * link) shares the champion's. Pure apart from the asset URLs.
 */

import { rosterSlots } from "@/components/cards/rosterView";
import { duelTeamRoster, duelTeamView } from "@/components/duel/duelTeam";
import type { Copy } from "@/content/copy";
import { parseTeam } from "@/engine/duelLink";
import { isKnownDuelTeam } from "@/engine/duelMatch";
import type { DuelTeamCards } from "@/engine/duelRules";
import type { LeagueEntrant, LeagueSetup } from "@/engine/league/leagueRules";
import type { LeagueResult } from "@/engine/league/leagueSim";
import { finalPlacings, seatRecord, seatRoad } from "@/engine/league/leagueStats";
import type { ShareCardFace } from "./canvasKit";
import type { RoadStage, RunImageData } from "./runImage";
import { shareFaceOf } from "./runShare";

export interface LeagueShareInput {
  result: LeagueResult;
  setup: LeagueSetup;
  seats: readonly LeagueEntrant[];
  /** The seat the image is about: this screen's own, or the champion's. */
  subject: number;
  /** The subject is this screen's seat (the text speaks in the first person). */
  mine: boolean;
  copy: Copy;
  /** The equipped profile banner's art URL (null = the plain stock). */
  bannerUrl: string | null;
}

export interface LeagueShareBundle {
  image: RunImageData;
  text: string;
  fileName: string;
}

const nameOf = (seats: readonly LeagueEntrant[], i: number): string => seats[i]?.name || `#${i + 1}`;

/** A seat's team as share faces, players first (empty when its team does not parse). */
export function leagueFaces(team: string | DuelTeamCards | undefined, setup: LeagueSetup, copy: Copy): ShareCardFace[] {
  if (!team) return [];
  const t = typeof team === "string" ? parseTeam(team, setup.rules.mode) : team;
  if (!t || !isKnownDuelTeam(t, setup.rules.mode)) return [];
  const D = copy.DRAFT_UI;
  return rosterSlots(duelTeamRoster(t))
    .filter((s) => s.card)
    .map((s) => {
      const c = s.card!;
      const label = c.kind === "player" ? D.player : c.kind === "coach" ? D.slotCoach : c.kind === "sub" ? D.slotSub : D.slotOrg;
      return shareFaceOf(c, label, copy);
    });
}

export function buildLeagueShare(input: LeagueShareInput): LeagueShareBundle | null {
  const { result, setup, seats, subject, mine, copy } = input;
  if (result.champion === null || !seats[subject]) return null;
  const L = copy.LEAGUE_UI;
  const S = copy.SHARE_UI;
  const champion = subject === result.champion;
  const place = finalPlacings(result).find((p) => p.seat === subject)?.place ?? seats.length;
  const placeLabel = champion ? S.championTitle : L.sharePlace(place);

  const final = result.playoffs.length ? result.playoffs[result.playoffs.length - 1][0] : null;
  const finalScore = final
    ? final.winner === final.a
      ? `${final.score[0]}-${final.score[1]}`
      : `${final.score[1]}-${final.score[0]}`
    : "";
  const record = seatRecord(result, subject);
  const recordText = `${record.wins}-${record.losses}`;
  const roadSeries = seatRoad(result, subject);
  const road: RoadStage[] = [
    { label: L.stageGroups, series: roadSeries.filter((m) => m.stage === "group").map((m) => m.winner === subject) },
    { label: S.roadPlayoffs, series: roadSeries.filter((m) => m.stage === "playoff").map((m) => m.winner === subject) },
  ].filter((st) => st.series.length > 0);

  let overall: number | null = null;
  try {
    overall = seats[subject].team ? duelTeamView(seats[subject].team!, setup.rules.mode).overall : null;
  } catch {
    overall = null;
  }

  const championName = nameOf(seats, result.champion);
  const image: RunImageData = {
    placementLabel: placeLabel,
    champion,
    meta: L.shareMeta(setup.name || L.pickLeague, seats.length),
    headline: champion ? L.shareHeadlineChampion(recordText, finalScore) : L.shareHeadlineOther(championName, finalScore),
    road,
    figures: [
      ...(overall !== null ? [{ value: String(overall), label: S.figTeamOvr }] : []),
      { value: recordText, label: L.shareFigRecord },
      { value: String(record.goalsFor), label: L.shareFigGoals },
    ],
    cards: leagueFaces(seats[subject].team, setup, copy),
    bannerUrl: mine ? input.bannerUrl : null,
    site: "rocketdraft.app",
  };
  const league = setup.name || L.pickLeague;
  const text = !mine ? L.shareTextWatch(championName, league) : champion ? L.shareTextChampion(league) : L.shareTextPlace(placeLabel, league);
  return { image, text, fileName: `rocket-draft-league-${champion ? "champion" : `place-${place}`}` };
}
