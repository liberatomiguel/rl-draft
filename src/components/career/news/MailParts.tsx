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
import { MAIL_CATEGORY_STYLE, mailCategoryOf } from "./mailCategory";
import { resolveMail } from "./newsText";
import { ClubTile } from "./StoryArt";

/** The club a letter is about, when it names another one. */
function orgOf(save: CareerSave, item: MailItem): string | null {
  const name = item.params?.org;
  if (typeof name !== "string" || name === save.identity.orgName) return null;
  return Object.values(save.world.orgs).find((o) => o.name === name)?.ref ?? null;
}

const BOX = { sm: "size-10 rounded-lg", lg: "size-14 rounded-xl" } as const;

/**
 * What a letter is about, in its category's colour: a full tile while unread, a
 * tint once read. A letter about another club shows that club's logo, with the
 * category on its corner.
 */
export function MailAvatar({ save, item, size = "sm", solid, className }: { save: CareerSave; item: MailItem; size?: "sm" | "lg"; solid?: boolean; className?: string }) {
  const org = orgOf(save, item);
  const category = mailCategoryOf(item);
  const tone = MAIL_CATEGORY_STYLE[category].tone;
  if (org) {
    return (
      <span className={cx("relative shrink-0", BOX[size], className)}>
        <ClubTile save={save} orgRef={org} className={cx("size-full", size === "lg" ? "rounded-xl" : "rounded-lg")} />
        <span className={cx("absolute -bottom-1 -right-1 flex items-center justify-center rounded-md bg-current ring-2 ring-surface", size === "lg" ? "size-6" : "size-5", tone)}>
          <MailCategoryIcon category={category} toned={false} className={cx("text-paper-ink", size === "lg" ? "size-4" : "size-3.5")} />
        </span>
      </span>
    );
  }
  const full = solid ?? !item.read;
  return (
    <span className={cx("flex shrink-0 items-center justify-center", full ? "bg-current" : "bg-[color-mix(in_srgb,currentColor_18%,transparent)]", BOX[size], tone, className)}>
      <MailCategoryIcon category={category} toned={!full} className={cx(full && "text-paper-ink", size === "lg" ? "size-7" : "size-5")} />
    </span>
  );
}

export function mailStampOf(save: CareerSave, C: CareerCopy, item: MailItem): string {
  const day = formatDateTiny(C.dates, dateOfDay(item.seasonIndex, item.day, save));
  return item.seasonIndex === save.clock.seasonIndex ? day : `${day}, ${seasonLabelFor(item.seasonIndex)}`;
}

/** One letter in a list: who sent it, when, the subject, how it starts. `onOpen` picks it in place; without it the row links to it. */
export function MailRow({ save, C, item, waiting, selected, preview = true, onOpen }: { save: CareerSave; C: CareerCopy; item: MailItem; waiting?: boolean; selected?: boolean; preview?: boolean; onOpen?: () => void }) {
  const r = resolveMail(withMoneyParams(item), C);
  const unread = !item.read;
  const look = cx("flex w-full min-w-0 items-start gap-3 rounded-lg px-2 py-2.5 text-left transition-colors sm:px-2.5", selected ? "bg-picked" : "hover:bg-white/[0.04]");
  const body = (
    <>
      <MailAvatar save={save} item={item} />
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2 text-[13px]">
          {unread ? <span role="img" aria-label={C.mail.unreadLabel} className="size-2 shrink-0 rounded-full bg-orange" /> : null}
          <span className={cx("min-w-0 flex-1 truncate", unread ? "font-semibold text-ink" : "text-sub")}>{r.from}</span>
          <span className="shrink-0 tabular-nums text-faint">{mailStampOf(save, C, item)}</span>
        </span>
        <span className={cx("mt-0.5 block truncate text-[15px] leading-snug", unread || selected ? "font-semibold text-ink" : "text-sub")}>{r.title}</span>
        {preview && r.message !== r.title ? <span className="mt-0.5 block truncate text-[13px] text-faint">{r.message.replace(/\s+/g, " ")}</span> : null}
        {waiting ? <Badge tone="orange" className="mt-1.5">{C.mail.needsReply}</Badge> : null}
      </span>
    </>
  );
  return (
    <li className="min-w-0">
      {onOpen ? (
        <button type="button" onClick={onOpen} aria-current={selected ? "true" : undefined} className={look}>{body}</button>
      ) : (
        <AppLink href={`/career/news#${item.id}`} className={look}>{body}</AppLink>
      )}
    </li>
  );
}
