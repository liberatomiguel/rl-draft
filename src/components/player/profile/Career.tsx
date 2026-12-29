"use client";

/** Player Career: what he leaves behind. The legacy and the titles it is made of, then his teams from the newest, season by season. */

import { PhoneTabs, usePhoneView } from "@/components/ui/PhoneTabs";
import { useState, type CSSProperties } from "react";
import { PC_LEGACY, QUEUES } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { ageAt, yearLabel } from "@/engine/player/calendar";
import { overallOf } from "@/engine/player/growth";
import { legacyOf, legacyTier } from "@/engine/player/legacy";
import { staysOf, titlesBy, type Stay } from "@/engine/player/profileView";
import { bestQueue } from "@/engine/player/ranked";
import { meanRating } from "@/engine/player/stats";
import { matesOf } from "@/engine/player/team";
import type { AwardId, EventKind, PlayerSave } from "@/engine/player/types";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";
import { RankBadge } from "@/components/ui/RankBadge";
import { StarIcon } from "@/components/ui/icons";
import { type ClubColor } from "@/lib/orgColor";
import { cx } from "@/lib/util";
import { CardsBoard, NumbersBoard, RecordsBoard } from "../Record";
import { colorOfTeam } from "../compete/bits";
import { TeamMark, colorOf, eventName, num, placeText, rankOf, rankFull } from "../shared";
import { Cup } from "./art";
import { Field } from "./Field";

/** The colour of a team he played for. */
export function teamColor(s: PlayerSave, team: string, org: string | null): ClubColor {
  return team ? colorOfTeam({ id: org, n: team }) : colorOf({ me: s.me, team: null });
}

const BIG: readonly EventKind[] = ["worlds", "major", "regional"];

function LegacyLead({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const S = C.SELF;
  const v = Math.round(legacyOf(s));
  const t = legacyTier(v);
  const count = (k: EventKind) => s.titles.filter((x) => x.kind === k).length;
  const cups = s.titles.length - BIG.reduce((a, k) => a + count(k), 0);
  const figures = [...BIG.map((k) => ({ k: k as "worlds" | "major" | "regional" | "cups", v: count(k) })), { k: "cups" as const, v: cups }];
  const score = (
    <span className="flex items-center gap-1.5 text-[15px] font-semibold tabular-nums">
      {S.legacy} {num(C, v)}
      <Hint label={S.legacy}>{S.legacyHint}</Hint>
    </span>
  );
  return (
    <Field c={colorOf(s)} className="grid gap-6 p-4 max-sm:gap-4 sm:p-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)] lg:items-end">
      <div>
        <h2 className="display text-[2rem] font-bold uppercase leading-[0.9] sm:text-[3rem]">{C.PLAYER.tiers[t.tier] ?? C.PLAYER.tiers[PC_LEGACY.tiers.length - 1]}</h2>
        {t.next === null ? (
          <div className="mt-3">{score}</div>
        ) : (
          <>
            <div role="progressbar" aria-label={S.legacy} aria-valuemin={t.from} aria-valuemax={t.next} aria-valuenow={v} className="mt-4 h-2.5 overflow-hidden rounded-sm bg-[color-mix(in_srgb,var(--club-ink)_18%,transparent)]">
              <span className="block h-full origin-left bg-current" style={{ transform: `scaleX(${(v - t.from) / (t.next - t.from)})` }} />
            </div>
            <div className="mt-2 flex flex-wrap justify-between gap-x-4 gap-y-1 text-[15px] tabular-nums">
              {score}
              <span>{C.PLAYER.toTier(t.next - v, C.PLAYER.tiers[t.tier + 1])}</span>
            </div>
          </>
        )}
      </div>
      <dl className="grid grid-cols-4 gap-2 sm:gap-3">
        {figures.map((f) => (
          <div key={f.k} className={cx("club-day flex flex-col-reverse justify-between rounded-lg px-2 py-3 sm:px-4 sm:py-4", !f.v && "opacity-60")}>
            <dt className="mt-2 text-[13px] font-semibold leading-tight sm:text-[15px]">{S.won[f.k][f.v === 1 ? 0 : 1]}</dt>
            <dd className="flex items-end justify-between gap-1">
              <span className="display text-[2.5rem] font-bold tabular-nums leading-[0.8] sm:text-[3.75rem]">{f.v}</span>
              <Cup k={f.k === "cups" ? "open" : f.k} className="-my-2 h-20 w-14 shrink-0 max-sm:hidden" />
            </dd>
          </div>
        ))}
      </dl>
    </Field>
  );
}

function SeasonRow({ C, s, n, ovr, up, rating, best, awards, mates, now, late }: { C: PlayerCopy; s: PlayerSave; n: number; ovr: number; up: number; rating: number; best: { kind: EventKind; place: number } | null; awards: readonly AwardId[]; mates: readonly string[]; now?: boolean; /** On a phone it waits for "Show more". */ late?: boolean }) {
  const won = titlesBy(s.titles.filter((t) => t.s === n));
  return (
    <li className={cx("grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 gap-y-2 py-3 max-sm:gap-y-1 max-sm:py-2.5 sm:grid-cols-[8.5rem_4.25rem_minmax(0,1fr)] sm:items-start", late && "max-sm:hidden")}>
      <div>
        <h3 className="display text-lg font-bold leading-tight text-ink">{yearLabel(n)}</h3>
        <p className="text-[13px] text-sub">{now ? C.SELF.now : C.UI.age(ageAt(n))}</p>
      </div>
      <div className="text-right sm:text-left">
        <span className="display text-2xl font-bold tabular-nums leading-none text-ink">{Math.floor(ovr)}</span>
        {Math.abs(up) >= 0.1 ? <span className={cx("ml-1.5 text-[13px] font-semibold tabular-nums", up > 0 ? "text-good" : "text-bad")}>{`${up > 0 ? "+" : ""}${num(C, up, 1)}`}</span> : null}
      </div>
      <div className="col-span-2 min-w-0 sm:col-span-1">
        <p className="flex flex-wrap items-baseline justify-between gap-x-4 text-[15px]">
          <span className="text-ink">{best ? `${placeText(C, best.kind, best.place)}, ${eventName(C, best.kind)}` : C.SELF.noEvent}</span>
          {rating ? (
            <span className="text-[13px] text-sub">
              {C.UI.rating} <span className="font-semibold tabular-nums text-ink">{num(C, rating, 1)}</span>
            </span>
          ) : null}
        </p>
        {mates.length ? <p className="text-[13px] text-sub">{C.CHAIR.mates(mates)}</p> : null}
        {won.length || awards.length ? (
          <ul className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5 text-[13px] font-semibold text-ink">
            {won.map(({ k, list }) => (
              <li key={k} className="flex items-center gap-1.5">
                <Cup k={k} className="size-7 shrink-0" />
                {eventName(C, k)}
                {list.length > 1 ? <span className="tabular-nums text-sub">{C.SELF.times(list.length)}</span> : null}
              </li>
            ))}
            {awards.map((a) => (
              <li key={a} className="flex items-center gap-1.5 text-amber-200">
                <StarIcon className="size-5 shrink-0" />
                {C.AWARD[a]}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </li>
  );
}

function StayBlock({ C, s, t, cut }: { C: PlayerCopy; s: PlayerSave; t: Stay; /** How many of its seasons a phone opens with. */ cut: number }) {
  const c = teamColor(s, t.team, t.org);
  const before = (n: number) => s.history.find((h) => h.s < n)?.ovr ?? s.startOvr;
  const seasons = [...(t.now ? [s.clock.s] : []), ...t.lines.map((h) => h.s)];
  const [first, last] = [seasons[seasons.length - 1], seasons[0]];
  return (
    <li className={cx("grid overflow-hidden rounded-xl border border-line sm:grid-cols-[12.5rem_minmax(0,1fr)]", cut <= 0 && "max-sm:hidden")}>
      <div className={cx("flex items-center gap-3 p-3 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)] sm:p-4", seasons.length > 1 && "sm:flex-col sm:items-start sm:justify-start")} style={{ background: c.field, color: c.ink } as CSSProperties}>
        {t.team ? (
          <span className={cx("grid size-12 shrink-0 place-items-center rounded-lg bg-[#0b1020]", seasons.length > 1 && "sm:size-16")}>
            <TeamMark id={t.org} name={t.team} size="md" className={seasons.length > 1 ? "sm:!size-11" : undefined} />
          </span>
        ) : null}
        <span className="min-w-0">
          <span className={cx("display block text-xl font-bold leading-[1.05]", seasons.length === 1 && "sm:text-lg sm:leading-[1.05]")}>{t.team || C.UI.noTeam}</span>
          <span className="mt-1 block text-[13px] font-semibold tabular-nums">{first === last ? yearLabel(first) : C.CHAIR.span(yearLabel(first), yearLabel(last))}</span>
        </span>
      </div>
      <ol className="divide-y divide-line bg-surface px-4">
        {t.now ? <SeasonRow C={C} s={s} n={s.clock.s} ovr={overallOf(s.me.attrs)} up={overallOf(s.me.attrs) - before(s.clock.s)} rating={meanRating(s.season)} best={s.seasonBest} awards={[]} mates={matesOf(s).map((m) => m.n)} now /> : null}
        {t.lines.map((h, i) => (
          <SeasonRow key={h.s} late={i + (t.now ? 1 : 0) >= cut} C={C} s={s} n={h.s} ovr={h.ovr} up={h.ovr - before(h.s)} rating={h.rating} best={h.best} awards={h.awards} mates={h.mates ?? []} />
        ))}
      </ol>
    </li>
  );
}

function AwardsBoard({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const n = new Map<AwardId, number>();
  for (const a of s.history.flatMap((h) => h.awards)) n.set(a, (n.get(a) ?? 0) + 1);
  const q = QUEUES.reduce((a, b) => (rankOf(b, s.me.q[b].peak).index > rankOf(a, s.me.q[a].peak).index ? b : a), bestQueue(s));
  const { peak } = s.me.q[q];
  const r = rankOf(q, peak);
  return (
    <section className="panel p-4 sm:p-5">
      <h2 className="card-title">{C.SELF.awards}</h2>
      {n.size ? (
        <ul className="mt-2 divide-y divide-line">
          {[...n].map(([a, k]) => (
            <li key={a} className="flex items-center gap-3 py-2.5">
              <StarIcon className="size-6 shrink-0 text-amber-300" />
              <span className="min-w-0 flex-1 text-[15px] font-semibold text-ink">{C.AWARD[a]}</span>
              <span className="display text-xl font-bold tabular-nums text-ink">{k}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-2 text-[15px] text-sub">{C.SELF.awardsNone}</p>
      )}
      <div className="mt-3 flex items-center gap-3 border-t border-line pt-3">
        <RankBadge rank={r.badge} variant="menu" size="sm" />
        <span className="min-w-0 flex-1">
          <span className="block text-[13px] text-sub">{C.SELF.bestRank}</span>
          <span className="block text-[15px] font-semibold text-ink">{rankFull(C, r)}</span>
        </span>
        <span className="display text-xl font-bold tabular-nums text-ink">{num(C, peak)}</span>
      </div>
    </section>
  );
}

/** The seasons a phone opens with. */
const PHONE_SEASONS = 3;

export function CareerView({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const stays = staysOf(s).reverse();
  // The two columns end together: a short career leaves room under its seasons for the records, a longer one for the awards.
  const n = s.history.length;
  const [records, awards] = [<RecordsBoard key="records" C={C} s={s} />, <AwardsBoard key="awards" C={C} s={s} />];
  const under = n < 6 ? records : n < 15 ? awards : null;
  const parts = s.cards.length ? (["years", "numbers", "cards"] as const) : (["years", "numbers"] as const);
  const phone = usePhoneView(parts);
  // A phone opens with the latest seasons, whatever the team.
  const [all, setAll] = useState(false);
  const sizes = stays.map((t) => t.lines.length + (t.now ? 1 : 0));
  const total = sizes.reduce((a, b) => a + b, 0);
  const cutOf = (i: number) => (all ? total : PHONE_SEASONS - sizes.slice(0, i).reduce((a, b) => a + b, 0));
  return (
    <div className="space-y-4">
      <PhoneTabs label={C.NAV.page.career} value={phone.view} onChange={phone.setView} items={parts.map((x) => ({ value: x, label: C.PHONE[x] }))} />
      <div className={phone.only("years")}><LegacyLead C={C} s={s} /></div>
      <div className={cx("grid grid-cols-[minmax(0,1fr)] gap-4 max-sm:gap-0 xl:grid-cols-[minmax(0,1fr)_21.5rem]", phone.only("years", "numbers"))}>
        <section className="min-w-0">
          <h2 className="section-title mb-3 mt-1 max-sm:sr-only">{C.SELF.path}</h2>
          <ol className={cx("space-y-3", phone.only("years"))}>
            {stays.map((t, i) => (
              <StayBlock key={`${t.from}${t.team}`} C={C} s={s} t={t} cut={cutOf(i)} />
            ))}
          </ol>
          {total > PHONE_SEASONS && !all ? (
            <Button full className={cx("mt-3 sm:hidden", phone.only("years"))} onClick={() => setAll(true)}>
              {C.PHONE.more}
            </Button>
          ) : null}
          {under ? <div className={cx("mt-4 max-sm:mb-4 max-sm:mt-0", phone.only("numbers"))}>{under}</div> : null}
        </section>
        <div className={cx("min-w-0 space-y-4 xl:pt-11", phone.only("numbers"))}>
          <NumbersBoard C={C} s={s} />
          {[records, awards].filter((x) => x !== under)}
        </div>
      </div>
      {s.cards.length ? <div className={phone.only("cards")}><CardsBoard C={C} s={s} /></div> : null}
    </div>
  );
}
