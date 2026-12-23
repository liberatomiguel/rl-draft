"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import type { CareerSave, NewsItem } from "@/engine/career/types";
import { ladderOf } from "@/engine/career/ladder";
import { toolboxUnannouncedOf, toolboxNewKey } from "@/engine/career/careerNew";
import { useActiveCareerCopy } from "@/components/career/orgCopy";
import { selectActiveSave, useCareerStore } from "@/store/careerStore";
import { moneyNoticeOf } from "@/store/careerFlow";
import { pendingDecisionsOf } from "@/store/careerDecisions";
import { pendingMandateOf } from "@/store/boardFlow";
import { trainingReportOf } from "@/store/careerTraining";
import { useSettings } from "@/store/settingsStore";
import { selectHeld, useOverlayHolds, useSettled } from "@/store/overlayHoldStore";
import { useDialogFocus, usePageScrollLock } from "@/components/ui/dialog";
import { useMounted } from "@/store/useMounted";
import { useProfileStore } from "@/store/profileStore";
import { careerTourId, tourSeen } from "@/lib/tours";
import { CAREER_NEWS } from "@/config/balance";
import { cx } from "@/lib/util";
import { dateOfDay } from "../careerUi";
import { formatDateShort } from "../dateText";
import { Button } from "@/components/ui/Button";
import { CloseIcon } from "@/components/ui/icons";
import { RungIcon } from "../ladder/LadderParts";
import { resolveNews } from "./newsText";
import { BrandMark } from "./newsMarks";
import { StoryArt } from "./StoryArt";
import { rocketStreetNews, newsActionOf, storyClubsOf } from "./newsView";
import { ClubAnnounceArticle, ClubRecapArticle, isClubArticle } from "./ClubNewsArticle";

const INITIALIZED = "ui:progression-announcements";
export function reachedAnnouncementKeys(save: CareerSave): string[] {
  return ladderOf(save).filter(r => r.status !== "locked").map(r => `unlock:${r.id}`);
}

/** Optional headline is supplied by C1; older news records remain valid. */
export function careerAnnouncementOf(save: CareerSave) {
  const known = new Set(save.newAnnounced ?? []);
  const news = save.news.find(n => (n as NewsItem & { headline?: boolean }).headline === true && !known.has(`headline:${n.id}`));
  if (news) return { key: `headline:${news.id}`, news, rung: null, href: newsActionOf(news)?.href ?? "/career#career-news" };
  if (!known.has(INITIALIZED) || save.phase === "ended") return null;
  const rung = ladderOf(save).find(r => r.status !== "locked" && !known.has(`unlock:${r.id}`));
  if (rung) return { key: `unlock:${rung.id}`, news: null, rung, href: rung.kind === "coach" ? "/career/market#coaches" : "/career/finances" };
  const item = toolboxUnannouncedOf(save)[0];
  if (!item) return null;
  const id = item === "psych" ? "psychologist" : item;
  const toolRung = ladderOf(save).find(r => r.id === id);
  return toolRung ? { key: toolboxNewKey(item), news: null, rung: toolRung, href: "/career/finances" } : null;
}

export function CareerAnnouncement() {
  const save = useCareerStore(selectActiveSave);
  const mark = useCareerStore(s => s.markCareerAnnounced);
  const setAutoAdvance = useCareerStore(s => s.setAutoAdvance);
  const C = useActiveCareerCopy();
  const lang = useSettings(s => s.lang);
  const reports = useSettings(s => s.careerTrainingReports);
  const scrimPlaying = useCareerStore(s => Boolean(s.scrimPlayback));
  const held = useOverlayHolds(selectHeld);
  const introSeen = tourSeen(useProfileStore((s) => s.tours), careerTourId("intro"));
  const router = useRouter();
  // Existing careers start with their earned gates acknowledged. Future gates announce normally.
  useEffect(() => {
    if (save && !save.newAnnounced?.includes(INITIALIZED)) mark([INITIALIZED, ...reachedAnnouncementKeys(save)]);
  }, [save, mark]);
  const notice = save ? careerAnnouncementOf(save) : null;
  // Mobile / Day-1 popup hygiene:
  // - `clubRecap2026` is already in News, so never
  //   pop a duplicate full-screen dialog on Day 1.
  // - Routine ladder/toolbox unlock popups on phones (<640px) are already delivered as Inbox
  //   mail + New badges on Finances/Market; mark them quietly instead of interrupting browsing.
  const isPhone = typeof window !== "undefined" && window.matchMedia("(max-width: 639px)").matches;
  const autoSuppress = Boolean(
    save &&
      notice &&
      (notice.news?.titleKey === "clubRecap2026" || (isPhone && Boolean(notice.rung))),
  );
  useEffect(() => {
    if (!save || !notice || !autoSuppress) return;
    const keys = [notice.key];
    if (notice.rung) {
      const id = notice.rung.id === "psychologist" ? "psych" : notice.rung.id;
      keys.push(`tb:${id}`, `unlock:${notice.rung.id}`);
    }
    mark(keys);
  }, [save, notice, autoSuppress, mark]);
  // 2.3.0: the day-one tour comes first, then the headlines. `seenHub` alone is set only when the HQ
  // chapter closes, which since v2.1.3 opens after the first event and never for a player who has seen
  // it, so a returning player's new career never got a headline.
  const toursDone = Boolean(save?.flags["seenHub"]) || introSeen;
  const blocked = !save || autoSuppress || (!toursDone || Boolean(save.activeEvent || scrimPlaying)) || held || Boolean(moneyNoticeOf(save)) || pendingDecisionsOf(save).some(d => d.kind === "sponsor" && !d.parked) || Boolean(reports && trainingReportOf(save)) || Boolean(pendingMandateOf(save));
  const ready = useSettled(Boolean(notice) && !blocked);
  useEffect(() => { if (ready) setAutoAdvance(false); }, [ready, setAutoAdvance]);
  // v2.3.0: a "Skip to" waits while the story is open and goes on when it closes (CareerAutopilot).
  const setAnnouncing = useCareerStore(s => s.setAnnouncing);
  const shown = ready && Boolean(notice);
  useEffect(() => {
    setAnnouncing(shown);
    return () => setAnnouncing(false);
  }, [shown, setAnnouncing]);
  if (!ready || !notice || !save) return null;
  const content = notice.news ? resolveNews(notice.news, C, lang) : null;
  const close = () => {
    const keys = [notice.key];
    if (notice.rung) {
      const id = notice.rung.id === "psychologist" ? "psych" : notice.rung.id;
      keys.push(`tb:${id}`, `unlock:${notice.rung.id}`);
    }
    mark(keys);
  };
  // rc.49: closing only closes. A headline has no second action; an unlock keeps one quiet way to its screen.
  if (notice.news && content) {
    const news = notice.news;
    const club = isClubArticle(news.titleKey);
    const partner = rocketStreetNews(news) ? "rocketStreet" : CAREER_NEWS.brand;
    const brandName = partner === "rocketStreet" ? C.launch.rocketStreet : C.news.brand[CAREER_NEWS.brand].name;
    const orgRefs = "orgRefs" in content ? (content.orgRefs as string[] | undefined) : undefined;
    const pictured = !club && storyClubsOf(news, save, orgRefs).refs.length > 0;
    const title = news.titleKey === "clubAnnounce" ? C.clubEra.announce.headline : content.title;
    const date = typeof news.day === "number" ? formatDateShort(C.dates, dateOfDay(news.seasonIndex, news.day, save)) : null;
    const headline = <h2 className="display text-balance text-[1.75rem] font-bold leading-[1.06] sm:text-[2.25rem]">{title}</h2>;
    return (
      <AnnouncementShell
        label={title}
        onClose={close}
        news
        mark={
          <span className="flex min-w-0 items-center gap-4">
            <BrandMark brand={partner} name={brandName} size="lg" />
            {date ? <span className="text-[13px] text-white/85">{date}</span> : null}
          </span>
        }
        hero={
          pictured ? (
            <StoryArt item={news} save={save} C={C} size="lead" orgRefs={orgRefs} className="h-44 w-full sm:h-56" />
          ) : (
            // A story about no club: the headline itself is the picture, on the newsroom's blue.
            <div className="bg-[#1f52e0] px-5 pb-6 pt-5 text-white sm:px-7 sm:pb-8">{headline}</div>
          )
        }
        action={<Button variant="primary" onClick={close}>{club ? C.clubEra.announce.cta : C.common.close}</Button>}
      >
        {pictured ? <div className="text-ink">{headline}</div> : null}
        {/* Club era (R312): the first club season's two headlines carry the result and the season's plan. */}
        {news.titleKey === "clubRecap2026" ? (
          <ClubRecapArticle save={save} C={C} />
        ) : news.titleKey === "clubAnnounce" ? (
          <ClubAnnounceArticle save={save} C={C} />
        ) : content.body ? (
          <p className="mt-3 text-base leading-relaxed text-sub">{content.body}</p>
        ) : null}
      </AnnouncementShell>
    );
  }
  if (!notice.rung) return null;
  const rung = notice.rung;
  return (
    <AnnouncementShell
      label={C.ladder.rung[rung.id]}
      onClose={close}
      mark={<span className="display text-base font-bold uppercase text-orange-bright">{C.launch.unlocked}</span>}
      hero={
        <div className="relative flex h-36 items-center justify-center overflow-hidden bg-orange text-paper-ink">
          <RungIcon id={rung.id} className="absolute -right-6 -top-8 size-52 opacity-10" />
          <RungIcon id={rung.id} className="relative size-20" />
        </div>
      }
      action={
        <>
          <Button variant="ghost" onClick={close}>{C.common.close}</Button>
          <Button variant="primary" onClick={() => { close(); router.push(notice.href); }}>{C.launch.open}</Button>
        </>
      }
    >
      <h2 className="display text-[1.75rem] font-bold leading-[1.1] text-ink">{C.ladder.rung[rung.id]}</h2>
      <p className="mt-2 text-[15px] leading-normal text-sub">{C.ladder.hint[rung.id]}</p>
    </AnnouncementShell>
  );
}

/**
 * The announcement's own dialog: the source's band, a
 * picture, the story, one action.
 * Same portal, scroll lock and focus contract as ui/Modal; the backdrop keeps
 * Modal's exact classes so the lite-fx fallbacks still match.
 */
function AnnouncementShell({ label, onClose, news, mark, hero, action, children }: { label: string; onClose: () => void; news?: boolean; mark: React.ReactNode; hero: React.ReactNode; action: React.ReactNode; children: React.ReactNode }) {
  const C = useActiveCareerCopy();
  const host = useMounted() ? document.body : null;
  const panelRef = useRef<HTMLDivElement>(null);
  usePageScrollLock(host !== null);
  useDialogFocus(panelRef, host !== null, { onEscape: onClose });
  if (!host) return null;
  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={label}>
      <button aria-label={C.common.close} tabIndex={-1} className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div ref={panelRef} tabIndex={-1} style={{ outline: "none" }} className={cx("pop-in relative z-10 flex max-h-[calc(100dvh-2rem)] w-full min-w-0 flex-col overflow-hidden rounded-2xl border border-line-strong bg-panel-strong shadow-2xl", news ? "max-w-xl" : "max-w-md")}>
        <div className={cx("flex shrink-0 items-center justify-between gap-3 py-1.5 pl-5 pr-2", news && "bg-[#1f52e0] py-2.5 text-white sm:pl-7")}>
          {mark}
          <button type="button" aria-label={C.common.close} onClick={onClose} className="flex size-11 items-center justify-center rounded-lg text-current opacity-80 hover:opacity-100">
            <CloseIcon className="size-4" />
          </button>
        </div>
        <div className="min-h-0 overflow-y-auto overscroll-contain">
          {hero}
          <div className={cx("px-5 py-5", news && "sm:px-7")}>{children}</div>
        </div>
        <div className={cx("flex shrink-0 justify-end gap-2 border-t border-line px-5 py-3.5", news && "sm:px-7")}>{action}</div>
      </div>
    </div>,
    host,
  );
}
