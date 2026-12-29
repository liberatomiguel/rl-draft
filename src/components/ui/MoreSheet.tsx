"use client";

/** What a phone's bottom bar opens under "More": a sheet over the bar, its places as tiles three to a row, and what leaves the screen in the foot. The site, the manager's career and the Player Career share it. */

import type { ReactNode } from "react";
import { AppLink } from "@/components/ui/AppLink";
import { Modal } from "@/components/ui/Modal";
import { cx } from "@/lib/util";

type Icon = (p: { className?: string }) => ReactNode;

export function MoreSheet({ open, title, onClose, children, foot }: { open: boolean; title: string; onClose: () => void; children: ReactNode; foot?: ReactNode }) {
  return (
    <Modal open={open} title={title} onClose={onClose} sheet>
      <div className="space-y-3">{children}</div>
      {foot ? <div className="mt-3 flex justify-between gap-3 border-t border-line px-1 pt-2">{foot}</div> : null}
    </Modal>
  );
}

export function MoreGroup({ label, children }: { label?: string; children: ReactNode }) {
  return (
    <section aria-label={label}>
      {label ? <h4 className="mb-1.5 text-[13px] leading-tight text-sub">{label}</h4> : null}
      <ul className="grid grid-cols-3 gap-2">{children}</ul>
    </section>
  );
}

/** A place: a link with `href`, else a button. */
export function MoreTile({ icon: Icon, label, on, mark, wide, href, onClick }: { icon: Icon; label: string; on?: boolean; /** What waits there: a count or a dot. */ mark?: ReactNode; /** A row of its own. */ wide?: boolean; href?: string; onClick?: () => void }) {
  const look = cx(
    "relative flex h-full w-full min-w-0 items-center rounded-lg font-semibold text-ink",
    wide ? "min-h-12 gap-3 px-3 text-[15px]" : "min-h-[4.5rem] flex-col justify-center gap-1.5 px-1 py-2 text-center text-[13px] leading-tight",
    on ? "bg-picked" : "bg-white/[0.05]",
  );
  const inside = (
    <>
      <Icon className={cx("size-6 shrink-0", on ? "text-ink" : "text-blue-bright")} />
      <span className={cx("min-w-0 max-w-full", wide && "flex-1 text-left")}>{label}</span>
      {mark ? <span className={wide ? undefined : "absolute right-2 top-2"}>{mark}</span> : null}
    </>
  );
  return (
    <li className={wide ? "col-span-3" : undefined}>
      {href ? (
        <AppLink href={href} onClick={onClick} aria-current={on ? "page" : undefined} className={look}>
          {inside}
        </AppLink>
      ) : (
        <button type="button" onClick={onClick} aria-current={on ? "page" : undefined} className={look}>
          {inside}
        </button>
      )}
    </li>
  );
}

/** In the foot: the saves, the settings, the way out. */
export function MoreFoot({ icon: Icon, label, href, onClick }: { icon: Icon; label: string; href?: string; onClick?: () => void }) {
  const look = "flex min-h-11 min-w-0 items-center gap-1.5 text-left text-[13px] font-semibold leading-tight text-sub";
  const inside = (
    <>
      <Icon className="size-[18px] shrink-0 max-[374px]:hidden" />
      <span className="min-w-0">{label}</span>
    </>
  );
  return href ? (
    <AppLink href={href} onClick={onClick} className={look}>
      {inside}
    </AppLink>
  ) : (
    <button type="button" onClick={onClick} className={look}>
      {inside}
    </button>
  );
}
