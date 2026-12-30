"use client";

/** Player Career: the clubs that follow him. The closest one leads on its colour; the others stand by how near they are, and the one he dreams of has its own place. */

import { PC_SCOUT } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { strengthPlace } from "@/engine/player/competeView";
import { clubCoach } from "@/engine/player/coaches";
import { overallOf } from "@/engine/player/growth";
import { orgStrength } from "@/engine/player/scene";
import { radar, tryoutLock, type Scout } from "@/engine/player/scouts";
import type { PlayerSave } from "@/engine/player/types";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";
import { StarIcon } from "@/components/ui/icons";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { Crest, Ground, barOf, colorOfTeam } from "../compete/bits";
import { TeamMark, go, num } from "../shared";
import { refOfOrg } from "./parts";

const ask = (x: Scout) => {
  sfx.start();
  playerActions.sit("tryout", { org: x.org.ref });
};

/** How far a club is from calling him in: its interest, and the mark where a day of trials opens. */
function Pull({ C, v, ink, fill }: { C: PlayerCopy; v: number; /** The bar's colours: on a field, its ink. */ ink?: boolean; fill?: string }) {
  return (
    <span className="relative block" role="progressbar" aria-label={C.SCOUT.interest} aria-valuenow={v} aria-valuemin={0} aria-valuemax={100}>
      <span className={cx("block h-2.5 overflow-hidden rounded-full", ink ? "bg-[color-mix(in_srgb,var(--club-ink)_18%,transparent)]" : "bg-white/[0.08]")}>
        <span className={cx("block h-full rounded-full", ink && "bg-[var(--club-ink)]")} style={{ width: `${v}%`, ...(ink ? {} : { background: fill }) }} />
      </span>
      <span aria-hidden className={cx("absolute -inset-y-1 w-[3px] rounded-full", ink ? "bg-[var(--club-ink)] outline outline-2 outline-[var(--club)]" : "bg-ink outline outline-2 outline-[var(--bg-raised)]")} style={{ left: `${PC_SCOUT.open}%` }} />
    </span>
  );
}

function Closest({ C, s, x }: { C: PlayerCopy; s: PlayerSave; x: Scout }) {
  const S = C.SCOUT;
  const K = C.CLUB;
  const ref = refOfOrg(s, x.org.ref, x.org.n);
  const lock = tryoutLock(s, x);
  const ready = x.interest >= PC_SCOUT.open;
  const lack = x.lacks[0];
  const coach = clubCoach(s, x.org);
  return (
    <Ground c={colorOfTeam(ref)} className="on-club rise-in p-4 sm:p-6">
      <div className="flex flex-wrap items-center gap-x-8 gap-y-5">
        <div className="flex min-w-0 flex-1 basis-80 items-center gap-4 sm:gap-6">
          <Crest t={ref} size="xl" />
          <div className="min-w-0">
            <h2 className="display text-balance text-[1.75rem] font-bold uppercase leading-[0.95] [overflow-wrap:anywhere] sm:text-[2.25rem] xl:text-[3rem]">{x.org.n}</h2>
            <p className="mt-2 text-[15px] leading-snug">{K.strength(C.ARENA.nth(strengthPlace(s, x.org.r, x.strength, x.org.ref)), C.WIRE.region[x.org.r])}</p>
            {coach ? <p className="mt-0.5 text-[15px] leading-snug">{K.coach(coach.n)}</p> : null}
          </div>
        </div>
        <p className="flex items-end gap-3 sm:block sm:text-right">
          <span className="display block text-[4rem] font-bold tabular-nums leading-[0.8] sm:text-[5.5rem]">{x.interest}</span>
          <span className="block text-[15px] font-semibold sm:mt-2">{ready ? K.interestAt : K.interestOf(PC_SCOUT.open)}</span>
        </p>
      </div>
      <div className="mt-5">
        <Pull C={C} v={x.interest} ink />
      </div>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
        <div className="min-w-0 flex-1 basis-72">
          <p className="text-[17px] font-semibold leading-snug">{ready ? S.ready : lack ? S.lacks[lack] : S.lock.interest}</p>
          <p className="mt-0.5 text-[15px] leading-snug">{ready ? (lock ? S.lock[lock] : K.tryoutD) : lack ? K.todo[lack] : K.todo.level}</p>
        </div>
        {ready && s.offers.length ? (
          // The answer to what is on the table comes first.
          <button type="button" className="club-button max-sm:w-full" onClick={() => go("team", "offers")}>
            {C.MOVE.offersGo}
          </button>
        ) : ready ? (
          <button type="button" className="club-button max-sm:w-full" disabled={Boolean(lock)} onClick={() => ask(x)}>
            {S.ask}
          </button>
        ) : (
          <button type="button" className="club-button max-sm:w-full" onClick={() => (lack === "rating" || lack === "rep" ? go("compete", "calendar") : go("home"))}>
            {lack === "rating" || lack === "rep" ? K.toEvents : C.MOVE.go.train}
          </button>
        )}
      </div>
    </Ground>
  );
}

function Follower({ C, s, x }: { C: PlayerCopy; s: PlayerSave; x: Scout }) {
  const S = C.SCOUT;
  const ref = refOfOrg(s, x.org.ref, x.org.n);
  const lock = tryoutLock(s, x);
  const ready = x.interest >= PC_SCOUT.open;
  return (
    <li className="flex items-center gap-4 py-4 first:pt-1 last:pb-0 max-sm:gap-3 max-sm:py-2.5">
      <Crest t={ref} size="md" />
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-3">
          <span className="flex min-w-0 items-center gap-1.5">
            <span className="truncate text-[17px] font-semibold text-ink">{x.org.n}</span>
            {x.dream ? <StarIcon className="size-4 shrink-0 text-amber-300" /> : null}
          </span>
          <span className="display text-xl font-bold tabular-nums leading-none text-ink">{x.interest}</span>
        </div>
        <div className="mt-2.5 flex items-center gap-3 max-sm:mt-1">
          <div className="min-w-0 flex-1">
            <Pull C={C} v={x.interest} fill={barOf(ref)} />
          </div>
          {ready && !lock ? (
            <Button size="sm" className="shrink-0 sm:hidden" onClick={() => ask(x)}>
              {S.ask}
            </Button>
          ) : null}
        </div>
        <div className={cx("mt-2.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 max-sm:mt-1.5", ready && !lock && "max-sm:hidden")}>
          {/* What closes the door for every club is said once, in the lead. */}
          <span className="min-w-0 text-[15px] leading-snug text-sub max-sm:text-[13px]">{ready ? (lock === "seat" ? S.lock.seat : S.ready) : x.lacks.length ? x.lacks.map((k) => S.lacks[k]).slice(0, 2).join(". ") : S.lock.interest}</span>
          {ready && !lock ? (
            <Button size="sm" onClick={() => ask(x)}>
              {S.ask}
            </Button>
          ) : null}
        </div>
      </div>
    </li>
  );
}

/** How many clubs stand on the wall; the list has them all. */
const WALL = 8;

function Dream({ C, s, list }: { C: PlayerCopy; s: PlayerSave; list: readonly Scout[] }) {
  const S = C.SCOUT;
  const now = s.team?.kind === "org" ? s.team.org : null;
  const org = s.scouts.dream ? s.scene.orgs[s.scouts.dream] : null;
  const x = list.find((k) => k.dream);
  const ref = org ? refOfOrg(s, org.ref, org.n) : null;
  const c = ref ? colorOfTeam(ref) : null;
  const ovr = overallOf(s.me.attrs);
  const orgs = Object.values(s.scene.orgs)
    .filter((o) => o.real && o.ref !== now)
    .sort((a, b) => Number(b.r === s.me.region) - Number(a.r === s.me.region) || orgStrength(s.scene, b, ovr) - orgStrength(s.scene, a, ovr));
  return (
    <section className="panel overflow-hidden">
      <h2 className="card-title flex items-center gap-1.5 px-4 pt-4 sm:px-5 sm:pt-5">
        {S.dream}
        <Hint label={S.dream}>{S.dreamNote}</Hint>
      </h2>
      {ref && c ? (
        <div className="mt-3 flex items-center gap-4 p-4 sm:p-5" style={{ background: c.field, color: c.ink }}>
          <Crest t={ref} size="lg" />
          <div className="min-w-0">
            <p className="display truncate text-2xl font-bold uppercase leading-none">{ref.n}</p>
            {x ? (
              <p className="mt-2 text-[15px]">
                {S.interest} <span className="font-bold tabular-nums">{num(C, x.interest)}</span>
              </p>
            ) : s.team?.org === ref.id ? (
              <p className="mt-2 text-[15px] font-semibold">{C.CLUB.dreamHere}</p>
            ) : null}
          </div>
        </div>
      ) : null}
      <div className="p-4 sm:p-5">
        <div role="radiogroup" aria-label={S.dreamPick} className="grid grid-cols-4 gap-1.5">
          {orgs.slice(0, WALL).map((o) => {
            const on = s.scouts.dream === o.ref;
            return (
              <button key={o.ref} type="button" role="radio" aria-checked={on} aria-label={o.n} title={o.n} onClick={() => playerActions.dream(on ? null : o.ref)} className={cx("grid aspect-square place-items-center rounded-lg", on ? "picked" : "bg-white/[0.04] hover:bg-white/[0.09]")}>
                <TeamMark id={o.ref} name={o.n} size="md" />
              </button>
            );
          })}
        </div>
        <select aria-label={S.dreamPick} className="mt-2 min-h-11 w-full rounded-lg border border-line-strong bg-raised px-3 text-[15px] text-ink" value={s.scouts.dream ?? ""} onChange={(e) => playerActions.dream(e.target.value || null)}>
          <option value="">{S.dreamNone}</option>
          {orgs.map((o) => (
            <option key={o.ref} value={o.ref}>
              {o.n}
            </option>
          ))}
        </select>
      </div>
    </section>
  );
}

/** Its views on a phone; the strip is the page's. */
export const CLUB_VIEWS = ["clubs", "dream"] as const;
type ClubPart = (typeof CLUB_VIEWS)[number];

export function Interest({ C, s, only }: { C: PlayerCopy; s: PlayerSave; only: (...own: ClubPart[]) => string | undefined }) {
  const S = C.SCOUT;
  const list = radar(s);
  const first = [...list].sort((a, b) => b.interest - a.interest)[0];
  const rest = list.filter((x) => x !== first).sort((a, b) => b.interest - a.interest);
  return (
    <div className="space-y-4">
      {first ? <div className={only("clubs")}><Closest C={C} s={s} x={first} /></div> : null}
      <div className="grid grid-cols-[minmax(0,1fr)] items-start gap-4 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <section className={cx("panel p-4 sm:p-5", only("clubs"))}>
          <h2 className="card-title flex items-center gap-1.5">
            {S.title}
            <Hint label={S.title}>{C.CLUB.interestHint(PC_SCOUT.open)}</Hint>
          </h2>
          <ul className="mt-2 divide-y divide-line">
            {rest.map((x) => (
              <Follower key={x.org.ref} C={C} s={s} x={x} />
            ))}
          </ul>
        </section>
        <div className={cx("min-w-0", only("dream"))}><Dream C={C} s={s} list={list} /></div>
      </div>
    </div>
  );
}
