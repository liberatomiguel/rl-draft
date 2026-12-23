"use client";

/** Player Career: welcome back. What the routine did, and one find to pick (once a day). */

import { useEffect } from "react";
import type { PlayerCopy } from "@/content/playerCopy";
import { findValue } from "@/engine/player/idle";
import { overallOf } from "@/engine/player/growth";
import type { IdleReport, PlayerSave } from "@/engine/player/types";
import { STATS } from "@/config/playerCareer";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { formatMoneyDelta } from "@/lib/format";
import { sfx } from "@/lib/sfx";
import { playerActions } from "@/store/playerStore";
import { Delta, Fig, Gains, compact, eventName, newsText, placeText } from "./shared";

const QUIET = new Set(["birthday", "season", "card", "goal", "scene"]);

export function IdleReportModal({ C, s, r }: { C: PlayerCopy; s: PlayerSave; r: IdleReport }) {
  useEffect(() => {
    sfx.unlock();
  }, []);
  const { before: b, after: a } = r;
  const g = Object.fromEntries(STATS.map((k) => [k, a.attrs[k] - b.attrs[k]])) as Partial<typeof a.attrs>;
  const mmr = a.mmr - b.mmr;
  const fans = a.fans - b.fans;
  const money = a.money - b.money;
  const news = s.news.filter((n) => r.news.includes(n.id) && !QUIET.has(n.k) && n.k !== "cup").slice(0, 4);
  const hours = Math.max(1, Math.round(r.ms / 3_600_000));
  return (
    <Modal
      open
      wide
      title={C.IDLE.title}
      onClose={playerActions.closeIdle}
      actions={
        r.finds ? undefined : (
          <Button variant="primary" onClick={playerActions.closeIdle}>
            {C.IDLE.go}
          </Button>
        )
      }
    >
      <p className="text-sm text-sub">
        {C.IDLE.away(hours)}. <span className="text-ink">{r.steps ? C.IDLE.lived(r.steps, r.weeks) : C.IDLE.nothing}.</span> {r.stop !== "time" && r.steps ? C.IDLE.stop[r.stop] : ""}
      </p>
      {r.steps ? (
        <>
          <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-4 border-y border-line py-4 sm:grid-cols-4">
            <Fig
              label={C.UI.overall}
              value={
                <>
                  {Math.floor(overallOf(a.attrs))} <span className="text-sm font-semibold"><Delta v={a.ovr - b.ovr} digits={2} /></span>
                </>
              }
            />
            <Fig label="MMR" value={mmr >= 0 ? `+${mmr}` : mmr} tone={mmr > 0 ? "good" : mmr < 0 ? "bad" : undefined} />
            <Fig label={C.UI.fans} value={`${fans >= 0 ? "+" : ""}${compact(C, fans)}`} tone={fans > 0 ? "good" : undefined} />
            <Fig label={C.UI.money} value={formatMoneyDelta(money, { compact: true })} tone={money > 0 ? "good" : money < 0 ? "bad" : undefined} />
          </div>
          <Gains C={C} g={g} className="mt-3" />
          {r.cups.length ? (
            <div className="mt-4">
              <div className="kicker">{C.IDLE.cups}</div>
              <ul className="mt-1 divide-y divide-line">
                {r.cups.map((c, i) => (
                  <li key={i} className="flex items-baseline justify-between gap-3 py-1.5 text-sm">
                    <span className="text-ink">{eventName(C, c.kind)}</span>
                    <span className={c.place === 1 ? "text-good" : "text-sub"}>{placeText(C, c.kind, c.place)}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
          {news.length ? (
            <ul className="mt-3 space-y-1 text-sm text-sub">
              {news.map((n) => (
                <li key={n.id}>{newsText(C, n)}</li>
              ))}
            </ul>
          ) : null}
        </>
      ) : null}
      {r.finds ? (
        <div className="mt-5">
          <h3 className="card-title">{C.IDLE.findTitle}</h3>
          <div className="mt-3 grid gap-2 sm:grid-cols-3">
            {r.finds.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => {
                  sfx.pick();
                  playerActions.takeFind(f);
                }}
                className="panel min-h-20 p-3.5 text-left transition-colors hover:border-orange"
              >
                <span className="display block text-base font-semibold text-ink">{C.FIND[f].n}</span>
                <span className="mt-1 block text-sm text-good">{C.FIND[f].d(findValue(s, f))}</span>
              </button>
            ))}
          </div>
          <p className="mt-3 text-xs text-faint">{C.IDLE.findNote}</p>
        </div>
      ) : null}
    </Modal>
  );
}
