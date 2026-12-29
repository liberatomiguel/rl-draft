"use client";

/**
 * Who plays: the three starters as cards, then the chemistry between them, the
 * reserve and the coach. "Swap in" on the reserve turns the starters into the
 * choice of who comes out, each with the squad's overall after the change.
 */

import { useMemo, type ReactNode } from "react";
import { CAREER_STABILITY, FEATURES } from "@/config/balance";
import { useCopy } from "@/content/copy";
import type { CareerCopy } from "@/content/careerCopy";
import { contractWarnsFor } from "@/engine/career/careerNew";
import { coachEffectsFor } from "@/engine/career/development";
import type { CareerSave, CoachState, SquadPlayer } from "@/engine/career/types";
import type { Stats, TournamentTeam } from "@/engine/types";
import { cx } from "@/lib/util";
import { contractClockOf } from "@/store/careerHq";
import { useCareerStore } from "@/store/careerStore";
import { coachImpactFor } from "@/store/careerTraining";
import { clockLabel, potBandOfSquad, squadAge, statsOfSquad, userTeamPreview } from "@/components/career/careerUi";
import { TileMood } from "@/components/career/locker/lockerUi";
import { PlayerCardTile } from "@/components/career/PlayerCardTile";
import { SquadPlayerCard } from "@/components/career/squad/SquadPlayerCard";
import { AppLink } from "@/components/ui/AppLink";
import { BoardHead } from "@/components/ui/BoardHead";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { ChevronRightIcon, CloseIcon, SwapIcon } from "@/components/ui/icons";

const STAT_ORDER: (keyof Stats)[] = ["offense", "defense", "mechanics", "consistency", "experience", "clutch"];

/** The strongest chemistry links the board prints; the rest open from "?". */
const CHEM_LINKS = 3;

type Trio = [string, string, string];

/** The starting three after `inId` takes `outId`'s seat. */
export function lineupAfter(save: CareerSave, inId: string, outId: string): Trio {
  return save.starterIds.map((id) => (id === outId ? inId : id)) as Trio;
}

function StarterCard({
  save,
  p,
  C,
  onClick,
  swap,
}: {
  save: CareerSave;
  p: SquadPlayer;
  C: CareerCopy;
  onClick: () => void;
  /** While a reserve comes in: the squad's overall with him in this seat. */
  swap: { now: number; after: number } | null;
}) {
  const t = useCopy();
  const stats = statsOfSquad(p);
  return (
    <SquadPlayerCard
      identity={save.identity}
      name={p.name}
      overall={p.overall}
      age={squadAge(save, p)}
      band={potBandOfSquad(save, p)}
      archetype={p.archetype}
      country={p.country}
      region={p.region}
      selected={swap !== null}
      label={swap ? `${C.squad.swapOut}: ${p.name}` : `${p.name}, ${Math.round(p.overall)}`}
      onClick={onClick}
      dense
      phoneMeta={
        <>
          {FEATURES.lockerRoom ? <TileMood save={save} C={C} playerId={p.id} /> : null}
          {contractWarnsFor(save, p) ? <span className="text-orange-bright">{C.hub.cardEndsIn(contractClockOf(save, p).weeksLeft ?? 0)}</span> : null}
        </>
      }
    >
      {
        FEATURES.lockerRoom || contractWarnsFor(save, p) ? (
          <span className="flex min-h-5 flex-wrap items-center justify-between gap-x-3 max-sm:hidden">
            {FEATURES.lockerRoom ? <TileMood save={save} C={C} playerId={p.id} /> : null}
            {contractWarnsFor(save, p) ? <span className="text-orange-bright">{C.hub.cardEndsIn(contractClockOf(save, p).weeksLeft ?? 0)}</span> : null}
          </span>
        ) : null
      }
      <span className="mt-3 block border-t border-line pt-3 max-sm:mt-0 max-sm:pt-2">
        {swap ? (
          <span className="flex min-h-10 items-center justify-between gap-3">
            <span className="text-sm font-semibold text-orange-bright">{C.squad.swapOut}</span>
            <span className="flex items-baseline gap-2 text-[13px] text-sub">
              {C.squad.title}
              <span className={cx("display text-lg font-bold leading-none tabular-nums", swap.after > swap.now ? "text-good" : swap.after < swap.now ? "text-bad" : "text-ink")}>{swap.after}</span>
            </span>
          </span>
        ) : (
          <span className="grid min-h-9 grid-cols-6 sm:min-h-10 text-center">
            {STAT_ORDER.map((k) => (
              <span key={k} title={t.STAT_LABELS[k]} className="text-[12px] leading-none text-sub">
                {t.STAT_SHORT[k]}
                <span className="display mt-1 block sm:mt-1.5 text-base font-semibold leading-none tabular-nums text-ink">{Math.round(stats[k])}</span>
              </span>
            ))}
          </span>
        )}
      </span>
    </SquadPlayerCard>
  );
}

/** The head of a seat under the starters: what it is, and where it is filled. */
function SeatHead({ title, href, link }: { title: string; href: string; link: string }) {
  return (
    <div className="mb-2 flex min-h-5 items-center justify-between gap-3">
      <h3 className="kicker">{title}</h3>
      <AppLink href={href} className="text-[13px] text-sub underline-offset-4 hover:text-ink hover:underline">
        {link}
      </AppLink>
    </div>
  );
}

const EMPTY_SEAT = "row-link flex-1 rounded-xl border border-dashed border-line-strong px-3.5 py-3";

const linksOf = (team: TournamentTeam) => [...team.chemistry.items].sort((a, b) => b.points - a.points);

function LinksHint({ team, C }: { team: TournamentTeam; C: CareerCopy }) {
  const links = linksOf(team);
  if (links.length === 0) return null;
  return (
    <Hint label={C.hub.chemistry}>
      <span className="grid gap-1.5">
        {links.map((it, i) => (
          <span key={i} className="flex items-baseline justify-between gap-4">
            <span>{it.label}</span>
            <span className="font-semibold tabular-nums">+{Math.round(it.points * 10) / 10}</span>
          </span>
        ))}
      </span>
    </Hint>
  );
}

/** A seat on a phone: half the width, his figure and his name. */
function PhoneSeat({ mark, name, role, href, onOpen }: { mark: ReactNode; name: string; role?: string; href?: string; onOpen?: () => void }) {
  const cls = "row-link min-h-12 min-w-0 flex-1 !gap-2.5 rounded-xl border border-line bg-white/[0.03] px-2.5 py-1.5 text-sm";
  const body = (
    <>
      <span className="flex w-7 shrink-0 justify-center display text-xl font-bold leading-none tabular-nums text-ink">{mark}</span>
      <span className="min-w-0 flex-1">
        <span className="line-clamp-2 font-semibold leading-tight text-ink">{name}</span>
        {role ? <span className="block truncate text-[13px] leading-tight text-sub">{role}</span> : null}
      </span>
    </>
  );
  return href ? <AppLink href={href} className={cls}>{body}</AppLink> : <button type="button" onClick={onOpen} className={cls}>{body}</button>;
}

/** The chemistry of the three: how much, and the links that make it. */
function Chemistry({ team, C }: { team: TournamentTeam; C: CareerCopy }) {
  const t = useCopy();
  const chem = team.chemistry;
  const strong = chem.tier === "Perfect" || chem.tier === "Great";
  const links = linksOf(team);
  return (
    <div className="flex min-w-0 flex-col sm:col-span-2 lg:col-span-1">
      <div className="mb-2 flex min-h-5 items-center gap-2">
        <h3 className="kicker">{C.hub.chemistry}</h3>
        <LinksHint team={team} C={C} />
      </div>
      <div className="flex-1 rounded-xl border border-line bg-white/[0.03] p-3.5 max-sm:py-3">
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-[15px] font-semibold leading-none text-ink">{t.CHEM_TIERS[chem.tier] ?? chem.tier}</span>
        <span className={cx("display text-xl font-bold leading-none tabular-nums", strong ? "text-good" : "text-ink")}>{chem.percent}%</span>
      </div>
      <ProgressBar value={chem.percent / 100} tone={strong ? "good" : "blue"} label={C.hub.chemistry} className="mt-2.5" />
      {links.length > 0 ? (
        <ul className="mt-3 grid gap-1 text-[13px] leading-snug text-sub max-sm:hidden">
          {links.slice(0, CHEM_LINKS).map((it, i) => (
            <li key={i} className="flex items-baseline justify-between gap-3">
              <span className="min-w-0 truncate" title={it.label}>{it.label}</span>
              <span className="shrink-0 tabular-nums text-ink">+{Math.round(it.points * 10) / 10}</span>
            </li>
          ))}
        </ul>
      ) : null}
      </div>
    </div>
  );
}

function CoachSeat({ save, coach, C, onOpen }: { save: CareerSave; coach: CoachState; C: CareerCopy; onOpen: () => void }) {
  const t = useCopy();
  const fx = coachEffectsFor(coach);
  return (
    <PlayerCardTile
      name={coach.name}
      overall={coach.overall}
      club={{ save, orgRef: "user" }}
      role={C.launch.coachTypes[coach.source]}
      onClick={onOpen}
      label={`${C.hub.squadCoach}: ${coach.name}, ${Math.round(coach.overall)}`}
      foot={
        <span className="grid gap-1">
          <span className="flex justify-between gap-3">
            {C.training.title}
            <span className="font-semibold tabular-nums text-good">+{fx.trainingPct}%</span>
          </span>
          <span className="flex justify-between gap-3">
            {C.training.cycle.coach.specialty}
            <span className="min-w-0 truncate font-semibold text-ink">{C.training.cycle.objectives[coachImpactFor(save, coach).specialty]}</span>
          </span>
          <span className="truncate">{C.market.coachBonus(t.STAT_LABELS[coach.bonusType] ?? coach.bonusType)}</span>
        </span>
      }
    />
  );
}

/** What the next new face in the starting three costs, once it costs something. */
function newFaceCostOf(save: CareerSave): { pct: number; points: number } | null {
  const next = save.competition.newFacesThisSplit.length + 1;
  const free = CAREER_STABILITY.freeNewFaces;
  const tier = next <= free ? 0 : next === free + 1 ? CAREER_STABILITY.secondFacePenaltyPct : CAREER_STABILITY.thirdFacePenaltyPct;
  const pct = Math.max(0, tier - save.competition.stabilityTierApplied);
  const points = save.competition.seasonPoints[save.identity.region]?.["user"] ?? 0;
  const exempt = CAREER_STABILITY.preseasonExempt && clockLabel(save).kind === "preseason";
  return pct > 0 && points > 0 && !exempt ? { pct, points } : null;
}

export function LineupBoard({
  save,
  C,
  team,
  swapIn,
  onSwapIn,
  onOpen,
  onCoach,
}: {
  save: CareerSave;
  C: CareerCopy;
  team: TournamentTeam;
  /** The reserve coming in, while the player picks who comes out. */
  swapIn: string | null;
  onSwapIn: (id: string | null) => void;
  onOpen: (p: SquadPlayer) => void;
  onCoach: () => void;
}) {
  const t = useCopy();
  const setStarters = useCareerStore((s) => s.setStarters);
  const byId = new Map(save.squad.map((p) => [p.id, p]));
  const starters = save.starterIds.map((id) => byId.get(id)).filter((p): p is SquadPlayer => Boolean(p));
  const seats: (SquadPlayer | null)[] = [starters[0] ?? null, starters[1] ?? null, starters[2] ?? null];
  const bench = save.squad.filter((p) => !save.starterIds.includes(p.id));
  // R40: an event in progress froze its team at the start.
  const locked = save.activeEvent !== null;
  const now = Math.round(team.rating.total);
  const after = useMemo(() => {
    const out = new Map<string, number>();
    if (swapIn) for (const id of save.starterIds) out.set(id, Math.round(userTeamPreview({ ...save, starterIds: lineupAfter(save, swapIn, id) }).rating.total));
    return out;
  }, [save, swapIn]);
  const faceCost = newFaceCostOf(save);
  const chemTier = team.chemistry.tier;

  return (
    <section data-tour="squad-starters" className="panel p-4 sm:p-5">
      {/* A phone's tab names the view, so its head is the team in two figures. */}
      <div className="mb-2 flex min-h-7 items-center justify-between gap-3 sm:hidden">
        <span className="flex items-center gap-2 text-sm">
          <span className="text-sub">{C.hub.chemistry}</span>
          <span className="font-semibold text-ink">{t.CHEM_TIERS[chemTier] ?? chemTier}</span>
          <span className={cx("font-semibold tabular-nums", chemTier === "Perfect" || chemTier === "Great" ? "text-good" : "text-ink")}>{team.chemistry.percent}%</span>
          <LinksHint team={team} C={C} />
        </span>
        <span className="flex items-baseline gap-2 text-sm text-sub">
          {C.player.overall}
          <span className="display text-xl font-bold leading-none tabular-nums text-ink">{now}</span>
        </span>
      </div>
      <BoardHead
        className="max-sm:hidden"
        title={C.nav.lineup}
        right={
          <span className="flex items-baseline gap-2">
            <span className="kicker">{C.player.overall}</span>
            <span className="display text-xl font-bold leading-none tabular-nums text-ink">{now}</span>
          </span>
        }
      />
      {locked ? <p className="mb-3 text-sm text-orange-bright">{C.event.lineupLocked}</p> : null}
      <div className="grid gap-2 sm:gap-3 md:grid-cols-3">
        {seats.map((p, i) =>
            p ? (
              <StarterCard
                key={p.id}
                save={save}
                p={p}
                C={C}
                swap={swapIn ? { now, after: after.get(p.id) ?? now } : null}
                onClick={() => {
                  if (!swapIn) return onOpen(p);
                  setStarters(lineupAfter(save, swapIn, p.id));
                  onSwapIn(null);
                }}
              />
            ) : (
              <AppLink key={`empty:${i}`} href="/career/market" className="card-frame card-hidden flex min-h-32 items-center justify-center p-3 text-center">
                <span className="relative text-sm font-semibold text-ink underline underline-offset-4">{C.hub.cardSignHint}</span>
              </AppLink>
            ),
          )}
        </div>

      <div className="mt-2 grid grid-cols-2 gap-2 sm:hidden">
        {bench.length === 0 ? <PhoneSeat mark={<span className="text-faint">+</span>} name={C.hub.signReserve} href="/career/market" /> : null}
        {bench.map((p) => (
          <div key={p.id} className="flex min-w-0 gap-1">
            <PhoneSeat mark={Math.round(p.overall)} name={p.name} role={C.hub.cardReserve} onOpen={() => onOpen(p)} />
            <button
              type="button"
              aria-label={swapIn === p.id ? C.common.cancel : `${C.squad.swapIn}: ${p.name}`}
              disabled={locked || save.phase === "ended"}
              onClick={() => onSwapIn(swapIn === p.id ? null : p.id)}
              className={cx("grid w-11 shrink-0 place-items-center rounded-xl border text-ink disabled:opacity-40", swapIn === p.id ? "border-orange" : "border-line bg-white/[0.03]")}
            >
              {swapIn === p.id ? <CloseIcon className="size-4" /> : <SwapIcon className="size-5" />}
            </button>
          </div>
        ))}
        {save.coach ? (
          <PhoneSeat mark={Math.round(save.coach.overall)} name={save.coach.name} role={C.hub.squadCoach} onOpen={onCoach} />
        ) : (
          <PhoneSeat mark={<span className="text-faint">+</span>} name={C.hub.hireCoach} href="/career/market?tab=coaches" />
        )}
      </div>

      <div className="mt-4 grid gap-4 border-t border-line pt-4 max-sm:hidden sm:grid-cols-2 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1fr)_minmax(0,1fr)]">
        <Chemistry team={team} C={C} />
        <div data-tour="squad-bench" className="flex min-w-0 flex-col">
          <SeatHead title={C.squad.bench} href="/career/market" link={C.nav.market} />
          {bench.map((p) => (
            <div key={p.id} className="flex flex-1 flex-col gap-2">
              <PlayerCardTile
                name={p.name}
                overall={p.overall}
                club={{ save, orgRef: "user" }}
                age={squadAge(save, p)}
                band={potBandOfSquad(save, p)}
                archetype={p.archetype}
                country={p.country}
                region={p.region}
                selected={swapIn === p.id}
                label={`${p.name}, ${Math.round(p.overall)}`}
                onClick={() => onOpen(p)}
                foot={FEATURES.lockerRoom ? <TileMood save={save} C={C} playerId={p.id} /> : undefined}
                className="flex-1"
              />
              <Button full size="sm" className="sm:!min-h-9" disabled={locked || save.phase === "ended"} onClick={() => onSwapIn(swapIn === p.id ? null : p.id)}>
                {swapIn === p.id ? C.common.cancel : C.squad.swapIn}
              </Button>
            </div>
          ))}
          {bench.length === 0 ? (
            <AppLink href="/career/market" className={EMPTY_SEAT}>
              <span className="min-w-0 flex-1">
                <span className="block font-semibold text-ink">{C.hub.signReserve}</span>
                <span className="mt-0.5 block text-[13px] leading-snug text-sub">{C.squad.reserveWhy}</span>
              </span>
              <ChevronRightIcon className="row-chevron size-4" />
            </AppLink>
          ) : null}
        </div>
        <div className="flex min-w-0 flex-col">
          <SeatHead title={C.hub.squadCoach} href="/career/market?tab=coaches" link={C.market.coaches} />
          {save.coach ? (
            <CoachSeat save={save} coach={save.coach} C={C} onOpen={onCoach} />
          ) : (
            <AppLink href="/career/market?tab=coaches" className={EMPTY_SEAT}>
              <span className="min-w-0 flex-1 font-semibold text-ink">{C.hub.hireCoach}</span>
              <ChevronRightIcon className="row-chevron size-4" />
            </AppLink>
          )}
        </div>
      </div>
      {faceCost ? <p className="mt-4 text-sm text-orange-bright">{C.squad.stabilityWarning(faceCost.pct, faceCost.points)}</p> : null}
    </section>
  );
}
