"use client";

/**
 * Draft screen v4.
 * Offer laid out as 2 rows of 3: players on top; coach, sub, org below
 * (missing coach/sub render as non-pickable placeholder cards).
 * Interaction (v0.5.1, by direction): ONE click drafts the card straight
 * into the first open compatible slot — player slots are functionally
 * identical, so there is no select-then-place step anymore.
 * If nothing is pickable, the player gets a free reroll.
 * v0.5: the drawn lineup lands via a slot-machine reel (the instant swap
 * read as nothing happening), and the region badge is color-coded.
 * v0.7.0: the reel reveal is a CHILD component remounted per offer (keyed by
 * draft round) so it computes its spinning names in a lazy useState init —
 * the drawn team is therefore never painted for a frame before the reel
 * (the old effect-based approach leaked that frame). React-Compiler safe.
 * rc.54: the first-run tour runs BEFORE the draw, over a fixed static board
 * (`draftTourDemo`: a view, never saved, no RNG). While it is up the screen
 * renders that view and nothing can be picked; when it is done or skipped the
 * real offer mounts and its reel plays. The run in the store is untouched.
 */

import { useMemo, useState } from "react";
import { useCopy } from "@/content/copy";
import { lineupHeader, resolveOfferCard } from "@/engine/cards";
import { nationalTeamProgress, unownedOfferSpecials } from "@/engine/collection";
import { draftLineupPool, filledCount, neededKinds, slotsForKind } from "@/engine/draft";
import { lineupById, seasonById, specialCardById } from "@/data";
import type { DraftOffer, DraftOfferCard, Lineup, Roster, RunState } from "@/engine/types";
import { dailyLabel } from "@/lib/runLabels";
import { DRAFT_TOUR, tourSeen } from "@/lib/tours";
import { cx } from "@/lib/util";
import { sfx } from "@/lib/sfx";
import { useProfileStore } from "@/store/profileStore";
import { useRunStore } from "@/store/runStore";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Panel } from "@/components/ui/Panel";
import { GameCard } from "@/components/cards/GameCard";
import { FieldView } from "@/components/cards/FieldView";
import { LineupSeasonBadge } from "@/components/cards/LineupSeasonBadge";
import { rosterSlots } from "@/components/cards/rosterView";
import { TeamLogo } from "@/components/ui/TeamLogo";
import { REGION_BADGE } from "@/components/regionStyle";
import { RunStepper } from "./RunStepper";
import { ChallengeGoals } from "@/components/challenges/ChallengeGoals";
import { RunOnboarding } from "./RunOnboarding";
import { DraftTour } from "@/components/tour/DraftTour";
import { draftTourDemo } from "@/components/tour/draftTourDemo";

const REEL_LENGTH = 10; // 9 decoys + the drawn lineup

function lineupReelName(l: Lineup): string {
  return `${l.name} · ${seasonById.get(l.seasonId)?.shortLabel ?? ""}`;
}

export function DraftScreen({ run }: { run: RunState }) {
  const { DRAFT_UI } = useCopy();
  const pickCard = useRunStore((s) => s.pickCard);
  const reroll = useRunStore((s) => s.reroll);
  const freeReroll = useRunStore((s) => s.freeReroll);
  const unlockedSpecials = useProfileStore((s) => s.unlockedSpecials);
  const KIND_LABEL: Record<string, string> = {
    player: DRAFT_UI.player,
    coach: DRAFT_UI.slotCoach,
    sub: DRAFT_UI.slotSub,
    org: DRAFT_UI.slotOrg,
  };

  // The reel plays for offers the player REACHED (any pick/reroll this mount)
  // and for the very first lineup of a fresh run, but not when resuming a
  // mid-draft refresh (round > 1 on first paint). `acted` flips on the first
  // action and never resets, so every offer from then on rolls.
  const [acted, setActed] = useState(false);

  // rc.54: the first-run tour (once per player since the Season 1 reset, never
  // in a challenge) is shown over a fixed demo board, before the real draw.
  // `view` is what the board renders: the demo while the tour is up, the run
  // otherwise. The demo is derived here and goes nowhere else.
  const markTourSeen = useProfileStore((s) => s.markTourSeen);
  const markFlag = useProfileStore((s) => s.markFlag);
  const skipAllTours = useProfileStore((s) => s.skipAllTours);
  const tourDone = useProfileStore((s) => tourSeen(s.tours, DRAFT_TOUR));
  // A friends league draft has no tour (Miguel, 17/12): friends are waiting on it, and a later run still gets it.
  const league = Boolean(run.duelMatch?.league);
  const touring = run.mode !== "challenge" && !league && !tourDone;
  const view = useMemo(() => (touring ? draftTourDemo(run) : run), [touring, run]);

  const offer = view.draft.offer;
  const header = useMemo(() => (offer ? lineupHeader(offer.lineupId) : null), [offer]);
  const lineup = offer ? lineupById.get(offer.lineupId) : null;

  if (!offer || !header || !lineup) return null;

  const filled = filledCount(view.draft.roster);
  const slotTotal = view.mode === "quick" ? 3 : 6;
  const needed = neededKinds(view.draft.roster, view.mode);
  // Never under the tour: the draw starts when it closes (`finishTour`).
  const playReel = !touring && (run.draft.round === 1 || acted);

  const handlePick = (offerCard: DraftOfferCard) => {
    if (touring) return; // the demo board is shown, not played
    const openSlot = slotsForKind(offerCard.kind).find((s) => !run.draft.roster[s]);
    if (openSlot) {
      setActed(true);
      sfx.pick();
      pickCard(offerCard, openSlot);
    }
  };
  const handleReroll = () => {
    if (touring) return;
    setActed(true);
    sfx.reroll();
    reroll();
  };
  const handleFreeReroll = () => {
    if (touring) return;
    setActed(true);
    sfx.reroll();
    freeReroll();
  };
  /** Done or Skip: remember it, then the real offer mounts and rolls in. */
  const finishTour = (reason: "done" | "skip") => {
    markTourSeen(DRAFT_TOUR);
    // v2.3.0: Skip means "no tutorials", here and everywhere else.
    if (reason === "skip") skipAllTours();
    // The older one-shot flags stay set for anything that still reads them.
    markFlag("seenDraftTour");
    markFlag("seenHowToPlay");
    // The draw starts now, at whatever round the run is on (a resumed draft too).
    setActed(true);
  };

  // Job: pick one card from the lineup on screen. The lineup (its name, then
  // its six cards) is the focal point; the team board beside it is the quiet
  // record of what has been picked. Rerolling is the only other action.
  //
  // Phone (mobile redesign, stage 2): the team board used to sit under the
  // fold, so the player picked without seeing the team. It is now a dock on the
  // bottom edge (`TeamDock`, the six slots, always in view; the phone has no
  // bottom nav during a run) and the pitch is desktop only: it comes back, full
  // size, on the review step.
  return (
    <>
    {/* Static under the tour (no entrance animation for the spotlight to chase);
        the real board rises in when the tour closes. */}
    <div className={cx("team-dock-space", !touring && "rise-in")}>
      {touring ? (
        <DraftTour onClose={finishTour} />
      ) : run.mode !== "challenge" && !league ? (
        <RunOnboarding difficulty={run.difficulty} regionLock={run.regionLock} />
      ) : null}
      <RunStepper run={run} />
      {run.mode === "challenge" ? <ChallengeGoals challengeId={run.challengeId} /> : null}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_340px]">
        {/* ----------------------------------------------- Lineup offer.
            Keyed by runId + draft round → a new offer (or a fresh run after
            "Reset run", which mints a new runId at round 1) REMOUNTS it, so the
            reel state is rebuilt fresh in its lazy initializer (no flash of the
            name, and the slot machine replays on reset — v1.4 fix). The tour's
            demo has its own runId, so the real offer remounts when it closes. */}
        <OfferReveal
          key={`${view.runId}-${view.draft.round}`}
          run={view}
          offer={offer}
          header={header}
          lineup={lineup}
          filled={filled}
          slotTotal={slotTotal}
          play={playReel}
          unlockedSpecials={unlockedSpecials}
          onPick={handlePick}
          onReroll={handleReroll}
          onFreeReroll={handleFreeReroll}
        />

        {/* ------------------------------------------------ Your team (field) */}
        <aside data-tour="draft-roster" aria-label={DRAFT_UI.yourRoster} className="max-sm:hidden">
          <Panel className="p-4">
            {/* The count is the figure; the pitch under it shows the same
                thing slot by slot, so no progress bar repeats it. */}
            <div className="mb-3 flex items-baseline justify-between gap-3">
              <h3 className="display text-lg uppercase leading-none text-ink">{DRAFT_UI.yourRoster}</h3>
              <span className="display text-2xl font-bold leading-none text-ink">
                {filled}
                <span className="text-sm text-faint">/{slotTotal}</span>
              </span>
            </div>

            <FieldView
              roster={view.draft.roster}
              showOverall={view.showOverall}
              showBench={view.mode !== "quick"}
              className="mx-auto w-full max-w-md lg:max-w-none"
            />

            {needed.length > 0 ? (
              <p className="mt-3 text-xs leading-relaxed text-sub">
                {DRAFT_UI.stillNeeded}:{" "}
                <span className="text-ink">{needed.map((k) => KIND_LABEL[k]).join(" · ")}</span>
              </p>
            ) : null}
            <p className="mt-1.5 text-xs leading-relaxed text-faint" aria-live="polite">
              {DRAFT_UI.selectHint}
            </p>
          </Panel>
        </aside>
      </div>
    </div>
    {/* Outside the animated root: `position: fixed` needs a still ancestor. */}
    <TeamDock roster={view.draft.roster} quick={view.mode === "quick"} showOverall={view.showOverall} />
    </>
  );
}

/**
 * Phone only: the team being drafted, as a dock on the bottom edge. One cell
 * per slot. A filled cell is the card's crest and name; an open one names the
 * kind it still needs, so "still needed" reads off the dock itself.
 */
function TeamDock({ roster, quick, showOverall }: { roster: Roster; quick: boolean; showOverall: boolean }) {
  const { DRAFT_UI } = useCopy();
  const open: Record<string, string> = {
    player1: DRAFT_UI.dockPlayer(1),
    player2: DRAFT_UI.dockPlayer(2),
    player3: DRAFT_UI.dockPlayer(3),
    coach: DRAFT_UI.dockCoach,
    sub: DRAFT_UI.dockSub,
    org: DRAFT_UI.slotOrg,
  };
  const slots = rosterSlots(roster).filter((s) => !quick || s.slot.startsWith("player"));
  return (
    <aside data-tour="draft-roster" aria-label={DRAFT_UI.yourRoster} className="team-dock sm:hidden">
      <ul className={cx("grid gap-1", quick ? "grid-cols-3" : "grid-cols-6")}>
        {slots.map(({ slot, card }) => (
          <li
            key={slot}
            className={cx(
              "flex h-12 min-w-0 flex-col items-center justify-center gap-0.5 rounded-md border px-1",
              card ? (card.special ? "border-orange/50 bg-orange/5" : "border-line-strong bg-surface") : "border-dashed border-line",
            )}
          >
            {card ? (
              <>
                <span className="flex items-center justify-center gap-0.5">
                  {card.orgId ? <TeamLogo orgId={card.orgId} seasonId={card.seasonId} size="xs" /> : null}
                  {showOverall && card.overall ? (
                    <span className="display text-[11px] font-bold leading-none tabular-nums text-ink">{card.overall}</span>
                  ) : null}
                </span>
                <span className="display w-full truncate text-center text-[10px] font-bold uppercase leading-none text-ink">
                  {card.name}
                  {card.special ? <span className="text-orange-bright">★</span> : null}
                </span>
              </>
            ) : (
              <span className="display w-full truncate text-center text-[10px] font-semibold uppercase leading-none text-faint">
                {open[slot]}
              </span>
            )}
          </li>
        ))}
      </ul>
    </aside>
  );
}

interface OfferRevealProps {
  run: RunState;
  offer: DraftOffer;
  header: ReturnType<typeof lineupHeader>;
  lineup: Lineup;
  filled: number;
  slotTotal: number;
  /** Whether this offer should spin the slot-machine reel on mount. */
  play: boolean;
  unlockedSpecials: Record<string, string>;
  onPick: (card: DraftOfferCard) => void;
  onReroll: () => void;
  onFreeReroll: () => void;
}

function OfferReveal({
  run,
  offer,
  header,
  lineup,
  filled,
  slotTotal,
  play,
  unlockedSpecials,
  onPick,
  onReroll,
  onFreeReroll,
}: OfferRevealProps) {
  const { DRAFT_UI, NATIONAL_UI, DAILY_TEXT } = useCopy();
  // National team (v2.0): localized name, a gold badge and the rare-draw note.
  const national = Boolean(lineup.national);
  const headerName = national ? NATIONAL_UI.teamName(lineup.orgId, header.name) : header.name;
  // Lazy init: the reel names are built ONCE on mount (this component is keyed
  // by round, so each offer gets a fresh mount). When the reel is non-null we
  // render it instead of the drawn name, so the team only appears once the
  // animation lands. Decoys are deterministic (offer + index) — no render-time
  // randomness, which keeps it SSR/React-Compiler safe.
  const [reel, setReel] = useState<string[] | null>(() => {
    if (!play) return null;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      // CSS disables the reel animation under reduced motion, so onAnimationEnd
      // would never fire — skip the reel entirely and reveal immediately.
      return null;
    }
    const drawn = lineupById.get(offer.lineupId);
    if (!drawn) return null;
    // Decoy names come from the SAME pool this run draws from — regional / daily
    // restrict it via poolLineupIds; worldwide uses the full international set.
    // The easter egg and the national teams are excluded so they stay a surprise.
    const reelPool = draftLineupPool(run.draft).filter((l) => !l.rareSpawn && !l.national);
    const names: string[] = [];
    for (let i = 0; i < REEL_LENGTH - 1; i++) {
      const idx = (offer.lineupId.length * 7 + run.draft.round * 13 + i * 29) % reelPool.length;
      names.push(lineupReelName(reelPool[idx]));
    }
    names.push(
      drawn.national
        ? `${NATIONAL_UI.teamName(drawn.orgId, drawn.name)} · ${seasonById.get(drawn.seasonId)?.shortLabel ?? ""}`
        : lineupReelName(drawn),
    );
    return names;
  });

  const rolling = reel !== null;

  // COL-02a (rc.33): NEW = a special or national card the player did not own
  // when this offer was drawn. The store decided it then and kept it with the
  // offer; a run saved before rc.33 has no record, so it reads the inventory.
  const newIds = new Set(
    run.offerNew?.round === run.draft.round ? run.offerNew.ids : unownedOfferSpecials(offer, unlockedSpecials),
  );
  const nationalProgress = national ? nationalTeamProgress(lineup.id, unlockedSpecials) : null;

  const playerCards = offer.cards.filter((c) => c.kind === "player");
  const coachCard = offer.cards.find((c) => c.kind === "coach") ?? null;
  const subCard = offer.cards.find((c) => c.kind === "sub") ?? null;
  const orgCard = offer.cards.find((c) => c.kind === "org") ?? null;

  // The reroll control. On a phone it shares the row of the region badge (it
  // used to wrap onto a line of its own, 44px of the first screen); from 640px
  // it sits at the right of the head. The tour takes the visible one.
  // Nothing in the offer fits: this button is the free reroll too, so the paid
  // one is never spent on a dead offer (rc.29).
  const rerollButton = (className: string) =>
    offer.hasPickableCard ? (
      <Button
        data-tour="draft-reroll"
        variant="secondary"
        size="sm"
        onClick={onReroll}
        disabled={run.draft.rerollsLeft <= 0 || rolling}
        title={DRAFT_UI.reroll}
        className={className}
      >
        <RerollIcon />
        {DRAFT_UI.reroll} ·{" "}
        {run.draft.rerollsLeft > 0 ? DRAFT_UI.rerollsLeft(run.draft.rerollsLeft) : DRAFT_UI.noRerolls}
      </Button>
    ) : (
      // Outlined here: the filled one sits with the explanation under the cards.
      <Button
        variant="secondary"
        size="sm"
        onClick={onFreeReroll}
        disabled={rolling}
        title={DRAFT_UI.freeReroll}
        className={className}
      >
        <RerollIcon />
        {DRAFT_UI.freeReroll}
      </Button>
    );

  const renderOfferCard = (offerCard: DraftOfferCard) => {
    const resolvedCard = resolveOfferCard(offerCard, offer.lineupId);
    const unavailable = offerCard.availability !== "available";
    return (
      // Wrapper caps the card at its normal size and centers it; the card
      // itself is fluid so small grid cells shrink it instead of overlapping.
      <div
        key={`${offerCard.kind}-${offerCard.refId}`}
        className="mx-auto w-full max-w-[7.2rem] sm:max-w-36 md:max-w-44"
      >
        <GameCard
          card={resolvedCard}
          showOverall={run.showOverall}
          // A national card's identity is public (the header names the team), so
          // it never hides behind "???"; NEW says it is not collected yet.
          specialCollected={
            offerCard.specialId
              ? Boolean(unlockedSpecials[offerCard.specialId]) ||
                specialCardById.get(offerCard.specialId)?.rarity === "national"
              : true
          }
          // Only on a card that can be drafted: NEW says "draft it to collect it".
          newTag={Boolean(!unavailable && offerCard.specialId && newIds.has(offerCard.specialId))}
          maskOrgId={lineup.orgId}
          maskSeasonId={lineup.seasonId}
          size="md"
          fluid
          disabled={unavailable}
          disabledLabel={
            offerCard.availability === "vacant"
              ? DRAFT_UI.notFielded
              : offerCard.availability === "slot_full"
                ? DRAFT_UI.slotFull
                : DRAFT_UI.alreadyDrafted
          }
          onClick={() => onPick(offerCard)}
        />
      </div>
    );
  };

  return (
    <div>
      <div className="mb-2 flex flex-wrap items-end justify-between gap-2 sm:mb-4 sm:gap-3">
        <div className="min-w-0 w-full sm:w-auto sm:flex-1">
          {/* A real column head: which lineup this is and which pick it serves. */}
          <p className="kicker mb-0.5 sm:mb-1">
            {DRAFT_UI.roundLabel(run.draft.round)} · {DRAFT_UI.pickProgress(filled, slotTotal)}
            {run.daily ? <span className="text-ink"> · {dailyLabel(run.daily, DAILY_TEXT)}</span> : null}
          </p>
          {rolling ? (
            <div
              className="slot-reel h-7 sm:h-8 md:h-9"
              style={{ "--slot-item-h": "2.25rem" } as React.CSSProperties}
              aria-hidden
            >
              <div className="slot-reel-track" onAnimationEnd={() => setReel(null)}>
                {reel!.map((name, i) => (
                  <p
                    key={i}
                    className="display flex h-7 items-center truncate text-xl font-extrabold uppercase tracking-[0.015em] text-ink sm:h-8 sm:text-2xl md:h-9 md:text-3xl"
                  >
                    {name}
                  </p>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex min-w-0 flex-wrap items-center gap-1.5 sm:flex-nowrap sm:gap-3">
              <h2
                className={cx(
                  "display pop-in min-w-0 truncate text-xl uppercase sm:text-2xl md:text-3xl",
                  national ? "text-yellow-100 drop-shadow-[0_0_14px_rgba(234,179,8,0.45)]" : "text-ink",
                )}
              >
                {headerName}
              </h2>
              <LineupSeasonBadge seasonLabel={header.seasonLabel} year={header.year} newLabel={DRAFT_UI.newSeason} />
            </div>
          )}
          <div
            aria-hidden={rolling || undefined}
            className={cx(
              "mt-1 flex flex-wrap items-center gap-1.5 transition-opacity duration-200 sm:mt-1.5 sm:gap-2",
              rolling && "invisible opacity-0",
            )}
          >
            <Badge className={REGION_BADGE[header.region]}>{header.region}</Badge>
            {national ? <Badge tone="gold">{NATIONAL_UI.label}</Badge> : null}
            {rerollButton("ml-auto sm:hidden")}
          </div>
        </div>
        {rerollButton("max-sm:hidden")}
      </div>

      {/* The offer fades in once the reel lands */}
      <div data-tour="draft-offer" className={cx(rolling && "pointer-events-none opacity-0", "transition-opacity duration-300")}>
        {/* National team (v2.0): the rare draw announces itself. rc.33: seeing it
            opens its album page; a drafted card is collected when the run ends. */}
        {national && nationalProgress ? (
          // Rarity keeps its gold (a national team is a rare draw), on a flat tint.
          <div className="mb-2.5 flex items-center gap-2.5 rounded-xl border border-yellow-300/40 bg-yellow-300/[0.06] px-2.5 py-1.5 sm:mb-4 sm:gap-3 sm:px-3 sm:py-2">
            <span className="display shrink-0 text-[11px] font-bold uppercase leading-tight tracking-[0.05em] text-yellow-200">
              {NATIONAL_UI.drawKicker}
            </span>
            <span className="min-w-0 text-xs leading-snug text-yellow-50/85">
              {NATIONAL_UI.drawNote(nationalProgress.have, nationalProgress.total)}
            </span>
          </div>
        ) : null}
        {/* Row 1: the three players (cells stretch; cards cap at max-w) */}
        <div className="mb-2 grid grid-cols-3 gap-1.5 sm:mb-3 sm:gap-2 md:gap-4">
          {playerCards.map(renderOfferCard)}
        </div>
        {/* Row 2: coach · sub · org (classic/daily only) */}
        {run.mode !== "quick" && coachCard && subCard && orgCard ? (
          <div className="grid grid-cols-3 gap-1.5 sm:gap-2 md:gap-4">
            {renderOfferCard(coachCard)}
            {renderOfferCard(subCard)}
            {renderOfferCard(orgCard)}
          </div>
        ) : null}

        {/* Phone: show the one-line pick hint only on pick 1 so picks 2-6 keep all 6 cards above TeamDock */}
        {offer.hasPickableCard && filled === 0 ? (
          <p className="mt-2 text-center text-[11px] leading-snug text-faint sm:hidden">{DRAFT_UI.selectHint}</p>
        ) : null}

        {!offer.hasPickableCard ? (
          <Panel glow="orange" className="mt-6 flex flex-col items-center gap-3 p-4 text-center sm:flex-row sm:justify-between sm:text-left">
            <p className="text-sm leading-relaxed text-sub">{DRAFT_UI.freeRerollHint}</p>
            <Button variant="primary" onClick={onFreeReroll} className="shrink-0">
              <RerollIcon />
              {DRAFT_UI.freeReroll}
            </Button>
          </Panel>
        ) : null}
      </div>
    </div>
  );
}

function RerollIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M20 11a8 8 0 1 0-2.34 6.34" strokeLinecap="round" />
      <path d="M20 5v6h-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
