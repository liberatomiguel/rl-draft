"use client";

/** Player Career: the people who want a word. One open at a time, the rest in a line each. */

import { useState } from "react";
import { PERSONAS } from "@/config/playerPlays";
import type { PlayerCopy } from "@/content/playerCopy";
import { duelOpen, duelSet, pressFx, radar, tryoutLock } from "@/engine/player/people";
import { storyOf } from "@/engine/player/story";
import type { EventKind, PlayerSave } from "@/engine/player/types";
import { Button } from "@/components/ui/Button";
import { sfx } from "@/lib/sfx";
import { playerActions } from "@/store/playerStore";
import { openSession } from "./live";
import { OffersBanner } from "./Offers";
import { Effects, StoryCard } from "./StoryCard";
import { eventName, goTab } from "./shared";

function PressCard({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const p = s.press!;
  const q = C.PRESS.q[p.id];
  const words = { ...p.p, event: eventName(C, p.p.kind as EventKind, Number(p.p.split ?? 0)) };
  return (
    <section className="panel-strong p-4 sm:p-5" aria-label={C.PRESS.title}>
      <h2 className="display text-xl font-semibold leading-tight text-ink">{q.t(words)}</h2>
      <div className="mt-3.5 grid gap-2 sm:grid-cols-3">
        {PERSONAS.map((id, i) => (
          <button
            key={id}
            type="button"
            onClick={() => {
              sfx.pick();
              playerActions.press(i);
            }}
            className="panel flex min-h-16 flex-col justify-between gap-1.5 p-3 text-left transition-colors hover:border-line-strong"
          >
            <span className="display text-[15px] font-semibold text-ink">{q.c[i]}</span>
            <span>
              <span className="mb-0.5 block text-xs text-sub">{C.PERSONA[id].n}</span>
              <Effects C={C} fx={pressFx(s, i)} />
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}

function DuelCard({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  return (
    <section className="panel-strong flex flex-wrap items-center justify-between gap-3 p-4 sm:p-5">
      <div className="min-w-0">
        <h2 className="display text-xl font-semibold leading-tight text-ink">{C.DUEL.title(s.rival.name)}</h2>
        <p className="mt-1 text-sm text-sub">{C.DUEL.d}</p>
        {s.duel.w + s.duel.l ? <p className="mt-1 text-xs text-faint">{C.DUEL.record(s.duel.w, s.duel.l)}</p> : null}
      </div>
      <div className="flex gap-2">
        <Button onClick={() => (sfx.start(), openSession({ k: "duel", set: duelSet(s) }))}>{C.DUEL.go}</Button>
        <Button variant="ghost" onClick={playerActions.passDuel}>
          {C.DUEL.pass}
        </Button>
      </div>
    </section>
  );
}

type Item = { id: string; title: string; view: React.ReactNode };

export function Inbox({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const [open, setOpen] = useState<string | null>(null);
  const items: Item[] = [];
  const story = s.story.pending && storyOf(s.story.pending.id) ? s.story.pending : null;
  if (story) items.push({ id: "story", title: C.STORY.s[story.id].t, view: <StoryCard C={C} s={s} /> });
  if (s.press) items.push({ id: "press", title: C.PRESS.title, view: <PressCard C={C} s={s} /> });
  if (s.offers.length) items.push({ id: "offers", title: C.HOME.offers(s.offers.length), view: <OffersBanner C={C} s={s} /> });
  if (duelOpen(s)) items.push({ id: "duel", title: C.DUEL.title(s.rival.name), view: <DuelCard C={C} s={s} /> });
  const scout = s.phase === "week" ? radar(s).find((x) => tryoutLock(s, x) === null) : undefined;
  if (scout)
    items.push({
      id: "tryout",
      title: C.SCOUT.open(scout.org.n),
      view: (
        <section className="panel-strong flex flex-wrap items-center justify-between gap-3 p-4">
          <h2 className="display text-base font-semibold text-ink">{C.SCOUT.open(scout.org.n)}</h2>
          <Button onClick={() => goTab("team")}>{C.SCOUT.see}</Button>
        </section>
      ),
    });
  // The answer just given stays readable where the question was.
  const answered = !story && s.story.last ? <StoryCard C={C} s={s} /> : null;
  if (!items.length) return answered;
  const now = items.find((x) => x.id === open) ?? items[0];
  const rest = items.filter((x) => x !== now);
  return (
    <div className="space-y-2" aria-label={C.NOW.forYou}>
      {answered}
      {now.view}
      {rest.length ? (
        <ul className="flex flex-wrap gap-2">
          {rest.map((x) => (
            <li key={x.id}>
              <button type="button" onClick={() => setOpen(x.id)} className="min-h-11 rounded-lg border border-line px-3 text-sm text-sub hover:border-line-strong hover:text-ink sm:min-h-9">
                {x.title}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
