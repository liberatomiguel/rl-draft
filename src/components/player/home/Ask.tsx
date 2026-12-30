"use client";

/**
 * Player Career: a decision (PC58). It is the lead of the home (PC79): what happened, and the answers side by side with
 * what each one changes. The week goes on when he has answered.
 */

import { useState, type ReactNode } from "react";
import { PC_ENERGY, STATS } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { mmrOfLevel } from "@/engine/player/ranked";
import { gameFx, settleFx, storyOf } from "@/engine/player/story";
import { callsOf, teamNameOk } from "@/engine/player/offers";
import type { Meet, PlayerSave, StoryFx, TrialTeam } from "@/engine/player/types";
import { CountryChip } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { RankBadge } from "@/components/ui/RankBadge";
import { formatMoneyDelta } from "@/lib/format";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { DealOffer } from "../Deals";
import { Offers } from "../team/Offers";
import { FriendCar } from "../friend/FriendCar";
import { Dock } from "../compete/bits";
import { Field } from "../profile/Field";
import { go, num, ovrText, rankOf, rankText } from "../shared";
import { AGAIN, DressMark, MakeCrest, NameField, dressColor, type Dress } from "../team/TeamBadge";
import { HeavyTap } from "@/components/ui/HeavyTap";

/** What an effect does, one thing on each line. */
export function fxLines(C: PlayerCopy, fx: StoryFx): { t: string; good: boolean }[] {
  const F = C.STORY.fx;
  const list: { t: string; good: boolean }[] = [];
  const add = (v: number | undefined, unit: string, digits = 0) => {
    if (v) list.push({ t: `${v > 0 ? "+" : ""}${num(C, v, digits)} ${unit}`, good: v > 0 });
  };
  if (fx.gear) list.push({ t: C.DAY.gear, good: true });
  if (fx.money) list.push({ t: formatMoneyDelta(fx.money), good: fx.money > 0 });
  add(fx.energy, F.energy);
  add(fx.mood, F.mood);
  if (fx.form) list.push({ t: fx.form > 0 ? C.STORY.formUp : C.STORY.formDown, good: fx.form > 0 });
  add(fx.chem, F.chem);
  add(fx.trust, F.trust);
  add(fx.fans, F.fans);
  for (const k of STATS) add(fx.attr?.[k], C.ATTR[k], 1);
  if (fx.mech) list.push({ t: F.mech, good: true });
  return list;
}

function Lines({ C, fx }: { C: PlayerCopy; fx: StoryFx }) {
  const list = fxLines(C, fx);
  if (!list.length) return <p className="text-[15px] text-sub">{C.DAY.nothingChanges}</p>;
  return (
    <ul className="space-y-0.5 text-[15px] font-semibold leading-snug">
      {list.map((x) => (
        <Effect key={x.t} x={x} />
      ))}
    </ul>
  );
}
/** The figure carries the colour, its name stays quiet. */
function Effect({ x }: { x: { t: string; good: boolean } }) {
  const tone = x.good ? "text-good" : "text-bad";
  const cut = /^[+-]/.test(x.t) ? x.t.indexOf(" ") : -1;
  if (cut < 0) return <li className={tone}>{x.t}</li>;
  return (
    <li className="font-normal text-sub">
      <span className={cx("font-semibold tabular-nums", tone)}>{x.t.slice(0, cut)}</span>
      {x.t.slice(cut)}
    </li>
  );
}

/** An answer: its words, then what follows from it. The whole tile is the button. */
function Answer({ title, onPick, disabled, children }: { title: string; onPick: () => void; disabled?: boolean; children: ReactNode }) {
  return (
    <HeavyTap disabled={disabled} onClick={onPick} className="group flex min-w-0 flex-col rounded-xl border border-line bg-white/[0.04] p-4 max-sm:p-3 text-left text-ink transition-colors hover:border-line-strong hover:bg-white/[0.08] disabled:opacity-50">
      <span className="display text-balance text-[1.25rem] font-bold leading-[1.05] sm:text-[1.375rem]">{title}</span>
      <span className="mt-3 block w-full flex-1 border-t border-line pt-3 max-sm:mt-2 max-sm:pt-2">{children}</span>
    </HeavyTap>
  );
}

const Points = ({ list }: { list: readonly string[] }) => (
  <span className="block space-y-1.5 text-[15px] leading-snug">
    {list.map((x) => (
      <span key={x} className="block">
        {x}
      </span>
    ))}
  </span>
);

/** The board of a decision: the question, and its answers under it (PC155: calm, no field of colour). */
function Stage({ title, text, who, children }: { title: string; text: string; /** Who is talking. */ who?: ReactNode; children: ReactNode }) {
  return (
    <section className="rise-in panel p-4 text-ink sm:p-6">
      <div className="flex items-center gap-4 sm:gap-6">
        {who}
        <div className={"min-w-0 flex-1"}>
          <h1 className="display text-balance text-[1.75rem] font-bold uppercase leading-[0.95] sm:text-[2.25rem]">{title}</h1>
          <p className={cx("mt-3 max-w-2xl text-[15px] leading-snug max-sm:mt-2 sm:text-[17px]", who ? "w-fit rounded-2xl rounded-tl-md bg-white/[0.07] px-4 py-2.5" : "text-sub")}>{text}</p>
        </div>
      </div>
      <div className="mt-4 sm:mt-5">{children}</div>
    </section>
  );
}

function StoryAsk({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const { id, p } = s.story.pending!;
  const D = C.DAY;
  const t = C.STORY.s[id];
  const def = storyOf(id)!;
  return (
    <Stage title={t.t} text={t.d(p)} who={id.startsWith("friend") && s.friend ? <FriendCar name={s.friend!.name} className="w-28 shrink-0 sm:w-60" /> : undefined}>
      <div className={cx("grid gap-3", def.choices.length > 2 ? "lg:grid-cols-3" : "sm:grid-cols-2")}>
        {def.choices.map((c, i) => (
          <Answer
            key={i}
            title={t.c[i]}
            onPick={() => {
              sfx.pick();
              playerActions.answer(i);
            }}
          >
            {c.game ? (
              <span className="block">
                <span className="block text-[15px] font-semibold">{C.STORY.game(c.game.bo, C.QUEUE[c.game.q])}</span>
                <span className="mt-3 grid grid-cols-2 gap-4">
                  {[true, false].map((won) => (
                    <span key={String(won)} className="block">
                      <span className="mb-1 block text-[13px] text-sub">{won ? D.ifWin : D.ifLose}</span>
                      <Lines C={C} fx={gameFx(s, c, won)} />
                    </span>
                  ))}
                </span>
              </span>
            ) : c.risk ? (
              <span className="block">
                <span className="block text-[15px] font-semibold">{D.risk(Math.round(c.risk.p * 100))}</span>
                <span aria-hidden className="mt-2 flex h-2 overflow-hidden rounded-full bg-bad/70">
                  <span className="block h-full bg-good" style={{ width: `${c.risk.p * 100}%` }} />
                </span>
                <span className="mt-3 grid grid-cols-2 gap-4">
                  <span className="block">
                    <span className="mb-1 block text-[13px] text-sub">{D.ifGood}</span>
                    <Lines C={C} fx={settleFx(s, c.risk.win)} />
                  </span>
                  <span className="block">
                    <span className="mb-1 block text-[13px] text-sub">{D.ifBad}</span>
                    <Lines C={C} fx={settleFx(s, c.risk.lose)} />
                  </span>
                </span>
              </span>
            ) : (
              <Lines C={C} fx={settleFx(s, c.fx)} />
            )}
          </Answer>
        ))}
      </div>
    </Stage>
  );
}

/** What his answer brought, on top of the next day. */
export function StoryResult({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const x = s.story.last;
  const t = x ? C.STORY.s[x.id] : undefined;
  if (!x || !t) return null;
  return (
    <section role="status" className="rise-in panel flex flex-wrap items-baseline gap-x-6 gap-y-1.5 px-4 py-3 text-ink">
      <h2 className="text-[17px] font-semibold">
        {t.c[x.choice]}
        {x.won === undefined ? null : <span className={cx("ml-2", x.won ? "text-good" : "text-bad")}>{storyOf(x.id)?.choices[x.choice]?.game ? (x.won ? C.STORY.gameWon : C.STORY.gameLost) : x.won ? C.STORY.good : C.STORY.bad}</span>}
      </h2>
      <ul className="flex flex-wrap gap-x-4 gap-y-1 text-[15px] font-semibold">
        {fxLines(C, x.fx).map((l) => (
          <li key={l.t} className={l.good ? "text-good" : "text-bad"}>
            {l.t}
          </li>
        ))}
      </ul>
    </section>
  );
}

/** One of the three: his rank, his name, his overall. */
function Seat({ C, name, country, o, you }: { C: PlayerCopy; name: string; country?: string; o: { ovr: ReactNode; mmr: number }; you?: boolean }) {
  const r = rankOf("3v3", o.mmr);
  return (
    <li className="club-day flex min-w-0 items-center gap-3 rounded-lg p-3 max-sm:py-2">
      <span className="grid size-14 shrink-0 place-items-center rounded-lg bg-[#0b1020] max-sm:size-11">
        <RankBadge rank={r.badge} variant="menu" size="sm" className="!size-12 max-sm:!size-9" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2 text-[17px] font-bold leading-tight">
          <span className="min-w-0 truncate">{name}</span>
          {country ? <CountryChip code={country} /> : null}
        </span>
        <span className="mt-0.5 block truncate text-[13px]">{you ? C.DAY.yourself : rankText(C, r.index)}</span>
      </span>
      <span className="display shrink-0 text-[2rem] font-bold tabular-nums leading-none max-sm:text-2xl">{o.ovr}</span>
    </li>
  );
}

/** The first team (PC123): whoever calls comes whole, and he says yes or not now. The name and the crest are theirs until he changes them. */
function MeetAsk({ C, s, m }: { C: PlayerCopy; s: PlayerSave; m: Meet }) {
  const D = C.DAY;
  const calls = callsOf(m);
  const dressOf = (i: number): Dress => ({ name: calls[i].team, });
  const [at, setAt] = useState(0);
  const [d, setD] = useState<Dress>(() => dressOf(0));
  const [own, setOwn] = useState(false);
  const x = calls[at];
  const [a, b] = x.mates;
  const c = dressColor(d);
  const ok = teamNameOk(s, d.name);
  const form = () => {
    sfx.unlock();
    playerActions.formTrio(at, d.name, d.crest);
    go("home");
  };
  const text = x.rating ? D.meetTrial(a.n, b.n, num(C, x.rating, 1)) : D.meetD(a.n, b.n);
  return (
    <div className="space-y-4">
      {calls.length > 1 ? (
        <div>
          <h2 className="card-title mb-2.5">{D.meetMany}</h2>
          <div role="radiogroup" aria-label={D.meetMany} className="grid grid-cols-2 gap-3 max-sm:gap-2">
            {calls.map((k, i) => (
              <button
                key={k.team}
                type="button"
                role="radio"
                aria-checked={i === at}
                onClick={() => (sfx.pick(), setAt(i), setD(dressOf(i)), setOwn(false))}
                className={cx("flex min-w-0 items-center gap-3 rounded-xl p-3 text-left transition-colors sm:p-4", i === at ? "picked" : "panel hover:bg-white/[0.07]")}
              >
                <DressMark d={i === at ? d : dressOf(i)} className="!size-11 shrink-0 sm:!size-14" />
                <span className="min-w-0">
                  <span className="display block text-lg font-bold leading-[1.05] text-ink [overflow-wrap:anywhere] sm:text-xl">{i === at ? d.name.trim() || "?" : k.team}</span>
                  <span className="mt-0.5 block truncate text-[13px] text-sub">{k.mates.map((p) => p.n).join(", ")}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      ) : null}
      <Field c={c} className="rise-in p-4 sm:p-6">
        <div className="flex items-center gap-4 sm:gap-6">
          <span className="grid size-20 shrink-0 place-items-center rounded-xl bg-[#0b1020] sm:size-32">
            <DressMark d={d} className="!size-16 sm:!size-28" />
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-[15px] font-semibold sm:text-[17px]">{D.meetTitle}</p>
            <h1 className="display mt-1 text-balance text-[1.75rem] font-bold uppercase leading-[0.95] [overflow-wrap:anywhere] sm:text-[3.25rem]">{d.name.trim() || "?"}</h1>
            <p className="mt-2 text-[15px] leading-snug max-sm:hidden">{text}</p>
          </div>
        </div>
        <p className="mt-3 text-[15px] leading-snug sm:hidden">{text}</p>
        <ul className="mt-5 grid gap-2 max-sm:mt-3 max-sm:gap-1.5 sm:grid-cols-3">
          <Seat C={C} name={s.me.name} country={s.me.country} o={{ ovr: ovrText(s.me.attrs), mmr: s.me.q["3v3"].mmr }} you />
          {x.mates.map((p) => (
            <Seat key={p.id} C={C} name={p.n} country={p.c} o={{ ovr: Math.floor(p.o), mmr: mmrOfLevel("3v3", p.o) }} />
          ))}
        </ul>
        <div className="mt-4 grid gap-3 max-sm:hidden sm:grid-cols-[1.4fr_1fr]">
          <Answer title={D.form} disabled={!ok} onPick={form}>
            <Points list={D.formWill} />
          </Answer>
          <Answer title={D.notNow} onPick={() => playerActions.passMeet()}>
            <Points list={[D.notNowWill(AGAIN)]} />
          </Answer>
        </div>
      </Field>
      <section className="panel p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <div className="min-w-0">
            <h2 className="card-title">{D.mark}</h2>
            <p className="mt-1 text-[15px] text-sub">{D.markNote}</p>
          </div>
          <Button aria-expanded={own} className="max-sm:w-full" onClick={() => (sfx.click(), own && setD(dressOf(at)), setOwn(!own))}>
            {own ? D.markBack : D.own}
          </Button>
        </div>
        {own ? (
          <div className="mt-4 space-y-4 border-t border-line pt-4">
            <NameField C={C} s={s} d={d} onChange={setD} />
            <MakeCrest d={d} onChange={setD} />
          </div>
        ) : null}
      </section>
      {/* A phone keeps the two answers on its bottom edge, and what they mean above them. */}
      <div className="px-1 text-sub sm:hidden">
        <Points list={D.formWill} />
      </div>
      <Dock c={c}>
        <div className="flex gap-2">
          <button type="button" className="club-button club-button-quiet !px-3" onClick={() => playerActions.passMeet()}>
            {D.notNow}
          </button>
          <button type="button" className="club-button flex-1" disabled={!ok} onClick={form}>
            {D.form}
          </button>
        </div>
      </Dock>
    </div>
  );
}

/** Clubs that want him: side by side, on the home itself (PC152). */
function OffersAsk({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  return (
    <div>
      <h1 className="display mb-4 text-balance text-[1.75rem] font-bold uppercase leading-[0.95] text-ink max-sm:mb-3 sm:text-[2.5rem]">{C.DAY.offersTitle(s.offers.length)}</h1>
      <Offers C={C} s={s} />
    </div>
  );
}

/** Brands: one or two at a time, and he signs one or none. */
function DealsAsk({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const D = C.DAY;
  const list = s.deals.offers;
  return (
    <Stage title={D.dealsTitle(list.length)} text={D.dealsD}>
      <ul className={cx("grid gap-3", list.length > 1 && "lg:grid-cols-2")}>
        {list.map((d) => (
          <DealOffer key={d.id} C={C} d={d} />
        ))}
      </ul>
      <Button variant="ghost" className="mt-3 max-sm:w-full" onClick={() => playerActions.passDeals()}>
        {C.LIFE.pass(list.length)}
      </Button>
    </Stage>
  );
}

/** A team one player short would like to see him play (PC84). */
function InviteAsk({ C, s, x }: { C: PlayerCopy; s: PlayerSave; x: TrialTeam }) {
  const E = C.EARLY;
  const rank = (o: number) => rankOf("3v3", mmrOfLevel("3v3", o)).badge;
  return (
    <Stage title={E.trialTitle(x.team)} text={E.trialD(x.mates[0].n, x.mates[1].n)}>
      <ul className="mb-3 grid gap-2 sm:grid-cols-2">
        {x.mates.map((p) => (
          <li key={p.id} className="flex items-center gap-3 rounded-lg bg-white/[0.04] px-3 py-2.5">
            <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-[#0b1020]">
              <RankBadge rank={rank(p.o)} variant="menu" size="sm" className="!size-9" />
            </span>
            <span className="min-w-0 flex-1 truncate text-[17px] font-semibold">{p.n}</span>
            <span className="display text-3xl font-bold tabular-nums leading-none">{Math.floor(p.o)}</span>
          </li>
        ))}
      </ul>
      <div className="grid gap-3 sm:grid-cols-[1.4fr_1fr]">
        <Answer
          title={E.trialGo}
          disabled={s.me.out > 0}
          onPick={() => {
            sfx.start();
            playerActions.sit("trial", {});
          }}
        >
          <Points list={[...E.trialWill, C.DAY.cost(-PC_ENERGY.trial)]} />
        </Answer>
        <Answer
          title={E.trialNo}
          onPick={() => {
            sfx.click();
            playerActions.passTrial();
          }}
        >
          <Points list={[E.trialNoWill]} />
        </Answer>
      </div>
    </Stage>
  );
}

/** What waits for his answer, one at a time; nothing: the day is his. */
export function Ask({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  if (s.story.pending && C.STORY.s[s.story.pending.id]) return <StoryAsk key={s.story.pending.id} C={C} s={s} />;
  if (s.meet) return <MeetAsk C={C} s={s} m={s.meet} />;
  if (s.invite) return <InviteAsk C={C} s={s} x={s.invite} />;
  if (s.offers.length) return <OffersAsk C={C} s={s} />;
  if (s.deals.offers.length) return <DealsAsk C={C} s={s} />;
  return null;
}
export const asks = (s: PlayerSave): boolean => Boolean(s.story.pending || s.meet || s.invite || s.offers.length || s.deals.offers.length);

