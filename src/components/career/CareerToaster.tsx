"use client";

/**
 * Road to Worlds v0.3 — the career popup layer (AchievementToaster pattern).
 *
 * Mounted once in the /career layout, portaled to <body>. The store mirrors
 * every fresh mail item + high-priority news line into a session toast queue
 * after each action — bids landing mid-window, contract warnings, scrim
 * results, unlocks, the window report — so the world talks to you while the
 * autoplay runs. A letter leads to the screen that deals with it (or opens), a
 * story opens as an article; everything auto-dismisses. A phone gets one line
 * over the bottom bar, and none for a question HQ already has on screen.
 */

import { useEffect } from "react";
import { createPortal } from "react-dom";
import { usePathname, useRouter } from "next/navigation";
import { useActiveCareerCopy } from "@/components/career/orgCopy";
import { cx } from "@/lib/util";
import { PHONE_QUERY } from "@/lib/usePhone";
import { useMounted } from "@/store/useMounted";
import { pendingDecisionsOf } from "@/store/careerDecisions";
import { selectActiveSave, useCareerStore, type CareerToast } from "@/store/careerStore";
import { openDesk } from "./news/deskLink";
import { openLabelOf } from "./news/MailDesk";
import { MailAvatar } from "./news/MailParts";
import { MAIL_CATEGORY_STYLE, mailCategoryOf } from "./news/mailCategory";
import { BrandMark, deskOutlet, outletOf } from "./news/newsMarks";
import { resolveMail, resolveNews, resolveToastTitle, type ResolvedMail } from "./news/newsText";
import { storyClubsOf } from "./news/newsView";
import { StoryArt } from "./news/StoryArt";
import { useCareerSave } from "./careerUi";
import { withMoneyParams } from "./hub/hubShared";
import { useSettings } from "@/store/settingsStore";
import { ChevronRightIcon, CloseIcon, MailIcon, TrophyIcon } from "@/components/ui/icons";

const TOAST_MS = 5200;

export function CareerToaster() {
  const mounted = useMounted();
  const C = useActiveCareerCopy();
  const dismiss = useCareerStore(s => s.dismissToast);
  const toasts = useCareerStore((s) => s.toasts);
  // v2.3.13: on a phone a flash that is still up when the player opens the event sits on the matchup and
  // its Play button. The flash goes; the letter and the story stay in the inbox. An achievement stays.
  const pathname = usePathname();
  const inEvent = pathname.startsWith("/career/event");
  const inHq = pathname === "/career";
  useEffect(() => {
    if (!inEvent || !window.matchMedia(PHONE_QUERY).matches) return;
    const { toasts: up, dismissToast } = useCareerStore.getState();
    for (const t of up) if (t.source !== "achievement") dismissToast(t.id);
  }, [inEvent]);
  // On HQ the decision's own card is on screen: no flash covers its answers, whatever it is about.
  const asking = useCareerStore((s) => { const save = selectActiveSave(s); return Boolean(save && pendingDecisionsOf(save).length > 0); });
  useEffect(() => {
    if (!inHq || !window.matchMedia(PHONE_QUERY).matches) return;
    for (const t of toasts) if (t.source !== "achievement" && (asking || t.linkTo?.includes("#decision="))) dismiss(t.id);
  }, [inHq, asking, toasts, dismiss]);
  if (!mounted || toasts.length === 0) return null;
  return createPortal(
    <div
      data-low={inEvent ? undefined : ""}
      className="toast-stack max-sm:!w-[calc(100vw-1rem)] pointer-events-none fixed top-[calc(4rem+env(safe-area-inset-top))] right-2 z-[80] flex max-h-[30dvh] w-[min(22rem,calc(100vw-1.5rem))] flex-col gap-2 overflow-y-auto p-1 sm:top-16 sm:max-h-[calc(100dvh-9rem)]"
      aria-live="polite"
    >
      {toasts.slice(0, 3).map((toast) => (
        <div key={toast.id} className="relative hidden shrink-0 first:block sm:block">
          <Toast toast={toast} />
          <button
            type="button"
            onClick={() => dismiss(toast.id)}
            aria-label={C.common.close}
            className={cx("pointer-events-auto absolute right-1 top-1 flex size-11 items-center justify-center rounded-lg transition-colors hover:text-ink", toast.source === "news" ? "text-white/85" : "text-faint")}
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>
      ))}
    </div>,
    document.body,
  );
}

function Toast({ toast }: { toast: CareerToast }) {
  const C = useActiveCareerCopy();
  const router = useRouter();
  const dismiss = useCareerStore((s) => s.dismissToast);

  useEffect(() => {
    const timer = setTimeout(() => dismiss(toast.id), TOAST_MS);
    return () => clearTimeout(timer);
  }, [toast.id, dismiss]);

  const save = useCareerSave();
  const lang = useSettings((s) => s.lang);
  const mail = toast.source === "mail" ? save?.mail.find((m) => m.id === toast.id) : undefined;
  const news = toast.source === "news" ? save?.news.find((n) => n.id === toast.id) : undefined;
  const content = news ? resolveNews(withMoneyParams(news), C, lang) : mail ? resolveMail(withMoneyParams(mail), C) : null;
  const title = content?.title ?? resolveToastTitle(toast, C, lang);
  const go = (to: string) => {
    dismiss(toast.id);
    router.push(`/career${to.replace(/^\/career/, "")}`);
  };

  if (toast.source === "news") {
    // A story: the partner's band, the headline beside its picture, the way to read it.
    const outlet = news ? outletOf(news, C) : deskOutlet(C);
    const orgRefs = content && "orgRefs" in content ? (content.orgRefs as string[] | undefined) : undefined;
    return (
      <button
        type="button"
        data-career-notice="news"
        onClick={() => { dismiss(toast.id); openDesk((href) => router.push(href), news ? news.id : "news"); }}
        className={cx(CARD, "overflow-hidden")}
      >
        <span className="flex min-h-12 items-center gap-3 py-2 pl-4 pr-12 text-white max-sm:hidden" style={{ background: outlet.ground }}>
          <BrandMark brand={outlet.brand} name={outlet.name} />
          <span className="display min-w-0 truncate text-sm font-semibold uppercase">{news ? C.news.feed.subject[news.type] : C.hub.news}</span>
        </span>
        {news && save && storyClubsOf(news, save, orgRefs).refs.length > 0 ? <StoryArt item={news} save={save} C={C} size="card" orgRefs={orgRefs} className="h-24 w-full max-sm:hidden" /> : null}
        <span className="flex min-h-14 items-center gap-3 py-2 pl-3 pr-12 sm:hidden">
          <span className="flex h-9 shrink-0 items-center rounded px-2 text-white" style={{ background: outlet.ground }}><BrandMark brand={outlet.brand} name={outlet.name} /></span>
          <span className="line-clamp-2 text-sm font-semibold leading-snug text-ink">{title}</span>
        </span>
        <span className="block px-4 pb-3.5 pt-3 max-sm:hidden">
          <span className="display line-clamp-3 text-lg font-bold leading-[1.15] text-ink">{title}</span>
          <Go>{C.news.feed.read}</Go>
        </span>
      </button>
    );
  }

  if (toast.source === "achievement") {
    return (
      <button type="button" data-career-notice="achievement" onClick={() => go(toast.linkTo ?? "/career/club")} className={cx(CARD, "flex overflow-hidden")}>
        <span className={cx(SLAB, "bg-amber-300 text-paper-ink")}><TrophyIcon className="size-8 max-sm:size-6" /></span>
        <span className="min-w-0 flex-1 self-center py-4 pl-2 pr-12 max-sm:py-2">
          <span className="block text-[13px] text-amber-300">{C.achievements.unlocked}</span>
          <span className="display mt-0.5 line-clamp-2 text-lg font-bold leading-[1.15] text-ink max-sm:text-base">{title}</span>
        </span>
      </button>
    );
  }

  // A letter: who sent it, what it is about, how it starts, and where it is dealt with.
  const link = toast.linkTo && toast.linkTo.replace(/^\/career/, "") !== "/news" ? toast.linkTo : null;
  const href = link ? `/career${link.replace(/^\/career/, "")}` : null;
  const letter = content && "message" in content ? (content as ResolvedMail) : null;
  return (
    <button
      type="button"
      data-career-notice="mail"
      onClick={() => { if (link) go(link); else { dismiss(toast.id); openDesk((to) => router.push(to), mail?.id ?? ""); } }}
      className={cx(CARD, "flex items-start gap-3 py-3.5 pl-3.5 pr-12 max-sm:min-h-14 max-sm:items-center max-sm:py-2 max-sm:pl-3")}
    >
      {mail ? <MailAvatar item={mail} size="lg" className="max-sm:!size-7" /> : <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-white/10 text-ink"><MailIcon className="size-6" /></span>}
      <span className="min-w-0 flex-1">
        <span className={cx("block truncate text-[13px] font-semibold max-sm:hidden", mail ? MAIL_CATEGORY_STYLE[mailCategoryOf(mail)].tone : "text-sub")}>{letter?.from ?? C.mail.title}</span>
        <span className="mt-0.5 line-clamp-2 text-base font-semibold leading-snug text-ink max-sm:mt-0 max-sm:text-sm max-sm:leading-snug">{title}</span>
        {letter && letter.message !== title ? <span className="mt-1 line-clamp-2 text-[13px] leading-snug text-sub max-sm:hidden">{letter.message}</span> : null}
        <Go>{href?.includes("#decision=") ? C.mail.replyNow : href ? openLabelOf(C, href) : C.mail.read}</Go>
      </span>
    </button>
  );
}

/** An achievement's gold, cut at the game's angle. */
const SLAB = "flex w-[4.75rem] shrink-0 items-center justify-center self-stretch pr-2 [clip-path:polygon(0_0,100%_0,calc(100%-14px)_100%,0_100%)]";

const CARD = "pop-in pointer-events-auto w-full shrink-0 rounded-xl border border-line-strong bg-surface-strong text-left shadow-xl transition-colors hover:border-blue-bright/60";

/** What pressing the notice does. */
function Go({ children }: { children: React.ReactNode }) {
  return (
    <span className="mt-2 flex items-center gap-1 text-[13px] font-semibold text-blue-bright max-sm:hidden">
      {children}
      <ChevronRightIcon className="size-3.5" />
    </span>
  );
}
