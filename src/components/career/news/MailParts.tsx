"use client";

/** A letter's sender mark and its line in a list; the inbox, HQ and the notices share them. */

import type { CareerCopy } from "@/content/careerCopy";
import type { CareerSave, MailItem } from "@/engine/career/types";
import { cx } from "@/lib/util";
import { dateOfDay, seasonLabelFor } from "@/components/career/careerUi";
import { formatDateTiny } from "@/components/career/dateText";
import { withMoneyParams } from "@/components/career/hub/hubShared";
import { AppLink } from "@/components/ui/AppLink";
import { Badge } from "@/components/ui/Badge";
import { MailCategoryIcon } from "./MailCategoryIcon";
import { mailCategoryOf } from "./mailCategory";
import { resolveMail } from "./newsText";

const SIZE = { sm: "size-7", lg: "size-10" } as const;

/** What a letter is about: its category's icon in its category's colour. */
export function MailAvatar({ item, size = "sm", className }: { item: MailItem; size?: "sm" | "lg"; className?: string }) {
  return <MailCategoryIcon category={mailCategoryOf(item)} className={cx("shrink-0", SIZE[size], className)} />;
}

export function mailStampOf(save: CareerSave, C: CareerCopy, item: MailItem): string {
  const day = formatDateTiny(C.dates, dateOfDay(item.seasonIndex, item.day, save));
  return item.seasonIndex === save.clock.seasonIndex ? day : `${day}, ${seasonLabelFor(item.seasonIndex)}`;
}

/** One letter in a list: who sent it, when, the subject, how it starts. `onOpen` picks it in place; without it the row links to it. */
export function MailRow({ save, C, item, waiting, selected, preview = true, onOpen, className }: { save: CareerSave; C: CareerCopy; item: MailItem; waiting?: boolean; selected?: boolean; preview?: boolean; onOpen?: () => void; className?: string }) {
  const r = resolveMail(withMoneyParams(item), C);
  const unread = !item.read;
  const look = cx("flex w-full min-w-0 items-start gap-3 rounded-lg px-2 py-2.5 text-left transition-colors sm:px-2.5", selected ? "bg-picked" : "hover:bg-white/[0.04]");
  const body = (
    <>
      <MailAvatar item={item} className="mt-0.5" />
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2 text-[13px]">
          {unread ? <span role="img" aria-label={C.mail.unreadLabel} className="size-2 shrink-0 rounded-full bg-orange" /> : null}
          <span className={cx("min-w-0 flex-1 truncate", unread ? "font-semibold text-ink" : "text-sub")}>{r.from}</span>
          <span className="shrink-0 tabular-nums text-faint">{mailStampOf(save, C, item)}</span>
        </span>
        <span className={cx("mt-0.5 block truncate text-[15px] leading-snug", unread || selected ? "font-semibold text-ink" : "text-sub")}>{r.title}</span>
        {preview && r.message !== r.title ? <span className="mt-0.5 block truncate max-sm:hidden text-[13px] text-faint">{r.message.replace(/\s+/g, " ")}</span> : null}
        {waiting ? <Badge tone="orange" className="mt-1.5">{C.mail.needsReply}</Badge> : null}
      </span>
    </>
  );
  return (
    <li className={cx("min-w-0", className)}>
      {onOpen ? (
        <button type="button" onClick={onOpen} aria-current={selected ? "true" : undefined} className={look}>{body}</button>
      ) : (
        <AppLink href={`/career/news#${item.id}`} className={look}>{body}</AppLink>
      )}
    </li>
  );
}
