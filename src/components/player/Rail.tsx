"use client";

/** Player Career: the frame. The career's rail beside the page, a strip and a bottom bar on a phone. The areas arrive with the chapters. */

import type { PlayerCopy } from "@/content/playerCopy";
import { ageAt, dateOfWeek, seasonLabel } from "@/engine/player/calendar";
import { freshInGarage } from "@/engine/player/garage";
import type { PlayerSave } from "@/engine/player/types";
import { NewDot } from "@/components/ui/NewDot";
import { HomeNavIcon, SaveIcon, ShieldIcon, TargetIcon, TrophyIcon, WalletIcon } from "@/components/ui/icons";
import { formatMoney } from "@/lib/format";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { Meter, colorOf, energyTone, formTone, go, ovrText, type Area } from "./shared";

const ICON: Record<Area, (p: { className?: string }) => React.ReactNode> = { home: HomeNavIcon, player: TargetIcon, compete: TrophyIcon, team: ShieldIcon, life: WalletIcon };

/** Nothing opens before it has something in it (GDD: the menus grow with the career). */
export const areasOf = (s: PlayerSave): Area[] => (s.path.ch >= 2 ? ["home", "player", "compete", "team", "life"] : ["home", "player", "compete"]);

export function dateText(C: PlayerCopy, s: PlayerSave): string {
  return dateOfWeek(s.clock.s, s.clock.w, Math.min(6, s.clock.step * 2)).toLocaleDateString(C.NUM.locale, { day: "numeric", month: "short", timeZone: "UTC" });
}

/** His overall on his colour. */
export function Slab({ s, className }: { s: PlayerSave; className?: string }) {
  const c = colorOf(s);
  return (
    <span className={cx("display grid shrink-0 place-items-center rounded-lg font-bold tabular-nums leading-none", className)} style={{ background: c.field, color: c.ink }}>
      {ovrText(s.me.attrs)}
    </span>
  );
}

export function Rail({ C, s, area }: { C: PlayerCopy; s: PlayerSave; area: Area }) {
  const areas = areasOf(s);
  const mark = (a: Area) => (a === "team" && s.offers.length > 0) || (a === "life" && (s.deals.offers.length > 0 || freshInGarage(s).length > 0));
  const markText = (a: Area) => (a === "team" ? C.TEAM.offers : s.deals.offers.length ? C.LIFE.sponsors : C.GARAGE.fresh);
  const date = dateText(C, s);
  const money = formatMoney(s.me.money, { compact: true });
  return (
    <>
      <div className="career-bar border-b border-line bg-raised sm:hidden">
        <div className="flex h-12 items-center gap-2.5 px-3">
          <Slab s={s} className="size-8 text-base" />
          <span className="display min-w-0 flex-1 truncate text-base font-bold text-ink">{s.me.name}</span>
          <span className="text-[15px] font-semibold tabular-nums text-ink">{date}</span>
          <span className="text-[15px] font-semibold tabular-nums text-ink">{money}</span>
          <button type="button" onClick={() => playerActions.select(null)} aria-label={C.NAV.saves} className="-mr-2 grid size-11 shrink-0 place-items-center text-sub">
            <SaveIcon className="size-5" />
          </button>
        </div>
      </div>

      <aside className="career-rail panel z-20 mt-6 hidden overflow-hidden sm:block">
        <div className="flex min-h-16 items-center gap-3 border-b border-line p-3 max-lg:justify-center max-lg:px-1" title={s.me.name}>
          <Slab s={s} className="size-11 text-xl" />
          <div className="min-w-0 max-lg:hidden">
            <div className="display truncate text-lg font-bold leading-tight text-ink">{s.me.name}</div>
            <div className="truncate text-[13px] text-sub">{C.UI.age(ageAt(s.clock.s))}</div>
          </div>
        </div>
        <div className="grid grid-cols-2 border-b border-line max-lg:hidden">
          <span className="px-3 py-2.5 text-sm font-semibold tabular-nums text-ink" title={seasonLabel(s.clock.s)}>
            {date}
          </span>
          <span className="border-l border-line px-3 py-2.5 text-right text-sm font-semibold tabular-nums text-ink" title={C.UI.money}>
            {money}
          </span>
        </div>
        <div className="space-y-2.5 border-b border-line px-3 py-3 max-lg:hidden">
          <Meter label={C.UI.energy} value={s.me.energy} tone={energyTone(s.me.energy)} />
          <Meter label={C.UI.mood} value={s.me.mood} tone={s.me.mood < 40 ? "orange" : "blue"} />
          <Meter label={C.UI.form} value={(s.me.form + 10) * 5} right={C.UI.formWord[formTone(s.me.form)]} tone={s.me.form < -3 ? "orange" : "blue"} />
        </div>
        <nav aria-label={C.META.title} className="p-2">
          {areas.map((a) => {
            const on = area === a;
            const Icon = ICON[a];
            return (
              <button
                key={a}
                type="button"
                title={C.NAV[a]}
                aria-current={on ? "page" : undefined}
                onClick={() => go(a)}
                className={cx("relative flex min-h-10 w-full items-center gap-3 rounded-lg px-2.5 text-left text-[15px] font-semibold transition-colors max-lg:justify-center max-lg:px-0", on ? "bg-picked text-ink" : "text-sub hover:bg-white/[0.04] hover:text-ink")}
              >
                <Icon className={cx("size-5 shrink-0", on ? "text-club" : "text-faint")} />
                <span className="min-w-0 flex-1 truncate max-lg:sr-only">{C.NAV[a]}</span>
                {mark(a) ? <NewDot className="max-lg:absolute max-lg:right-2 max-lg:top-1.5" label={markText(a)} /> : null}
              </button>
            );
          })}
        </nav>
        <button type="button" title={C.NAV.saves} onClick={() => playerActions.select(null)} className="flex min-h-11 w-full items-center gap-3 border-t border-line px-[1.125rem] text-sm text-sub transition-colors hover:text-ink max-lg:justify-center max-lg:px-0">
          <SaveIcon className="size-5 shrink-0" />
          <span className="max-lg:sr-only">{C.NAV.saves}</span>
        </button>
      </aside>

      <nav aria-label={C.META.title} className="career-tab-bar fixed inset-x-0 bottom-0 z-40 bg-surface pb-[env(safe-area-inset-bottom)] sm:hidden">
        <div className="grid" style={{ gridTemplateColumns: `repeat(${areas.length}, minmax(0, 1fr))` }}>
          {areas.map((a) => {
            const on = area === a;
            const Icon = ICON[a];
            return (
              <button
                key={a}
                type="button"
                aria-current={on ? "page" : undefined}
                onClick={() => go(a)}
                className={cx("relative flex min-h-14 min-w-0 flex-col items-center justify-center gap-1 px-0.5 transition-colors", on ? "text-ink after:absolute after:inset-x-4 after:top-0 after:h-[3px] after:rounded-b-sm after:bg-club" : "text-sub")}
              >
                <span className="relative">
                  <Icon className="size-[22px]" />
                  {mark(a) ? <NewDot className="absolute -right-1 -top-0.5" label={markText(a)} /> : null}
                </span>
                <span className="max-w-full truncate text-[11px] font-semibold leading-none">{C.NAV[a]}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
