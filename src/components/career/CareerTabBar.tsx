"use client";

/**
 * The career's screens on a phone (under 640px): four in the bottom bar and
 * the rest one tap away under "More". Wider, `CareerRail` shows them all.
 */

import { useState } from "react";
import { AppLink } from "@/components/ui/AppLink";
import { useActiveCareerCopy } from "@/components/career/orgCopy";
import { useCopy } from "@/content/copy";
import { cx } from "@/lib/util";
import { Modal } from "@/components/ui/Modal";
import { NewDot } from "@/components/ui/NewDot";
import { BankIcon, CalendarIcon, ChevronRightIcon, HqIcon, MailIcon, MoreIcon, SaveIcon, ShieldIcon, SwapIcon, TeamIcon, TrendUpIcon, TrophyIcon, WalletIcon } from "@/components/ui/icons";
import { CAREER_SAVES_HREF, PHONE_PAGES, careerPageOf, type CareerPageDef, type CareerPageKey } from "@/components/career/careerSections";

export const PAGE_ICONS: Record<CareerPageKey, (p: { className?: string }) => React.ReactNode> = {
  hub: HqIcon,
  squad: TeamIcon,
  training: TrendUpIcon,
  market: SwapIcon,
  calendar: CalendarIcon,
  standings: TrophyIcon,
  finances: WalletIcon,
  club: ShieldIcon,
  board: BankIcon,
  news: MailIcon,
  saves: SaveIcon,
};

const ITEM = "relative flex min-h-14 min-w-0 flex-col items-center justify-center gap-1 px-0.5 transition-colors";
const ON = "text-ink after:absolute after:inset-x-4 after:top-0 after:h-[3px] after:rounded-b-sm after:bg-club-accent";

export function Count({ n, label, className }: { n: number; label: string; className?: string }) {
  return (
    <span aria-label={label} className={cx("inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-orange px-1 text-[11px] font-bold leading-none tabular-nums text-paper-ink", className)}>
      {n > 9 ? "9+" : n}
    </span>
  );
}

export function CareerTabBar({
  pathname,
  pages,
  hasNew,
  unreadMail,
}: {
  pathname: string;
  pages: readonly CareerPageDef[];
  hasNew: (key: CareerPageKey) => boolean;
  unreadMail: number;
}) {
  const C = useActiveCareerCopy();
  const t = useCopy();
  const [open, setOpen] = useState(false);
  const active = careerPageOf(pathname);
  const main = pages.filter((p) => PHONE_PAGES.includes(p.key));
  const rest: CareerPageDef[] = [...pages.filter((p) => !PHONE_PAGES.includes(p.key)), { key: "saves", href: CAREER_SAVES_HREF }];
  const restOn = rest.some((p) => p.key === active);
  return (
    <>
      <nav
        data-tour="career-nav"
        aria-label={C.meta.title}
        className="career-tab-bar fixed inset-x-0 bottom-0 z-40 bg-surface pb-[env(safe-area-inset-bottom)] sm:hidden"
      >
        <div className="grid grid-cols-5">
          {main.map((p) => {
            const Icon = PAGE_ICONS[p.key];
            const on = active === p.key;
            return (
              <AppLink key={p.key} href={p.href} aria-current={on ? "page" : undefined} className={cx(ITEM, on ? ON : "text-sub")}>
                <span className="relative">
                  <Icon className="h-[22px] w-[22px]" />
                  {!on && hasNew(p.key) ? <NewDot className="absolute -right-1 -top-0.5" label={C.toolbox.newTag} /> : null}
                </span>
                <span className="max-w-full truncate text-[11px] font-semibold leading-none">{C.nav[p.key]}</span>
              </AppLink>
            );
          })}
          <button type="button" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)} className={cx(ITEM, restOn ? ON : "text-sub")}>
            <span className="relative">
              <MoreIcon className="h-[22px] w-[22px]" />
              {unreadMail > 0 ? (
                <Count n={unreadMail} label={C.mail.unread(unreadMail)} className="absolute left-full -top-1 -ml-1" />
              ) : rest.some((p) => hasNew(p.key)) ? (
                <NewDot className="absolute -right-1 -top-0.5" label={C.toolbox.newTag} />
              ) : null}
            </span>
            <span className="max-w-full truncate text-[11px] font-semibold leading-none">{C.nav.more}</span>
          </button>
        </div>
      </nav>
      <Modal open={open} title={C.nav.more} onClose={() => setOpen(false)}>
        <ul className="grid grid-cols-2 gap-2">
          {rest.map((p) => {
            const Icon = PAGE_ICONS[p.key];
            const on = active === p.key;
            return (
              <li key={p.key}>
                <AppLink
                  href={p.href}
                  onClick={() => setOpen(false)}
                  aria-current={on ? "page" : undefined}
                  className={cx("flex min-h-16 items-center gap-3 rounded-lg px-3 text-[15px] font-semibold text-ink", on ? "bg-picked" : "bg-white/[0.05]")}
                >
                  <Icon className={cx("size-6 shrink-0", on ? "text-ink" : "text-blue-bright")} />
                  <span className="min-w-0 flex-1 leading-tight">{p.key === "news" ? C.nav.inboxShort : C.nav[p.key]}</span>
                  {p.key === "news" && unreadMail > 0 ? <Count n={unreadMail} label={C.mail.unread(unreadMail)} /> : hasNew(p.key) ? <NewDot label={C.toolbox.newTag} /> : null}
                </AppLink>
              </li>
            );
          })}
        </ul>
        {/* The site's bar is off on a phone: its settings and the way out are here. */}
        <div className="mt-4 grid grid-cols-2 gap-2 border-t border-line pt-3 text-sm font-semibold text-sub">
          <AppLink href="/settings" onClick={() => setOpen(false)} className="flex min-h-11 items-center px-3">{t.NAV.settings}</AppLink>
          <AppLink href="/" onClick={() => setOpen(false)} className="flex min-h-11 items-center gap-1.5 px-3">
            <ChevronRightIcon className="size-4 shrink-0 rotate-180" />
            {C.nav.exit}
          </AppLink>
        </div>
      </Modal>
    </>
  );
}
