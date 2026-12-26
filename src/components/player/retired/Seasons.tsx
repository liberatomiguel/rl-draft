"use client";

/** The whole career as one picture: a bar a season, in the colour of the club, the crest under it. */

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { cx } from "@/lib/util";
import type { PlayerCopy } from "@/content/playerCopy";
import { seasonLabel } from "@/engine/player/calendar";
import { matesOf } from "@/engine/player/team";
import type { PlayerSave, SeasonLine } from "@/engine/player/types";
import { orgById } from "@/data";
import { crestOfName } from "../crest";
import { StarIcon, TrophyIcon } from "@/components/ui/icons";
import { clubColorOf } from "@/lib/orgColor";
import { TeamMark, colorOf, eventName, num, placeText } from "../shared";

/** Of a long career, the seasons a phone opens with. */
const PHONE_ROWS = 8;

export interface Spell {
  team: string;
  org: string | null;
  /** Oldest first. */
  lines: SeasonLine[];
}

/** His clubs in order, each stay once. */
export function spellsOf(s: PlayerSave): Spell[] {
  const out: Spell[] = [];
  for (const h of [...s.history].reverse()) {
    const last = out[out.length - 1];
    if (last && last.team === h.team && last.org === h.org) last.lines.push(h);
    else out.push({ team: h.team, org: h.org, lines: [h] });
  }
  return out;
}

function fieldOf(s: PlayerSave, { team, org }: Spell): string {
  if (org && orgById.has(org)) return clubColorOf({ realOrgRef: org, colors: { primary: s.me.color } }).field;
  return team ? clubColorOf({ colors: crestOfName(team).colors }).field : colorOf({ me: s.me, team: null }).field;
}

const FLOOR = 45;
const height = (ovr: number) => `${Math.max(4, ((ovr - FLOOR) / (99 - FLOOR)) * 72)}%`;

export function SeasonsBoard({ C, s, className }: { C: PlayerCopy; s: PlayerSave; className?: string }) {
  const H = C.CHAIR;
  const spells = spellsOf(s);
  const count = s.history.length;
  if (!count) return null;
  const champion = new Set(s.titles.filter((t) => t.kind === "worlds").map((t) => t.s));
  const columns = { gridTemplateColumns: `repeat(${count}, minmax(0, 1fr))` };
  return (
    <section className={`panel flex flex-col p-4 sm:p-5 ${className ?? ""}`}>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <h2 className="card-title">{H.seasons}</h2>
        {champion.size ? (
          <span className="flex items-center gap-1.5 text-[13px] text-sub">
            <TrophyIcon className="size-4 text-amber-300" />
            {H.worldsKey}
          </span>
        ) : null}
      </div>
      <ol className="mt-3 grid min-h-48 flex-1 gap-x-0.5 sm:gap-x-1" style={columns}>
        {spells.flatMap((p) => {
          const field = fieldOf(s, p);
          return p.lines.map((h) => (
            <li key={h.s} title={H.seasonBar(seasonLabel(h.s), Math.floor(h.ovr), h.team || C.UI.noTeam)} className="flex min-w-0 flex-col items-center justify-end">
              {champion.has(h.s) ? <TrophyIcon className="mb-1 size-3 shrink-0 text-amber-300 sm:size-5" /> : null}
              <span className="mb-1 text-[13px] font-bold tabular-nums leading-none text-ink max-sm:sr-only">{Math.floor(h.ovr)}</span>
              <span className="w-full rounded-t shadow-[inset_0_0_0_1px_rgb(255_255_255/0.16)]" style={{ height: height(h.ovr), background: field }} />
            </li>
          ));
        })}
      </ol>
      <div aria-hidden className="grid gap-x-0.5 sm:gap-x-1" style={columns}>
        {spells.map((p) => (
          <span key={p.lines[0].s} className="flex min-w-0 items-center gap-2 border-t border-line-strong pt-2 max-sm:justify-center" style={{ gridColumn: `span ${p.lines.length}` }}>
            {p.team ? <TeamMark id={p.org} name={p.team} size="sm" className="max-sm:!size-4" /> : null}
            {p.lines.length > 3 ? <span className="min-w-0 truncate text-[13px] text-sub max-lg:hidden">{p.team}</span> : null}
          </span>
        ))}
      </div>
    </section>
  );
}

/** Each club with the years, who played beside him and what they won. */
/** Season by season: a line on a desk, two on a phone. */
export function ResultsBoard({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const [all, setAll] = useState(false);
  if (!s.history.length) return null;
  return (
    <section className="panel p-4 sm:p-5">
      <h2 className="card-title">{C.PLAYER.history}</h2>
      <ol className="mt-2 divide-y divide-line">
        {s.history.map((h, i) => (
          <li key={h.s} className={cx(!all && i >= PHONE_ROWS && "max-sm:hidden", "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-4 gap-y-0.5 py-2.5 text-[15px] sm:grid-cols-[7rem_13rem_minmax(0,1fr)_5rem_2.5rem]")}>
            <span className="flex min-w-0 items-center gap-3 sm:contents">
              <span className="whitespace-nowrap font-semibold text-ink">{seasonLabel(h.s)}</span>
              <span className="flex min-w-0 items-center gap-2 text-sub">
                {h.team ? <TeamMark id={h.org} name={h.team} size="xs" /> : null}
                <span className="truncate">{h.team || C.UI.noTeam}</span>
              </span>
            </span>
            <span className="display text-right text-xl font-bold tabular-nums leading-none text-ink sm:order-last">{Math.floor(h.ovr)}</span>
            <span className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-0.5 text-sub">
              {h.best ? `${placeText(C, h.best.kind, h.best.place)}, ${eventName(C, h.best.kind)}` : C.UI.none}
              {h.awards.map((a) => (
                <span key={a} className="flex items-center gap-1.5 text-[13px] font-semibold text-amber-200">
                  <StarIcon className="size-4 shrink-0" />
                  {C.AWARD[a]}
                </span>
              ))}
            </span>
            <span className="whitespace-nowrap text-right text-[13px] tabular-nums text-sub">{h.rating ? `${C.PLAYER.cols.rating} ${num(C, h.rating, 1)}` : ""}</span>
          </li>
        ))}
      </ol>
      {!all && s.history.length > PHONE_ROWS ? (
        <Button full className="mt-3 sm:hidden" onClick={() => setAll(true)}>
          {C.UI.all}
        </Button>
      ) : null}
    </section>
  );
}

export function ClubsBoard({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const H = C.CHAIR;
  const spells = spellsOf(s);
  if (!spells.length) return null;
  return (
    <section className="panel self-start p-4 sm:p-5">
      <h2 className="card-title">{H.clubs}</h2>
      <ul className="mt-2 divide-y divide-line">
        {[...spells].reverse().map((p, i) => {
          const [first, last] = [p.lines[0], p.lines[p.lines.length - 1]];
          const won = p.lines.reduce((a, h) => a + h.titles, 0);
          const kept = [...new Set(p.lines.flatMap((h) => h.mates ?? []))];
          const mates = kept.length ? kept : i === 0 && last.s === s.retired?.s ? matesOf(s).map((m) => m.n) : [];
          return (
            <li key={first.s} className="flex items-center gap-3 py-3">
              <span className="grid w-12 shrink-0 place-items-center">{p.team ? <TeamMark id={p.org} name={p.team} size="md" /> : null}</span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[15px] font-semibold text-ink">{p.team || C.UI.noTeam}</span>
                <span className="block text-[13px] text-sub">{H.span(seasonLabel(first.s), seasonLabel(last.s))}</span>
                {mates.length ? <span className="block text-[13px] leading-snug text-sub">{H.mates(mates.slice(-4))}</span> : null}
              </span>
              {won ? <span className="shrink-0 text-[15px] font-semibold tabular-nums text-ink">{H.won(won)}</span> : null}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
