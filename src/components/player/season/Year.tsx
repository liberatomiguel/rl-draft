"use client";

/** Player Career: the season that just ended. How far he went, event by event, and how much he grew. */

import { PhoneTabs, usePhoneView } from "@/components/ui/PhoneTabs";
import type { PlayerCopy } from "@/content/playerCopy";
import { STATS } from "@/config/playerCareer";
import { ageAt, worldsOff } from "@/engine/player/calendar";
import { attrsAtStart, orgNamed, titlesBy } from "@/engine/player/profileView";
import type { EventRun, PlayerSave } from "@/engine/player/types";
import { orgById } from "@/data";
import { RankBadge } from "@/components/ui/RankBadge";
import { ChevronRightIcon } from "@/components/ui/icons";
import { cx } from "@/lib/util";
import { CarStage } from "../garage/CarStage";
import { Cup } from "../profile/art";
import { Field } from "../profile/Field";
import { Radar } from "../profile/Radar";
import { Delta, TeamMark, colorOf, eventName, num, placeText, rankOf, rankText, signed } from "../shared";

function Lead({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const { line, delta } = s.review!;
  const R = C.REVIEW;
  const S = C.SELF.review;
  const lost = line.stats.series - line.stats.seriesWon;
  const won = titlesBy(s.titles.filter((x) => x.s === line.s));
  const figures: [string, string][] = [
    [R.series, C.REVIEW.seriesLine(line.stats.seriesWon, lost)],
    [C.UI.rating, line.rating ? num(C, line.rating, 1) : C.UI.none],
    [C.PLAYER.stats.goals, num(C, line.stats.goals)],
    [C.PLAYER.stats.mvps, num(C, line.stats.mvps)],
  ];
  return (
    <Field c={colorOf(s)}>
      <div className="pointer-events-none absolute inset-x-0 top-0 h-36 overflow-hidden sm:h-72">
        <CarStage s={s} className="!absolute inset-y-0 right-0 w-[74%] max-sm:right-[-18%] sm:w-[52%]" />
      </div>
      <div className="relative p-4 max-sm:pt-24 sm:min-h-72 sm:p-6">
        <p className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[15px] font-semibold">
          <span>{C.UI.age(line.age ?? ageAt(line.s))}</span>
          {line.team ? (
            <span className="flex items-center gap-2">
              <span className="grid size-6 place-items-center rounded bg-[#0b1020]">
                <TeamMark id={line.org} name={line.team} size="xs" />
              </span>
              {line.team}
            </span>
          ) : null}
        </p>
        <h2 className="display mt-2 text-balance text-[2.25rem] font-bold uppercase leading-[0.95] sm:max-w-[54%] sm:text-[3.25rem]">{line.best ? `${placeText(C, line.best.kind, line.best.place)}, ${eventName(C, line.best.kind)}` : R.ended}</h2>
        {won.length ? (
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 sm:max-w-[56%]">
            {won.map(({ k, list }) => (
              <li key={k} className="flex items-center gap-1.5 text-[15px] font-bold">
                <Cup k={k} className="h-11 w-9 shrink-0" />
                {list.length > 1 ? `${list.length}x ${eventName(C, k)}` : eventName(C, k)}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-[17px]">{R.noTitles}</p>
        )}
        <div className="mt-5 flex items-end gap-4">
          <span className="display text-[4.5rem] font-bold tabular-nums leading-[0.76] sm:text-[8.5rem]">{Math.floor(line.ovr)}</span>
          <span className="pb-0.5 text-[15px]">
            <span className="block font-semibold">{C.UI.overall}</span>
            {Math.abs(delta) >= 0.05 ? <span className="display mt-1 block text-3xl font-bold tabular-nums leading-none">{signed(C, delta, 1)}</span> : null}
            <span className="block">{S.gained}</span>
          </span>
        </div>
      </div>
      <dl className="relative grid grid-cols-2 gap-x-6 gap-y-4 px-4 pb-4 max-sm:gap-y-2.5 sm:grid-cols-4 sm:px-6 sm:pb-6">
        {figures.map(([k, v]) => (
          <div key={k}>
            <dt className="text-[13px] font-semibold">{k}</dt>
            <dd className="display mt-1 text-[1.65rem] font-bold tabular-nums leading-none sm:text-[2rem]">{v}</dd>
          </div>
        ))}
      </dl>
    </Field>
  );
}

/** One event: what he won, or the shirt he played it in, and how far he went. */
function Run({ C, s, r, wide }: { C: PlayerCopy; s: PlayerSave; r: EventRun; wide?: boolean }) {
  const won = r.place === 1;
  return (
    <li className={cx("flex min-w-0 items-center rounded-lg", wide ? "gap-4 p-3 sm:p-4" : "gap-3 px-3 py-2", won ? "bg-amber-300/12" : "bg-white/[0.04]")}>
      {won || wide ? <Cup k={r.k} className={cx("shrink-0", wide ? "h-20 w-16" : "-my-1 size-11")} /> : <TeamMark id={orgNamed(s, r.team)} name={r.team} size="md" className="w-11" />}
      <span className="min-w-0 flex-1">
        <span className="block text-[15px] leading-tight text-sub [overflow-wrap:anywhere]">{eventName(C, r.k)}</span>
        <span className={cx("display block font-bold leading-tight", wide ? "text-3xl" : "text-lg", won ? "text-amber-200" : "text-ink")}>{placeText(C, r.k, r.place)}</span>
      </span>
      {r.rating ? (
        <span className="shrink-0 text-right">
          <span className="block text-[13px] text-sub">{C.UI.rating}</span>
          <span className={cx("display block font-bold tabular-nums leading-none text-ink", wide ? "text-2xl" : "text-base")}>{num(C, r.rating, 1)}</span>
        </span>
      ) : null}
    </li>
  );
}

/** The year as it was played: a column for each split, and Worlds under them. */
function Events({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const S = C.SELF.review;
  const runs = s.runs ?? [];
  const splits = [1, 2, 3].map((n) => ({ n, list: runs.filter((r) => r.split === n && r.k !== "worlds") })).filter((x) => x.list.length);
  const worlds = runs.find((r) => r.k === "worlds");
  return (
    <section className="panel p-4 sm:p-5">
      <h2 className="card-title">{S.events}</h2>
      {splits.length || worlds ? (
        <>
          <div className="mt-3 grid gap-x-3 gap-y-5 sm:grid-cols-3">
            {splits.map((x) => (
              <div key={x.n} className="min-w-0">
                <h3 className="mb-2 text-[15px] font-semibold text-ink">{C.UI.split(x.n)}</h3>
                <ol className="space-y-2">
                  {x.list.map((r, i) => (
                    <Run key={i} C={C} s={s} r={r} />
                  ))}
                </ol>
              </div>
            ))}
          </div>
          {worlds ? (
            <ol className="mt-3">
              <Run C={C} s={s} r={worlds} wide />
            </ol>
          ) : null}
        </>
      ) : (
        <p className="mt-2 text-[15px] text-sub">{S.eventsNone}</p>
      )}
    </section>
  );
}

function RankMove({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const S = C.SELF.review;
  const before = s.history[1]?.mmr;
  const [a, b] = [before === undefined ? null : rankOf("3v3", before), rankOf("3v3", s.review!.line.mmr)];
  return (
    <section className="panel p-4 sm:p-5">
      <h2 className="card-title">{S.rank}</h2>
      <div className="mt-3 flex items-center justify-center gap-3">
        {a && a.index !== b.index ? (
          <>
            <RankBadge rank={a.badge} variant="menu" className="!size-16 opacity-70" />
            <ChevronRightIcon className="size-5 shrink-0 text-faint" />
          </>
        ) : null}
        <RankBadge rank={b.badge} variant="menu" className="!size-28 max-sm:!size-20" />
      </div>
      <p className="mt-2 text-center">
        <span className="display block text-2xl font-bold leading-tight text-ink">{rankText(C, b.index)}</span>
        {b.sub ? <span className="block text-[15px] font-semibold text-ink">{C.division(b.sub)}</span> : null}
        <span className="block text-[15px] tabular-nums text-sub">{S.peak(num(C, s.review!.line.mmr))}</span>
        {before !== undefined ? (
          <span className="block text-[15px] font-semibold">
            <Delta v={s.review!.line.mmr - before} digits={0} suffix=" MMR" />
          </span>
        ) : null}
      </p>
    </section>
  );
}

function Growth({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const { line } = s.review!;
  const from = attrsAtStart(s);
  const list = [...STATS].sort((a, b) => line.attrs[b] - from[b] - (line.attrs[a] - from[a]));
  return (
    <section className="panel p-4 sm:p-5">
      <h2 className="card-title">{C.SELF.review.growth}</h2>
      <div className="mt-2 grid items-center gap-x-6 gap-y-3 sm:grid-cols-[20rem_minmax(0,1fr)]">
        <Radar C={C} attrs={line.attrs} from={from} tone={colorOf(s).accent} className="mx-auto w-full max-w-80 max-sm:max-w-60" />
        <ul className="grid gap-x-10 border-line sm:border-t lg:grid-cols-2">
          {list.map((k) => (
            <li key={k} className="flex items-baseline gap-3 border-b border-line py-3 max-sm:py-2">
              <span className="min-w-0 flex-1 truncate text-[15px] text-ink">{C.ATTR[k]}</span>
              <span className="text-[15px] font-semibold">
                <Delta v={line.attrs[k] - from[k]} />
              </span>
              <span className="display w-9 text-right text-xl font-bold tabular-nums leading-none text-ink">{Math.floor(line.attrs[k])}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Year({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const S = C.SELF.review;
  const { worlds } = s.review!;
  const champion = s.worldsWinners.find((w) => w.s === s.clock.s);
  const phone = usePhoneView(["year", "events", "growth"] as const);
  return (
    <div className="space-y-4">
      <PhoneTabs label={C.REVIEW.steps.season} value={phone.view} onChange={phone.setView} items={[{ value: "year", label: C.PHONE.year }, { value: "events", label: C.PHONE.events }, { value: "growth", label: C.PHONE.growth }]} />
      <div className={phone.only("year")}><Lead C={C} s={s} /></div>
      <div className={cx("grid grid-cols-[minmax(0,1fr)] items-start gap-4 lg:grid-cols-[minmax(0,1fr)_19rem]", phone.only("events", "growth"))}>
        <div className={cx("min-w-0", phone.only("events"))}><Events C={C} s={s} /></div>
        <div className="grid gap-4 sm:max-lg:grid-cols-2">
          <div className={cx("grid", phone.only("growth"))}><RankMove C={C} s={s} /></div>
          {worlds ? (
            <section className={cx("panel flex flex-col items-center p-4 text-center sm:p-5", phone.only("events"))}>
              <h2 className="card-title self-start">{S.champions}</h2>
              <div className="mt-3 flex items-center gap-4">
                <Cup k="worlds" className="h-28 w-20" />
                <TeamMark id={champion?.ref && orgById.has(champion.ref) ? champion.ref : null} name={worlds} size="lg" className="!size-20" />
              </div>
              <p className="display mt-2 text-2xl font-bold leading-tight text-ink">{worlds}</p>
            </section>
          ) : worldsOff(s.clock.s) ? (
            <section className={cx("panel flex flex-col items-center p-4 text-center sm:p-5", phone.only("events"))}>
              <h2 className="card-title self-start">{C.EVENT.worlds}</h2>
              <Cup k="worlds" className="mt-3 h-28 w-20 opacity-40 grayscale" />
              <p className="display mt-2 text-2xl font-bold leading-tight text-ink">{C.ARENA.off}</p>
              <p className="mt-1 text-[15px] text-sub">{C.ARENA.offWhy}</p>
            </section>
          ) : null}
        </div>
      </div>
      <div className={phone.only("growth")}><Growth C={C} s={s} /></div>
    </div>
  );
}
