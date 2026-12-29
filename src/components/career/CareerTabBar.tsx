"use client";

/**
 * The career's screens on a phone (under 640px): four in the bottom bar and
 * the rest one tap away under "More". Wider, `CareerRail` shows them all.
 */

import { useState } from "react";
import { AppLink } from "@/components/ui/AppLink";
import { MoreFoot, MoreGroup, MoreSheet, MoreTile } from "@/components/ui/MoreSheet";
import { useActiveCareerCopy } from "@/components/career/orgCopy";
import { useCopy } from "@/content/copy";
import { cx } from "@/lib/util";
import { NewDot } from "@/components/ui/NewDot";
import { ArrowLeftIcon, BankIcon, CalendarIcon, DumbbellIcon, GearIcon, HqIcon, MailIcon, MoreIcon, SaveIcon, ShieldIcon, SwapIcon, TeamIcon, TrophyIcon, WalletIcon } from "@/components/ui/icons";
import { CAREER_SAVES_HREF, PHONE_PAGES, careerPageOf, type CareerPageDef, type CareerPageKey } from "@/components/career/careerSections";

export const PAGE_ICONS: Record<CareerPageKey, (p: { className?: string }) => React.ReactNode> = {
  hub: HqIcon,
  squad: TeamIcon,
  training: DumbbellIcon,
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
}: {
  pathname: string;
  pages: readonly CareerPageDef[];
  hasNew: (key: CareerPageKey) => boolean;
}) {
  const C = useActiveCareerCopy();
  const t = useCopy();
  const [open, setOpen] = useState(false);
  const active = careerPageOf(pathname);
  const main = pages.filter((p) => PHONE_PAGES.includes(p.key));
  // The inbox is the envelope in the bar on top, always in sight.
  const rest = pages.filter((p) => !PHONE_PAGES.includes(p.key) && p.key !== "news");
  const restOn = active === "saves" || rest.some((p) => p.key === active);
  return (
    <>
      <nav
        data-tour="career-nav"
        aria-label={C.meta.title}
        className="career-tab-bar fixed inset-x-0 bottom-0 z-40 bg-surface pb-[env(safe-area-inset-bottom)] sm:hidden"
      >
        <div className="grid grid-cols-5 max-[374px]:grid-cols-[0.85fr_1fr_1.2fr_1fr_0.95fr]">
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
              {rest.some((p) => p.key !== active && hasNew(p.key)) ? <NewDot className="absolute -right-1 -top-0.5" label={C.toolbox.newTag} /> : null}
            </span>
            <span className="max-w-full truncate text-[11px] font-semibold leading-none">{C.nav.more}</span>
          </button>
        </div>
      </nav>
      <MoreSheet
        open={open}
        title={C.nav.more}
        onClose={() => setOpen(false)}
        foot={
          // The site's bar is off on a phone: its settings and the way out are here.
          <>
            <MoreFoot icon={SaveIcon} label={C.nav.saves} href={CAREER_SAVES_HREF} onClick={() => setOpen(false)} />
            <MoreFoot icon={GearIcon} label={t.NAV.settings} href="/settings" onClick={() => setOpen(false)} />
            <MoreFoot icon={ArrowLeftIcon} label={C.nav.exit} href="/" onClick={() => setOpen(false)} />
          </>
        }
      >
        <MoreGroup>
          {rest.map((p) => (
            <MoreTile key={p.key} icon={PAGE_ICONS[p.key]} label={C.nav[p.key]} href={p.href} on={active === p.key} mark={active !== p.key && hasNew(p.key) ? <NewDot label={C.toolbox.newTag} /> : null} onClick={() => setOpen(false)} />
          ))}
        </MoreGroup>
      </MoreSheet>
    </>
  );
}
