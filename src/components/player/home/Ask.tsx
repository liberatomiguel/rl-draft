"use client";

/**
 * Player Career: a decision (PC58). It is the lead of the home (PC79): what happened, and the answers side by side with
 * what each one changes. The week goes on when he has answered.
 */

import { PhoneTabs, usePhoneView } from "@/components/ui/PhoneTabs";
import { useState, type ReactNode } from "react";
import { PC_ENERGY, STATS } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { mmrOfLevel } from "@/engine/player/ranked";
import { settleFx, storyOf } from "@/engine/player/story";
import { teamNameOk } from "@/engine/player/offers";
import type { Meet, PlayerSave, ScenePlayer, StoryFx, TrialTeam } from "@/engine/player/types";
import { CountryChip } from "@/components/ui/Badge";
import { RankBadge } from "@/components/ui/RankBadge";
import { formatMoneyDelta } from "@/lib/format";
import type { ClubColor } from "@/lib/orgColor";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { DealOffer } from "../Deals";
import { FriendCar } from "../friend/FriendCar";
import { Dock } from "../compete/bits";
import { Field } from "../profile/Field";
import { colorOf, go, num, ovrText, rankOf } from "../shared";
import { Offers } from "../team/Offers";
import { AGAIN, DressMark, MakeCrest, NameField, ReadyMade, dressColor, readyCrest, type Dress } from "../team/TeamBadge";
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
        <li key={x.t} className={x.good ? "text-good" : "text-bad"}>
          {x.t}
        </li>
      ))}
    </ul>
  );
}

/** An answer: its words, then what follows from it. The whole tile is the button. */
function Answer({ title, onPick, disabled, children }: { title: string; onPick: () => void; disabled?: boolean; children: ReactNode }) {
  return (
    <HeavyTap disabled={disabled} onClick={onPick} className="group flex min-w-0 flex-col rounded-xl bg-[#0b1020] p-4 max-sm:p-3 text-left text-ink outline-2 outline-transparent transition-[outline-color] hover:outline hover:outline-[var(--club-ink)] disabled:opacity-50">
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

/** The stage of a decision: the question large on his colour. */
function Stage({ c, title, text, who, children }: { c: ClubColor; title: string; text: string; /** Who is talking. */ who?: ReactNode; children: ReactNode }) {
  return (
    <Field c={c} className="rise-in p-4 sm:p-6">
      <div className="flex items-center gap-4 sm:gap-6">
        {who}
        <div className={"min-w-0 flex-1"}>
          <h1 className="display text-balance text-[1.75rem] font-bold uppercase leading-[0.95] sm:text-[2.5rem]">{title}</h1>
          <p className={cx("mt-3 max-w-2xl text-[15px] leading-snug max-sm:mt-2", who ? "w-fit rounded-2xl rounded-tl-md bg-[#0b1020] px-4 py-2.5 text-ink" : null)}>{text}</p>
        </div>
      </div>
      <div className="mt-4 sm:mt-5">{children}</div>
    </Field>
  );
}

function StoryAsk({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const { id, p } = s.story.pending!;
  const D = C.DAY;
  const t = C.STORY.s[id];
  const def = storyOf(id)!;
  return (
    <Stage c={colorOf(s)} title={t.t} text={t.d(p)} who={id.startsWith("friend") && s.friend ? <FriendCar name={s.friend!.name} className="w-28 shrink-0 sm:w-60" /> : undefined}>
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
            {c.risk ? (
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
        {x.won === undefined ? null : <span className={cx("ml-2", x.won ? "text-good" : "text-bad")}>{x.won ? C.STORY.good : C.STORY.bad}</span>}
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

function Seat({ ovr, name, country, foot }: { ovr: ReactNode; name: string; country?: string; foot: string }) {
  return (
    <li className="club-day flex min-w-0 items-center gap-3 rounded-lg p-3 max-sm:py-1.5">
      <span className="display w-11 shrink-0 text-[2rem] font-bold tabular-nums leading-none max-sm:text-2xl">{ovr}</span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2 text-[17px] font-bold leading-tight">
          {country ? <CountryChip code={country} /> : null}
          <span className="min-w-0 truncate">{name}</span>
        </span>
        <span className="block truncate text-[13px]">{foot}</span>
      </span>
    </li>
  );
}

/** The first team: who, under which name and crest. The page wears the colours as he picks them. */
function MeetAsk({ C, s, m }: { C: PlayerCopy; s: PlayerSave; m: Meet }) {
  const D = C.DAY;
  const [third, setThird] = useState(1);
  const [d, setD] = useState<Dress>(() => ({ name: m.names[0], crest: readyCrest(m.names[0]) }));
  const [own, setOwn] = useState(false);
  const c = dressColor(d);
  const phone = usePhoneView(["mark", "mates"] as const);
  const him = m.thirds[third];
  const rank = (p: ScenePlayer) => rankOf("3v3", mmrOfLevel("3v3", p.o));
  const form = () => {
    sfx.unlock();
    playerActions.formTrio(third, d.name, d.crest);
    go("home");
  };
  // On a tablet the answers come after the choices they depend on.
  const answers = (
    <div className="grid gap-3 sm:grid-cols-[1.4fr_1fr]">
      <Answer
        title={D.form}
        disabled={!teamNameOk(s, d.name)}
        onPick={form}
      >
        <Points list={D.formWill} />
      </Answer>
      <Answer title={D.notNow} onPick={() => playerActions.passMeet()}>
        <Points list={[D.notNowWill(AGAIN)]} />
      </Answer>
    </div>
  );
  return (
    <div className="space-y-4">
      <Field c={c} className="rise-in p-4 sm:p-6">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
          <span className="grid size-16 shrink-0 place-items-center rounded-xl bg-[#0b1020] sm:size-32">
            <DressMark d={d} className="!size-14 sm:!size-28" />
          </span>
          <div className="min-w-0 flex-1 sm:basis-72">
            <p className="text-[15px] sm:text-[17px] font-semibold">{D.meetTitle}</p>
            <h1 className="display mt-1 text-balance text-[1.75rem] font-bold uppercase leading-[0.95] [overflow-wrap:anywhere] sm:text-[3.25rem]">{d.name.trim() || "?"}</h1>
            <p className="mt-2 max-w-2xl text-[15px] leading-snug max-sm:hidden">{(m.trial ? C.EARLY.meetTrial(m.partner.n, m.names[0]) : D.meetD(m.partner.n, C.QUEUE["3v3"]))}</p>
          </div>
        </div>
        <p className="mt-3 text-[15px] leading-snug sm:hidden">{(m.trial ? C.EARLY.meetTrial(m.partner.n, m.names[0]) : D.meetD(m.partner.n, C.QUEUE["3v3"]))}</p>
        <ol className="mt-5 grid gap-2 max-sm:mt-3 max-sm:gap-1 sm:grid-cols-3">
          <Seat ovr={ovrText(s.me.attrs)} name={s.me.name} country={s.me.country} foot={D.yourself} />
          <Seat ovr={Math.floor(m.partner.o)} name={m.partner.n} country={m.partner.c} foot={D.partner} />
          <Seat ovr={Math.floor(him.o)} name={him.n} country={him.c} foot={C.MEET.kind[third].n} />
        </ol>
        <div className="mt-4 max-lg:hidden">{answers}</div>
      </Field>
      <PhoneTabs label={D.meetTitle} value={phone.view} onChange={phone.setView} keepScroll items={[{ value: "mark", label: D.mark }, { value: "mates", label: D.mates }]} />
      <div className="grid items-start gap-4 lg:grid-cols-2">
        <section className={cx("panel p-4 sm:p-5", phone.only("mark"))}>
          <h2 className="card-title mb-3 max-sm:hidden">{D.mark}</h2>
          <ReadyMade C={C} names={m.names} d={d} own={own} onPick={(x) => (setD(x), setOwn(false))} onOwn={() => setOwn(true)} />
          <div className="mt-4">
            <NameField C={C} s={s} d={d} onChange={(x) => (setD(x), setOwn(true))} />
          </div>
        </section>
        <section className={cx("panel p-4 sm:p-5", phone.only("mates"))}>
          <h2 className="card-title mb-3 max-sm:hidden">{D.mates}</h2>
          <div role="radiogroup" aria-label={D.mates} className="grid gap-2">
            {m.thirds.map((p, i) => (
              <button key={p.id} type="button" role="radio" aria-checked={third === i} onClick={() => (sfx.pick(), setThird(i))} className={cx("flex items-center gap-3 rounded-lg p-3 text-left transition-colors", third === i ? "picked" : "bg-white/[0.04] hover:bg-white/[0.07]")}>
                <RankBadge rank={rank(p).badge} variant="menu" size="sm" className="!size-12 shrink-0" />
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2 text-[17px] font-semibold leading-tight text-ink">
                    <span className="truncate">{p.n}</span>
                    {p.c ? <CountryChip code={p.c} /> : null}
                  </span>
                  <span className="mt-0.5 block text-[13px] leading-snug text-sub">{C.MEET.kind[i].d}</span>
                </span>
                <span className="display text-3xl font-bold tabular-nums leading-none text-ink">{Math.floor(p.o)}</span>
              </button>
            ))}
          </div>
        </section>
      </div>
      {own ? (
        <section className="panel rise-in p-4 sm:p-5">
          <MakeCrest d={d} onChange={setD} />
        </section>
      ) : null}
      <Field c={c} className="p-4 max-sm:hidden lg:hidden">
        {answers}
      </Field>
      {/* A phone keeps the two answers on its bottom edge, and what they mean above them. */}
      <div className="px-1 text-sub sm:hidden">
        <Points list={D.formWill} />
      </div>
      <Dock c={c}>
        <div className="flex gap-2">
          <button type="button" className="club-button club-button-quiet !px-3" onClick={() => playerActions.passMeet()}>
            {D.notNow}
          </button>
          <button type="button" className="club-button flex-1" disabled={!teamNameOk(s, d.name)} onClick={form}>
            {D.form}
          </button>
        </div>
      </Dock>
    </div>
  );
}

function OffersAsk({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const D = C.DAY;
  return (
    <div>
      <header className="mb-4">
        <h1 className="display text-balance text-[1.75rem] font-bold uppercase leading-[0.95] text-ink sm:text-[2.5rem]">{D.offersTitle(s.offers.length)}</h1>
      </header>
      <Offers C={C} s={s} />
    </div>
  );
}

function DealsAsk({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const D = C.DAY;
  const list = s.deals.offers;
  return (
    <Stage c={colorOf(s)} title={D.dealsTitle(list.length)} text={D.dealsD}>
      <ul className={cx("grid gap-3", list.length > 1 && "lg:grid-cols-2")}>
        {list.map((d) => (
          <DealOffer key={d.id} C={C} d={d} />
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
        <button type="button" className="club-button club-button-quiet" onClick={() => playerActions.passDeals()}>
          {C.LIFE.pass(list.length)}
        </button>
        <span className="text-[15px]">{D.dealsNo}</span>
      </div>
    </Stage>
  );
}

/** A team one player short would like to see him play (PC84). */
function InviteAsk({ C, s, x }: { C: PlayerCopy; s: PlayerSave; x: TrialTeam }) {
  const E = C.EARLY;
  const rank = (o: number) => rankOf("3v3", mmrOfLevel("3v3", o)).badge;
  return (
    <Stage c={colorOf(s)} title={E.trialTitle(x.team)} text={E.trialD(x.mates[0].n, x.mates[1].n)}>
      <ul className="mb-3 grid gap-2 sm:grid-cols-2">
        {x.mates.map((p) => (
          <li key={p.id} className="club-day flex items-center gap-3 rounded-lg px-3 py-2.5">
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

