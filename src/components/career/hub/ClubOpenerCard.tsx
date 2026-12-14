"use client";

/**
 * Club era (stage B, B2): the first club season's opening cards on HQ.
 * Days 1–14: the Worlds 2026 recap as a result card (the champion's crest,
 * the final's score, both semifinals; a founded club sees its own last
 * Worlds instead). From the invites (W3) to the org's first official event:
 * a partner's London seed and direct league seat, or a non-partner's next
 * Open and its date. Display only — the news items stay in News.
 */

import { CAREER_CLUB } from "@/config/balance";
import type { CareerCopy } from "@/content/careerCopy";
import { firstDayOfWeek, seasonLabelFor, seasonModelOf } from "@/engine/career/calendar";
import { london2027SeedOf } from "@/engine/career/clubEra";
import type { CareerSave } from "@/engine/career/types";
import { cx } from "@/lib/util";
import { clubGoalInputOf } from "@/store/careerFlow";
import { nameOfRef } from "@/components/career/careerUi";
import { OrgMark } from "@/components/career/OrgMark";
import { formatDateTiny } from "@/components/career/dateText";
import { clubEntryOf, clubEventNameOf, clubSeasonStagesOf } from "@/components/career/clubEraUi";
import { REGION_BADGE } from "@/components/regionStyle";
import { Badge } from "@/components/ui/Badge";
import { TrophyIcon } from "@/components/ui/icons";

type Opener = { kind: "recap" } | { kind: "invites"; partner: boolean };

/** Which opening card HQ shows today, if any. */
export function clubOpenerOf(save: CareerSave): Opener | null {
  if (seasonModelOf(save) !== "club" || save.clock.seasonIndex !== save.clubEraFrom) return null;
  const C = CAREER_CLUB.calendar;
  const day = save.clock.day;
  const invitesDay = firstDayOfWeek(C.invitesWeek);
  if (day < invitesDay) return { kind: "recap" };
  const partner = clubGoalInputOf(save)?.partner ?? false;
  const region = save.identity.region;
  const swissWeek = CAREER_CLUB.kickoffRegions.includes(region) ? (C.kickoffSwissWeek[region] ?? C.leagueOpenSwissWeek) : C.leagueOpenSwissWeek;
  const entryDay = partner ? firstDayOfWeek(C.londonWeek) : firstDayOfWeek(swissWeek) + C.matchdayDow - 1;
  return day < entryDay ? { kind: "invites", partner } : null;
}

export function ClubOpenerCard({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const opener = clubOpenerOf(save);
  if (!opener) return null;
  return (
    <section className="panel mt-3 p-3.5 sm:mt-4 sm:p-5">
      {opener.kind === "recap" ? <Recap save={save} C={C} /> : <Invites save={save} C={C} partner={opener.partner} />}
    </section>
  );
}

/** A real org's ref in this save (the user's takeover replaces its org). */
function refOf(save: CareerSave, id: string): string {
  return save.competition.club?.replaced[id] ?? id;
}

function ScoreLine({ save, a, b, ga, gb, strong }: { save: CareerSave; a: string; b: string; ga: number; gb: number; strong?: boolean }) {
  return (
    <div className="flex min-w-0 items-center gap-2">
      <OrgMark save={save} orgRef={a} size="xs" className="shrink-0" />
      <span className={cx("min-w-0 flex-1 truncate text-sm", strong ? "font-bold text-ink" : "text-ink")}>{nameOfRef(save, a)}</span>
      <span className="display shrink-0 text-sm font-bold tabular-nums text-ink">
        {ga}
        <span className="text-faint">-{gb}</span>
      </span>
      <span className="min-w-0 flex-1 truncate text-right text-sm text-sub">{nameOfRef(save, b)}</span>
      <OrgMark save={save} orgRef={b} size="xs" className="shrink-0" />
    </div>
  );
}

function Recap({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const O = C.clubEra.opener;
  const own = save.history.find((h) => h.seasonIndex === save.clock.seasonIndex - 1);
  // A founded club played its own last Worlds; a takeover reads the real one.
  if (own) {
    const champ = own.worldsChampionRef;
    return (
      <>
        <div className="card-head">
          <h3 className="card-title">{O.recapOwnKicker(own.label)}</h3>
        </div>
        <div className="flex items-center gap-4">
          {champ ? <OrgMark save={save} orgRef={champ} size="lg" className="shrink-0" /> : <TrophyIcon className="h-10 w-10 shrink-0 text-amber-300" />}
          <div className="min-w-0">
            <p className="kicker">{O.champions}</p>
            <p className="display truncate text-2xl font-bold leading-tight text-ink">{own.worldsChampionName ?? (champ ? nameOfRef(save, champ) : "")}</p>
            <p className="mt-1 text-sm text-sub">
              {own.userWorldsPlacement ? O.yourWorlds((C.common.placement as Record<string, string>)[own.userWorldsPlacement] ?? own.userWorldsPlacement) : O.missedWorlds}
            </p>
          </div>
        </div>
      </>
    );
  }
  const W = CAREER_CLUB.worlds2026;
  const [fa, fb, ga, gb] = W.final;
  const champ = refOf(save, fa);
  return (
    <>
      <div className="card-head">
        <h3 className="card-title">{O.recapKicker}</h3>
        <TrophyIcon className="h-4 w-4 text-amber-300" />
      </div>
      <div className="grid gap-5 sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] sm:gap-6">
        <div className="flex items-center gap-4">
          <OrgMark save={save} orgRef={champ} size="lg" className="shrink-0" />
          <div className="min-w-0">
            <p className="kicker">{O.champions}</p>
            <p className="display text-2xl font-bold leading-tight text-ink">{nameOfRef(save, champ)}</p>
          </div>
        </div>
        <div className="min-w-0 space-y-3 sm:border-l sm:border-line sm:pl-6">
          <div>
            <p className="kicker mb-1.5">{O.final}</p>
            <ScoreLine save={save} a={champ} b={refOf(save, fb)} ga={ga} gb={gb} strong />
          </div>
          <div>
            <p className="kicker mb-1.5">{O.semis}</p>
            <div className="space-y-1.5">
              {W.semis.map(([a, b, x, y]) => (
                <ScoreLine key={a} save={save} a={refOf(save, a)} b={refOf(save, b)} ga={x} gb={y} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function Invites({ save, C, partner }: { save: CareerSave; C: CareerCopy; partner: boolean }) {
  const O = C.clubEra.opener;
  const season = save.clock.seasonIndex;
  const label = seasonLabelFor(season).replace(/^RLCS /, "");
  const region = save.identity.region;
  const day = (d: Parameters<typeof formatDateTiny>[1]) => formatDateTiny(C.dates, d);
  const stages = clubSeasonStagesOf(season);
  if (partner) {
    const club = save.competition.club;
    const seed = club && club.seasonIndex === season ? london2027SeedOf(club, "user") : null;
    const london = stages.find((s) => s.key === "london");
    const league = stages.find((s) => s.key === "league");
    return (
      <>
        <div className="card-head">
          <h3 className="card-title">{O.invitedKicker(label)}</h3>
          <Badge className={REGION_BADGE[region]}>{region}</Badge>
        </div>
        <div className="flex items-center gap-4">
          <OrgMark save={save} orgRef="user" size="lg" className="shrink-0" />
          <div className="min-w-0">
            <p className="display text-2xl font-bold leading-tight text-ink">{O.invitedTitle}</p>
            {seed ? <p className="display mt-0.5 text-lg font-bold tabular-nums text-orange">{O.seed(seed)}</p> : null}
          </div>
        </div>
        <dl className="mt-4 grid gap-3 border-t border-line pt-3 sm:grid-cols-2">
          {london ? (
            <div className="min-w-0">
              <dt className="kicker">{C.clubEra.announce.stages.london}</dt>
              <dd className="mt-1 text-sm tabular-nums text-ink">{C.clubEra.announce.range(day(london.from), day(london.to))}</dd>
            </div>
          ) : null}
          {league ? (
            <div className="min-w-0">
              <dt className="kicker">{O.leagueWhen(clubEventNameOf(C, { kind: "league", region }))}</dt>
              <dd className="mt-1 text-sm tabular-nums text-ink">{C.clubEra.announce.range(day(league.from), day(league.to))}</dd>
            </div>
          ) : null}
        </dl>
      </>
    );
  }
  const entry = clubEntryOf(season, region, false);
  if (entry.kind === "partner") return null;
  return (
    <>
      <div className="card-head">
        <h3 className="card-title">{O.notInvitedKicker(label)}</h3>
      </div>
      <div className="flex items-center gap-4">
        <OrgMark save={save} orgRef="user" size="lg" className="shrink-0" />
        <div className="min-w-0">
          <p className="display text-2xl font-bold leading-tight text-ink">{O.notInvitedTitle}</p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-end justify-between gap-3 border-t border-line pt-3">
        <div className="min-w-0">
          <p className="kicker">{O.nextEvent}</p>
          <p className="display mt-1 text-lg font-bold leading-tight text-ink">{clubEventNameOf(C, entry.ref)}</p>
          <p className="mt-0.5 text-xs text-sub">{O.leadsTo[entry.kind]}</p>
        </div>
        <p className="display text-xl font-bold tabular-nums text-ink">{day(entry.date)}</p>
      </div>
    </>
  );
}
