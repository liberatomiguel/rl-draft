"use client";

/**
 * Club era (R276, R312): what the first club season's two headlines carry
 * under their title in the announcement. Day 1: the Worlds 2026 final and
 * semifinals. Day 3: the new season's stages, the partner clubs and where the
 * user's org comes in.
 */

import { CAREER_CLUB } from "@/config/balance";
import type { CareerCopy } from "@/content/careerCopy";
import type { CareerSave } from "@/engine/career/types";
import { clubGoalInputOf } from "@/store/careerFlow";
import { nameOfRef } from "@/components/career/careerUi";
import { OrgMark } from "@/components/career/OrgMark";
import { formatDateTiny } from "@/components/career/dateText";
import { clubEntryOf, clubEventNameOf, clubSeasonStagesOf } from "@/components/career/clubEraUi";

/** A real org's ref in this save (a takeover replaces its org with the user). */
function refOf(save: CareerSave, id: string): string {
  return save.competition.club?.replaced[id] ?? id;
}

/** The news items this file draws. */
export function isClubArticle(titleKey: string): boolean {
  return titleKey === "clubRecap2026" || titleKey === "clubAnnounce";
}

export function ClubRecapArticle({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const W = CAREER_CLUB.worlds2026;
  const [fa, fb, ga, gb] = W.final;
  const side = (ref: string) => (
    <div className="flex min-w-0 flex-col items-center gap-2 text-center">
      <OrgMark save={save} orgRef={ref} size="lg" loading="eager" className="!size-[4.5rem]" />
      <p className="w-full truncate text-[15px] font-semibold text-ink">{nameOfRef(save, ref)}</p>
    </div>
  );
  return (
    <>
      <div className="mt-6 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-3">
        {side(refOf(save, fa))}
        <p className="display whitespace-nowrap text-5xl font-bold leading-none tabular-nums text-ink">{ga}-{gb}</p>
        {side(refOf(save, fb))}
      </div>
      <h3 className="card-title mt-6">{C.clubEra.opener.semis}</h3>
      <ul className="mt-1">
        {W.semis.map(([a0, b0, x, y]) => {
          const a = refOf(save, a0);
          const b = refOf(save, b0);
          return (
            <li key={a0} className="flex min-h-10 min-w-0 items-center gap-2 text-sm">
              <OrgMark save={save} orgRef={a} size="xs" className="shrink-0" />
              <span className="min-w-0 flex-1 truncate font-semibold text-ink">{nameOfRef(save, a)}</span>
              <span className="display shrink-0 text-base font-bold tabular-nums text-ink">{x}-{y}</span>
              <span className="min-w-0 flex-1 truncate text-right text-sub">{nameOfRef(save, b)}</span>
              <OrgMark save={save} orgRef={b} size="xs" className="shrink-0" />
            </li>
          );
        })}
      </ul>
    </>
  );
}

export function ClubAnnounceArticle({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const A = C.clubEra.announce;
  const season = save.clock.seasonIndex;
  const day = (d: Parameters<typeof formatDateTiny>[1]) => formatDateTiny(C.dates, d);
  const entry = clubEntryOf(season, save.identity.region, clubGoalInputOf(save)?.partner ?? false);
  const entryText =
    entry.kind === "partner"
      ? A.entryPartner(day(entry.date))
      : entry.kind === "kopen"
        ? A.entryKickoff(clubEventNameOf(C, entry.ref), day(entry.date))
        : A.entryLeagueOpen(clubEventNameOf(C, entry.ref), day(entry.date));
  const partners = Object.values(CAREER_CLUB.partners2027).flat().map((id) => refOf(save, id));
  return (
    <>
      <p className="mt-3 text-[15px] leading-normal text-ink">{entryText}</p>
      <ol className="mt-5">
        {clubSeasonStagesOf(season).map((s) => (
          <li key={s.key} className="flex min-h-10 items-center justify-between gap-4 border-b border-line text-[15px] last:border-b-0">
            <span className="font-semibold text-ink">{A.stages[s.key]}</span>
            <span className="shrink-0 tabular-nums text-sub">{A.range(day(s.from), day(s.to))}</span>
          </li>
        ))}
      </ol>
      <h3 className="card-title mt-5">{A.partnersLabel}</h3>
      <ul className="mt-3 grid grid-cols-5 gap-3 sm:grid-cols-10">
        {partners.map((ref) => (
          <li key={ref} className="flex justify-center" title={nameOfRef(save, ref)}>
            <OrgMark save={save} orgRef={ref} size="sm" />
          </li>
        ))}
      </ul>
    </>
  );
}
