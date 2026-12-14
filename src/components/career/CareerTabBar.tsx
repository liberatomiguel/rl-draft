"use client";

/**
 * Road to Worlds on a phone (<640px): five direct domain pillars in the bottom
 * bar — zero "More" modal popups, zero hidden destinations.
 *
 *   1. HQ      (/career)           — daily hub, decisions, matchday & review
 *   2. Team    (/career/squad)     — Squad · Training · Market (sub-bar at top)
 *   3. Season  (/career/standings) — Standings · Calendar (sub-bar at top)
 *   4. Inbox   (/career/news)      — Mail (unread badge) · News · Transfers · Fans
 *   5. Club    (/career/club)      — Club · Finances · Board · Careers (sub-bar at top)
 *
 * Rendered by CareerTopBar, which owns the "new" dots, the unread count and
 * the contextual sub-bar for multi-screen pillars. Hidden from 640px up where
 * CareerTopBar's horizontal desktop tab strip takes over.
 */

import { AppLink } from "@/components/ui/AppLink";
import { useCareerCopy } from "@/content/careerCopy";
import { cx } from "@/lib/util";
import { NewDot } from "@/components/ui/NewDot";
import { BankIcon, HqIcon, MailIcon, ShieldIcon, TrophyIcon } from "@/components/ui/icons";

export type CareerPillar = "hq" | "team" | "season" | "inbox" | "club";

export function careerPillarOf(pathname: string): CareerPillar {
  if (
    pathname.startsWith("/career/squad") ||
    pathname.startsWith("/career/training") ||
    pathname.startsWith("/career/market")
  ) {
    return "team";
  }
  if (pathname.startsWith("/career/standings") || pathname.startsWith("/career/calendar")) {
    return "season";
  }
  if (pathname.startsWith("/career/news")) {
    return "inbox";
  }
  if (
    pathname.startsWith("/career/club") ||
    pathname.startsWith("/career/finances") ||
    pathname.startsWith("/career/board") ||
    pathname.startsWith("/career/saves")
  ) {
    return "club";
  }
  return "hq";
}

interface PillarDef {
  id: CareerPillar;
  href: string;
  labelKey: "hub" | "team" | "season" | "inboxShort" | "club";
  icon: (p: { className?: string }) => React.ReactNode;
}

const PILLARS: PillarDef[] = [
  { id: "hq", href: "/career", labelKey: "hub", icon: HqIcon },
  { id: "team", href: "/career/squad", labelKey: "team", icon: ShieldIcon },
  { id: "season", href: "/career/standings", labelKey: "season", icon: TrophyIcon },
  { id: "inbox", href: "/career/news", labelKey: "inboxShort", icon: MailIcon },
  { id: "club", href: "/career/club", labelKey: "club", icon: BankIcon },
];

const ITEM =
  "relative flex min-h-14 min-w-0 flex-col items-center justify-center gap-0.5 px-0.5 py-1.5 transition-colors";
const ITEM_ON = "text-orange-bright after:absolute after:inset-x-3 after:top-[-1px] after:h-0.5 after:bg-orange";

export function CareerTabBar({
  pathname,
  hasNew,
  unreadMail,
}: {
  pathname: string;
  /** The top bar's "new" dots, by tab key. */
  hasNew: (key: string) => boolean;
  unreadMail: number;
  /** Kept for caller compatibility; Board lives directly in the Club sub-bar. */
  hasBoard?: boolean;
}) {
  const C = useCareerCopy();
  const activePillar = careerPillarOf(pathname);

  const pillarHasDot = (id: CareerPillar): boolean => {
    if (id === "hq") return hasNew("hub");
    if (id === "team") return hasNew("squad") || hasNew("market");
    if (id === "club") return hasNew("finances");
    return false;
  };

  return (
    <nav
      data-tour="career-nav"
      aria-label={C.meta.title}
      className="career-tab-bar fixed inset-x-0 bottom-0 z-40 border-t border-line bg-raised pb-[env(safe-area-inset-bottom)] sm:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-5">
        {PILLARS.map((pillar) => {
          const Icon = pillar.icon;
          const on = activePillar === pillar.id;
          const showBadge = pillar.id === "inbox" && unreadMail > 0;
          const showDot = !showBadge && pillarHasDot(pillar.id);
          return (
            <AppLink
              key={pillar.id}
              href={pillar.href}
              aria-current={on ? "page" : undefined}
              className={cx(ITEM, on ? ITEM_ON : "text-sub hover:text-ink")}
            >
              <span className="relative">
                <Icon className="h-[22px] w-[22px]" />
                {showBadge ? (
                  <span
                    aria-label={C.mail.unread(unreadMail)}
                    className="display absolute -right-2.5 -top-1 inline-flex h-4 min-w-4 items-center justify-center rounded-sm bg-orange px-1 text-[10px] font-bold leading-none tabular-nums text-paper-ink"
                  >
                    {unreadMail > 9 ? "9+" : unreadMail}
                  </span>
                ) : null}
                {showDot ? <NewDot className="absolute -right-1 -top-0.5" label={C.toolbox.newTag} /> : null}
              </span>
              <span className="display max-w-full truncate text-[11px] font-semibold leading-tight">
                {C.nav[pillar.labelKey]}
              </span>
            </AppLink>
          );
        })}
      </div>
    </nav>
  );
}
