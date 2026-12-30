"use client";

/** Player Career: his team. The three on the club's colour; then what makes them stronger, what the scrims asked for and what the club wants. */

import { PhoneTabs, usePhoneView } from "@/components/ui/PhoneTabs";
import { useState } from "react";
import { PC_TEAM, PC_TIME, TEAM_FOCUS, type TeamFocus } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { nextWeek, seasonLabel } from "@/engine/player/calendar";
import { goalState, homeRegion, strengthPlace } from "@/engine/player/competeView";
import { canLeave, wouldRenew } from "@/engine/player/offers";
import { overallOf } from "@/engine/player/growth";
import { chemBonus, coachOf, matesOf, myStyle, strengthParts, teamFacility, teamId, type StrengthParts } from "@/engine/player/team";
import type { PcTeam, PlayerSave } from "@/engine/player/types";
import { blockCost } from "@/engine/player/week";
import { madeCrest } from "../crest";
import { ClubField } from "@/components/career/ClubField";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";
import { Modal } from "@/components/ui/Modal";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { CheckIcon } from "@/components/ui/icons";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { Contacts } from "../compete/Ranked";
import { Crest, Ground } from "../compete/bits";
import { dayText } from "../compete/day";
import { colorOf, go, num, signed } from "../shared";
import { TeamGoals } from "../Chapter";
import { Near } from "./Near";
import { useChatDock } from "../chat/dock";
import { EditBadge } from "./TeamBadge";
import { CoachSeat, Fact, Seat, identityOf, refOfOrg, roomOf } from "./parts";

/** Nobody beside him: who may call, and when. */
function Alone({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const K = C.CLUB;
  const win = nextWeek(s.clock.w + 1, s.clock.s, (i) => i.window);
  const weeks = win ? win.w - s.clock.w : 0;
  const title = s.meet ? C.DESK.meetTitle(s.meet.partner.n) : s.offers.length ? C.MOVE.offers(s.offers.length) : K.alone;
  const text = s.meet ? C.DESK.meetD : s.offers.length ? C.MOVE.offersD : win ? K.aloneD(dayText(C, s, win.w)) : C.TEAM.window;
  return (
    <div className="space-y-4">
      <Ground c={colorOf(s)} className="rise-in flex flex-wrap items-center justify-between gap-x-10 gap-y-5 p-4 sm:p-6">
        <div className="min-w-0 flex-1 basis-80">
          <h2 className="display text-balance text-[1.75rem] font-bold uppercase leading-[0.95] sm:text-[3rem]">{title}</h2>
          <p className="mt-2.5 text-[15px] leading-snug">{text}</p>
          <button type="button" className="club-button mt-5 max-sm:w-full" onClick={() => (s.meet ? go("home") : s.offers.length ? go("team", "offers") : go("compete"))}>
            {s.meet ? C.DESK.meetGo : s.offers.length ? C.MOVE.offersGo : C.MOVE.go.ranked}
          </button>
        </div>
        {win && !s.meet && !s.offers.length ? (
          <p className="max-sm:order-first sm:text-right">
            <span className="display block text-[4rem] font-bold tabular-nums leading-[0.8] sm:text-[5.5rem]">{weeks}</span>
            <span className="mt-2 block text-[15px] font-semibold">{K.toWindow(weeks)}</span>
          </p>
        ) : null}
      </Ground>
      <Near C={C} s={s} />
      <Contacts C={C} s={s} />
    </div>
  );
}

/** What each of the three parts is worth today, what the last scrims thought of it, and the one to work on. */
function Work({ C, s, t }: { C: PlayerCopy; s: PlayerSave; t: PcTeam }) {
  const T = C.TEAM;
  const K = C.CLUB;
  const open = s.phase === "week" && s.clock.step < PC_TIME.steps - 1 && s.me.out === 0;
  const fresh = t.report && !t.report.used ? t.report.worst : null;
  // Without fresh scrims the weakest part is what a session is worth most on.
  const pick: TeamFocus = fresh ?? [...TEAM_FOCUS].sort((a, b) => t.prep[a] - t.prep[b])[0];
  const scrims = !t.report || Boolean(t.report.used);
  return (
    <section className="panel p-4 sm:p-5">
      <h2 className="card-title flex items-center gap-1.5">
        {T.prep}
        <Hint label={T.prep}>{T.prepHint}</Hint>
      </h2>
      <ul className="mt-4 grid grid-cols-3 gap-x-4 sm:gap-x-6">
        {TEAM_FOCUS.map((k) => {
          const weak = fresh === k;
          return (
            <li key={k} className="min-w-0">
              <div className="flex items-end justify-between gap-2">
                <span className="text-[15px] font-semibold text-ink">{T.focus[k]}</span>
                <span className="display text-[2rem] font-bold tabular-nums leading-[0.85] text-ink">{Math.round(t.prep[k])}</span>
              </div>
              <ProgressBar value={t.prep[k] / 100} tone="blue" className="mt-2.5" label={T.focus[k]} />
              <p className={cx("mt-2 text-[13px]", weak ? "font-semibold text-orange-bright" : "text-sub")}>{t.report ? K.scrims(Math.round(t.report.v[k]), weak) : K.noScrims}</p>
            </li>
          );
        })}
      </ul>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-line pt-4 max-sm:mt-3 max-sm:pt-3">
        <p className="min-w-0 flex-1 basis-60 text-[15px] leading-snug text-ink">{fresh ? K.fix(T.focus[fresh]) : scrims ? K.askScrims : ""}</p>
        <span className="flex flex-wrap gap-2 max-sm:w-full max-sm:[&>*]:flex-1">
          <Button
            variant={fresh ? "ghost" : "secondary"}
            disabled={!open}
            onClick={() => {
              sfx.start();
              playerActions.sit("scrim", {});
              go("home");
            }}
          >
            {C.MOVE.go.scrim}
          </Button>
          <Button
            variant={fresh ? "secondary" : "ghost"}
            disabled={!open}
            onClick={() => {
              playerActions.set({ focus: pick });
              playerActions.play({ a: "team" }, null);
              go("home");
            }}
          >
            {K.train(T.focus[pick])}
          </Button>
        </span>
        <p className="basis-full text-[13px] text-sub">{open ? K.cost(Math.round(blockCost(s, { a: "team" })), Math.round(blockCost(s, { a: "scrim" }))) : s.me.out > 0 ? C.ARENA.lock.out : C.ARENA.lock.weekend}</p>
      </div>
    </section>
  );
}

/** Chemistry and the coach's trust, with what each one does right now. */
function Bond({ C, s, t }: { C: PlayerCopy; s: PlayerSave; t: PcTeam }) {
  const T = C.TEAM;
  const K = C.CLUB;
  const chem = Math.round(t.chem);
  const trust = Math.round(t.trust);
  const bonus = chemBonus(s);
  const says = t.role === "sub" ? (trust >= PC_TEAM.promote ? K.trustUp : K.trustSub(PC_TEAM.promote)) : trust < 35 ? K.trustLow(PC_TEAM.bench) : K.trustOk;
  const row = (label: string, hint: string, v: number, what: string, warn: boolean) => (
    <li className="py-4 first:pt-0 last:pb-0">
      <div className="flex items-end gap-4">
        <span className="display min-w-[4.25rem] shrink-0 text-[3.25rem] font-bold tabular-nums leading-[0.8] text-ink">{v}</span>
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-1.5 text-[15px] font-semibold text-ink">
            {label} <Hint label={label}>{hint}</Hint>
          </span>
          <span className={cx("mt-0.5 block text-[15px] leading-snug", warn ? "font-semibold text-orange-bright" : "text-sub")}>{what}</span>
        </span>
      </div>
      <ProgressBar value={v / 100} tone={warn ? "orange" : "blue"} className="mt-3" label={label} />
    </li>
  );
  return (
    <section className="panel p-4 sm:p-5">
      <h2 className="card-title">{K.bond}</h2>
      <ul className="mt-4 divide-y divide-line">
        {row(C.UI.chemistry, T.chemHint, chem, Math.abs(bonus) < 0.05 ? K.chemNone : K.chem(signed(C, bonus, 1)), bonus < -0.4)}
        {t.kind === "org" ? row(C.UI.trust, T.trustHint, trust, says, t.role === "starter" && trust < 35) : null}
      </ul>
    </section>
  );
}

/** The contract, on one strip: what he earns, until when, what the club wants and how it is going. Leaving is at its end. */
function Contract({ C, s, t }: { C: PlayerCopy; s: PlayerSave; t: PcTeam }) {
  const T = C.TEAM;
  const K = C.CLUB;
  const [leaving, setLeaving] = useState(false);
  const goal = goalState(s);
  const facility = Math.round(teamFacility(s) * 100);
  const last = t.endSeason === s.clock.s;
  const stays = wouldRenew(s);
  return (
    <section className="panel p-4 sm:p-5">
      <div className="card-head">
        <h2 className="card-title">{t.kind === "org" ? K.contract : T.noContract}</h2>
        {canLeave(s) ? (
          <Button variant="ghost" size="sm" onClick={() => setLeaving(true)}>
            {T.leave}
          </Button>
        ) : (
          <span className="flex items-center gap-1.5">
            <Hint label={T.askOut}>{T.askOutNote}</Hint>
            <Button variant="ghost" size="sm" aria-pressed={s.wantsOut} onClick={() => playerActions.askOut(!s.wantsOut)}>
              {s.wantsOut ? T.askOutOn : T.askOut}
            </Button>
          </span>
        )}
      </div>
      {t.kind === "org" ? (
        <dl className="grid grid-cols-2 gap-x-6 gap-y-5 lg:grid-cols-[1fr_1fr_1.8fr_1fr]">
          <Fact label={T.lines.wage} note={C.UI.perWeek}>
            ${num(C, t.wage)}
          </Fact>
          <Fact label={T.lines.term} note={last ? <span className="font-semibold text-orange-bright">{K.lastYear}</span> : undefined}>
            {t.endSeason === null ? C.UI.none : seasonLabel(t.endSeason)}
          </Fact>
          {goal && t.goal ? (
            <Fact
              className="max-lg:order-last max-lg:col-span-2"
              label={T.goal}
              note={goal.done ? undefined : [goal.best === null ? K.goalNone : K.goalBest(C.place(goal.best)), K.goalLeft(goal.left)].join(" ")}
            >
              <span className={cx("flex items-center gap-2", goal.done && "text-good")}>
                {goal.done ? <CheckIcon className="size-5 shrink-0" /> : null}
                {C.OBJECTIVE[t.goal.id]}
              </span>
            </Fact>
          ) : null}
          {facility ? (
            <Fact label={T.structure} note={K.facility}>
              +{facility}%
            </Fact>
          ) : null}
        </dl>
      ) : (
        <p className="text-[15px] leading-snug text-sub">{K.free}</p>
      )}
      {s.promise?.from !== undefined ? <p className="mt-4 text-[15px] font-semibold text-ink">{C.GOLDEN.promised(s.promise.name, seasonLabel(s.promise.from))}</p> : null}
      {t.kind === "org" ? (
        <div className="mt-5 border-t border-line pt-4 text-[15px]">
          <p className={cx("flex items-center gap-1.5", stays ? "text-sub" : "font-semibold text-orange-bright")}>
            {stays ? C.GOLDEN.wouldStay : C.GOLDEN.wouldLeave}
            <Hint label={K.contract}>{C.GOLDEN.renewHint}</Hint>
          </p>
          {t.missed && !t.goal?.done ? <p className="mt-1 text-sub">{C.GOLDEN.missedOnce}</p> : null}
        </div>
      ) : null}
      <Modal
        open={leaving}
        title={T.leave}
        onClose={() => setLeaving(false)}
        actions={
          <>
            <Button variant="ghost" onClick={() => setLeaving(false)}>
              {C.UI.cancel}
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                setLeaving(false);
                playerActions.quitTeam();
              }}
            >
              {T.leave}
            </Button>
          </>
        }
      >
        <p className="text-[15px] text-sub">{T.leaveAsk}</p>
      </Modal>
    </section>
  );
}

/** What the team's number is made of (PC152): the three, his day, how they fit and what they have worked on. */
function Power({ C, parts }: { C: PlayerCopy; parts: StrengthParts }) {
  const K = C.CLUB;
  const cells: [string, string][] = [
    [K.parts.lineup, num(C, parts.lineup, 1)],
    [K.parts.form, signed(C, parts.form, 1)],
    [C.UI.chemistry, signed(C, parts.chem, 1)],
    [K.parts.prep, signed(C, parts.prep, 1)],
  ];
  return (
    <dl className="mx-3 mb-3 grid grid-cols-2 gap-1.5 sm:grid-cols-4 sm:mx-4 sm:mb-4">
      {cells.map(([k, v], i) => (
        <div key={k} className="club-day min-w-0 rounded-lg px-2.5 py-2 sm:px-3.5">
          <dt className="flex items-center gap-1 text-[13px] leading-tight max-sm:text-xs">
            <span className="truncate">{k}</span>
            {i ? null : <Hint label={k}>{K.partsHint}</Hint>}
          </dt>
          <dd className="display mt-1 text-xl font-bold tabular-nums leading-none">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/** What he can do with a mate, under his name. */
const MATE = "club-button club-button-quiet !min-h-11 !px-2 !text-[15px]";

export function Squad({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const T = C.TEAM;
  const K = C.CLUB;
  const [dressing, setDressing] = useState(false);
  const t = s.team;
  const phone = usePhoneView(["team", "work", "deal"] as const);
  if (!t) return <Alone C={C} s={s} />;
  const mates = matesOf(s);
  const free = s.phase === "week" && !s.session && s.clock.step < PC_TIME.steps - 1 && s.me.out === 0;
  const ref = refOfOrg(s, t.org, t.name);
  const power = strengthParts(s);
  const region = homeRegion(s);
  // A reserve plays in the place of the lowest of the three.
  const low = t.role === "sub" ? [...mates].sort((a, b) => a.o - b.o)[0]?.id : null;
  const titles = s.titles.filter((x) => x.team === t.name).length;
  const coach = coachOf(s);
  return (
    <div className="space-y-4">
      <PhoneTabs label={C.NAV.page.team} value={phone.view} onChange={phone.setView} items={[{ value: "team", label: C.PHONE.team }, { value: "work", label: C.PHONE.work }, { value: "deal", label: C.PHONE.deal }]} />
      <ClubField identity={identityOf(ref)} bare={t.kind !== "org" && !madeCrest(t.name, t.crest)} className={cx("club-lead rise-in", phone.only("team"))} markClassName="-right-16 -top-10 size-72 sm:-top-24 sm:right-40 sm:size-[26rem]">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4 p-4 sm:p-6">
          <div className="flex min-w-0 flex-1 basis-80 items-center gap-4 sm:gap-6">
            <Crest t={ref} size="xl" />
            <div className="min-w-0">
              <h2 className="display text-balance text-[1.75rem] font-bold uppercase leading-[0.95] [overflow-wrap:anywhere] sm:text-[2.25rem] xl:text-[3rem]">{t.name}</h2>
              <p className="mt-2 text-[15px] font-semibold leading-snug">{K.kind[t.kind === "org" ? "org" : "loose"]}</p>
              <p className="mt-0.5 text-[15px] leading-snug">{[K.plays(C.STYLE[myStyle(s)].n), titles ? K.titles(titles) : ""].filter(Boolean).join(" ")}</p>
              {t.kind === "org" ? null : (
                <button type="button" className="club-button club-button-quiet mt-3" onClick={() => (sfx.click(), setDressing(true))}>
                  {C.DAY.edit}
                </button>
              )}
            </div>
          </div>
          <p className="flex items-end gap-4 sm:block sm:text-right">
            <span className="display block text-[3.25rem] font-bold tabular-nums leading-[0.8] sm:text-[4.5rem]">{num(C, power.total, 1)}</span>
            <span className="block text-[15px] font-semibold sm:mt-2.5">{K.strength(C.ARENA.nth(strengthPlace(s, region, power.lineup, teamId(s))), C.WIRE.region[region])}</span>
          </p>
        </div>
        <Power C={C} parts={power} />
        <ul aria-label={T.lineup} className={cx("grid gap-1.5 px-3 pb-3 sm:px-4 sm:pb-4", mates.length > 2 ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3")}>
          <Seat C={C} me name={s.me.name} ovr={Math.floor(overallOf(s.me.attrs))} country={s.me.country} line={C.ARCH[s.me.archetype].n} foot={T[t.role === "sub" ? "sub" : "starter"]} />
          {mates.map((p) => (
            <Seat key={p.id} C={C} name={p.n} ovr={Math.floor(p.o)} country={p.c} line={C.ARCH[p.k].n} foot={p.id === low ? K.yourSeat : roomOf(C, p)}>
              <span className="mt-3 grid grid-cols-2 gap-1.5">
                <button type="button" className={MATE} onClick={() => (sfx.click(), useChatDock.getState().open(p.id))}>
                  {K.write}
                </button>
                <button type="button" className={MATE} disabled={!free} onClick={() => (sfx.start(), playerActions.play({ a: "team", m: p.id }, null), go("home"))}>
                  {K.trainTwo}
                </button>
              </span>
            </Seat>
          ))}
          {coach ? <CoachSeat C={C} coach={coach} /> : null}
        </ul>
      </ClubField>
      <div className={cx("grid grid-cols-[minmax(0,1fr)] items-start gap-4 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]", t.kind === "org" ? phone.only("work") : phone.only("work", "deal"))}>
        <div className={cx("min-w-0 space-y-4", phone.only("work"))}>
          {goalState(s) || s.asks ? (
            <section className="panel p-4 sm:p-5">
              <TeamGoals C={C} s={s} />
            </section>
          ) : null}
          <Work C={C} s={s} t={t} />
        </div>
        {t.kind === "org" ? (
          <Bond C={C} s={s} t={t} />
        ) : (
          <div className="space-y-4">
            <div className={phone.only("work")}><Bond C={C} s={s} t={t} /></div>
            <div className={phone.only("deal")}><Contract C={C} s={s} t={t} /></div>
          </div>
        )}
      </div>
      {t.kind === "org" ? <div className={phone.only("deal")}><Contract C={C} s={s} t={t} /></div> : null}
      {dressing ? <EditBadge C={C} s={s} onClose={() => setDressing(false)} /> : null}
    </div>
  );
}
