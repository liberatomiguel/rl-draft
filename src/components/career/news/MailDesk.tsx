"use client";

/** The inbox's mail: what was sent to the club, what still waits for an answer, and the open message. */

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import type { CareerCopy } from "@/content/careerCopy";
import type { CareerSave, MailItem } from "@/engine/career/types";
import { CAREER_LOCKER } from "@/config/balance";
import { useUrlState } from "@/lib/urlState";
import { usePhone } from "@/lib/usePhone";
import { cx } from "@/lib/util";
import { useCareerStore } from "@/store/careerStore";
import { DECISION_MAIL_PREFIX, decisionHrefOf, mailDecisionOf, waitingDecisionIdsOf, type DecisionMailState } from "@/store/decisionInbox";
import { OrgMark } from "@/components/career/OrgMark";
import { LoanSummary } from "@/components/career/finances/LoanSummary";
import { withMoneyParams } from "@/components/career/hub/hubShared";
import { AppLink } from "@/components/ui/AppLink";
import { Button, buttonClass } from "@/components/ui/Button";
import { Tabs } from "@/components/ui/Tabs";
import { FilterIcon } from "@/components/ui/icons";
import { MAIL_CATEGORIES, MAIL_CATEGORY_STYLE, mailCategoryOf, type MailCategory } from "./mailCategory";
import { resolveMail } from "./newsText";
import { mailNeedsReply } from "./newsView";
import { MailAvatar, MailRow, mailStampOf } from "./MailParts";
import { MailCategoryIcon } from "./MailCategoryIcon";
import { LIST_FIRST, LIST_FIRST_PHONE, LIST_STEP, ReadingDesk, ShowMore, paneBesideList } from "./ReadingDesk";

const SHOW = ["all", "unread", "reply"] as const;

/** `openId`: the message the URL names; null leaves the choice to the desk. */
export function MailDesk({ save, C, openId, onOpen }: { save: CareerSave; C: CareerCopy; openId: string | null; onOpen: (id: string | null) => void }) {
  const markMailRead = useCareerStore((s) => s.markMailRead);
  const markAllMailRead = useCareerStore((s) => s.markAllMailRead);
  const waitingIds = useMemo(() => waitingDecisionIdsOf(save), [save]);
  const waits = (m: MailItem) => mailNeedsReply(m, waitingIds);
  const [show, setShow] = useUrlState("show", SHOW, "all");
  const [category, setCategory] = useUrlState<"all" | MailCategory>("category", ["all", ...MAIL_CATEGORIES], "all");
  const [more, setMore] = useState(0);
  const limit = (usePhone() ? LIST_FIRST_PHONE : LIST_FIRST) + more;
  // Beside the list there is always a message open: what waits, else the first unread, else the latest.
  const [first] = useState(() => (paneBesideList() ? ((save.mail.find(waits) ?? save.mail.find((m) => !m.read) ?? save.mail[0])?.id ?? null) : null));
  const open = save.mail.find((m) => m.id === openId) ?? save.mail.find((m) => m.id === first) ?? null;

  const unreadId = open && !open.read ? open.id : null;
  useEffect(() => {
    if (unreadId) markMailRead(unreadId);
  }, [unreadId, markMailRead]);

  if (save.mail.length === 0) {
    return (
      <section className="panel px-4 py-12 text-center">
        <h2 className="card-title">{C.mail.empty}</h2>
        <p className="mt-1.5 text-[15px] text-sub">{C.mail.emptyHint}</p>
      </section>
    );
  }

  const present = MAIL_CATEGORIES.filter((c) => save.mail.some((m) => mailCategoryOf(m) === c));
  // The open message stays in the list it was opened from.
  const items = save.mail.filter((m) => (category === "all" || mailCategoryOf(m) === category) && (show === "all" || m.id === open?.id || (show === "unread" ? !m.read : waits(m))));
  const from = <T,>(set: (v: T) => void) => (v: T) => { set(v); setMore(0); };

  const list = (
    <>
      <div className="mb-1 flex items-center justify-between gap-2 sm:flex-wrap">
        <Tabs
          size="sm"
          label={C.mail.title}
          value={show}
          onChange={from(setShow)}
          className="max-sm:min-w-0 max-sm:flex-1"
          items={[{ value: "all", label: C.news.filter.all }, { value: "unread", label: C.mail.unreadLabel }, { value: "reply", label: C.mail.needsReply }]}
        />
        {/* On a phone the category is one icon beside the filters: the picked one's, on the picked ground. */}
        <span className={cx("relative max-sm:flex max-sm:size-11 max-sm:shrink-0 max-sm:items-center max-sm:justify-center max-sm:rounded-lg", category !== "all" && "max-sm:bg-picked")}>
        {category === "all" ? <FilterIcon className="size-5 text-sub sm:hidden" /> : <MailCategoryIcon category={category} className="size-5 sm:hidden" />}
        <select
          aria-label={C.mail.allCategories}
          value={category}
          onChange={(e) => from(setCategory)(e.target.value as "all" | MailCategory)}
          className="min-h-11 min-w-0 max-w-full rounded-lg bg-white/[0.05] px-2.5 text-[13px] font-semibold text-sub max-sm:absolute max-sm:inset-0 max-sm:size-full max-sm:opacity-0 sm:min-h-8 [&>option]:bg-surface"
        >
          <option value="all">{C.mail.allCategories}</option>
          {present.map((c) => <option key={c} value={c}>{C.rc4Decisions.category[c]}</option>)}
        </select>
        </span>
      </div>
      {items.length === 0 ? <p className="px-3 py-8 text-center text-[15px] text-sub">{C.mail.empty}</p> : null}
      <ul>
        {items.slice(0, limit).map((m) => (
          <MailRow
            key={m.id}
            save={save}
            C={C}
            item={m}
            waiting={waits(m)}
            selected={m.id === open?.id}
            onOpen={() => { onOpen(m.id); if (!paneBesideList()) window.scrollTo({ top: 0 }); }}
          />
        ))}
      </ul>
      <div className="max-sm:mt-1 max-sm:flex max-sm:flex-row-reverse max-sm:items-center max-sm:gap-1 max-sm:[&>button]:mt-0 max-sm:[&>button]:min-w-0 max-sm:[&>button]:flex-1 max-sm:[&>button]:px-2">
        {items.length > limit ? <ShowMore onClick={() => setMore(more + LIST_STEP)} /> : null}
        {save.mail.some((m) => !m.read) ? <Button variant="ghost" full className="mt-1 max-sm:!flex-[1.6] max-sm:!text-[13px]" onClick={markAllMailRead}>{C.mail.markAllRead}</Button> : null}
      </div>
    </>
  );
  return <ReadingDesk list={list} open={open !== null} onBack={() => onOpen(null)} backLabel={C.mail.title} reader={open ? <Message key={open.id} save={save} item={open} C={C} waitingIds={waitingIds} /> : null} />;
}

/** What came of the decision a letter announced (a talk's answer, a media day's outcome), else its plain state. */
function outcomeLineOf(save: CareerSave, item: MailItem, C: CareerCopy, state: DecisionMailState): string {
  const X = C.rc4Decisions;
  const p = (item.params ?? {}) as Record<string, string | number>;
  if (typeof p.offerId === "string") {
    const offer = save.mediaDays?.offers.find((o) => o.id === p.offerId);
    const line = offer && offer.status !== "open" ? C.media.closed[offer.status]?.(p) : undefined;
    if (line) return line;
  }
  if (typeof p.talkId === "string") {
    const talk = save.lockerRoom?.talks.find((t) => t.id === p.talkId);
    if (talk?.answer) {
      const label = C.locker.answers[talk.answer]?.({ need: CAREER_LOCKER.promise.minutesNeed, of: CAREER_LOCKER.promise.minutesOf, ...(talk.params ?? {}) }) ?? talk.answer;
      return talk.auto ? C.locker.answeredAuto(label) : C.locker.answeredLabel(label);
    }
  }
  return state === "lapsed" ? X.inbox.lapsedLine : X.inbox.answeredLine;
}

/** The button of a letter that leads to a screen names that screen. */
export function openLabelOf(C: CareerCopy, href: string): string {
  const screen = href.match(/^\/career\/([a-z]+)/)?.[1];
  if (!screen) return href.startsWith("/career") ? C.rc4Decisions.inbox.seeInHq : C.mail.open;
  return C.mail.openScreen[screen] ?? C.mail.open;
}

function Message({ save, item, C, waitingIds }: { save: CareerSave; item: MailItem; C: CareerCopy; waitingIds: ReadonlySet<string> }) {
  const router = useRouter();
  const r = resolveMail(withMoneyParams(item), C);
  const loan = item.titleKey === "creditOffer" && Number(item.params?.principal) > 0;
  const decision = mailDecisionOf(item, waitingIds);
  const reply = decision?.state === "waiting";
  // A decision's own letter only leads to HQ; a letter that brought one keeps its own screen too.
  const link = item.linkTo && !(decision && item.titleKey.startsWith(DECISION_MAIL_PREFIX)) ? item.linkTo : null;
  return (
    <article className="panel overflow-hidden">
      {/* The letterhead: who writes, to whom, when. */}
      <header className="border-b border-line px-4 py-4 sm:px-7 sm:py-5">
        <div className="flex items-center gap-3.5">
          <MailAvatar item={item} size="lg" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-[17px] font-semibold text-ink">{r.from}</p>
            <p className="mt-0.5 flex flex-wrap gap-x-3 text-[13px] text-sub">
              <span className={cx("font-semibold", MAIL_CATEGORY_STYLE[mailCategoryOf(item)].tone)}>{C.rc4Decisions.category[mailCategoryOf(item)]}</span>
              <span className="tabular-nums">{mailStampOf(save, C, item)}</span>
            </p>
          </div>
          <OrgMark save={save} orgRef="user" size="md" className="shrink-0 opacity-80 max-sm:hidden" />
        </div>
      </header>
      <div className="px-4 py-5 sm:px-7 sm:py-7">
        <h2 className="text-balance text-xl font-semibold leading-tight text-ink sm:text-[1.625rem]">{r.title}</h2>
        {loan ? (
          <div className="mt-5">
            <LoanSummary C={C} received={Number(item.params?.principal)} total={Number(item.params?.loanTotal)} weekly={Number(item.params?.loanWeekly)} weeks={Number(item.params?.loanTerm)} />
          </div>
        ) : (
          <div className="mt-5 max-w-prose space-y-3.5 text-[15px] leading-[1.7] text-ink">
            <p>{C.mail.greeting}</p>
            {r.message.split("\n\n").map((para, i) => <p key={i}>{para}</p>)}
            <p className="pt-1 text-sub">
              {C.mail.signoff}
              <span className="block font-semibold text-ink">{r.from}</span>
            </p>
          </div>
        )}
        {decision && !reply ? <p className="mt-5 rounded-xl border border-line bg-white/[0.03] px-4 py-3 text-[15px] text-sub">{outcomeLineOf(save, item, C, decision.state)}</p> : null}
      </div>
      {reply || link ? (
        <footer className="flex flex-wrap gap-2 border-t border-line px-4 py-4 sm:px-7">
          {reply ? <AppLink href={decisionHrefOf(decision.id)} className={buttonClass("primary")}>{C.rc4Decisions.inbox.openInHq}</AppLink> : null}
          {link ? <Button variant="secondary" onClick={() => router.push(link)}>{openLabelOf(C, link)}</Button> : null}
        </footer>
      ) : null}
    </article>
  );
}
