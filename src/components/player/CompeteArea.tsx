"use client";

/** Player Career: where he plays. The three queues, the season's calendar, the RLCS and the news. */

import { useEffect, useState } from "react";
import { CUPS, PC_CUPS, PC_OFFICIAL, PC_TIME, QUEUES, REGIONS_PC, type CupId, type QueueId } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { dateOfWeek, seasonLabel, weekInfo } from "@/engine/player/calendar";
import { cupLevel, prospectPlace, rivalTeam, sideOf } from "@/engine/player/events";
import { overallOf } from "@/engine/player/growth";
import { boardPlace, heldMmr } from "@/engine/player/ranked";
import { orgStrength } from "@/engine/player/scene";
import { myTeamStrength, teamId } from "@/engine/player/team";
import type { PlayerSave, Region } from "@/engine/player/types";
import { CountryChip } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { RankBadge } from "@/components/ui/RankBadge";
import { Tabs } from "@/components/ui/Tabs";
import { LockIcon, TrophyIcon } from "@/components/ui/icons";
import { formatMoney } from "@/lib/format";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { Line } from "./Line";
import { Fig, TeamMark, eventName, go, newsText, num, rankOf, rankText, viewOf } from "./shared";

const VIEWS = ["ranked", "calendar", "rlcs", "news"] as const;

function Queue({ C, s, q, canPlay }: { C: PlayerCopy; s: PlayerSave; q: QueueId; canPlay: boolean }) {
  const T = C.COMPETE;
  const m = s.me.q[q];
  const r = rankOf(m.mmr);
  const place = boardPlace(m.mmr);
  const played = m.w + m.l > 0;
  return (
    <section className="panel flex flex-col p-4 sm:p-5">
      <div className="flex items-center gap-4">
        <RankBadge rank={r.badge} variant="menu" size="lg" />
        <div className="min-w-0">
          <h2 className="card-title">{C.QUEUE[q]}</h2>
          <div className="mt-1 text-[15px] text-ink">{rankText(C, r.index)}</div>
          {place ? <div className="text-[13px] font-semibold text-amber-300">{T.board(place)}</div> : null}
        </div>
        <span className="display ml-auto self-start text-2xl font-bold tabular-nums leading-none text-ink">{num(C, m.mmr)}</span>
      </div>
      <ProgressBar value={r.progress} tone="blue" className="mt-4" label={rankText(C, r.index)} />
      <div className="mt-2 flex justify-between gap-3 text-[13px] text-sub">
        <span>{r.next === null ? T.top : T.toNext(Math.max(1, Math.ceil(r.next - m.mmr)), rankText(C, r.index + 1))}</span>
        <span className="shrink-0">
          {T.peak} <span className="tabular-nums text-ink">{num(C, m.peak)}</span>
        </span>
      </div>
      <div className="mt-4 min-h-14">{m.trail.length > 2 ? <Line points={m.trail.map((v, i) => [i, v] as const)} label={C.QUEUE[q]} height={56} className="mr-1.5" /> : null}</div>
      <p className="mt-3 flex flex-wrap gap-x-4 text-[13px] text-sub">
        <span>{played ? T.record(m.w, m.l) : T.noGames}</span>
        {Math.abs(m.streak) >= 3 ? <span className={m.streak > 0 ? "text-good" : "text-bad"}>{T.streak(m.streak)}</span> : null}
      </p>
      <p className="mt-1 flex items-center gap-1 text-[13px] text-sub">
        {T.held(Math.round(heldMmr(s, q) / 10) * 10)}
        <Hint label={T.play}>{T.heldHint}</Hint>
      </p>
      <Button
        className="mt-4"
        full
        disabled={!canPlay}
        onClick={() => {
          sfx.start();
          playerActions.sit("ranked", { q, games: s.plan.games });
        }}
      >
        {T.play}
      </Button>
    </section>
  );
}

function Ranked({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const T = C.COMPETE;
  const canPlay = s.phase === "week" && s.clock.step < PC_TIME.steps - 1 && s.me.out === 0;
  return (
    <div className="space-y-4">
      <div className="grid gap-4 md:grid-cols-3">
        {QUEUES.map((q) => (
          <Queue key={q} C={C} s={s} q={q} canPlay={canPlay} />
        ))}
      </div>
      {s.contacts.length ? (
        <section className="panel p-4 sm:p-5">
          <h2 className="card-title flex items-center gap-1.5">
            {T.contacts}
            <Hint label={T.contacts}>{T.contactsNote}</Hint>
          </h2>
          <ul className="mt-3 grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
            {s.contacts.map(({ p, q }) => (
              <li key={p.id} className="flex items-center gap-2.5 text-[15px]">
                <span className="display w-7 text-lg font-bold tabular-nums text-ink">{Math.floor(p.o)}</span>
                {p.c ? <CountryChip code={p.c} /> : null}
                <span className="min-w-0 flex-1 truncate text-ink">{p.n}</span>
                <span className="text-[13px] text-sub">{C.QUEUE[q]}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}

type Mark = "qualifier" | "regional" | "major" | "worlds" | "cup" | "window";
const TONE: Record<Mark, string> = {
  worlds: "bg-amber-400 text-paper-ink",
  major: "bg-orange text-paper-ink",
  regional: "bg-blue text-white",
  qualifier: "bg-blue/35 text-ink",
  cup: "bg-white/20 text-ink",
  window: "bg-white/[0.08] text-sub",
};
function markOf(w: number): Mark | null {
  const i = weekInfo(w);
  return (i.official as Mark | null) ?? (i.special ? "cup" : i.window ? "window" : null);
}

function Calendar({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const T = C.COMPETE;
  const weeks = Array.from({ length: PC_TIME.weeks }, (_, i) => i + 1);
  const coming = weeks.filter((w) => w >= s.clock.w && (weekInfo(w).official || weekInfo(w).special)).slice(0, 6);
  const cups = (Object.keys(CUPS) as CupId[]).filter((c) => c !== "finals" && c !== "invite" && c !== "open");
  const amateur = s.team?.kind !== "org";
  return (
    <div className="space-y-4">
      <section className="panel p-4 sm:p-5">
        <div className="card-head">
          <h2 className="card-title">{T.calendar}</h2>
          <span className="text-[15px] text-sub">{seasonLabel(s.clock.s)}</span>
        </div>
        <ol className="grid grid-cols-9 gap-1 sm:grid-cols-12 xl:grid-cols-[repeat(18,minmax(0,1fr))]">
          {weeks.map((w) => {
            const k = markOf(w);
            return (
              <li key={w} title={`${T.weekOf(w)}${k ? `: ${T.legend[k]}` : ""}`} aria-current={w === s.clock.w ? "date" : undefined} className={cx("grid h-9 place-items-center rounded text-[13px] font-semibold tabular-nums", k ? TONE[k] : "bg-white/[0.03] text-faint", w < s.clock.w && "opacity-40", w === s.clock.w && "outline outline-2 outline-offset-1 outline-ink")}>
                {w}
              </li>
            );
          })}
        </ol>
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-[13px] text-sub">
          {(Object.keys(TONE) as Mark[]).map((k) => (
            <li key={k} className="flex items-center gap-1.5">
              <span className={cx("size-3 rounded-sm", TONE[k])} aria-hidden />
              {T.legend[k]}
            </li>
          ))}
        </ul>
      </section>
      <div className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-2">
        <section className="panel p-4 sm:p-5">
          <h2 className="card-title">{T.coming}</h2>
          <ul className="mt-2 divide-y divide-line">
            {coming.map((w) => {
              const i = weekInfo(w);
              return (
                <li key={w} className="flex items-center gap-3 py-2.5 text-[15px]">
                  <TrophyIcon className={cx("size-5 shrink-0", i.official === "worlds" || i.official === "major" ? "text-amber-300" : "text-faint")} />
                  <span className="min-w-0 flex-1 truncate font-semibold text-ink">{eventName(C, (i.official ?? i.special)!, i.split ?? 0)}</span>
                  <span className="shrink-0 text-sub">{dateOfWeek(s.clock.s, w, 5).toLocaleDateString(C.NUM.locale, { day: "numeric", month: "short", timeZone: "UTC" })}</span>
                </li>
              );
            })}
          </ul>
        </section>
        {s.runs?.length ? (
          <section className="panel p-4 sm:p-5">
            <h2 className="card-title">{T.runs}</h2>
            <ul className="mt-2 divide-y divide-line">
              {[...s.runs].reverse().slice(0, 8).map((r) => (
                <li key={`${r.w}:${r.k}`} className="flex items-center gap-3 py-2.5 text-[15px]">
                  <span className="min-w-0 flex-1 text-ink">{eventName(C, r.k, r.split)}</span>
                  {r.rating ? <span className="tabular-nums text-sub">{num(C, r.rating, 1)}</span> : null}
                  <span className={cx("min-w-20 shrink-0 text-right font-semibold", r.place === 1 || r.through ? "text-good" : "text-ink")}>{r.through ? T.through : C.place(r.place)}</span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
        {amateur ? (
          <section className="panel p-4 sm:p-5">
            <h2 className="card-title flex items-center gap-1.5">
              {T.prospect}
              <Hint label={T.prospect}>{T.prospectNote}</Hint>
            </h2>
            <div className="mt-3 flex items-end gap-8">
              <Fig size="lg" label={C.UI.rank} value={`#${prospectPlace(s.prospect)}`} />
              <Fig label={T.points} value={num(C, s.prospect)} />
            </div>
            <ul className="mt-4 divide-y divide-line border-t border-line">
              {cups.map((c) => {
                const need = PC_CUPS.need[c];
                const open = s.prospect >= need;
                return (
                  <li key={c} className="flex items-center gap-3 py-2.5 text-[15px]">
                    <span className="min-w-0 flex-1">
                      <span className={cx("block font-semibold", open ? "text-ink" : "text-sub")}>{C.EVENT[c]}</span>
                      <span className="block text-[13px] text-sub">{open ? C.HOME.field(Math.round(cupLevel(s, c))) : T.cupNeed(need)}</span>
                    </span>
                    {open ? <span className="tabular-nums text-sub">{formatMoney(CUPS[c].prize, { compact: true })}</span> : <LockIcon className="size-4 text-faint" />}
                  </li>
                );
              })}
            </ul>
          </section>
        ) : null}
      </div>
    </div>
  );
}

function Standings({ C, s, region, setRegion }: { C: PlayerCopy; s: PlayerSave; region: Region; setRegion: (r: Region) => void }) {
  const T = C.COMPETE;
  const me = teamId(s);
  const rows = Object.entries(s.table.season)
    .map(([id, p]) => ({ id, p }))
    .filter((r) => (r.id === "mine" ? s.team?.region === region : s.scene.orgs[r.id] ? s.scene.orgs[r.id].r === region : r.id.startsWith(`am:${region}:`)))
    .sort((a, b) => b.p - a.p)
    .slice(0, 12)
    .map((r) => ({ ...r, n: sideOf(s, r.id).n }));
  const slots = PC_OFFICIAL.slots[region];
  const strong = Object.values(s.scene.orgs)
    .filter((o) => o.r === region)
    .map((o) => ({ id: o.ref, n: o.n, p: Math.round(o.ref === me && s.team?.kind === "org" ? myTeamStrength(s) : orgStrength(s.scene, o, overallOf(s.me.attrs))) }))
    .sort((a, b) => b.p - a.p)
    .slice(0, 10);
  const list = rows.length ? rows : strong;
  return (
    <section className="panel p-4 sm:p-5">
      <div className="card-head">
        <h2 className="card-title">{rows.length ? T.standings : T.strongest}</h2>
        <span className="text-[13px] text-sub">{T.slots(slots)}</span>
      </div>
      <Tabs size="sm" label={T.region} items={REGIONS_PC.map((r) => ({ value: r, label: r }))} value={region} onChange={setRegion} />
      <ol className="mt-2">
        {list.map((r, i) => (
          <li key={r.id} className={cx("flex min-h-10 items-center gap-3 rounded-md px-2 text-[15px]", r.id === me && "bg-picked", rows.length > 0 && i === slots && "border-t border-line-strong")}>
            <span className={cx("w-5 text-right tabular-nums", rows.length && i < slots ? "font-semibold text-good" : "text-faint")}>{i + 1}</span>
            <TeamMark id={r.id} name={r.n} size="xs" />
            <span className={cx("min-w-0 flex-1 truncate", r.id === me ? "font-semibold text-ink" : "text-sub")}>{r.n}</span>
            <span className="font-bold tabular-nums text-ink">{r.p}</span>
          </li>
        ))}
      </ol>
      {rows.length ? null : <p className="mt-3 text-[13px] text-sub">{T.noPoints}</p>}
    </section>
  );
}

function Rival({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const T = C.COMPETE;
  const p = s.scene.players[s.rival.id];
  if (!p) return null;
  const ref = rivalTeam(s);
  const org = ref ? s.scene.orgs[ref] : null;
  const mine = overallOf(s.me.attrs);
  return (
    <section className="panel p-4 sm:p-5">
      <h2 className="card-title">{T.rival}</h2>
      <div className="mt-3 flex items-center gap-3">
        {org ? <TeamMark id={org.ref} name={org.n} size="md" /> : null}
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 text-[17px] font-semibold text-ink">
            {p.c ? <CountryChip code={p.c} /> : null}
            <span className="truncate">{p.n}</span>
          </div>
          <p className="text-[13px] text-sub">{org ? T.rivalNote(org.n) : T.rivalFree}</p>
        </div>
      </div>
      <dl className="mt-4 grid grid-cols-3 gap-4 border-t border-line pt-4">
        <Fig label={p.n} value={Math.floor(p.o)} />
        <Fig label={C.UI.you} value={Math.floor(mine)} />
        <Fig label={T.headToHead} value={`${s.rival.w}:${s.rival.l}`} />
      </dl>
    </section>
  );
}

function Rlcs({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const T = C.COMPETE;
  const [region, setRegion] = useState<Region>(s.team?.region ?? s.me.region);
  const champs = s.champions.filter((c) => c.r === null || c.r === region);
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-2">
      <Standings C={C} s={s} region={region} setRegion={setRegion} />
      <div className="min-w-0 space-y-4">
        <Rival C={C} s={s} />
        <section className="panel p-4 sm:p-5">
          <h2 className="card-title">{T.champions}</h2>
          {champs.length ? (
            <ul className="mt-2 divide-y divide-line">
              {champs.map((c, i) => (
                <li key={i} className="flex items-center gap-3 py-2 text-[15px]">
                  <TeamMark id={c.ref} name={c.n} size="xs" />
                  <span className={cx("min-w-0 flex-1 truncate", s.team?.name === c.n ? "font-semibold text-good" : "text-ink")}>{c.n}</span>
                  <span className="shrink-0 text-sub">{eventName(C, c.k, c.split)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-[15px] text-sub">{T.noChampions}</p>
          )}
        </section>
        {s.worldsWinners.length ? (
          <section className="panel p-4 sm:p-5">
            <h2 className="card-title">{T.past}</h2>
            <ul className="mt-2 divide-y divide-line">
              {s.worldsWinners.map((w) => (
                <li key={w.s} className="flex items-center gap-3 py-2 text-[15px]">
                  <TeamMark id={w.ref} name={w.n} size="xs" />
                  <span className="min-w-0 flex-1 truncate text-ink">{w.n}</span>
                  <span className="text-sub">{seasonLabel(w.s)}</span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </div>
  );
}

function News({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  // What was new when he opened it stays marked while he reads.
  const [from] = useState(s.readNews);
  useEffect(() => {
    playerActions.readNews();
  }, []);
  const list = s.news;
  const weeks = [...new Set(list.map((n) => `${n.s}:${n.w}`))];
  return (
    <section className="panel p-4 sm:p-5">
      <h2 className="card-title">{C.HOME.news}</h2>
      {list.length ? (
        <div className="mt-2 divide-y divide-line">
          {weeks.map((k) => {
            const [sn, w] = k.split(":").map(Number);
            return (
              <div key={k} className="grid gap-x-6 gap-y-1 py-3 sm:grid-cols-[8rem_1fr]">
                <div className="text-[13px] leading-6 text-sub">
                  {seasonLabel(sn)}, {T_week(C, w)}
                </div>
                <ul className="space-y-1">
                  {list
                    .filter((n) => n.s === sn && n.w === w)
                    .map((n) => (
                      <li key={n.id} className={cx("text-[15px] leading-6", n.id > from ? "font-semibold text-ink" : "text-ink")}>
                        {newsText(C, n)}
                      </li>
                    ))}
                </ul>
              </div>
            );
          })}
        </div>
      ) : (
        <p className="mt-2 text-[15px] text-sub">{C.HOME.noNews}</p>
      )}
    </section>
  );
}
const T_week = (C: PlayerCopy, w: number) => C.COMPETE.weekOf(w).toLowerCase();

export function CompeteArea({ C, s, view }: { C: PlayerCopy; s: PlayerSave; view: string }) {
  const v = viewOf(view, VIEWS);
  const unread = s.nextNews - 1 - s.readNews;
  return (
    <div className="space-y-4">
      <Tabs label={C.NAV.compete} items={VIEWS.map((x) => ({ value: x, label: C.COMPETE.tabs[x], count: x === "news" && unread > 0 && v !== "news" ? Math.min(99, unread) : undefined }))} value={v} onChange={(x) => go("compete", x)} />
      {v === "ranked" ? <Ranked C={C} s={s} /> : v === "calendar" ? <Calendar C={C} s={s} /> : v === "rlcs" ? <Rlcs C={C} s={s} /> : <News C={C} s={s} />}
    </div>
  );
}
