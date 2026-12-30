"use client";

/** Player Career: the offers. Each one on its club's own colour, the same facts on the same lines, so they compare at a glance with each other and with what he has today. */

import { PhoneTabs } from "@/components/ui/PhoneTabs";
import { useState, type ReactNode } from "react";
import { PC_ORG, PC_TIME } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { seasonLabel } from "@/engine/player/calendar";
import { strengthPlace } from "@/engine/player/competeView";
import { overallOf } from "@/engine/player/growth";
import { counterChance } from "@/engine/player/offers";
import { clubCoach } from "@/engine/player/coaches";
import { strengthParts, teamFacility } from "@/engine/player/team";
import { ME, type Offer, type PlayerSave } from "@/engine/player/types";
import { Button } from "@/components/ui/Button";
import { CheckIcon } from "@/components/ui/icons";
import { CountryChip } from "@/components/ui/Badge";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { Crest, Ground, colorOfTeam } from "../compete/bits";
import { go, num, signed } from "../shared";
import { CoachIcon, CoachSeat, Fact, Seat, refOfOrg, roomOf } from "./parts";

type Best = Record<"strength" | "wage" | "seasons" | "tier", string | null>;
/** Which offer has the most of each thing; nobody, when they are level or there is only one. */
function bestOf(list: readonly Offer[]): Best {
  const top = (v: (o: Offer) => number): string | null => {
    const sorted = [...list].sort((a, b) => v(b) - v(a));
    return sorted.length > 1 && v(sorted[0]) > v(sorted[1]) ? sorted[0].id : null;
  };
  return { strength: top((o) => o.strength), wage: top((o) => o.wage), seasons: top((o) => o.seasons), tier: top((o) => o.tier ?? 0) };
}

/** One fact on its line. The best of the row takes the inverse of the club's colour. */
function Line({ label, best, children }: { label: string; best?: boolean; children: ReactNode }) {
  return (
    <div className="flex justify-between gap-x-3 border-t border-line px-4 py-2 max-sm:flex-col max-sm:items-start max-sm:py-1.5 sm:items-center sm:px-5">
      <dt className="shrink-0 text-[13px] text-sub">{label}</dt>
      <dd className={cx("min-w-0 text-[15px] font-semibold leading-snug sm:text-right", best ? "max-sm:-ml-2 sm:-mr-2 rounded bg-[var(--club-ink)] px-2 py-0.5 text-[var(--club)]" : "text-ink")}>{children}</dd>
    </div>
  );
}

/** What an offer says, worked out once for both shapes of the card. */
function offerView(s: PlayerSave, o: Offer) {
  const org = o.org ? s.scene.orgs[o.org] : null;
  const mates = (o.mates.length ? o.mates : (org?.ids ?? []).filter((id) => id !== ME).map((id) => s.scene.players[id]).filter(Boolean)).slice().sort((a, b) => b.o - a.o);
  // A starter takes the seat of the lowest of the three.
  const out = !o.mates.length && o.role === "starter" && mates.length > 2 ? mates.filter((p) => p.id !== s.rival.id).at(-1)?.id : null;
  return {
    ref: refOfOrg(s, o.org, o.name),
    team: mates.filter((p) => p.id !== out),
    left: offerLeft(s, o),
    against: s.team && o.why !== "renewal" ? o.strength - strengthParts(s).lineup : null,
    coach: org ? clubCoach(s, org) : null,
    place: o.kind === "org" ? strengthPlace(s, o.region, o.strength, o.org) : null,
    training: o.tier ? Math.round(PC_ORG.facility[o.tier - 1] * 100) : 0,
  };
}

export const offerLeft = (s: PlayerSave, o: Offer): number => (o.s - s.clock.s) * PC_TIME.weeks + o.w - s.clock.w;

export function Answer({ C, s, o, left, className }: { C: PlayerCopy; s: PlayerSave; o: Offer; left: number; className?: string }) {
  const T = C.TEAM;
  return (
    <div className={className}>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          className="club-button flex-1"
          onClick={() => {
            sfx.unlock();
            playerActions.accept(o.id);
            go("home");
          }}
        >
          {o.why === "renewal" ? T.renew : o.kind === "org" ? T.accept : T.join}
        </button>
        {o.kind === "org" && !o.countered ? (
          <button type="button" className="club-button club-button-quiet flex-1" onClick={() => playerActions.counter(o.id)}>
            {T.counter}
          </button>
        ) : null}
      </div>
      <p role="status" className="mt-2.5 text-[13px] leading-snug">
        {o.countered ? <span className="font-semibold">{o.countered === "won" ? T.counterWon : T.counterLost}. </span> : o.kind === "org" ? `${C.CLUB.odds(Math.round(counterChance(s, o) * 100))} ` : ""}
        {T.expires(left)}.
      </p>
      {o.from !== undefined ? <p className="mt-1.5 text-[13px] font-semibold leading-snug">{C.GOLDEN.startsIn(seasonLabel(o.from))}</p> : null}
    </div>
  );
}

/** The only offer there is: it takes the whole width, with the three side by side. */
function Solo({ C, s, o }: { C: PlayerCopy; s: PlayerSave; o: Offer }) {
  const T = C.TEAM;
  const K = C.CLUB;
  const { ref, team, left, against, place, training, coach } = offerView(s, o);
  return (
    <Ground c={colorOfTeam(ref)} className="on-club rise-in">
      <div className="flex flex-wrap items-center gap-x-8 gap-y-4 p-4 sm:p-6">
        <div className="flex min-w-0 flex-1 basis-80 items-center gap-4 sm:gap-6">
          <Crest t={ref} size="xl" />
          <div className="min-w-0">
            <h2 className="display text-balance text-[1.75rem] font-bold uppercase leading-[0.95] [overflow-wrap:anywhere] sm:text-[2.25rem] xl:text-[3rem]">{o.name}</h2>
            <p className="mt-2 text-[15px] font-semibold leading-snug">{K.kind[o.kind === "org" ? "org" : "loose"]}</p>
            <p className="mt-0.5 text-[15px] leading-snug">{T.why[o.why]}</p>
            {place ? <p className="mt-0.5 text-[15px] leading-snug">{K.strength(C.ARENA.nth(place), C.WIRE.region[o.region])}</p> : null}
            {o.whole ? (
              <p className="mt-2 flex items-center gap-2 text-[15px] font-semibold">
                <CheckIcon className="size-4 shrink-0" /> {T.whole}
              </p>
            ) : null}
          </div>
        </div>
        <p className="flex items-end gap-4 sm:block sm:text-right">
          <span className="display block text-[3.25rem] font-bold tabular-nums leading-[0.8] sm:text-[4.5rem]">{num(C, o.strength, 1)}</span>
          <span className="block text-[15px] font-semibold sm:mt-2.5">{against === null ? T.level : K.against(signed(C, against, 1))}</span>
        </p>
      </div>
      <ul aria-label={T.lineup} className={cx("grid gap-1.5 px-3 sm:px-4", team.length > 2 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3")}>
        <Seat C={C} me name={s.me.name} ovr={Math.floor(overallOf(s.me.attrs))} country={s.me.country} line={C.ARCH[s.me.archetype].n} foot={o.role === "starter" ? T.starter : T.sub} />
        {team.map((p) => (
          <Seat key={p.id} C={C} name={p.n} ovr={Math.floor(p.o)} country={p.c} line={C.ARCH[p.k].n} foot={roomOf(C, p)} />
        ))}
        {coach ? <CoachSeat C={C} coach={coach} /> : null}
      </ul>
      <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-5 p-4 sm:p-6">
        <dl className="flex min-w-0 flex-1 basis-80 flex-wrap gap-x-10 gap-y-4">
          <Fact label={T.lines.wage} note={o.wage ? C.UI.perWeek : undefined}>
            {o.wage ? `$${num(C, o.wage)}` : C.UI.none}
          </Fact>
          <Fact label={T.lines.term}>{o.seasons ? T.seasons(o.seasons) : K.noTerm}</Fact>
          {o.goal ? <Fact label={T.goal}>{C.OBJECTIVE[o.goal]}</Fact> : null}
          {training ? (
            <Fact label={T.structure} note={K.facility}>
              +{training}%
            </Fact>
          ) : null}
        </dl>
        <Answer C={C} s={s} o={o} left={left} className="w-full sm:w-80" />
      </div>
    </Ground>
  );
}

function OfferCard({ C, s, o, best, className }: { C: PlayerCopy; s: PlayerSave; o: Offer; best: Best; className?: string }) {
  const T = C.TEAM;
  const K = C.CLUB;
  const { ref, team, left, against, place, training, coach } = offerView(s, o);
  const row = "flex min-h-9 max-sm:min-h-7 items-center gap-2.5 text-[15px]";
  return (
    // Side by side, the cards share their eight lines: head, strength, lineup, wage, term, goal, training, answer.
    <li className={cx("min-w-0 md:row-span-8 md:mb-4 md:grid md:grid-rows-subgrid", className)}>
      <Ground c={colorOfTeam(ref)} className="on-club rise-in h-full md:row-span-8 md:grid md:grid-rows-subgrid">
        <div className="flex items-center gap-4 p-4 max-sm:py-3 sm:p-5">
          <Crest t={ref} size="lg" />
          <div className="min-w-0">
            <h2 className="display text-balance text-2xl font-bold uppercase leading-[1] [overflow-wrap:anywhere]">{o.name}</h2>
            <p className="mt-1.5 text-[15px] font-semibold leading-snug">{K.kind[o.kind === "org" ? "org" : "loose"]}</p>
            <p className="text-[15px] leading-snug">{T.why[o.why]}</p>
          </div>
        </div>
        <div className="flex items-end justify-between gap-4 border-t border-line px-4 py-3.5 max-sm:py-2.5 sm:px-5">
          <div>
            <p className="text-[13px] text-sub">{T.level}</p>
            <p className={cx("display mt-1 w-fit text-[2.75rem] font-bold tabular-nums leading-[0.9]", best.strength === o.id && "-ml-2 rounded-md bg-[var(--club-ink)] px-2 pb-1 pt-1.5 text-[var(--club)]")}>{num(C, o.strength, 1)}</p>
          </div>
          <p className="text-right text-[15px] font-semibold leading-snug">
            {against === null ? null : <span className="block">{K.against(signed(C, against, 1))}</span>}
            {place ? <span className="block">{K.regionPlace(C.ARENA.nth(place), C.WIRE.region[o.region])}</span> : null}
          </p>
        </div>
        <ul className="border-t border-line px-4 py-3 max-sm:py-2 sm:px-5" aria-label={T.lineup}>
          <li className={cx(row, "-mx-2 rounded-md bg-[var(--club-ink)] px-2 text-[var(--club)]")}>
            <span className="display w-7 text-lg font-bold tabular-nums">{Math.floor(overallOf(s.me.attrs))}</span>
            <span className="min-w-0 truncate font-semibold">{s.me.name}</span>
            <span className="ml-auto shrink-0 text-[13px] font-semibold">{o.role === "starter" ? T.starter : T.sub}</span>
          </li>
          {team.map((p) => (
            <li key={p.id} className={row}>
              <span className="display w-7 text-lg font-bold tabular-nums">{Math.floor(p.o)}</span>
              <span className="min-w-0 truncate font-semibold">{p.n}</span>
              {p.c ? <CountryChip code={p.c} /> : null}
              <span className="ml-auto shrink-0 text-[13px]">{roomOf(C, p)}</span>
            </li>
          ))}
          {coach ? (
            <li className={row}>
              <span className="grid w-7 place-items-center">
                <CoachIcon className="size-5" />
              </span>
              <span className="min-w-0 truncate font-semibold">{coach.n}</span>
              {coach.c ? <CountryChip code={coach.c} /> : null}
              <span className="ml-auto shrink-0 text-[13px]">{K.coachTag}</span>
            </li>
          ) : null}
          {o.whole ? (
            <li className="mt-1.5 flex items-center gap-2 text-[15px] font-semibold">
              <CheckIcon className="size-4 shrink-0" /> {T.whole}
            </li>
          ) : null}
        </ul>
        <dl className="grid grid-cols-2 sm:contents">
          <Line label={T.lines.wage} best={best.wage === o.id}>
            {o.wage ? T.wage(o.wage) : T.noContract}
          </Line>
          <Line label={T.lines.term} best={best.seasons === o.id}>
            {o.seasons ? T.seasons(o.seasons) : K.noTerm}
          </Line>
          <Line label={T.lines.goal}>{o.goal ? C.OBJECTIVE[o.goal] : K.noGoal}</Line>
          <Line label={T.structure} best={best.tier === o.id}>
            {training ? T.structureLine(training) : K.noFacility}
          </Line>
        </dl>
        <Answer C={C} s={s} o={o} left={left} className="border-t border-line p-4 sm:p-5" />
      </Ground>
    </li>
  );
}

/** What he has now, on one strip, to measure the offers against. */
function Today({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const T = C.TEAM;
  const t = s.team;
  if (!t) return null;
  const facility = Math.round(teamFacility(s) * 100);
  const facts: [string, string][] = [
    [C.CLUB.parts.lineup, num(C, strengthParts(s).lineup, 1)],
    [T.lines.role, t.role === "sub" ? T.sub : T.starter],
    [T.lines.wage, t.wage ? `$${num(C, t.wage)}` : C.UI.none],
    ...(t.endSeason === null ? [] : ([[T.lines.term, seasonLabel(t.endSeason)]] as [string, string][])),
    ...(facility ? ([[T.structure, `+${facility}%`]] as [string, string][]) : []),
  ];
  return (
    <section className="panel flex flex-wrap items-center gap-x-8 gap-y-3 p-4 max-sm:gap-y-2 max-sm:py-3 sm:px-5" aria-label={T.lines.now}>
      <div className="flex min-w-0 items-center gap-3">
        <Crest t={refOfOrg(s, t.org, t.name)} />
        <span className="min-w-0">
          <span className="block text-[13px] leading-tight text-sub">{T.lines.now}</span>
          <span className="display block truncate text-xl font-bold leading-tight text-ink">{t.name}</span>
        </span>
      </div>
      <dl className="flex flex-wrap gap-x-10 gap-y-3 max-sm:gap-x-5 max-sm:gap-y-1.5 sm:ml-auto">
        {facts.map(([k, v]) => (
          <div key={k}>
            <dt className="text-[13px] leading-tight text-sub">{k}</dt>
            <dd className="mt-0.5 text-[17px] font-semibold tabular-nums max-sm:text-[15px] leading-tight text-ink">{v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function Offers({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const T = C.TEAM;
  const best = bestOf(s.offers);
  const n = s.offers.length;
  // A phone reads one offer at a time.
  const [seen, setSeen] = useState<string | null>(null);
  const at = s.offers.find((o) => o.id === seen)?.id ?? s.offers[0]?.id;
  return (
    <div className="space-y-4">
      <Today C={C} s={s} />
      {n > 1 ? <PhoneTabs keepScroll label={C.TEAM.offers} value={at} onChange={setSeen} items={s.offers.map((o) => ({ value: o.id, label: o.name }))} /> : null}
      {n === 1 ? (
        <Solo C={C} s={s} o={s.offers[0]} />
      ) : (
        <ul className={cx("grid gap-4 md:grid-cols-2 md:gap-y-0", n > 2 && "xl:grid-cols-3")}>
          {s.offers.map((o) => (
            <OfferCard key={o.id} C={C} s={s} o={o} best={best} className={o.id === at ? undefined : "max-sm:hidden"} />
          ))}
        </ul>
      )}
      <div className={cx("flex flex-wrap items-center gap-x-4 gap-y-2", n > 1 && "md:!mt-0")}>
        <Button
          variant="ghost"
          onClick={() => {
            playerActions.decline();
            go("home");
          }}
        >
          {n > 1 ? C.CLUB.declineAll : T.decline}
        </Button>
        {s.team && s.offers.some((o) => o.why !== "renewal" && o.from === undefined) ? <span className="text-[15px] text-sub">{T.switchNote}</span> : null}
      </div>
    </div>
  );
}
