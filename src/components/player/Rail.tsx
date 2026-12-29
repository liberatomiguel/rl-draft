"use client";

/** Player Career: the frame. From 640px the career's rail, with every page by name in its group; on a phone a strip on top, four pages in the bar and the rest under "More". The pages arrive with the chapters. */

import { useState } from "react";
import { useCopy } from "@/content/copy";
import type { PlayerCopy } from "@/content/playerCopy";
import { dateOfWeek, seasonLabel } from "@/engine/player/calendar";
import { freshInGarage } from "@/engine/player/garage";
import type { PlayerSave } from "@/engine/player/types";
import { unreadMail } from "@/engine/player/mail";
import { unreadNews } from "@/engine/player/wire";
import { Count } from "@/components/career/CareerTabBar";
import { AppLink } from "@/components/ui/AppLink";
import { Modal } from "@/components/ui/Modal";
import { NewDot } from "@/components/ui/NewDot";
import { CalendarIcon, CarIcon, ChevronRightIcon, CoachIcon, CrownIcon, HomeNavIcon, LockIcon, MailIcon, MonitorIcon, MoreIcon, NewsIcon, ProfileIcon, SaveIcon, ShieldIcon, SwordsIcon, TargetIcon, TeamIcon, TrophyIcon, WalletIcon } from "@/components/ui/icons";
import { formatMoney } from "@/lib/format";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { LiveLine } from "./home/LiveDock";
import { GROUPS, lockedPages, pagesOf, phonePages, type PageDef, type PageKey } from "./pages";
import { Meter, colorOf, energyTone, formTone, go, ovrText } from "./shared";

const ICON: Record<PageKey, (p: { className?: string }) => React.ReactNode> = {
  home: HomeNavIcon,
  mail: MailIcon,
  news: NewsIcon,
  profile: ProfileIcon,
  training: TargetIcon,
  career: CrownIcon,
  ranked: SwordsIcon,
  calendar: CalendarIcon,
  rlcs: TrophyIcon,
  team: TeamIcon,
  clubs: ShieldIcon,
  house: MonitorIcon,
  people: CoachIcon,
  money: WalletIcon,
  garage: CarIcon,
};

function dateText(C: PlayerCopy, s: PlayerSave): string {
  return dateOfWeek(s.clock.s, s.clock.w, Math.min(6, s.clock.step * 2)).toLocaleDateString(C.NUM.locale, { day: "numeric", month: "short", timeZone: "UTC" });
}

/** His overall on his colour. */
function Slab({ s, className }: { s: PlayerSave; className?: string }) {
  const c = colorOf(s);
  return (
    <span className={cx("display grid shrink-0 place-items-center rounded-lg font-bold tabular-nums leading-none", className)} style={{ background: c.field, color: c.ink }}>
      {ovrText(s.me.attrs)}
    </span>
  );
}

const open = (p: PageDef) => go(p.area, p.views[0]);

/** What waits on a page: an answer (a dot), or stories he has not read (a count). */
function marks(C: PlayerCopy, s: PlayerSave, at: PageKey) {
  const unread = at === "news" ? 0 : unreadNews(s);
  const mail = at === "mail" ? 0 : unreadMail(s);
  const count = (k: PageKey) => (k === "news" && unread ? { n: unread, label: C.NAV.unread(unread) } : k === "mail" && mail ? { n: mail, label: C.MAIL.unread(mail) } : null);
  const asks = (k: PageKey): string | null => (k === at ? null : k === "clubs" && s.offers.length ? C.TEAM.offers : k === "money" && s.deals.offers.length ? C.LIFE.sponsors : k === "garage" && freshInGarage(s).length ? C.GARAGE.fresh : null);
  return { unread, mail, count, asks };
}

/** How he is today, one line each. The icons-only rail and a phone have it on the home. */
function State({ C, s, className }: { C: PlayerCopy; s: PlayerSave; className?: string }) {
  return (
    <div className={className}>
      <Meter line label={C.UI.energy} value={s.me.energy} tone={energyTone(s.me.energy)} />
      <Meter line label={C.UI.mood} value={s.me.mood} tone={s.me.mood < 40 ? "orange" : "blue"} />
      <Meter line label={C.UI.form} value={(s.me.form + 10) * 5} right={C.UI.formWord[formTone(s.me.form)]} tone={s.me.form < -3 ? "orange" : "blue"} />
    </div>
  );
}

/** A page that a later chapter opens: its name, a lock, and which one. */
function Shut({ C, p, phone, className }: { C: PlayerCopy; p: PageDef; phone?: boolean; className: string }) {
  const Icon = ICON[p.key];
  const when = C.LIFE.chapter(p.from);
  return (
    <p title={`${C.NAV.page[p.key]}, ${when}`} className={cx("flex w-full items-center rounded-lg text-[15px] text-faint", className)}>
      <Icon className={cx("shrink-0 opacity-60", phone ? "size-6" : "size-5")} />
      <span className={cx("min-w-0 flex-1 leading-tight", phone ? undefined : "truncate max-lg:sr-only")}>
        {C.NAV.page[p.key]}
        {phone ? <span className="mt-0.5 block text-[13px]">{when}</span> : null}
      </span>
      {phone ? <LockIcon className="size-4 shrink-0" /> : <span className="flex shrink-0 items-center gap-1 text-xs max-lg:sr-only"><LockIcon className="size-3.5" />{when}</span>}
    </p>
  );
}

export function Rail({ C, s, at }: { C: PlayerCopy; s: PlayerSave; at: PageKey }) {
  const [more, setMore] = useState(false);
  const t = useCopy();
  const pages = pagesOf(s);
  const { unread, mail, count, asks } = marks(C, s, at);
  const date = dateText(C, s);
  const money = formatMoney(s.me.money, { compact: true });
  const phone = phonePages(s).map((k) => pages.find((p) => p.key === k)!);
  // On a phone the inbox is on the strip on top, always in sight.
  const rest = pages.filter((p) => !phone.includes(p) && p.key !== "mail");
  const item = "relative flex min-h-14 min-w-0 flex-col items-center justify-center gap-1 px-0.5 transition-colors";
  const lit = "text-ink after:absolute after:inset-x-4 after:top-0 after:h-[3px] after:rounded-b-sm after:bg-ink";
  return (
    <>
      <div className="career-bar border-b border-line bg-raised sm:hidden">
        <div className="flex h-12 items-center gap-1 px-3">
          {/* The page's name, so no page spends a row on it; his own on the home. */}
          <button type="button" aria-label={s.me.name} onClick={() => go("player")} className={cx("flex min-h-11 items-center gap-2.5 text-left", at === "home" && "min-w-0 flex-1")}>
            <Slab s={s} className="size-8 text-base" />
            {at === "home" ? <span className="display min-w-0 truncate text-base font-bold text-ink">{s.me.name}</span> : null}
          </button>
          {at === "home" ? null : <h1 className="display min-w-0 flex-1 truncate pl-1.5 text-[17px] font-bold uppercase leading-none tracking-[0.03em] text-ink max-[374px]:text-[15px] max-[374px]:tracking-normal">{C.NAV.page[at]}</h1>}
          <button type="button" aria-label={mail ? C.MAIL.unread(mail) : C.MAIL.title} aria-current={at === "mail" ? "page" : undefined} onClick={() => go("home", "mail")} className="relative grid size-11 place-items-center text-ink">
            <MailIcon className="size-[22px]" />
            {mail ? <Count n={mail} label={C.MAIL.unread(mail)} className="absolute right-0 top-0.5" /> : null}
          </button>
          <button type="button" onClick={() => go("compete", "calendar")} className="min-h-11 px-2 text-[15px] font-semibold tabular-nums text-ink max-[374px]:px-1 max-[374px]:text-[13px]">
            {date}
          </button>
          {pages.some((p) => p.key === "money") ? (
            <button type="button" onClick={() => go("life", "business")} className="min-h-11 px-2 text-[15px] font-semibold tabular-nums text-ink max-[374px]:px-1 max-[374px]:text-[13px]">
              {money}
            </button>
          ) : (
            <span className="px-2 text-[15px] font-semibold tabular-nums text-ink max-[374px]:px-1 max-[374px]:text-[13px]">{money}</span>
          )}
        </div>
      </div>

      <aside className="career-rail panel z-20 mt-6 hidden overflow-hidden sm:block">
        <button type="button" title={s.me.name} onClick={() => go("player")} className="flex min-h-14 w-full items-center gap-3 border-b border-line p-2.5 text-left transition-colors hover:bg-white/[0.04] max-lg:justify-center max-lg:px-1">
          <Slab s={s} className="size-10 text-xl" />
          <span className="display min-w-0 truncate text-lg font-bold leading-tight text-ink max-lg:sr-only">{s.me.name}</span>
        </button>
        <div className="grid grid-cols-2 border-b border-line max-lg:hidden">
          <button type="button" title={seasonLabel(s.clock.s)} onClick={() => go("compete", "calendar")} className="px-3 py-2 text-left text-sm font-semibold tabular-nums text-ink transition-colors hover:bg-white/[0.04]">
            {date}
          </button>
          {pages.some((p) => p.key === "money") ? (
            <button type="button" title={C.UI.money} onClick={() => go("life", "business")} className="border-l border-line px-3 py-2 text-right text-sm font-semibold tabular-nums text-ink transition-colors hover:bg-white/[0.04]">
              {money}
            </button>
          ) : (
            <span title={C.UI.money} className="border-l border-line px-3 py-2 text-right text-sm font-semibold tabular-nums text-ink">
              {money}
            </span>
          )}
        </div>
        <State C={C} s={s} className="space-y-1 border-b border-line px-3 py-2.5 max-lg:hidden" />
        {at === "home" ? null : <LiveLine C={C} s={s} className="border-b border-line px-3 py-2 max-lg:hidden" />}
        <nav aria-label={C.META.title} className="px-2 py-1.5">
          {([undefined, ...GROUPS] as const).map((g) => {
            const list = pages.filter((p) => p.group === g);
            const shut = lockedPages(s).filter((p) => p.group === g);
            if (!list.length && !shut.length) return null;
            return (
              <div key={g ?? "top"} className={g ? "mt-1.5 border-t border-line pt-1.5 lg:mt-2 lg:border-0 lg:pt-0" : undefined}>
                {g ? <p className="px-2.5 pb-0.5 text-xs text-faint max-lg:hidden [@media(max-height:820px)]:hidden">{C.NAV.group[g]}</p> : null}
                {list.map((p) => {
                  const on = at === p.key;
                  const Icon = ICON[p.key];
                  const wait = asks(p.key);
                  return (
                    <button
                      key={p.key}
                      type="button"
                      title={C.NAV.page[p.key]}
                      aria-current={on ? "page" : undefined}
                      onClick={() => open(p)}
                      className={cx("relative flex min-h-9 w-full items-center gap-3 rounded-lg px-2.5 text-left text-[15px] font-semibold transition-colors max-lg:justify-center max-lg:px-0 [@media(max-height:960px)]:min-h-8", on ? "bg-picked text-ink" : "text-sub hover:bg-white/[0.04] hover:text-ink")}
                    >
                      <Icon className={cx("size-5 shrink-0", on ? "text-ink" : "text-faint")} />
                      <span className="min-w-0 flex-1 truncate max-lg:sr-only">{C.NAV.page[p.key]}</span>
                      {count(p.key) ? <Count {...count(p.key)!} className="max-lg:absolute max-lg:right-1 max-lg:top-1" /> : wait ? <NewDot className="max-lg:absolute max-lg:right-2 max-lg:top-1.5" label={wait} /> : null}
                    </button>
                  );
                })}
                {shut.map((p) => (
                  <Shut key={p.key} C={C} p={p} className="min-h-9 gap-3 px-2.5 max-lg:justify-center max-lg:px-0 [@media(max-height:960px)]:min-h-8" />
                ))}
              </div>
            );
          })}
        </nav>
        <button type="button" title={C.NAV.saves} onClick={() => playerActions.select(null)} className="flex min-h-10 w-full items-center gap-3 border-t border-line px-[1.125rem] text-sm text-sub transition-colors hover:text-ink max-lg:justify-center max-lg:px-0">
          <SaveIcon className="size-5 shrink-0" />
          <span className="max-lg:sr-only">{C.NAV.saves}</span>
        </button>
      </aside>

      <nav aria-label={C.META.title} className="career-tab-bar fixed inset-x-0 bottom-0 z-40 bg-surface pb-[env(safe-area-inset-bottom)] sm:hidden">
        <div className="grid grid-cols-5">
          {phone.map((p) => {
            const Icon = ICON[p.key];
            const on = at === p.key;
            return (
              <button key={p.key} type="button" aria-current={on ? "page" : undefined} onClick={() => open(p)} className={cx(item, on ? lit : "text-sub")}>
                <Icon className="size-[22px]" />
                <span className="max-w-full truncate text-[11px] font-semibold leading-none">{C.NAV.page[p.key]}</span>
              </button>
            );
          })}
          <button type="button" aria-haspopup="dialog" aria-expanded={more} onClick={() => setMore(true)} className={cx(item, rest.some((p) => p.key === at) ? lit : "text-sub")}>
            <span className="relative">
              <MoreIcon className="size-[22px]" />
              {rest.some((p) => asks(p.key)) ? <NewDot className="absolute -right-1 -top-0.5" label={rest.map((p) => asks(p.key)).find(Boolean) ?? undefined} /> : unread > 0 ? <Count n={unread} label={C.NAV.unread(unread)} className="absolute -top-1 left-full -ml-1" /> : null}
            </span>
            <span className="max-w-full truncate text-[11px] font-semibold leading-none">{C.NAV.more}</span>
          </button>
        </div>
      </nav>
      <Modal open={more} title={C.NAV.more} onClose={() => setMore(false)}>
        <ul className="grid grid-cols-2 gap-2">
          {rest.map((p) => {
            const Icon = ICON[p.key];
            const wait = asks(p.key);
            return (
              <li key={p.key}>
                <button type="button" aria-current={at === p.key ? "page" : undefined} onClick={() => (setMore(false), open(p))} className={cx("flex min-h-14 w-full items-center gap-3 rounded-lg px-3 text-left text-[15px] font-semibold text-ink", at === p.key ? "bg-picked" : "bg-white/[0.05]")}>
                  <Icon className={cx("size-6 shrink-0", at === p.key ? "text-ink" : "text-blue-bright")} />
                  <span className="min-w-0 flex-1 leading-tight">{C.NAV.page[p.key]}</span>
                  {count(p.key) ? <Count {...count(p.key)!} /> : wait ? <NewDot label={wait} /> : null}
                </button>
              </li>
            );
          })}
          {lockedPages(s).map((p) => (
            <li key={p.key}>
              <Shut C={C} p={p} phone className="min-h-14 gap-3 bg-white/[0.02] px-3" />
            </li>
          ))}
          <li>
            <button type="button" onClick={() => playerActions.select(null)} className="flex min-h-14 w-full items-center gap-3 rounded-lg bg-white/[0.05] px-3 text-left text-[15px] font-semibold text-ink">
              <SaveIcon className="size-6 shrink-0 text-blue-bright" />
              {C.NAV.saves}
            </button>
          </li>
        </ul>
        {/* The site's bar is off on a phone: its settings and the way out are here. */}
        <div className="mt-4 grid grid-cols-2 gap-2 border-t border-line pt-3 text-sm font-semibold text-sub">
          <AppLink href="/settings" className="flex min-h-11 items-center px-3">
            {t.NAV.settings}
          </AppLink>
          <AppLink href="/" className="flex min-h-11 items-center gap-1.5 px-3">
            <ChevronRightIcon className="size-4 shrink-0 rotate-180" />
            {t.NAV_UI.backToMenu}
          </AppLink>
        </div>
      </Modal>
    </>
  );
}
