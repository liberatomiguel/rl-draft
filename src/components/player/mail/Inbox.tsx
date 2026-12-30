"use client";

/** Player Career: his inbox (PC90): the list and the open letter, side by side on a desktop, one at a time on a phone. */

import { useEffect, useState, type ReactNode } from "react";
import { BRANDS, type BrandId } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { dateOfWeek, seasonLabel } from "@/engine/player/calendar";
import { MAIL_FROM, mailAsks, mailOf, mailWaits } from "@/engine/player/mail";
import type { EventKind, Mail, PlayerSave } from "@/engine/player/types";
import { MailCategoryIcon } from "@/components/career/news/MailCategoryIcon";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Tabs } from "@/components/ui/Tabs";
import { ArrowLeftIcon } from "@/components/ui/icons";
import { formatMoney } from "@/lib/format";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { FriendCar } from "../friend/FriendCar";
import { ItemArt } from "../room/ItemArt";
import { Field } from "../profile/Field";
import { TeamMark, colorOf, eventName, go } from "../shared";
import { Answer as OfferAnswer, offerLeft } from "../team/Offers";

const FIRST = 12;
/** Of those, the ones a phone opens with. */
const PHONE_FIRST = 7;
const SHOW = ["all", "unread", "reply"] as const;
type Show = (typeof SHOW)[number];
const beside = (): boolean => typeof window !== "undefined" && window.matchMedia("(min-width: 1024px)").matches;

/** The letter's facts in words. */
function wordsOf(C: PlayerCopy, s: PlayerSave, m: Mail): { from: string; title: string; body: string[]; terms: [string, string][] } {
  const M = C.MAIL;
  const p: Mail["p"] = { ...m.p };
  const money = (v: unknown) => formatMoney(Number(v) || 0);
  if (p.kind) p.event = eventName(C, p.kind as EventKind, Number(p.split ?? 0));
  if (p.goal && MAIL_FROM[m.k] === "team") p.goalName = C.OBJECTIVE[p.goal as keyof PlayerCopy["OBJECTIVE"]] ?? "";
  if (p.role) p.roleName = C.TEAM[p.role as "starter" | "sub"].toLowerCase();
  if (p.why) p.whyText = C.TEAM.why[p.why as keyof PlayerCopy["TEAM"]["why"]] ?? "";
  if (p.v !== undefined) p.money = money(p.v);
  if (p.pay) p.payText = M.week(money(p.pay));
  if (p.brand) p.brandName = BRANDS[p.brand as BrandId]?.name ?? "";
  if (p.award) p.awardName = C.AWARD[p.award as keyof PlayerCopy["AWARD"]] ?? "";
  const kind = MAIL_FROM[m.k];
  const from = kind === "friend" ? String(p.friend ?? s.friend?.name ?? "") : kind === "team" ? String(p.team) : kind === "brand" ? String(p.brandName) : kind === "player" ? String(p.name) : M.rlcs;
  const terms: [string, string][] = [];
  if (m.k === "offer" || m.k === "renewal") {
    if (p.wage) terms.push([M.terms.wage, M.week(money(p.wage))]);
    terms.push([M.terms.role, C.TEAM[p.role as "starter" | "sub"]]);
    if (p.seasons) terms.push([M.terms.term, C.TEAM.seasons(Number(p.seasons))]);
    if (p.goalName) terms.push([M.terms.goal, String(p.goalName)]);
    if (p.mates) terms.push([M.terms.mates, String(p.mates)]);
  } else if (m.k === "deal") {
    terms.push([M.terms.pay, M.week(money(p.pay))], [M.terms.weeks, M.weeks(Number(p.weeks))], [M.terms.goal, C.LIFE.dealGoal[p.goal as keyof PlayerCopy["LIFE"]["dealGoal"]](Number(p.to))], [M.terms.bonus, money(p.bonus)]);
  }
  if (m.k === "shortlist") for (const x of String(p.names).split("\n")) terms.push(x.split("\t") as [string, string]);
  let body = M.k[m.k].d(p).split("\n\n");
  if (m.k === "asks") body = [...body, ...[0, 1, 2].flatMap((i) => (p[`k${i}`] ? [`${i + 1}. ${C.ASK.k[p[`k${i}`] as keyof PlayerCopy["ASK"]["k"]](Number(p[`to${i}`]))}`] : []))];
  return { from, title: M.k[m.k].t(p), body, terms };
}

/** Who writes: the crest, the brand, the friend himself. */
/** Whose name is on a letter. */
export const senderOf = (C: PlayerCopy, s: PlayerSave, m: Mail): string => wordsOf(C, s, m).from;

export function Sender({ m, name, big }: { m: Mail; name: string; big?: boolean }) {
  const kind = MAIL_FROM[m.k];
  const box = cx("grid shrink-0 place-items-center overflow-hidden rounded-full bg-white/[0.06]", big ? "size-14" : "size-10");
  if (kind === "friend")
    return (
      <span className={box}>
        <FriendCar name={name} className="w-[92%]" />
      </span>
    );
  if (kind === "team")
    return (
      <span className={box}>
        <TeamMark id={String(m.p.org ?? "") || null} name={name} size={big ? "md" : "sm"} />
      </span>
    );
  if (kind === "brand")
    return (
      <span className={box}>
        <ItemArt id={String(m.p.brand)} className={big ? "size-11" : "size-8"} />
      </span>
    );
  return (
    <span className={box}>
      <MailCategoryIcon category={kind === "rlcs" ? "event" : "player"} className={big ? "size-7" : "size-5"} />
    </span>
  );
}

function stamp(C: PlayerCopy, s: PlayerSave, m: Mail): string {
  const day = dateOfWeek(m.s, m.w, 0).toLocaleDateString(C.NUM.locale, { day: "numeric", month: "short", timeZone: "UTC" });
  return m.s === s.clock.s ? day : `${day}, ${seasonLabel(m.s)}`;
}

function Row({ C, s, m, on, late, onOpen }: { C: PlayerCopy; s: PlayerSave; m: Mail; on: boolean; /** On a phone it waits for "Show more". */ late: boolean; onOpen: () => void }) {
  const w = wordsOf(C, s, m);
  const fresh = !m.read;
  return (
    <li className={late ? "max-sm:hidden" : undefined}>
      <button type="button" onClick={onOpen} aria-current={on ? "true" : undefined} className={cx("flex w-full min-w-0 items-start gap-3 rounded-lg px-2.5 py-2.5 text-left transition-colors", on ? "bg-picked" : "hover:bg-white/[0.04]")}>
        <Sender m={m} name={w.from} />
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-2 text-[13px]">
            {fresh ? <span role="img" aria-label={C.MAIL.filter.unread} className="size-2 shrink-0 rounded-full bg-orange" /> : null}
            <span className={cx("min-w-0 flex-1 truncate", fresh ? "font-semibold text-ink" : "text-sub")}>{w.from}</span>
            <span className="shrink-0 tabular-nums text-sub">{stamp(C, s, m)}</span>
          </span>
          <span className={cx("mt-0.5 block truncate text-[15px] leading-snug", fresh || on ? "font-semibold text-ink" : "text-sub")}>{w.title}</span>
          {mailWaits(s, m) ? (
            <Badge tone="orange" className="mt-1.5">
              {C.MAIL.reply}
            </Badge>
          ) : null}
        </span>
      </button>
    </li>
  );
}

function Letter({ C, s, m }: { C: PlayerCopy; s: PlayerSave; m: Mail }) {
  const M = C.MAIL;
  const w = wordsOf(C, s, m);
  const waits = mailWaits(s, m);
  const offer = waits ? s.offers.find((o) => o.id === m.ref) : undefined;
  const deal = waits ? s.deals.offers.find((d) => d.id === m.ref) : undefined;
  return (
    <article className="panel overflow-hidden">
      <header className="flex items-center gap-3.5 border-b border-line px-4 py-4 sm:px-7 sm:py-5">
        <Sender m={m} name={w.from} big />
        <div className="min-w-0 flex-1">
          <p className="truncate text-[17px] font-semibold text-ink">{w.from}</p>
          <p className="mt-0.5 text-[13px] tabular-nums text-sub">{stamp(C, s, m)}</p>
        </div>
      </header>
      <div className="px-4 py-5 sm:px-7 sm:py-7">
        <h2 className="text-balance text-xl font-semibold leading-tight text-ink sm:text-[1.625rem]">{w.title}</h2>
        <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-ink">
          <p>{M.hi(s.me.name)}</p>
          {w.body.map((x) => (
            <p key={x}>{x}</p>
          ))}
        </div>
        {w.terms.length ? (
          <dl className="mt-5 divide-y divide-line border-y border-line text-[15px]">
            {w.terms.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-6 py-2.5">
                <dt className="shrink-0 text-sub">{k}</dt>
                <dd className="text-right font-semibold text-ink">{v}</dd>
              </div>
            ))}
          </dl>
        ) : null}
        {waits ? (
          <Field c={colorOf(s)} as="div" className="mt-5 p-3 sm:p-4">
            {offer ? (
              <>
                <OfferAnswer C={C} s={s} o={offer} left={offerLeft(s, offer)} />
                <div className="mt-3 flex flex-wrap gap-2">
                  {/* More than one is easier side by side. */}
                  <button type="button" className="club-button club-button-quiet flex-1" onClick={() => go("team", "offers")}>
                    {s.offers.length > 1 ? M.compare(s.offers.length) : M.details}
                  </button>
                  <button type="button" className="club-button club-button-quiet flex-1" onClick={() => (sfx.click(), playerActions.decline(offer.id))}>
                    {C.LIFE.pass(1)}
                  </button>
                </div>
              </>
            ) : deal ? (
              <div className="flex flex-wrap gap-2">
                <button type="button" className="club-button flex-1" onClick={() => (sfx.pick(), playerActions.signDeal(deal.id))}>
                  {C.LIFE.sign}
                </button>
                <button type="button" className="club-button club-button-quiet flex-1" onClick={() => (sfx.click(), playerActions.passDeals(deal.id))}>
                  {C.LIFE.pass(1)}
                </button>
              </div>
            ) : null}
          </Field>
        ) : mailAsks(m) ? (
          <p className="mt-5 text-[15px] text-sub">{M.closed}</p>
        ) : null}
      </div>
    </article>
  );
}

export function Inbox({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const M = C.MAIL;
  const list = mailOf(s);
  const [show, setShow] = useState<Show>("all");
  const [more, setMore] = useState(false);
  // Beside the list a letter is always open: what waits, else the first unread, else the latest.
  const [picked, setPicked] = useState<number | null>(() => (beside() ? ((list.find((m) => mailWaits(s, m)) ?? list.find((m) => !m.read) ?? list[0])?.id ?? null) : null));
  const open = list.find((m) => m.id === picked) ?? null;
  const unread = open && !open.read ? open.id : null;
  useEffect(() => {
    if (unread !== null) playerActions.readMail(unread);
  }, [unread]);
  if (!list.length) return <section className="panel p-5 text-[15px] text-sub">{M.empty}</section>;
  // The open letter stays in the list it was opened from.
  const items = list.filter((m) => show === "all" || m.id === picked || (show === "unread" ? !m.read : mailWaits(s, m)));
  const shown = more ? items : items.slice(0, FIRST);
  const none: ReactNode = show === "all" || items.length ? null : <p className="px-3 py-8 text-center text-[15px] text-sub">{M.none[show]}</p>;
  return (
    <div className="grid items-start gap-4 lg:grid-cols-5">
      <section className={cx("panel min-w-0 p-2 lg:col-span-2", open && "max-lg:hidden")}>
        <Tabs size="sm" label={M.title} value={show} onChange={(v) => (setShow(v), setMore(false))} items={SHOW.map((v) => ({ value: v, label: M.filter[v] }))} className="mb-1" />
        {none}
        <ul>
          {shown.map((m, i) => (
            <Row key={m.id} C={C} s={s} m={m} on={m.id === picked} late={!more && i >= PHONE_FIRST} onOpen={() => (setPicked(m.id), beside() ? undefined : window.scrollTo({ top: 0 }))} />
          ))}
        </ul>
        <div className="max-sm:mt-1 max-sm:flex max-sm:gap-1.5">
          {!more && items.length > PHONE_FIRST ? (
            <Button full className={cx("sm:mt-2 max-sm:!w-auto max-sm:flex-auto max-sm:!px-2 max-sm:!text-[11px] max-sm:!tracking-normal", items.length <= shown.length && "sm:hidden")} onClick={() => setMore(true)}>
              {M.more}
            </Button>
          ) : null}
          {list.some((m) => !m.read) ? (
            <Button variant="ghost" full className="sm:mt-1 max-sm:!w-auto max-sm:flex-auto max-sm:!px-2 max-sm:!text-[11px] max-sm:!tracking-normal" onClick={() => playerActions.readAllMail()}>
              {M.readAll}
            </Button>
          ) : null}
        </div>
      </section>
      <div className={cx("min-w-0 lg:sticky lg:top-20 lg:col-span-3", !open && "max-lg:hidden")}>
        <button type="button" onClick={() => setPicked(null)} className="-ml-2 mb-1 flex min-h-11 items-center gap-2 rounded-lg px-2 text-[15px] font-semibold text-sub hover:text-ink lg:hidden">
          <ArrowLeftIcon className="size-4" />
          {M.title}
        </button>
        {open ? <Letter key={open.id} C={C} s={s} m={open} /> : null}
      </div>
    </div>
  );
}
