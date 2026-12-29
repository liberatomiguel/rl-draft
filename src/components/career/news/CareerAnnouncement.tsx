"use client";

import { useEffect } from "react";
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
import { usePhone } from "@/lib/usePhone";
import { useSettings } from "@/store/settingsStore";
import { selectHeld, useOverlayHolds, useSettled } from "@/store/overlayHoldStore";
import { useProfileStore } from "@/store/profileStore";
import { careerTourId, tourSeen } from "@/lib/tours";
import { cx } from "@/lib/util";
import { dateOfDay } from "../careerUi";
import { formatDateShort } from "../dateText";
import { Button } from "@/components/ui/Button";
import { AnnouncementShell } from "@/components/ui/AnnouncementShell";
import { RungIcon } from "../ladder/LadderParts";
import { resolveNews } from "./newsText";
import { BrandMark, outletOf, OutletTag } from "./newsMarks";
import { artIsOutlet, StoryArt } from "./StoryArt";
import { newsActionOf } from "./newsView";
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
  const isPhone = usePhone();
  // A phone's training report is a row on HQ, not a pop-up this would have to wait for.
  const reports = useSettings(s => s.careerTrainingReports) && !isPhone;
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
    const outlet = outletOf(news, C);
    const orgRefs = "orgRefs" in content ? (content.orgRefs as string[] | undefined) : undefined;
    const pictured = !club && !artIsOutlet(news, save, orgRefs);
    const title = news.titleKey === "clubAnnounce" ? C.clubEra.announce.headline : content.title;
    const date = typeof news.day === "number" ? formatDateShort(C.dates, dateOfDay(news.seasonIndex, news.day, save)) : null;
    return (
      <AnnouncementShell
        label={title}
        closeLabel={C.common.close}
        onClose={close}
        wide
        hero={
          <div className="text-white" style={{ background: outlet.ground }}>
            {pictured ? (
              <div className="relative">
                <StoryArt item={news} save={save} C={C} size="lead" orgRefs={orgRefs} enter className="h-48 w-full sm:h-72" />
                <OutletTag outlet={outlet} large className="absolute left-0 top-0" />
              </div>
            ) : (
              <div className="flex h-24 items-center px-5 sm:h-28 sm:px-8"><BrandMark brand={outlet.brand} name={outlet.name} size="lg" /></div>
            )}
            <div className={cx("relative px-5 pb-6 sm:px-8 sm:pb-8", pictured ? "pt-9 sm:pt-11" : "pt-1")}>
              {/* The flash sits across the picture's lower edge. */}
              <p className={cx("brk-slab display flex w-fit -skew-x-[10deg] items-baseline gap-3 rounded-[3px] bg-orange px-4 py-2 font-bold uppercase leading-none text-paper-ink", pictured ? "absolute left-5 top-0 -translate-y-1/2 text-lg sm:left-8 sm:text-xl" : "mb-5 text-lg")}>
                {C.launch.breaking}
              </p>
              <h2 className="display text-balance text-[1.875rem] font-bold uppercase leading-[1] sm:text-[2.75rem]">{title}</h2>
              {date ? <p className="mt-3 text-[15px] text-white/85">{date}</p> : null}
            </div>
          </div>
        }
        action={<Button variant="primary" onClick={close}>{club ? C.clubEra.announce.cta : C.common.close}</Button>}
      >
        {/* Club era (R312): the first club season's two headlines carry the result and the season's plan. */}
        {news.titleKey === "clubRecap2026" ? (
          <ClubRecapArticle save={save} C={C} />
        ) : news.titleKey === "clubAnnounce" ? (
          <ClubAnnounceArticle save={save} C={C} />
        ) : content.body ? (
          <p className="text-base leading-relaxed text-ink">{content.body}</p>
        ) : null}
      </AnnouncementShell>
    );
  }
  if (!notice.rung) return null;
  const rung = notice.rung;
  return (
    <AnnouncementShell
      closeLabel={C.common.close}
      label={C.ladder.rung[rung.id]}
      onClose={close}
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
      <p className="text-[15px] font-semibold text-orange-bright">{C.launch.unlocked}</p>
      <h2 className="display mt-1 text-[1.75rem] font-bold leading-[1.1] text-ink">{C.ladder.rung[rung.id]}</h2>
      <p className="mt-2 text-[15px] leading-normal text-sub">{C.ladder.hint[rung.id]}</p>
    </AnnouncementShell>
  );
}
