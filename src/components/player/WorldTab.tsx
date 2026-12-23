"use client";

/** Player Career: the scene. The season's calendar, the region's table, the champions, the rival. */

import { useState } from "react";
import { PC_OFFICIAL, PC_TIME, REGIONS_PC } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { seasonLabel, weekInfo } from "@/engine/player/calendar";
import { directOf, prospectPlace, rivalTeam, sideOf } from "@/engine/player/events";
import { orgStrength } from "@/engine/player/scene";
import { myTeamStrength, teamId } from "@/engine/player/team";
import type { PlayerSave, Region } from "@/engine/player/types";
import { overallOf } from "@/engine/player/growth";
import { Badge, CountryChip } from "@/components/ui/Badge";
import { TrophyIcon } from "@/components/ui/icons";
import { cx } from "@/lib/util";
import { Fig, TeamMark, eventName } from "./shared";

function Calendar({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const L = C.WORLD.legend;
  const cell = (w: number) => {
    const i = weekInfo(w);
    const k = i.official ?? (i.special ? "cup" : i.window ? "window" : null);
    return { w, k, i };
  };
  const tone = (k: string | null) =>
    k === "worlds" ? "bg-amber-400/70 text-paper-ink" : k === "major" ? "bg-orange/70 text-paper-ink" : k === "regional" ? "bg-blue/60 text-ink" : k === "qualifier" ? "bg-blue/25 text-ink" : k === "cup" ? "bg-white/15 text-ink" : k === "window" ? "bg-white/[0.07] text-sub" : "bg-white/[0.03] text-faint";
  return (
    <section>
      <h1 className="title-slab text-xl md:text-2xl">{C.WORLD.calendar}</h1>
      <div className="mt-4 grid grid-cols-9 gap-1 sm:grid-cols-12 lg:grid-cols-[repeat(18,minmax(0,1fr))]">
        {Array.from({ length: PC_TIME.weeks }, (_, x) => cell(x + 1)).map(({ w, k }) => (
          <div
            key={w}
            title={`${C.UI.week(w)}${k ? `: ${L[k as keyof typeof L]}` : ""}`}
            className={cx("display grid h-9 place-items-center rounded-[4px] text-xs font-semibold tabular-nums", tone(k), w < s.clock.w ? "opacity-40" : "", w === s.clock.w ? "outline outline-2 outline-offset-1 outline-ink" : "")}
          >
            {w}
          </div>
        ))}
      </div>
      <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-sub">
        {(["qualifier", "regional", "major", "worlds", "cup", "window"] as const).map((k) => (
          <li key={k} className="flex items-center gap-1.5">
            <span className={cx("h-3 w-3 rounded-[3px]", tone(k))} aria-hidden />
            {L[k]}
          </li>
        ))}
      </ul>
    </section>
  );
}

function Standings({ C, s, region, setRegion }: { C: PlayerCopy; s: PlayerSave; region: Region; setRegion: (r: Region) => void }) {
  const me = teamId(s);
  const rows = Object.entries(s.table.season)
    .map(([id, p]) => ({ id, p, t: s.table.split[id] ?? 0 }))
    .filter((r) => {
      if (r.id === "mine") return s.team?.region === region;
      const org = s.scene.orgs[r.id];
      return org ? org.r === region : r.id.startsWith(`am:${region}:`);
    })
    .sort((a, b) => b.p - a.p)
    .slice(0, 12);
  const direct = new Set(directOf(s, region));
  const slots = PC_OFFICIAL.slots[region];
  const strong = Object.values(s.scene.orgs)
    .filter((o) => o.r === region)
    .map((o) => ({ id: o.ref, n: o.n, v: o.ref === me && s.team?.kind === "org" ? myTeamStrength(s) : orgStrength(s.scene, o, overallOf(s.me.attrs)) }))
    .sort((a, b) => b.v - a.v)
    .slice(0, 8);
  return (
    <section className="panel p-4 sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="card-title">{rows.length ? C.WORLD.standings : C.WORLD.strongest}</h2>
        <span className="text-xs text-faint">{C.WORLD.slots(slots)}</span>
      </div>
      <div className="mt-3 flex gap-1.5 overflow-x-auto [scrollbar-width:none]!" role="group" aria-label={C.WORLD.region}>
        {REGIONS_PC.map((r) => (
          <button key={r} type="button" aria-pressed={r === region} onClick={() => setRegion(r)} className={cx("display min-h-11 shrink-0 rounded-lg border px-3 text-xs font-semibold sm:min-h-8", r === region ? "border-line-strong bg-white/[0.06] text-ink" : "border-line text-sub hover:text-ink")}>
            {r}
          </button>
        ))}
      </div>
      {rows.length ? (
        <ol className="mt-2 divide-y divide-line">
          {rows.map((r, i) => {
            const side = sideOf(s, r.id);
            return (
              <li key={r.id} className="flex items-center gap-3 py-2 text-sm">
                <span className={cx("display w-5 text-right text-xs font-semibold tabular-nums", i < slots ? "text-good" : "text-faint")}>{i + 1}</span>
                <TeamMark id={r.id} name={side.n} size="xs" />
                <span className={cx("min-w-0 flex-1 truncate", r.id === me ? "font-semibold text-ink" : "text-sub")}>{side.n}</span>
                {direct.has(r.id) ? <span className="hidden text-xs text-faint sm:inline">{C.WORLD.direct}</span> : null}
                <span className="display w-10 text-right font-bold tabular-nums text-ink">{r.p}</span>
              </li>
            );
          })}
        </ol>
      ) : (
        <>
          <ol className="mt-2 divide-y divide-line">
            {strong.map((r, i) => (
              <li key={r.id} className="flex items-center gap-3 py-2 text-sm">
                <span className="display w-5 text-right text-xs font-semibold tabular-nums text-faint">{i + 1}</span>
                <TeamMark id={r.id} name={r.n} size="xs" />
                <span className={cx("min-w-0 flex-1 truncate", r.id === me ? "font-semibold text-ink" : "text-sub")}>{r.n}</span>
                <span className="display w-10 text-right font-bold tabular-nums text-ink">{Math.round(r.v)}</span>
              </li>
            ))}
          </ol>
          <p className="mt-3 text-xs text-faint">{C.WORLD.noPoints}</p>
        </>
      )}
    </section>
  );
}

function Rival({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const p = s.scene.players[s.rival.id];
  const ref = rivalTeam(s);
  const org = ref ? s.scene.orgs[ref] : null;
  if (!p) return null;
  const mine = overallOf(s.me.attrs);
  return (
    <section className="panel p-4 sm:p-5">
      <h2 className="card-title">{C.WORLD.rival}</h2>
      <div className="mt-3 flex items-center gap-3">
        {org ? <TeamMark id={org.ref} name={org.n} size="md" /> : null}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            {p.c ? <CountryChip code={p.c} /> : null}
            <span className="display truncate text-xl font-semibold text-ink">{p.n}</span>
          </div>
          <p className="mt-0.5 text-xs text-sub">{org ? C.WORLD.rivalNote(org.n) : C.WORLD.rivalFree}</p>
        </div>
      </div>
      <div className="mt-4 grid grid-cols-3 gap-4 border-t border-line pt-4">
        <Fig label={p.n} value={Math.floor(p.o)} />
        <Fig label={C.UI.you} value={Math.floor(mine)} tone={mine >= p.o ? "good" : undefined} />
        <Fig label={C.WORLD.record(s.rival.w, s.rival.l)} value={`${s.rival.w}:${s.rival.l}`} />
      </div>
      {s.duel.w + s.duel.l ? <p className="mt-3 text-xs text-sub">{C.DUEL.record(s.duel.w, s.duel.l)}</p> : null}
    </section>
  );
}

export function WorldTab({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const [region, setRegion] = useState<Region>(s.team?.region ?? s.me.region);
  const champs = s.champions.filter((c) => c.r === null || c.r === region);
  const amateur = !s.team || s.team.kind !== "org";
  return (
    <div className="space-y-6">
      <Calendar C={C} s={s} />
      <div className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-2">
        <Standings C={C} s={s} region={region} setRegion={setRegion} />
        <div className="space-y-4">
          <Rival C={C} s={s} />
          {amateur ? (
            <section className="panel p-4 sm:p-5">
              <h2 className="card-title">{C.WORLD.prospects}</h2>
              <div className="mt-3 flex items-end gap-6">
                <Fig size="lg" label={C.WORLD.prospectPlace} value={`#${prospectPlace(s.prospect)}`} />
                <Fig label={C.WORLD.points} value={s.prospect} />
              </div>
              <p className="mt-3 text-xs text-sub">{C.WORLD.prospectNote}</p>
            </section>
          ) : null}
          <section className="panel p-4 sm:p-5">
            <h2 className="card-title">{C.WORLD.champions}</h2>
            {champs.length ? (
              <ul className="mt-1.5 divide-y divide-line">
                {champs.map((c, i) => (
                  <li key={i} className="flex items-center gap-3 py-2 text-sm">
                    <TrophyIcon className={cx("h-4 w-4 shrink-0", c.k === "worlds" ? "text-amber-300" : "text-faint")} />
                    <span className="min-w-0 flex-1 truncate text-sub">{eventName(C, c.k, c.split)}</span>
                    <span className={cx("truncate", s.team?.name === c.n ? "text-good" : "text-ink")}>{c.n}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-2 text-sm text-sub">{C.WORLD.noChampions}</p>
            )}
          </section>
          {s.worldsWinners.length ? (
            <section className="panel p-4 sm:p-5">
              <h2 className="card-title">{C.WORLD.past}</h2>
              <ul className="mt-1.5 divide-y divide-line">
                {[...s.worldsWinners].reverse().map((w) => (
                  <li key={w.s} className="flex items-center gap-3 py-2 text-sm">
                    <TeamMark id={w.ref} name={w.n} size="xs" />
                    <span className="min-w-0 flex-1 truncate text-ink">{w.n}</span>
                    <Badge>{seasonLabel(w.s)}</Badge>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      </div>
    </div>
  );
}
