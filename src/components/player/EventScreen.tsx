"use client";

/** Player Career: a cup or an RLCS event. The opponent and his plan, then the series played through, the bracket beside it. */

import { PhoneTabs, usePhoneView } from "@/components/ui/PhoneTabs";
import { useState } from "react";
import type { PlayerCopy } from "@/content/playerCopy";
import { STYLE_AXES } from "@/config/playerCareer";
import { isCup, isRivalSide, isSolo, studied } from "@/engine/player/events";
import { isFriendSide } from "@/engine/player/early";
import { hasCoach, rivalOn } from "@/engine/player/team";
import { gameMvp, seriesOver } from "@/engine/player/match";
import type { EventState, PlayerSave, SeriesState } from "@/engine/player/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";
import { Modal } from "@/components/ui/Modal";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { SeriesPips } from "@/components/career/event/ScoreBug";
import { FaceOff } from "./match/FaceOff";
import { BoxTable, GameChips } from "./match/Numbers";
import { MatchRun } from "./MatchRun";
import { PlanPicker } from "./Plan";
import { TeamMark, colorOf, eventName, num } from "./shared";

const currentRound = (ev: EventState) => ev.rounds[ev.rounds.length - 1];

function EventSide({ C, s, ev }: { C: PlayerCopy; s: PlayerSave; ev: EventState }) {
  const swiss = currentRound(ev)?.k === "swiss";
  // The round being played first, the earlier ones under it.
  const ko = ev.rounds.filter((r) => r.k !== "swiss").reverse();
  return (
    <div className="space-y-4">
      {s.seriesLog.length ? (
        <section className="panel p-4">
          <h2 className="card-title">{C.MATCH.route}</h2>
          <ul className="mt-2 divide-y divide-line">
            {s.seriesLog.map((l) => (
              <li key={l.key} className="flex items-center gap-2.5 py-2 text-[15px]">
                <TeamMark id={l.oppId} name={l.opp} size="xs" />
                <span className="min-w-0 flex-1 truncate text-sub">{l.opp}</span>
                <span className={cx("font-bold tabular-nums", l.w[0] > l.w[1] ? "text-good" : "text-bad")}>{`${l.w[0]}:${l.w[1]}`}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
      <section className="panel p-4">
        <h2 className="card-title">{swiss ? C.ROUND.swiss : C.MATCH.bracket}</h2>
        {swiss ? (
          <ul className="mt-2">
            {ev.teams
              .map((t, i) => ({ t, i, w: ev.rec[i]?.[0] ?? 0, l: ev.rec[i]?.[1] ?? 0 }))
              .sort((a, b) => b.w - a.w || a.l - b.l || a.i - b.i)
              .map(({ t, i, w, l }) => (
                <li key={t.id} className={cx("flex items-center gap-2.5 rounded-md px-1.5 py-1 text-[15px]", i === ev.mine && "bg-picked")}>
                  <TeamMark id={t.id} name={t.n} size="xs" />
                  <span className={cx("min-w-0 flex-1 truncate", i === ev.mine ? "font-semibold text-ink" : "text-sub")}>{t.n}</span>
                  <span className={cx("font-semibold tabular-nums", w >= 3 ? "text-good" : l >= 3 ? "text-bad" : "text-ink")}>{`${w}:${l}`}</span>
                </li>
              ))}
          </ul>
        ) : (
          ko.map((r) => (
            <div key={r.k} className="mt-3">
              <h3 className="text-[13px] text-sub">{C.ROUND[r.k]}</h3>
              <ul className="divide-y divide-line">
                {r.pairs.map((p) => (
                  <li key={`${p.a}-${p.b}`} className="py-1.5">
                    {[p.a, p.b].map((t, k) => {
                      const won = p.w ? p.w[k] > p.w[1 - k] : null;
                      return (
                        <div key={t} className={cx("flex items-center gap-2.5 rounded-md px-1.5 py-0.5 text-[15px]", t === ev.mine && "bg-picked")}>
                          <TeamMark id={ev.teams[t].id} name={ev.teams[t].n} size="xs" />
                          <span className={cx("min-w-0 flex-1 truncate", t === ev.mine ? "font-semibold text-ink" : won === false ? "text-faint" : "text-sub")}>{ev.teams[t].n}</span>
                          <span className={cx("font-semibold tabular-nums", won ? "text-ink" : "text-faint")}>{p.w ? p.w[k] : ""}</span>
                        </div>
                      );
                    })}
                  </li>
                ))}
              </ul>
            </div>
          ))
        )}
      </section>
    </div>
  );
}

/** Before the first game: who they are, how they play, and how he will. */
function Before({ C, s, ev, x, onStart }: { C: PlayerCopy; s: PlayerSave; ev: EventState; x: SeriesState; onStart: () => void }) {
  const M = C.MATCH;
  const [asking, setAsking] = useState(false);
  const them = x.sides[1];
  const style = x.read ? them.st : null;
  const edge = studied(s, ev.kind);
  const solo = isSolo(ev.kind);
  const rival = rivalOn(s) && isRivalSide(s, them.id);
  const friend = Boolean(s.friend) && isFriendSide(s, them.id);
  const waysOut = (
    <>
      <Button size="lg" variant="ghost" className="max-sm:flex-1 max-sm:!px-2 max-sm:!text-[13px]" onClick={playerActions.simSeries}>
        {M.simSeries}
      </Button>
      <Button size="lg" variant="ghost" className="max-sm:flex-1 max-sm:!px-2 max-sm:!text-[13px]" onClick={() => setAsking(true)}>
        {hasCoach(s) ? M.simEvent : M.simAlone}
      </Button>
    </>
  );
  return (
    <div className="space-y-4">
      <section className="panel overflow-hidden">
        <FaceOff C={C} own={x.sides[0].players.length === 1 ? colorOf(s) : undefined} sides={x.sides} line={M.bestOf(x.bo)} />
        <div className="border-t border-line px-4 py-4 sm:px-5">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[17px] font-semibold text-ink">{style ? (solo ? C.STANCE[STYLE_AXES[style].stance].n : C.STYLE[style].n) : M.unread}</span>
            {style ? null : <Hint label={M.unread}>{M.unreadNote}</Hint>}
            {rival ? <Badge tone="gold">{C.COMPETE.rival}</Badge> : null}
            {friend ? <Badge tone="gold">{C.EARLY.friendTeam(s.friend!.name)}</Badge> : null}
          </div>
          {style ? <p className="mt-1 text-[15px] text-sub">{solo ? C.EARLY.soloStyle[STYLE_AXES[style].stance === "attack" ? "attack" : "defend"] : C.STYLE[style].d}</p> : null}
          {edge > 0.2 ? <p className="mt-1 text-[15px] text-sub">{M.studied(num(C, edge, 1))}</p> : null}
        </div>
      </section>
      <section className="panel p-4 sm:p-5">
        <PlanPicker board C={C} s={s} plan={x.plan} style={style} tip={hasCoach(s) ? x.tip : null} onPlan={playerActions.plan} />
      </section>
      {/* A phone keeps only the start over the page; the two ways around the series close the plan. */}
      <div className="flex gap-2 sm:hidden">{waysOut}</div>
      <div className="action-dock flex flex-wrap items-center gap-2">
        <Button
          variant="primary"
          size="lg"
          className="max-sm:w-full"
          onClick={() => {
            sfx.start();
            onStart();
          }}
        >
          {M.start}
        </Button>
        <div className="contents max-sm:hidden">{waysOut}</div>
      </div>
      <Modal
        open={asking}
        title={hasCoach(s) ? M.simEvent : M.simAlone}
        onClose={() => setAsking(false)}
        actions={
          <>
            <Button variant="ghost" onClick={() => setAsking(false)}>
              {C.UI.cancel}
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                setAsking(false);
                playerActions.finishEvent();
              }}
            >
              {C.UI.confirm}
            </Button>
          </>
        }
      >
        <p className="text-[15px] text-sub">{hasCoach(s) ? M.simEventAsk : M.simAloneAsk}</p>
      </Modal>
    </div>
  );
}

function After({ C, s, x }: { C: PlayerCopy; s: PlayerSave; x: SeriesState }) {
  const won = x.wins[0] > x.wins[1];
  const line = x.games[x.games.length - 1];
  const best = gameMvp(line);
  const mine = x.games.reduce((a, g) => a + g.rating, 0) / x.games.length;
  return (
    <section className="panel overflow-hidden">
      <FaceOff C={C} own={x.sides[0].players.length === 1 ? colorOf(s) : undefined} sides={x.sides} score={x.wins} line={C.MATCH.bestOf(x.bo)} />
      <div className="border-t border-line p-4 sm:p-5">
        <h2 className={cx("section-title", won ? "text-good" : "text-bad")}>{won ? C.MATCH.seriesWon : C.MATCH.seriesLost}</h2>
        <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
          <GameChips C={C} list={x.games} board />
          <span className="text-[15px] text-sub">
            {C.UI.rating} <span className="font-bold text-ink">{num(C, mine, 1)}</span>
          </span>
        </div>
        <div className="mt-5">
          <h3 className="mb-1 text-[13px] text-sub">
            {C.MATCH.game(x.games.length)}, {C.MATCH.playerOfGame.toLowerCase()}: <span className="text-ink">{x.sides[best.side].players[best.p]?.n}</span>
          </h3>
          <BoxTable C={C} w={{ sides: x.sides, line }} />
        </div>
        <div className="action-dock mt-5">
          <Button variant="primary" size="lg" autoFocus className="max-sm:w-full" onClick={playerActions.endSeries}>
            {C.MATCH.onward}
          </Button>
        </div>
      </div>
    </section>
  );
}

/** The series beside the stage: who leads, after the games he has seen. */
function Stakes({ C, x, seen }: { C: PlayerCopy; x: SeriesState; seen: number }) {
  const w = x.games.slice(0, seen).reduce<[number, number]>((a, g) => (g.score[0] > g.score[1] ? [a[0] + 1, a[1]] : [a[0], a[1] + 1]), [0, 0]);
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-4">
      {([1, 0] as const).map((k) => (
        <div key={k} className={cx("flex min-w-0 items-center gap-3", k === 0 && "order-3 flex-row-reverse text-right")}>
          <TeamMark id={x.sides[k].id} name={x.sides[k].n} size="md" />
          <span className="card-title min-w-0 truncate max-sm:hidden">{x.sides[k].n}</span>
        </div>
      ))}
      <div className="order-2 flex flex-col items-center gap-2">
        <span className="display text-3xl font-bold tabular-nums leading-none text-ink">{`${w[1]} : ${w[0]}`}</span>
        <SeriesPips left={w[1]} right={w[0]} target={Math.ceil(x.bo / 2)} label={C.MATCH.bestOf(x.bo)} />
      </div>
    </div>
  );
}

function Series({ C, s, ev, x }: { C: PlayerCopy; s: PlayerSave; ev: EventState; x: SeriesState }) {
  const over = seriesOver(x);
  // Left halfway, the series goes on; settled before he looked, only its result is left.
  const [stage, setStage] = useState<"before" | "live" | "after">(over ? "after" : x.games.length ? "live" : "before");
  const at = stage === "before" && over ? "after" : stage;
  const phone = usePhoneView(["match", "field"] as const);
  return (
    <div>
      <div className="mb-4 flex min-h-9 flex-wrap max-sm:mb-2 items-baseline justify-between gap-x-4 gap-y-1">
        <h1 className="page-title">
          <span className="title-slab">{eventName(C, ev.kind, ev.split)}</span>
        </h1>
        <span className="text-[15px] text-sub">{`${C.roundName(x.round, x.roundNo, C.ROUND[x.round])}${ev.lan ? ", LAN" : ""}`}</span>
      </div>
      {at === "live" ? (
        <MatchRun
          C={C}
          s={s}
          runKey={x.key}
          games={x.games.map((line) => ({ sides: x.sides, line }))}
          sides={x.sides}
          over={over}
          view={isCup(ev.kind) ? "cup" : "official"}
          plan={x.plan}
          style={x.read ? x.sides[1].st : null}
          tip={hasCoach(s) ? x.tip : null}
          bo={x.bo}
          event={{ kind: ev.kind, split: ev.split, lan: Boolean(ev.lan) }}
          crest={(k, big) => <TeamMark id={x.sides[k].id} name={x.sides[k].n} size={big ? "lg" : "sm"} />}
          side={(seen) => <Stakes C={C} x={x} seen={seen} />}
          onPlay={playerActions.seriesGame}
          onOver={() => setStage("after")}
          foot={
            <Button
              size="sm"
              variant="ghost"
              onClick={() => {
                playerActions.simSeries();
                setStage("after");
              }}
            >
              {C.MATCH.simSeries}
            </Button>
          }
        />
      ) : (
        <>
        <PhoneTabs label={eventName(C, ev.kind, ev.split)} value={phone.view} onChange={phone.setView} items={[{ value: "match", label: C.PHONE.match }, { value: "field", label: C.PHONE.field }]} />
        <div className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div className={cx("min-w-0", phone.only("match"))}>{at === "after" ? <After C={C} s={s} x={x} /> : <Before C={C} s={s} ev={ev} x={x} onStart={() => setStage("live")} />}</div>
          <div className={cx("min-w-0", phone.only("field"))}><EventSide C={C} s={s} ev={ev} /></div>
        </div>
        </>
      )}
    </div>
  );
}

export function EventScreen({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  if (!s.event || !s.series) return null;
  return (
    <div className="mx-auto max-w-6xl px-3 py-4 sm:px-4 sm:py-6">
      <Series key={s.series.key} C={C} s={s} ev={s.event} x={s.series} />
    </div>
  );
}
