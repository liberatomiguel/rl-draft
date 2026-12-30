"use client";

/** Player Career: a tournament that ended. The placement on the team's colour with the road through it; then what it means for the season, how he played, the race for the MVP and what he takes home. */

import { PhoneTabs, usePhoneView } from "@/components/ui/PhoneTabs";
import { useEffect, type CSSProperties, type ReactNode } from "react";
import { PC_CUPS } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { homeRegion, meaningOf, raceOf, strongest, type Meaning } from "@/engine/player/competeView";
import { mvpRace } from "@/engine/player/awards";
import { nextWeek } from "@/engine/player/calendar";
import { standing } from "@/engine/player/bracket";
import { isCup, isSolo, sideOf, soloSide } from "@/engine/player/events";
import { BOX } from "@/engine/player/match";
import type { EventReport, MvpRow, PlayerSave, SeriesLine } from "@/engine/player/types";
import { Hint } from "@/components/ui/Hint";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { TrophyIcon } from "@/components/ui/icons";
import { formatMoney } from "@/lib/format";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { Crest, Dock, Ground, colorOfTeam } from "../compete/bits";
import { Row } from "../compete/Rlcs";
import { dayText } from "../compete/day";
import { Paper, isBigEvent } from "../event/BigStage";
import { Draw, drawnOf } from "../event/Bracket";
import { FieldRow } from "../home/Lead";
import { Gains, TeamMark, colorOf, compact, eventName, go, num } from "../shared";

/** A real org's id, whatever the report kept. */
const refOf = (s: PlayerSave, id: string | null, n: string) => ({ id: id && (/^(duel|duo):/.test(id) || s.scene.orgs[id]?.real) ? id : null, n });
/** Whose report it is: his team, or himself in a 1v1 cup. */
const mineOf = (s: PlayerSave, r: EventReport) => (isSolo(r.kind) ? { id: soloSide(s).id, n: r.team } : refOf(s, s.team?.org ?? null, r.team));
const groundOf = (s: PlayerSave, r: EventReport) => (isSolo(r.kind) ? colorOf(s) : colorOfTeam(mineOf(s, r)));

/** The road through the event: who he met, in order. A series won stands in the inverse of the colour. */
function Road({ C, s, list }: { C: PlayerCopy; s: PlayerSave; list: readonly SeriesLine[] }) {
  // One row where it fits; two level ones where it does not.
  const n = list.length;
  const cols = { "--wide": n > 8 ? Math.ceil(n / 2) : n, "--mid": n > 4 ? Math.ceil(n / 2) : n } as CSSProperties;
  return (
    <ol aria-label={C.REPORT.series} style={cols} className="grid grid-cols-3 gap-1.5 px-3 pb-3 sm:grid-cols-[repeat(var(--mid),minmax(0,15rem))] sm:px-4 sm:pb-4 lg:grid-cols-[repeat(var(--wide),minmax(0,15rem))]">
      {list.map((x) => {
        const won = x.w[0] > x.w[1];
        return (
          <li key={x.key} className={cx("club-day flex min-w-0 flex-col rounded-lg px-3 py-3 max-sm:px-2 max-sm:py-1.5", won && "club-day-today")}>
            <span className="truncate text-[13px] leading-tight">{C.roundName(x.round, x.roundNo, C.ROUND[x.round])}</span>
            <span className="mt-2.5 flex items-center justify-between gap-2 max-sm:mt-1">
              <Crest t={refOf(s, x.oppId, x.opp)} size="sm" />
              <span className="display text-[1.4rem] font-bold tabular-nums leading-none sm:text-[2rem]">
                {`${x.w[0]}:${x.w[1]}`}
                <span className="sr-only"> {won ? C.MATCH.seriesWon : C.MATCH.seriesLost}</span>
              </span>
            </span>
            <span className="mt-2.5 truncate text-[15px] font-semibold leading-tight max-sm:mt-1">{x.opp}</span>
            <span className="mt-0.5 text-[13px] leading-tight">{x.rival ? C.DEBRIEF.rivalHere : C.DEBRIEF.rated(num(C, x.rating, 1))}</span>
          </li>
        );
      })}
    </ol>
  );
}

function ReportLead({ C, s, r, good, onGo }: { C: PlayerCopy; s: PlayerSave; r: EventReport; good: boolean; onGo: () => void }) {
  const R = C.REPORT;
  const D = C.DEBRIEF;
  const t = mineOf(s, r);
  const qual = r.kind === "qualifier";
  const first = s.event ? standing(s.event)[0] : null;
  const champ = first && first.n === r.champion ? refOf(s, first.id, first.n) : { id: null, n: r.champion };
  return (
    <Ground c={groundOf(s, r)} className="rise-in relative overflow-hidden">
      {isBigEvent(r.kind) ? <TrophyIcon className="pointer-events-none absolute -right-8 -top-10 -z-[1] size-72 opacity-15 sm:size-[26rem]" /> : null}
      {isBigEvent(r.kind) && r.place === 1 ? <Paper /> : null}
      <div className="flex flex-wrap items-center gap-x-8 gap-y-5 p-4 sm:p-6">
        <div className="flex min-w-0 flex-1 basis-80 items-center gap-4 sm:gap-6">
          <Crest t={t} size="xl" />
          <div className="min-w-0">
            <h1 className={cx("display text-balance font-bold uppercase leading-[0.9]", qual ? "text-[2rem] sm:text-[3.5rem]" : "text-[2.25rem] sm:text-[5rem]")}>{qual ? (r.qualified ? R.qualified : R.notQualified) : r.place === 1 ? (r.kind === "worlds" ? C.SHOW.worldChampion : r.kind === "major" ? C.SHOW.majorChampion : isSolo(r.kind) ? C.EARLY.champion : R.champions) : C.place(r.place)}</h1>
            <p className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[15px] leading-snug">
              <span className="font-semibold">{eventName(C, r.kind, r.split)}</span>
              <span>{isSolo(r.kind) ? C.EARLY.among(r.teams) : D.of(r.team, r.teams)}</span>
              {r.place === 1 || qual ? null : (
                <span className="flex items-center gap-2">
                  <Crest t={champ} size="xs" /> {R.champion(r.champion)}
                </span>
              )}
            </p>
          </div>
        </div>
        {r.played ? (
          <p className="flex items-end gap-3 sm:block sm:text-right">
            <span className="display block text-[3.5rem] font-bold tabular-nums leading-[0.8] sm:text-[5rem]">{num(C, r.rating, 1)}</span>
            <span className="block text-[15px] font-semibold sm:mt-2.5">{r.mvp ? R.mvp : D.yourRating}</span>
          </p>
        ) : (
          <p className="max-w-56 text-[15px] font-semibold leading-snug sm:text-right">{R.bench}</p>
        )}
      </div>
      {r.series.length ? <Road C={C} s={s} list={r.series} /> : null}
      <div className={cx("px-4 pb-5 max-sm:hidden sm:px-6 sm:pb-6", good && "pt-1")}>
        <button type="button" autoFocus className="club-button" onClick={onGo}>
          {R.on}
        </button>
      </div>
    </Ground>
  );
}

const verdict = (C: PlayerCopy, s: PlayerSave, m: Meaning, r: EventReport): { title: ReactNode; text: ReactNode } => {
  const D = C.DEBRIEF;
  const A = C.ARENA;
  if (m.k === "regional") {
    const at = nextWeek(r.w + 1, s.clock.s, (i) => i.official === "regional");
    return { title: D.regional, text: at ? D.regionalD(dayText(C, s, at.w)) : "" };
  }
  if (m.k === "nextQualifier") {
    const at = nextWeek(r.w + 1, s.clock.s, (i) => i.official === "qualifier");
    return { title: D.nextQualifier, text: at ? D.nextQualifierD(dayText(C, s, at.w)) : "" };
  }
  if (m.k === "amateur") return { title: D.amateur(A.nth(m.place)), text: m.next ? A.toCup(m.next.need, C.EVENT[m.next.cup]) : D.amateurTop };
  if (m.k === "race") {
    const to = m.to === "major" ? D.major(r.split) : D.worlds;
    return { title: m.settled ? (m.in ? D.going(to) : D.notGoing(to)) : m.in ? D.inside(to) : D.outside(to), text: A.gap(m.in, m.gap, m.slots) };
  }
  return { title: D.over, text: D.overD };
};

/** What it does to his season: the verdict, and the race around his place. */
function Season({ C, s, r, m }: { C: PlayerCopy; s: PlayerSave; r: EventReport; m: Meaning | null }) {
  if (!m) return null;
  const { title, text } = verdict(C, s, m, r);
  const race = m.k === "race" ? raceOf(s, homeRegion(s), m.to === "major" ? "split" : "season") : null;
  const seats = race ? Math.max(0, ...race.rows.filter((x) => x.in).map((x) => x.place)) : 0;
  // His place and the seats' edge, with who stands beside them.
  const around = race?.mine ? race.rows.filter((x) => x.place <= 1 || Math.abs(x.place - race.mine!.place) <= 1 || Math.abs(x.place - seats - 0.5) <= 1.5).slice(0, 8) : [];
  const cup = m.k === "amateur" ? m.next : null;
  // The strongest of the region wait for him at the Regional.
  const field = m.k === "regional" ? strongest(s, homeRegion(s)).slice(0, 7).map(([id]) => sideOf(s, id)).map((t) => ({ id: t.real ? t.id : null, n: t.n, me: false })) : [];
  return (
    <section className="panel p-4 sm:p-5">
      <h2 className="card-title">{C.DEBRIEF.season}</h2>
      <p className="display mt-3 text-balance text-2xl font-bold leading-[1.05] text-ink sm:text-[2rem]">{title}</p>
      <p className="mt-2 text-[15px] leading-snug text-sub">{text}</p>
      {field.length ? (
        <div className="mt-5">
          <p className="mb-2 text-[13px] text-sub">{C.ARENA.toBeat}</p>
          <FieldRow teams={field} max={7} size="sm" />
        </div>
      ) : null}
      {cup ? <ProgressBar value={s.prospect / PC_CUPS.need[cup.cup]} tone="gold" className="mt-4" label={C.EVENT[cup.cup]} /> : null}
      {race && around.length ? (
        <ol className="mt-4">
          {around.map((x, i) => [
            i && x.place - around[i - 1].place > 1 ? <li key={`gap${x.place}`} aria-hidden className="mx-2 my-1 border-t border-dashed border-line-strong" /> : null,
            <Row key={x.id} C={C} r={x} top={race.rows[0].p} blank={race.blank} />,
            x.place === seats ? (
              <li key="line" className="my-1.5 flex items-center gap-3 px-2 text-[13px] font-semibold text-ink">
                <span>{C.ARENA.line(race.slots, m.k === "race" ? m.to : "worlds")}</span>
                <span aria-hidden className="h-0.5 flex-1 bg-ink" />
              </li>
            ) : null,
          ])}
        </ol>
      ) : null}
    </section>
  );
}

/** The race for the MVP, with him in it wherever he finished. */
function Race({ C, rows }: { C: PlayerCopy; rows: readonly MvpRow[] }) {
  if (!rows.length) return null;
  const five = rows.slice(0, 5);
  const me = rows.findIndex((x) => x.me);
  const list = me >= 5 ? [...five.slice(0, 4), rows[me]] : five;
  return (
    <section className="panel p-4 sm:p-5">
      <h2 className="card-title flex items-center gap-1.5">
        {C.DEBRIEF.mvpRace}
        <Hint label={C.DEBRIEF.mvpRace}>{C.DEBRIEF.mvpHint}</Hint>
      </h2>
      <ol className="mt-3">
        {list.map((x) => {
          const no = rows.indexOf(x) + 1;
          const first = no === 1;
          return (
            <li key={`${x.n}:${x.team}`} className={cx("flex items-center gap-3 rounded-md px-2", first ? "py-3" : "min-h-12 py-1.5", x.me && "bg-picked")}>
              <span className={cx("display w-6 shrink-0 text-right font-bold tabular-nums leading-none", first ? "text-2xl text-ink" : "text-lg text-sub")}>{no}</span>
              <TeamMark id={x.id} name={x.team} size={first ? "md" : "sm"} className="shrink-0" />
              <span className="min-w-0 flex-1">
                <span className={cx("block truncate leading-tight", first ? "text-xl font-semibold text-ink" : x.me ? "text-[15px] font-semibold text-ink" : "text-[15px] text-ink")}>{x.n}</span>
                <span className="block truncate text-[13px] leading-tight text-sub">{`${x.team}, ${C.place(x.place).toLowerCase()}`}</span>
              </span>
              {first ? <TrophyIcon className="size-5 shrink-0 text-amber-300" /> : null}
              <span className={cx("display shrink-0 font-bold tabular-nums leading-none text-ink", first ? "text-3xl" : "text-xl")}>{num(C, x.rating, 1)}</span>
            </li>
          );
        })}
      </ol>
      {me < 0 ? <p className="mt-2 px-2 text-[15px] text-sub">{C.DEBRIEF.noVotes}</p> : null}
    </section>
  );
}

const SUM = ["goals", "assists", "saves", "shots", "demos"] as const;

/** His numbers in the event, and what to work on. */
function Played({ C, r }: { C: PlayerCopy; r: EventReport }) {
  const D = C.DEBRIEF;
  if (!r.played || !r.series.length) return null;
  const games = r.series.reduce((a, x) => a + x.w[0] + x.w[1], 0);
  const sum = (k: keyof typeof BOX) => r.series.reduce((a, x) => a + x.box[BOX[k]], 0);
  const best = [...r.series].sort((a, b) => b.rating - a.rating)[0];
  return (
    <section className="panel p-4 sm:p-5">
      <div className="flex items-end justify-between gap-4">
        <h2 className="card-title">{D.played}</h2>
        <span className="text-[15px] text-sub">{D.games(games)}</span>
      </div>
      <table className="mt-3 w-full text-[15px] tabular-nums">
        <thead>
          <tr className="text-right text-[13px] text-sub">
            <th scope="col" className="pb-1 text-left font-normal">
              <span className="sr-only">{D.played}</span>
            </th>
            <th scope="col" className="w-20 pb-1 font-normal">
              {D.total}
            </th>
            <th scope="col" className="w-24 pb-1 font-normal">
              {D.perGame}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {SUM.map((k) => (
            <tr key={k} className="text-right">
              <th scope="row" className="py-2 text-left font-normal text-ink">
                {C.MATCH.box[k]}
              </th>
              <td className="display text-xl font-bold leading-none text-ink">{num(C, sum(k))}</td>
              <td className="text-ink">{num(C, sum(k) / Math.max(1, games), 1)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3 text-[15px] leading-snug text-ink">
        {best && r.series.length > 1 ? `${D.bestSeries(best.opp, num(C, best.rating, 1))} ` : ""}
        <span className="font-semibold">{C.REPORT.next(C.ATTR[r.next])}.</span>
      </p>
    </section>
  );
}

/** What he takes home, on one strip: the money leads, what he learned closes it. */
function Takings({ C, r }: { C: PlayerCopy; r: EventReport }) {
  const R = C.REPORT;
  const list: [string, string][] = [
    ...(r.points ? ([[isCup(r.kind) ? C.DEBRIEF.cupPoints : C.DEBRIEF.rlcsPoints, `+${num(C, r.points)}`]] as [string, string][]) : []),
    ...(r.fans ? ([[R.fans, `+${compact(C, r.fans)}`]] as [string, string][]) : []),
    ...(Math.round(r.rep) > 0 ? ([[R.rep, `+${Math.round(r.rep)}`]] as [string, string][]) : []),
  ];
  const learned = Object.keys(r.growth).length > 0;
  if (!r.prize && !list.length && !learned) return null;
  return (
    <dl className="panel flex flex-wrap items-end gap-x-10 gap-y-4 p-4 max-sm:gap-x-4 max-sm:gap-y-3 max-sm:py-3 sm:px-5">
      {r.prize ? (
        <div>
          <dt className="text-[13px] leading-tight text-sub">{R.prize}</dt>
          <dd className="display mt-1.5 text-2xl font-bold tabular-nums leading-none text-good sm:text-[2.5rem] sm:leading-[0.85]">{formatMoney(r.prize)}</dd>
        </div>
      ) : null}
      {list.map(([k, v]) => (
        <div key={k}>
          <dt className="text-[13px] leading-tight text-sub">{k}</dt>
          <dd className="display mt-1.5 text-2xl font-bold tabular-nums leading-none text-ink">{v}</dd>
        </div>
      ))}
      {learned ? (
        <div className="sm:ml-auto">
          <dt className="text-[13px] leading-tight text-sub">{R.growth}</dt>
          <dd className="mt-1.5">
            <Gains C={C} g={r.growth} className="!text-[15px]" />
          </dd>
        </div>
      ) : null}
    </dl>
  );
}

export function Report({ C, s, r }: { C: PlayerCopy; s: PlayerSave; r: EventReport }) {
  const good = (r.place === 1 && r.kind !== "qualifier") || Boolean(r.qualified);
  useEffect(() => {
    (good ? sfx.win : sfx.lose)();
  }, [good]);
  const on = () => {
    playerActions.closeReport();
    go("home");
  };
  // A race's table is long: his numbers go beside it.
  const m = meaningOf(s, r);
  const beside = m?.k === "race" || !m;
  const phone = usePhoneView(["race", "played", "mvp"] as const);
  const rows = r.mvpRace ?? (s.event ? mvpRace(s, s.event, r.series) : []);
  const under = beside || !rows.length;
  return (
    <div className="mx-auto max-w-6xl space-y-4 px-3 py-4 max-sm:space-y-3 sm:px-4 sm:py-6">
      <ReportLead C={C} s={s} r={r} good={good} onGo={on} />
      <Takings C={C} r={r} />
      {s.event && s.event.key === r.key ? <Draw C={C} d={drawnOf(s, s.event)} /> : null}
      {!m && !rows.length ? <Played C={C} r={r} /> : <>
      <PhoneTabs keepScroll label={C.REPORT.on} value={phone.view} onChange={phone.setView} items={(rows.length ? (["race", "played", "mvp"] as const) : (["race", "played"] as const)).map((x) => ({ value: x, label: C.PHONE[x] }))} />
      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-4 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <div className={cx("space-y-4", under ? phone.only("race") : phone.only("race", "played"))}>
          <div className={cx("empty:hidden", phone.only("race"))}><Season C={C} s={s} r={r} m={m} /></div>
          {under ? null : <div className={phone.only("played")}><Played C={C} r={r} /></div>}
        </div>
        <div className={cx("space-y-4", under ? phone.only("mvp", "played") : phone.only("mvp"))}>
          <div className={cx("empty:hidden", phone.only("mvp"))}><Race C={C} rows={rows} /></div>
          {under ? <div className={phone.only("played")}><Played C={C} r={r} /></div> : null}
        </div>
      </div>
      </>}
      <Dock c={groundOf(s, r)}>
        <button type="button" className="club-button w-full" onClick={on}>
          {C.REPORT.on}
        </button>
      </Dock>
    </div>
  );
}
