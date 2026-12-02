"use client";

/**
 * Club era (R276, R312): the first club season's two bombshells as news
 * articles inside the headline pop-up (CareerAnnouncement's shell). Day 1:
 * the Worlds 2026 result, with the final's crests and score as the lead
 * image and the semifinals under it. Day 3: the format change, with the
 * headline, the dek, the season as an infographic (the five stages and
 * their dates), the three figures, the body, the 20 partner crests and
 * where the user's org comes in.
 */

import { CAREER_CLUB } from "@/config/balance";
import type { CareerCopy } from "@/content/careerCopy";
import type { CareerSave } from "@/engine/career/types";
import { cx } from "@/lib/util";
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

function Tag({ C, kicker }: { C: CareerCopy; kicker: string }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      {/* "Breaking" is set like a lower-third tag: dark on paper. */}
      <p className="display rounded-sm bg-paper px-2 py-1 text-sm font-bold uppercase leading-none tracking-[0.05em] text-paper-ink">{C.launch.breaking}</p>
      <span className="kicker">{kicker}</span>
    </div>
  );
}

function Figure({ caption, children, className }: { caption: string; children: React.ReactNode; className?: string }) {
  return (
    <figure className={cx("mt-5", className)}>
      <div className="overflow-hidden rounded-xl border border-line bg-white/[0.03]">{children}</div>
      <figcaption className="mt-1.5 text-xs text-faint">{caption}</figcaption>
    </figure>
  );
}

export function ClubRecapArticle({ save, C, title, body }: { save: CareerSave; C: CareerCopy; title: string; body?: string }) {
  const N = C.clubEra.news;
  const W = CAREER_CLUB.worlds2026;
  const [fa, fb, ga, gb] = W.final;
  const champ = refOf(save, fa);
  const runner = refOf(save, fb);
  return (
    <div className="px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
      <Tag C={C} kicker={N.recapKicker} />
      <h2 className="display mt-4 text-3xl font-bold leading-[1.1] text-ink sm:text-[2.25rem]">{title}</h2>
      {/* The lead image: the final as a scoreboard. */}
      <Figure caption={N.recapCaption}>
        <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 px-3 py-5 sm:gap-4 sm:px-6">
          <div className="flex min-w-0 flex-col items-center gap-2 text-center">
            <OrgMark save={save} orgRef={champ} size="lg" loading="eager" className="!h-[4.5rem] !w-[4.5rem] sm:!h-[5.5rem] sm:!w-[5.5rem]" />
            <p className="display w-full truncate text-[15px] font-bold text-ink">{nameOfRef(save, champ)}</p>
          </div>
          <p className="display whitespace-nowrap text-4xl font-bold tabular-nums leading-none text-ink sm:text-5xl">
            {ga}
            <span className="px-1 text-faint">–</span>
            <span className="text-sub">{gb}</span>
          </p>
          <div className="flex min-w-0 flex-col items-center gap-2 text-center opacity-80">
            <OrgMark save={save} orgRef={runner} size="lg" loading="eager" className="!h-[4.5rem] !w-[4.5rem] sm:!h-[5.5rem] sm:!w-[5.5rem]" />
            <p className="display w-full truncate text-[15px] font-semibold text-sub">{nameOfRef(save, runner)}</p>
          </div>
        </div>
      </Figure>
      {body ? <p className="mt-4 text-[15px] leading-[1.55] text-sub">{body}</p> : null}
      <div className="mt-4">
        <p className="kicker mb-2">{C.clubEra.opener.semis}</p>
        <ul className="space-y-1.5">
          {W.semis.map(([a0, b0, x, y]) => {
            const a = refOf(save, a0);
            const b = refOf(save, b0);
            return (
              <li key={a0} className="flex min-w-0 items-center gap-2">
                <OrgMark save={save} orgRef={a} size="xs" className="shrink-0" />
                <span className="min-w-0 flex-1 truncate text-sm font-semibold text-ink">{nameOfRef(save, a)}</span>
                <span className="display shrink-0 text-sm font-bold tabular-nums text-ink">
                  {x}
                  <span className="text-faint">-{y}</span>
                </span>
                <span className="min-w-0 flex-1 truncate text-right text-sm text-sub">{nameOfRef(save, b)}</span>
                <OrgMark save={save} orgRef={b} size="xs" className="shrink-0" />
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

export function ClubAnnounceArticle({ save, C, body }: { save: CareerSave; C: CareerCopy; body?: string }) {
  const A = C.clubEra.announce;
  const N = C.clubEra.news;
  const season = save.clock.seasonIndex;
  const stages = clubSeasonStagesOf(season);
  const day = (d: Parameters<typeof formatDateTiny>[1]) => formatDateTiny(C.dates, d);
  const entry = clubEntryOf(season, save.identity.region, clubGoalInputOf(save)?.partner ?? false);
  const entryText =
    entry.kind === "partner"
      ? A.entryPartner(day(entry.date))
      : entry.kind === "kopen"
        ? A.entryKickoff(clubEventNameOf(C, entry.ref), day(entry.date))
        : A.entryLeagueOpen(clubEventNameOf(C, entry.ref), day(entry.date));
  const figures = [
    { value: A.prize, label: A.prizeLabel },
    { value: "64", label: A.clubsLabel },
    { value: "20", label: A.partnersLabel },
  ];
  const big = (key: string) => key === "london" || key === "finale";
  const partners = Object.values(CAREER_CLUB.partners2027).flat().map((id) => refOf(save, id));

  return (
    <div className="px-5 pb-5 pt-4 sm:px-6 sm:pb-6">
      <Tag C={C} kicker={N.announceKicker} />
      <h2 className="display mt-4 text-3xl font-bold leading-[1.1] text-ink sm:text-[2.25rem]">{A.headline}</h2>
      <p className="mt-3 text-base font-medium leading-[1.5] text-ink/90">{A.dek}</p>

      {/* The infographic: the season's five stages on one line (a list on a phone). */}
      <Figure caption={N.timelineCaption}>
        <ol className="relative grid gap-3 px-4 py-4 sm:grid-cols-5 sm:gap-2 sm:px-4 sm:py-5">
          <span aria-hidden className="absolute bottom-5 left-[21px] top-5 w-px bg-line-strong sm:left-4 sm:right-4 sm:top-[25px] sm:bottom-auto sm:h-px sm:w-auto" />
          {stages.map((s) => (
            <li key={s.key} className="relative min-w-0 pl-6 sm:pl-0 sm:pt-5">
              <span
                aria-hidden
                className={cx(
                  "absolute left-0 top-1 h-[11px] w-[11px] rounded-full border-2 sm:top-0",
                  big(s.key) ? "border-orange bg-orange" : "border-blue-bright bg-panel-strong",
                )}
              />
              <p className={cx("display leading-tight text-ink", big(s.key) ? "text-[15px] font-bold" : "text-sm font-semibold")}>{A.stages[s.key]}</p>
              <p className="mt-0.5 text-xs tabular-nums text-sub">{A.range(day(s.from), day(s.to))}</p>
            </li>
          ))}
        </ol>
      </Figure>

      <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-3 border-y border-line py-3.5">
        {figures.map((f) => (
          <div key={f.label} className="flex min-w-0 flex-col-reverse">
            <dt className="kicker mt-1">{f.label}</dt>
            <dd className="display whitespace-nowrap text-2xl font-bold tabular-nums leading-none text-ink">{f.value}</dd>
          </div>
        ))}
      </dl>

      {body ? <p className="mt-4 text-[15px] leading-[1.55] text-sub">{body}</p> : null}

      <Figure caption={N.partnersCaption}>
        <ul className="grid grid-cols-5 gap-2 p-3 sm:grid-cols-10">
          {partners.map((ref) => (
            <li key={ref} className="flex justify-center" title={nameOfRef(save, ref)}>
              <OrgMark save={save} orgRef={ref} size="sm" />
            </li>
          ))}
        </ul>
      </Figure>

      <div className="mt-5 flex min-w-0 items-center gap-3 rounded-xl border border-blue-bright/40 bg-blue/10 px-4 py-3">
        <OrgMark save={save} orgRef="user" size="md" className="shrink-0" />
        <div className="min-w-0">
          <p className="kicker">{A.entryLabel}</p>
          <p className="mt-1 text-[15px] leading-snug text-ink">{entryText}</p>
        </div>
      </div>
    </div>
  );
}
