"use client";

/** Player Career: the awards night. The award of the night on its winner's colour, then the others, and him wherever he is. */

import { useCallback, useState } from "react";
import { PhoneTabs, usePhoneView } from "@/components/ui/PhoneTabs";
import type { PlayerCopy } from "@/content/playerCopy";
import type { GalaAward, Nominee, PlayerSave } from "@/engine/player/types";
import { Badge } from "@/components/ui/Badge";
import { cx } from "@/lib/util";
import { teamColor } from "../profile/Career";
import { Field } from "../profile/Field";
import { TeamMark, num } from "../shared";
import { Golden } from "./Golden";
import { whyOf } from "./why";

/** One line of a nominee, under the winner. */
function Other({ C, n, on }: { C: PlayerCopy; n: Nominee; on?: boolean }) {
  return (
    <li className={cx("flex min-w-0 items-center gap-3 rounded-lg px-2.5 py-2", n.me ? (on ? "club-day-today" : "picked") : on ? "club-day" : "")}>
      {on ? (
        <span className="grid size-9 shrink-0 place-items-center rounded-md bg-[#0b1020]">
          <TeamMark id={n.org} name={n.team} size="sm" />
        </span>
      ) : (
        <TeamMark id={n.org} name={n.team} size="sm" />
      )}
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[15px] font-semibold">{n.n}</span>
        <span className={cx("block truncate text-[13px]", !on && "text-sub")}>{n.me ? C.SELF.review.nominated : n.team}</span>
      </span>
      <span className="display shrink-0 text-lg font-bold tabular-nums leading-none">{n.per === undefined ? num(C, n.pts) : num(C, n.per, 2)}</span>
    </li>
  );
}

function Main({ C, s, a }: { C: PlayerCopy; s: PlayerSave; a: GalaAward }) {
  const S = C.SELF.review;
  const w = a.list[0];
  return (
    <Field c={teamColor(s, w.team, w.org)} className="rise-in grid gap-5 p-4 sm:p-7 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)] lg:items-center">
      <div className="flex min-w-0 items-center gap-4 max-sm:items-start sm:gap-7">
        <span className="grid size-20 shrink-0 place-items-center rounded-2xl bg-[#0b1020] sm:size-44">
          <TeamMark id={w.org} name={w.team} size="lg" className="!size-16 sm:!size-32" />
        </span>
        <div className="min-w-0">
          <p className="text-[15px] font-semibold sm:text-[17px]">{C.AWARD[a.id]}</p>
          <h2 className="display mt-1.5 break-words text-[2rem] font-bold leading-[0.9] sm:text-[4.25rem]">{w.n}</h2>
          <p className="mt-2 text-[17px] font-semibold">{w.me ? S.won : w.team}</p>
          <dl className="mt-4 flex flex-wrap gap-x-7 gap-y-2">
            {whyOf(C, w).map(([k, v]) => (
              <div key={k}>
                <dt className="text-[13px]">{k}</dt>
                <dd className="display text-2xl font-bold tabular-nums leading-none">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
      {a.list.length > 1 ? (
        <div className="min-w-0">
          <h3 className="mb-2 text-[15px] font-semibold">{S.also}</h3>
          <ol className="space-y-1.5">
            {a.list.slice(1, 5).map((n, i) => (
              <Other key={`${n.n}${i}`} C={C} n={n} on />
            ))}
          </ol>
        </div>
      ) : null}
    </Field>
  );
}

/** The three of the season, side by side. */
function Dream({ C, a }: { C: PlayerCopy; a: GalaAward }) {
  const rest = a.list.slice(3).filter((n) => n.me);
  return (
    <section className="panel p-4 sm:p-5">
      <h2 className="card-title">{C.AWARD[a.id]}</h2>
      <ol className="mt-3 grid grid-cols-3 gap-2 sm:gap-4">
        {a.list.slice(0, 3).map((n, i) => (
          <li key={`${n.n}${i}`} className={cx("flex min-w-0 flex-col items-center gap-2 rounded-xl px-2 py-4 text-center max-sm:gap-1 max-sm:py-2.5", n.me ? "picked" : "bg-white/[0.04]")}>
            <TeamMark id={n.org} name={n.team} size="lg" className="!size-11 sm:!size-20" />
            <span className="display w-full truncate text-lg font-bold leading-tight text-ink sm:text-2xl">{n.n}</span>
            <span className="w-full truncate text-[13px] text-sub">{n.me ? C.UI.you : n.team}</span>
          </li>
        ))}
      </ol>
      {rest.length ? (
        <ol className="mt-2">
          {rest.map((n) => (
            <Other key={n.n} C={C} n={n} />
          ))}
        </ol>
      ) : null}
    </section>
  );
}

/** The best attacker and the best defender: each on the colour of his club, with what won it. */
function Side({ C, s, a }: { C: PlayerCopy; s: PlayerSave; a: GalaAward }) {
  const [w, ...rest] = a.list;
  return (
    <Field c={teamColor(s, w.team, w.org)} className="min-w-0 p-4 sm:p-6">
      <h2 className="text-[17px] font-semibold">{C.AWARD[a.id]}</h2>
      <div className="mt-3 flex min-w-0 items-center gap-4">
        <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-[#0b1020] sm:size-24">
          <TeamMark id={w.org} name={w.team} size="lg" className="!size-12 sm:!size-18" />
        </span>
        <div className="min-w-0">
          <p className="display break-words text-[2rem] font-bold leading-[0.9] sm:text-[2.75rem]">{w.n}</p>
          <p className="mt-1.5 text-[15px] font-semibold">{w.me ? C.SELF.review.won : w.team}</p>
        </div>
      </div>
      <dl className="mt-4 flex flex-wrap gap-x-7 gap-y-2">
        {whyOf(C, w, a.id).slice(0, 3).map(([k, v]) => (
          <div key={k}>
            <dt className="text-[13px]">{k}</dt>
            <dd className="display text-2xl font-bold tabular-nums leading-none">{v}</dd>
          </div>
        ))}
      </dl>
      <ol className="mt-4 space-y-1.5">
        {rest.map((n) => (
          <Other key={n.n} C={C} n={n} on />
        ))}
      </ol>
    </Field>
  );
}

function Small({ C, a }: { C: PlayerCopy; a: GalaAward }) {
  const [w, ...rest] = a.list;
  return (
    <section className="panel p-4 sm:p-5">
      <div className="flex items-center justify-between gap-3">
        <h2 className="card-title">{C.AWARD[a.id]}</h2>
        {w.me ? <Badge tone="gold">{C.UI.you}</Badge> : null}
      </div>
      <div className="mt-3 flex items-center gap-4">
        <TeamMark id={w.org} name={w.team} size="lg" className="!size-16 max-sm:!size-11" />
        <span className="min-w-0">
          <span className="display block truncate text-2xl font-bold leading-tight text-ink">{w.n}</span>
          <span className="block truncate text-[15px] text-sub">{w.team}</span>
          <span className="block text-[13px] text-sub">{C.REVIEW.reason(w.pts, num(C, w.rating, 1), w.titles)}</span>
        </span>
      </div>
      {rest.length ? (
        <ol className="mt-3 border-t border-line pt-2">
          {rest.slice(0, 4).map((n, i) => (
            <Other key={`${n.n}${i}`} C={C} n={n} />
          ))}
        </ol>
      ) : null}
    </section>
  );
}

export function Gala({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const { gala, top } = s.review!;
  const [told, setTold] = useState(false);
  const tell = useCallback(() => setTold(true), []);
  // The Golden Boost opens the night. A review from before the list opens with what he won, or the biggest award there is.
  const single = gala.filter((a) => a.id !== "dream");
  const main = (top?.length ? undefined : single.find((a) => a.list[0]?.me)) ?? single.find((a) => a.id === "mvp") ?? single[0];
  const dream = gala.find((a) => a.id === "dream");
  // The ones he is in come first.
  const sides = gala.filter((a) => a.id === "attacker" || a.id === "defender");
  const others = single.filter((a) => a !== main && !sides.includes(a)).sort((a, b) => Number(b.list.some((n) => n.me)) - Number(a.list.some((n) => n.me)));
  // The other awards would give the winner away.
  const open = told || !top?.length || main?.id !== "mvp";
  const parts = open && (dream || sides.length || others.length) ? (["night", "others"] as const) : (["night"] as const);
  const phone = usePhoneView(parts);
  return (
    <div className="space-y-4">
      {parts.length > 1 && main ? <PhoneTabs label={C.REVIEW.steps.season} value={phone.view} onChange={phone.setView} items={parts.map((x) => ({ value: x, label: x === "night" ? C.AWARD[main.id] : C.PHONE.awards }))} /> : null}
      {main ? <div className={phone.only("night")}>{top?.length && main.id === "mvp" ? <Golden C={C} s={s} top={top} onDone={tell} /> : <Main C={C} s={s} a={main} />}</div> : null}
      {open && sides.length ? (
        <div className={cx("grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-2", main && phone.only("others"))}>
          {sides.map((a) => (
            <Side key={a.id} C={C} s={s} a={a} />
          ))}
        </div>
      ) : null}
      {open && dream ? <div className={main ? phone.only("others") : undefined}><Dream C={C} a={dream} /></div> : null}
      {open && others.length ? (
        <div className={cx("grid grid-cols-[minmax(0,1fr)] items-start gap-4 max-sm:gap-2", main && phone.only("others"), others.length === 2 ? "md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]" : others.length > 2 && "md:grid-cols-3")}>
          {others.map((a) => (
            <Small key={a.id} C={C} a={a} />
          ))}
        </div>
      ) : null}
    </div>
  );
}
