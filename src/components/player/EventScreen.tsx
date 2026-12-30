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
import { TrophyIcon } from "@/components/ui/icons";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { Opening, isBigEvent } from "./event/BigStage";
import { Knockout, Swiss, drawnOf } from "./event/Bracket";
import { clubCoach } from "@/engine/player/coaches";
import { coachOf } from "@/engine/player/team";
import { FaceOff } from "./match/FaceOff";
import { BoxTable, GameChips } from "./match/Numbers";
import { MatchRun } from "./MatchRun";
import { PlanPicker } from "./Plan";
import { TeamMark, colorOf, eventName, num } from "./shared";

const currentRound = (ev: EventState) => ev.rounds[ev.rounds.length - 1];

function EventSide({ C, s, ev }: { C: PlayerCopy; s: PlayerSave; ev: EventState }) {
  const swiss = currentRound(ev)?.k === "swiss";
  const d = drawnOf(s, ev);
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
        <div className="mt-3">{swiss ? <Swiss d={d} /> : <Knockout C={C} d={d} />}</div>
      </section>
    </div>
  );
}

/** Before the first game: who they are, how they play, and how he will. */
/** Who is behind each side; an amateur three has nobody. */
const coachesOf = (s: PlayerSave, x: SeriesState): [string | null, string | null] => {
  const them = s.scene.orgs[x.sides[1].id];
  return x.sides[0].players.length < 3 ? [null, null] : [coachOf(s)?.n ?? null, them ? (clubCoach(s, them)?.n ?? null) : null];
};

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
        <FaceOff C={C} own={x.sides[0].players.length === 1 ? colorOf(s) : undefined} sides={x.sides} coaches={coachesOf(s, x)} line={M.bestOf(x.bo)} />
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
      <FaceOff C={C} own={x.sides[0].players.length === 1 ? colorOf(s) : undefined} sides={x.sides} coaches={coachesOf(s, x)} score={x.wins} line={C.MATCH.bestOf(x.bo)} />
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

function Series({ C, s, ev, x }: { C: PlayerCopy; s: PlayerSave; ev: EventState; x: SeriesState }) {
  const over = seriesOver(x);
  const big = isBigEvent(ev.kind);
  // Left halfway, the series goes on; settled before he looked, only its result is left.
  const [stage, setStage] = useState<"before" | "live" | "after">(over ? "after" : x.games.length ? "live" : "before");
  const at = stage === "before" && over ? "after" : stage;
  const phone = usePhoneView(["match", "field"] as const);
  return (
    <div>
      <div className={cx("mb-4 flex min-h-9 flex-wrap max-sm:mb-2 items-baseline justify-between gap-x-4 gap-y-1", big && "stage !items-center px-4 py-3 sm:px-6 sm:py-4")}>
        <h1 className={big ? "display flex items-center gap-3 text-[1.75rem] font-bold uppercase leading-none sm:text-[2.5rem]" : "page-title"}>
          {big ? <TrophyIcon className="size-8 shrink-0 sm:size-10" /> : null}
          <span className={big ? undefined : "title-slab"}>{eventName(C, ev.kind, ev.split)}</span>
        </h1>
        <span className={big ? "text-[15px] font-semibold sm:text-[17px]" : "text-[15px] text-sub"}>{`${C.roundName(x.round, x.roundNo, C.ROUND[x.round])}${ev.lan ? ", LAN" : ""}`}</span>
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
        <div className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-[minmax(0,1fr)_24rem]">
          <div className={cx("min-w-0", phone.only("match"))}>{at === "after" ? <After C={C} s={s} x={x} /> : <Before C={C} s={s} ev={ev} x={x} onStart={() => setStage("live")} />}</div>
          <div className={cx("min-w-0", phone.only("field"))}><EventSide C={C} s={s} ev={ev} /></div>
        </div>
        </>
      )}
    </div>
  );
}

export function EventScreen({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const [entered, setEntered] = useState<string | null>(null);
  if (!s.event || !s.series) return null;
  // A Major and a Worlds open on their own stage, once.
  if (isBigEvent(s.event.kind) && s.event.mine >= 0 && !s.seriesLog.length && !s.series.games.length && entered !== s.event.key) return <Opening C={C} s={s} ev={s.event} onGo={() => setEntered(s.event!.key)} />;
  return (
    <div className="mx-auto max-w-6xl px-3 py-4 sm:px-4 sm:py-6">
      <Series key={s.series.key} C={C} s={s} ev={s.event} x={s.series} />
    </div>
  );
}
