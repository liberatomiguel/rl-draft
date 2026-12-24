"use client";

/** Player Career: the people he plays with, the offers on the table, and the clubs that follow him. */

import { useState } from "react";
import { PC_ORG, PC_SCOUT, PC_TIME, TEAM_FOCUS } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { seasonLabel } from "@/engine/player/calendar";
import { canLeave, counterChance } from "@/engine/player/offers";
import { overallOf } from "@/engine/player/growth";
import { orgStrength } from "@/engine/player/scene";
import { radar, tryoutLock, type Scout } from "@/engine/player/scouts";
import { matesOf, myStyle, myTeamStrength, teamFacility } from "@/engine/player/team";
import { ME, type Offer, type PlayerSave, type ScenePlayer } from "@/engine/player/types";
import { Badge, CountryChip } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";
import { Modal } from "@/components/ui/Modal";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { Tabs } from "@/components/ui/Tabs";
import { NewDot } from "@/components/ui/NewDot";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { Fig, Meter, TeamMark, colorOf, go, num, ovrText, viewOf } from "./shared";

const VIEWS = ["team", "offers", "interest"] as const;

const roomOf = (C: PlayerCopy, p: ScenePlayer) => C.TEAM.potential[p.p - p.o >= 12 ? 2 : p.p - p.o >= 4 ? 1 : 0];

/** A teammate, or himself: the overall on the club's colour, who he is and how he plays. */
function Seat({ C, name, ovr, country, line, foot, field, ink, out }: { C: PlayerCopy; name: string; ovr: string | number; country?: string; line: string; foot?: string; field: string; ink: string; out?: boolean }) {
  return (
    <li className={cx("overflow-hidden rounded-lg bg-white/[0.04]", out && "opacity-60")}>
      <div className="flex items-center gap-3 px-3.5 py-3" style={{ background: field, color: ink }}>
        <span className="display text-2xl font-bold tabular-nums leading-none">{ovr}</span>
        <span className="display min-w-0 flex-1 truncate text-lg font-bold uppercase leading-none">{name}</span>
      </div>
      <div className="px-3.5 py-3">
        <div className="flex items-center gap-2 text-[15px] text-ink">
          {country ? <CountryChip code={country} /> : null}
          {line}
        </div>
        <div className="mt-0.5 min-h-5 text-[13px] text-sub">{foot ?? (out ? C.TEAM.sub : "")}</div>
      </div>
    </li>
  );
}

function Squad({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const T = C.TEAM;
  const [leaving, setLeaving] = useState(false);
  const t = s.team;
  if (!t)
    return (
      <section className="panel p-4 sm:p-5">
        <h2 className="section-title">{C.UI.noTeam}</h2>
        <p className="mt-2 text-[15px] text-sub">{s.offers.length ? C.MOVE.offersD : T.window}</p>
        {s.offers.length ? (
          <Button variant="primary" className="mt-4" onClick={() => go("team", "offers")}>
            {C.MOVE.offersGo}
          </Button>
        ) : null}
      </section>
    );
  const mates = matesOf(s);
  const c = colorOf(s);
  const facility = Math.round(teamFacility(s) * 100);
  return (
    <div className="space-y-4">
      <section className="panel p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-4">
          <TeamMark id={t.org} name={t.name} size="lg" />
          <div className="min-w-0 flex-1">
            <h2 className="section-title">{t.name}</h2>
            <p className="mt-1 text-[15px] text-sub">
              {T.kind[t.kind]}, {T.since(seasonLabel(t.since.s))}
            </p>
          </div>
          <Fig size="lg" label={C.UI.strength} value={num(C, myTeamStrength(s), 1)} />
        </div>
        <ul className={cx("mt-5 grid gap-3 sm:grid-cols-3", t.mates.length > 2 && "lg:grid-cols-4")}>
          <Seat C={C} name={s.me.name} ovr={ovrText(s.me.attrs)} country={s.me.country} line={C.ARCH[s.me.archetype].n} foot={T[t.role === "sub" ? "sub" : "starter"]} field={c.field} ink={c.ink} />
          {mates.map((p) => (
            <Seat key={p.id} C={C} name={p.n} ovr={Math.floor(p.o)} country={p.c} line={C.ARCH[p.k].n} foot={roomOf(C, p)} field="#26345f" ink="#f3f5fb" />
          ))}
        </ul>
      </section>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]">
        <section className="panel p-4 sm:p-5">
          <h2 className="card-title flex items-center gap-1.5">
            {T.prep}
            <Hint label={T.prep}>{T.prepHint}</Hint>
          </h2>
          <div className="mt-4 grid gap-5 sm:grid-cols-3">
            {TEAM_FOCUS.map((k) => (
              <Meter key={k} label={T.focus[k]} value={t.prep[k]} />
            ))}
          </div>
          <div className="mt-5 border-t border-line pt-4">
            <h3 className="text-[15px] font-semibold text-ink">{T.report}</h3>
            {t.report ? (
              <>
                <div className="mt-3 grid gap-5 sm:grid-cols-3">
                  {TEAM_FOCUS.map((k) => (
                    <Meter key={k} label={T.focus[k]} value={t.report!.v[k]} tone={k === t.report!.worst ? "orange" : "blue"} />
                  ))}
                </div>
                {t.report.used ? null : <p className="mt-3 text-[15px] text-ink">{C.DONE.fix(T.focus[t.report.worst].toLowerCase())}</p>}
              </>
            ) : (
              <p className="mt-1.5 text-[15px] text-sub">{T.noReport}</p>
            )}
          </div>
        </section>
        <section className="panel p-4 sm:p-5">
          <div className="space-y-4">
            <Meter
              label={
                <>
                  {C.UI.chemistry} <Hint label={C.UI.chemistry}>{T.chemHint}</Hint>
                </>
              }
              value={t.chem}
            />
            {t.kind === "org" ? (
              <Meter
                label={
                  <>
                    {C.UI.trust} <Hint label={C.UI.trust}>{T.trustHint}</Hint>
                  </>
                }
                value={t.trust}
                tone={t.trust < 35 ? "orange" : "blue"}
              />
            ) : null}
          </div>
          <dl className="mt-5 divide-y divide-line border-t border-line text-[15px]">
            {(
              [
                [T.style, C.STYLE[myStyle(s)].n],
                [T.lines.wage, t.wage ? T.wage(t.wage) : T.noContract],
                ...(t.endSeason !== null ? [[T.lines.term, T.until(seasonLabel(t.endSeason))]] : []),
                ...(t.goal ? [[T.goal, t.goal.done ? T.goalDone : C.OBJECTIVE[t.goal.id]]] : []),
                ...(facility ? [[T.structure, T.structureLine(facility)]] : []),
              ] as [string, string][]
            ).map(([k, v]) => (
              <div key={k} className="flex items-baseline justify-between gap-4 py-2.5">
                <dt className="shrink-0 text-sub">{k}</dt>
                <dd className="min-w-0 text-right text-ink">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-3">
            {canLeave(s) ? (
              <Button variant="ghost" onClick={() => setLeaving(true)}>
                {T.leave}
              </Button>
            ) : (
              <span className="flex items-center gap-1.5">
                <Button variant="ghost" onClick={() => playerActions.askOut(!s.wantsOut)}>
                  {s.wantsOut ? T.askOutOn : T.askOut}
                </Button>
                <Hint label={T.askOut}>{T.askOutNote}</Hint>
              </span>
            )}
          </div>
        </section>
      </div>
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
    </div>
  );
}

function OfferCard({ C, s, o }: { C: PlayerCopy; s: PlayerSave; o: Offer }) {
  const T = C.TEAM;
  const L = T.lines;
  const org = o.org ? s.scene.orgs[o.org] : null;
  const mates = o.mates.length ? o.mates : (org?.ids ?? []).filter((id) => id !== ME).map((id) => s.scene.players[id]).filter(Boolean);
  const left = (o.s - s.clock.s) * PC_TIME.weeks + o.w - s.clock.w;
  const now = s.team ? myTeamStrength(s) : null;
  const rows: [string, React.ReactNode][] = [
    [
      L.level,
      <>
        {num(C, o.strength, 1)}
        {now !== null && o.why !== "renewal" ? <span className="ml-2 text-[13px] text-sub">{`${L.now} ${num(C, now, 1)}`}</span> : null}
      </>,
    ],
    [L.role, o.role === "starter" ? T.starter : <span className="text-orange-bright">{T.sub}</span>],
    [L.wage, o.wage ? T.wage(o.wage) : T.noContract],
    ...(o.seasons ? ([[L.term, T.seasons(o.seasons)]] as [string, React.ReactNode][]) : []),
    ...(o.goal ? ([[L.goal, C.OBJECTIVE[o.goal]]] as [string, React.ReactNode][]) : []),
    ...(o.tier ? ([[L.structure, T.structureLine(Math.round(PC_ORG.facility[o.tier - 1] * 100))]] as [string, React.ReactNode][]) : []),
  ];
  return (
    <li className="panel flex flex-col p-4 sm:p-5">
      <div className="flex items-center gap-3">
        <TeamMark id={o.org} name={o.name} size="lg" />
        <div className="min-w-0 flex-1">
          <h3 className="section-title">{o.name}</h3>
          <p className="mt-1 text-[15px] text-sub">{T.why[o.why]}</p>
        </div>
      </div>
      <ul className="mt-4 space-y-1.5">
        {mates.map((p) => (
          <li key={p.id} className="flex items-center gap-2.5 text-[15px]">
            <span className="display w-7 text-lg font-bold tabular-nums text-ink">{Math.floor(p.o)}</span>
            {p.c ? <CountryChip code={p.c} /> : null}
            <span className="min-w-0 flex-1 truncate text-ink">{p.n}</span>
            <span className="text-[13px] text-sub">{roomOf(C, p)}</span>
          </li>
        ))}
        {o.whole ? <li className="text-[13px] text-good">{T.whole}</li> : null}
      </ul>
      <dl className="mt-4 divide-y divide-line border-t border-line text-[15px]">
        {rows.map(([k, v]) => (
          <div key={k} className="flex items-baseline justify-between gap-4 py-2">
            <dt className="shrink-0 text-sub">{k}</dt>
            <dd className="text-right text-ink">{v}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-auto pt-4">
        <div className="mb-2 min-h-5 text-[13px] text-sub">{o.countered ? <span className={o.countered === "won" ? "font-semibold text-good" : ""}>{o.countered === "won" ? T.counterWon : T.counterLost}</span> : T.expires(left)}</div>
        <div className="flex flex-wrap items-center gap-2">
          <Button
            className="flex-1"
            onClick={() => {
              sfx.unlock();
              playerActions.accept(o.id);
              go("home");
            }}
          >
            {o.why === "renewal" ? T.renew : o.kind === "org" ? T.accept : T.join}
          </Button>
          {o.kind === "org" && !o.countered ? (
            <span className="flex items-center gap-1">
              <Button variant="ghost" onClick={() => playerActions.counter(o.id)}>
                {T.counter}
              </Button>
              <Hint label={T.counter}>{T.counterOdds(Math.round(counterChance(s, o) * 100))}</Hint>
            </span>
          ) : null}
        </div>
      </div>
    </li>
  );
}

function Offers({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const T = C.TEAM;
  if (!s.offers.length)
    return (
      <section className="panel p-4 sm:p-5">
        <h2 className="card-title">{T.noOffers}</h2>
        <p className="mt-2 text-[15px] text-sub">{T.window}</p>
      </section>
    );
  return (
    <div>
      <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {s.offers.map((o) => (
          <OfferCard key={o.id} C={C} s={s} o={o} />
        ))}
      </ul>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <Button
          variant="ghost"
          onClick={() => {
            playerActions.decline();
            go("home");
          }}
        >
          {T.decline}
        </Button>
        {s.team ? <span className="text-[15px] text-sub">{T.switchNote}</span> : null}
      </div>
    </div>
  );
}

function Club({ C, s, x }: { C: PlayerCopy; s: PlayerSave; x: Scout }) {
  const S = C.SCOUT;
  const lock = tryoutLock(s, x);
  return (
    <li className="flex flex-wrap items-center gap-x-4 gap-y-2 py-3">
      <TeamMark id={x.org.ref} name={x.org.n} size="md" />
      <div className="min-w-0 flex-1 basis-52">
        <div className="flex items-center gap-2 text-[15px] font-semibold text-ink">
          <span className="truncate">{x.org.n}</span>
          {x.dream ? <Badge tone="gold">{S.dream}</Badge> : null}
          <span className="text-[13px] font-normal tabular-nums text-sub" title={C.UI.strength}>
            {num(C, x.strength)}
          </span>
        </div>
        <div className="mt-1.5 flex items-center gap-3">
          <span className="relative w-36">
            <ProgressBar value={x.interest / 100} tone={x.interest >= PC_SCOUT.open ? "good" : "blue"} className="!h-1.5" label={S.interest} />
            {/* where a tryout opens */}
            <span aria-hidden className="absolute -inset-y-1 w-0.5 bg-ink" style={{ left: `${PC_SCOUT.open}%` }} />
          </span>
          <span className="text-[13px] text-sub">{x.interest >= PC_SCOUT.open ? S.ready : x.lacks[0] ? S.lacks[x.lacks[0]] : S.lock.interest}</span>
        </div>
      </div>
      {x.interest >= PC_SCOUT.open ? (
        <span className="flex items-center gap-2">
          {lock ? <span className="text-[13px] text-sub">{S.lock[lock]}</span> : null}
          <Button
            size="sm"
            disabled={Boolean(lock)}
            onClick={() => {
              sfx.start();
              playerActions.sit("tryout", { org: x.org.ref });
            }}
          >
            {S.ask}
          </Button>
        </span>
      ) : null}
    </li>
  );
}

function Interest({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const S = C.SCOUT;
  const now = s.team?.kind === "org" ? s.team.org : null;
  const list = Object.values(s.scene.orgs)
    .filter((o) => o.real && o.ref !== now)
    .sort((a, b) => Number(b.r === s.me.region) - Number(a.r === s.me.region) || orgStrength(s.scene, b, overallOf(s.me.attrs)) - orgStrength(s.scene, a, overallOf(s.me.attrs)));
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-[minmax(0,1fr)_21rem]">
      <section className="panel p-4 sm:p-5">
        <h2 className="card-title flex items-center gap-1.5">
          {S.title}
          <Hint label={S.title}>{S.note}</Hint>
        </h2>
        <ul className="mt-1 divide-y divide-line">
          {radar(s).map((x) => (
            <Club key={x.org.ref} C={C} s={s} x={x} />
          ))}
        </ul>
      </section>
      <section className="panel self-start p-4 sm:p-5">
        <h2 className="card-title">{S.dream}</h2>
        <p className="mt-2 text-[15px] text-sub">{S.dreamNote}</p>
        <select aria-label={S.dreamPick} className="mt-3 min-h-11 w-full rounded-lg border border-line-strong bg-raised px-3 text-[15px] text-ink" value={s.scouts.dream ?? ""} onChange={(e) => playerActions.dream(e.target.value || null)}>
          <option value="">{S.dreamNone}</option>
          {list.map((o) => (
            <option key={o.ref} value={o.ref}>
              {o.n}
            </option>
          ))}
        </select>
      </section>
    </div>
  );
}

export function TeamArea({ C, s, view }: { C: PlayerCopy; s: PlayerSave; view: string }) {
  const v = viewOf(view, VIEWS);
  const T = C.TEAM.tabs;
  return (
    <div className="space-y-4">
      <Tabs label={C.NAV.team} items={VIEWS.map((x) => ({ value: x, label: T[x], mark: x === "offers" && s.offers.length ? <NewDot label={C.TEAM.offers} /> : undefined }))} value={v} onChange={(x) => go("team", x)} />
      {v === "team" ? <Squad C={C} s={s} /> : v === "offers" ? <Offers C={C} s={s} /> : <Interest C={C} s={s} />}
    </div>
  );
}
