"use client";
import type { CareerSave, CompactEventResult } from "@/engine/career/types";
import type { CareerCopy } from "@/content/careerCopy";
import { isClubSeriesId } from "@/engine/career/clubPyramid";
import { cx } from "@/lib/util";
import { cupBracketViewOf } from "./clubPyramidView";
import { clubSeasonOf, clubTableViewOf } from "./clubRaceView";
import { EventTierIcon } from "./event/EventTierIcon";

export function seasonStatisticsOf(save: CareerSave) {
  const last = save.history.at(-1);
  const season = last?.seasonIndex ?? save.clock.seasonIndex;
  const events = save.eventResults.filter(e => e.seasonIndex === season && e.rows.some(r => r.ref === "user"));
  const titles = events.filter(e => e.tier !== "qualifier" && e.rows.find(r => r.ref === "user")?.placement === "champion");
  const podiums = events.filter(e => e.tier !== "qualifier" && ["champion", "runner_up", "third"].includes(e.rows.find(r => r.ref === "user")?.placement ?? ""));
  const detailed = season === save.clock.seasonIndex && !(last && last.titles > 0 && events.length === 0);
  return { events: events.length, titles, podiums: podiums.length, detailed };
}

/**
 * The season's titles as the career counts them (careerFlow): a Regional
 * Series stop is an invitational title, the league and the cup are the
 * regional ones.
 */
function seasonTitlesByTier(save: CareerSave, titles: CompactEventResult[]) {
  const count = { t3: 0, t2: 0, regional: 0, major: 0, worlds: 0 };
  for (const e of titles) {
    const tier = isClubSeriesId(e.eventId) ? "t2" : e.tier;
    if (tier !== "qualifier") count[tier] += 1;
  }
  const club = clubSeasonOf(save);
  if (club) {
    const region = save.identity.region;
    if (clubTableViewOf(club, "league", region)?.user?.rank === 1 && save.phase === "seasonReview") count.regional += 1;
    if (club.pyramid && cupBracketViewOf(save, club, region)?.user.status === "champion") count.regional += 1;
  }
  return count;
}

export function SeasonStatistics({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const season = seasonStatisticsOf(save); const stats = save.stats;
  const totals = { t3: stats.titlesT3, t2: stats.titlesT2, regional: stats.titlesRegional, major: stats.titlesMajor, worlds: stats.titlesWorlds };
  const played = stats.seriesWins + stats.seriesLosses;
  const record = [
    [C.launch.wins, stats.seriesWins], [C.launch.losses, stats.seriesLosses],
    [C.launch.winRate, played ? `${Math.round(stats.seriesWins / played * 100)}%` : "-"],
    [C.launch.games, `${stats.gameWins}-${stats.gameLosses}`],
    [C.launch.goals, `${stats.goalsFor}-${stats.goalsAgainst}`],
  ] as const;
  const inSeason = seasonTitlesByTier(save, season.titles);
  return (
    <div className="grid items-start gap-3 sm:gap-4 lg:grid-cols-2">
      <section className="panel p-4 sm:p-5">
        <table className="w-full border-collapse text-[15px]">
          <thead>
            <tr className="text-[13px] text-faint">
              <th scope="col" className="pb-2 text-left"><span className="card-title text-ink">{C.standings.titlesTab}</span></th>
              <th scope="col" className="pb-2 pl-3 text-right font-normal">{C.launch.seasonTitles}</th>
              <th scope="col" className="pb-2 pl-5 text-right font-normal">{C.launch.totalTitles}</th>
            </tr>
          </thead>
          <tbody>
            {(["worlds", "major", "regional", "t2", "t3"] as const).map((tier) => (
              <tr key={tier} className="h-10 border-t border-line sm:h-12">
                <th scope="row" className="text-left font-normal text-ink">
                  <span className="flex items-center gap-3"><EventTierIcon tier={tier} className={cx("size-5 shrink-0", totals[tier] > 0 ? "text-amber-300" : "text-faint")} />{C.common.tier[tier]}</span>
                </th>
                <td className="text-right tabular-nums text-sub">{season.detailed ? inSeason[tier] : "-"}</td>
                <td className={cx("display text-right text-xl font-bold tabular-nums", totals[tier] > 0 ? "text-ink" : "text-faint")}>{totals[tier]}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {!season.detailed ? <p className="mt-3 text-[13px] text-sub">{C.launch.seasonDetailUnavailable}</p> : null}
      </section>
      <section className="panel p-4 sm:p-5">
        <h2 className="card-title mb-1">{C.launch.careerStats}</h2>
        <dl>
          {record.map(([label, value]) => (
            <div key={label} className="flex min-h-10 items-center justify-between gap-4 border-b border-line text-[15px] sm:min-h-12 last:border-b-0">
              <dt className="text-sub">{label}</dt>
              <dd className="display text-xl font-bold tabular-nums text-ink">{value}</dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
}
