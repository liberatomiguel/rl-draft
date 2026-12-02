"use client";

/**
 * Club era (stage B, B2, R276): day 3 of the first club season — "Breaking:
 * RLCS 2027 becomes a club championship", full screen. The season's one
 * ENERGY 3 moment: the paper lower-third slab and the headline, the three
 * figures (the $2.5M, 64 clubs, 20 partners), the five stages on one
 * timeline with their dates (London and the Club Finale stand out), and
 * where the user's org comes in. Shown once (save.newAnnounced); the news
 * item stays in News. Portal on <body>; motion is transform / opacity only
 * and off under reduced motion (globals.css: rise-in, sunday-title,
 * sunday-progress).
 */

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import type { CareerSave } from "@/engine/career/types";
import { firstDayOfWeek, seasonModelOf } from "@/engine/career/calendar";
import { CAREER_CLUB } from "@/config/balance";
import { useActiveCareerCopy } from "@/components/career/orgCopy";
import { selectActiveSave, useCareerStore } from "@/store/careerStore";
import { clubGoalInputOf, moneyNoticeOf } from "@/store/careerFlow";
import { pendingDecisionsOf } from "@/store/careerDecisions";
import { pendingMandateOf } from "@/store/boardFlow";
import { selectHeld, useOverlayHolds, useSettled } from "@/store/overlayHoldStore";
import { useDialogFocus, usePageScrollLock } from "@/components/ui/dialog";
import { useMounted } from "@/store/useMounted";
import { Button } from "@/components/ui/Button";
import { cx } from "@/lib/util";
import { formatDateTiny } from "../dateText";
import { OrgMark } from "../OrgMark";
import { clubEntryOf, clubEventNameOf, clubSeasonStagesOf } from "../clubEraUi";

const KEY = (seasonIndex: number) => `clubEra:announce:${seasonIndex}`;

/** The announcement is due: the first club season, its news is in, and it was never shown. */
export function clubAnnouncementDue(save: CareerSave | null): boolean {
  if (!save || seasonModelOf(save) !== "club" || save.clock.seasonIndex !== save.clubEraFrom) return false;
  if (save.newAnnounced?.includes(KEY(save.clock.seasonIndex))) return false;
  // Only while the season is ahead (before London): never over the season review or a save that is past it.
  if (save.phase !== "running" || save.clock.day >= firstDayOfWeek(CAREER_CLUB.calendar.londonWeek)) return false;
  return save.news.some((n) => n.titleKey === "clubAnnounce" && n.seasonIndex === save.clock.seasonIndex);
}

export function ClubAnnouncement() {
  const save = useCareerStore(selectActiveSave);
  const mark = useCareerStore((s) => s.markCareerAnnounced);
  const setAutoAdvance = useCareerStore((s) => s.setAutoAdvance);
  const scrimPlaying = useCareerStore((s) => Boolean(s.scrimPlayback));
  const held = useOverlayHolds(selectHeld);
  const due = clubAnnouncementDue(save);
  const blocked =
    !save ||
    Boolean(save.activeEvent || scrimPlaying) ||
    held ||
    Boolean(moneyNoticeOf(save)) ||
    pendingDecisionsOf(save).some((d) => d.kind === "sponsor" && !d.parked) ||
    Boolean(pendingMandateOf(save));
  const ready = useSettled(due && !blocked);
  useEffect(() => {
    if (ready) setAutoAdvance(false);
  }, [ready, setAutoAdvance]);
  if (!ready || !save) return null;
  return <AnnouncementScreen save={save} onClose={() => mark([KEY(save.clock.seasonIndex)])} />;
}

function AnnouncementScreen({ save, onClose }: { save: CareerSave; onClose: () => void }) {
  const C = useActiveCareerCopy();
  const A = C.clubEra.announce;
  const host = useMounted() ? document.body : null;
  const panelRef = useRef<HTMLDivElement>(null);
  usePageScrollLock(host !== null);
  useDialogFocus(panelRef, host !== null, { onEscape: onClose });
  if (!host) return null;
  const season = save.clock.seasonIndex;
  const stages = clubSeasonStagesOf(season);
  const region = save.identity.region;
  const entry = clubEntryOf(season, region, clubGoalInputOf(save)?.partner ?? false);
  const day = (d: Parameters<typeof formatDateTiny>[1]) => formatDateTiny(C.dates, d);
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

  return createPortal(
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={`${A.tag}: ${A.headline}`}>
      {/* The shared backdrop's exact classes (the lite-fx fallback matches them). */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" aria-hidden />
      <div ref={panelRef} tabIndex={-1} style={{ outline: "none" }} className="relative z-10 flex h-full w-full flex-col overflow-y-auto overscroll-contain bg-bg">
        <div className="flex shrink-0 items-center justify-end px-2 pt-2">
          <button type="button" aria-label={C.common.close} onClick={onClose} className="flex h-11 w-11 items-center justify-center rounded-lg text-xl text-sub hover:bg-white/5 hover:text-ink">
            ×
          </button>
        </div>
        <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col justify-center px-4 pb-8 sm:px-8">
          {/* The lower third: the paper slab, the headline, the dek. */}
          <div className="sunday-title">
            <p className="display inline-block rounded-sm bg-paper px-2.5 py-1.5 text-sm font-bold uppercase leading-none tracking-[0.05em] text-paper-ink sm:text-base">{A.tag}</p>
            <h1 className="display mt-4 max-w-4xl text-[2.1rem] font-bold leading-[1.05] text-ink sm:text-6xl">{A.headline}</h1>
            <p className="mt-4 max-w-2xl text-[15px] leading-[1.55] text-sub">{A.dek}</p>
          </div>

          <dl className="rise-in mt-7 flex flex-wrap gap-x-6 gap-y-3 border-y sm:gap-x-10 border-line py-4 sm:max-w-xl" style={{ animationDelay: "0.25s" }}>
            {figures.map((f) => (
              <div key={f.label} className="flex min-w-0 flex-col-reverse">
                {/* The label leads in the markup, the figure leads on screen. */}
                <dt className="kicker mt-1.5">{f.label}</dt>
                <dd className="display whitespace-nowrap text-2xl font-bold tabular-nums leading-none text-ink sm:text-4xl">{f.value}</dd>
              </div>
            ))}
          </dl>

          {/* The five stages: a vertical list on a phone, one horizontal line from sm. */}
          <ol className="rise-in relative mt-8 grid gap-4 sm:grid-cols-5 sm:gap-3" style={{ animationDelay: "0.45s" }}>
            <span aria-hidden className="absolute left-[5px] top-1 bottom-1 w-px bg-line-strong sm:left-0 sm:right-0 sm:top-[5px] sm:bottom-auto sm:h-px sm:w-auto" />
            <span
              aria-hidden
              className="sunday-progress absolute hidden h-px bg-blue-bright sm:left-0 sm:right-0 sm:top-[5px] sm:block"
              style={{ animationDuration: "1.1s", animationDelay: "0.6s" }}
            />
            {stages.map((s) => (
              <li key={s.key} className="relative min-w-0 pl-6 sm:pl-0 sm:pt-6">
                <span
                  aria-hidden
                  className={cx(
                    "absolute left-0 top-1 h-[11px] w-[11px] rounded-full border-2 sm:top-0",
                    big(s.key) ? "border-orange bg-orange" : "border-blue-bright bg-bg",
                  )}
                />
                <p className={cx("display leading-tight", big(s.key) ? "text-lg font-bold text-ink" : "text-[15px] font-semibold text-ink")}>{A.stages[s.key]}</p>
                <p className="mt-0.5 text-xs tabular-nums text-sub">{A.range(day(s.from), day(s.to))}</p>
                <p className="mt-0.5 text-xs text-faint">{A.stageSub[s.key]}</p>
              </li>
            ))}
          </ol>

          {/* Where the org comes in, and the one action. */}
          <div className="rise-in mt-8 flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between" style={{ animationDelay: "0.7s" }}>
            <div className="flex min-w-0 items-center gap-3">
              <OrgMark save={save} orgRef="user" size="md" className="shrink-0" />
              <div className="min-w-0">
                <p className="kicker">{A.entryLabel}</p>
                <p className="mt-1 text-[15px] leading-snug text-ink">{entryText}</p>
              </div>
            </div>
            <Button variant="primary" onClick={onClose} className="shrink-0 self-end sm:self-auto">
              {A.cta}
            </Button>
          </div>
        </div>
      </div>
    </div>,
    host,
  );
}
