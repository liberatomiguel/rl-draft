"use client";

/**
 * The squad: who plays (the lineup board), how they play (the game plan, R470),
 * until when the players and the coach are under contract, and the season in
 * numbers. A player opens his sheet, where he is swapped, renewed, listed or
 * released; one sheet at a time.
 *
 * All money math mirrors the flow layer 1:1: renewalTermsFor, severanceFor and
 * payrollProjection are the engine's, so the preview can never drift.
 */

import { useMemo, useState } from "react";
import { FEATURES } from "@/config/balance";
import { useCopy } from "@/content/copy";
import { useCareerCopy } from "@/content/careerCopy";
import type { ContractOffer } from "@/engine/career/contract";
import { contractNewKey } from "@/engine/career/careerNew";
import { payrollProjection, severanceFor } from "@/engine/career/economy";
import type { SquadPlayer } from "@/engine/career/types";
import { formatMoney } from "@/lib/format";
import { cx } from "@/lib/util";
import { listingPlanFor, renewalTalkFor } from "@/store/careerFlow";
import { useCareerStore } from "@/store/careerStore";
import { useMounted } from "@/store/useMounted";
import {
  seasonLabelFor,
  useCareerSave,
  userTeamPreview,
  wageLabel,
} from "@/components/career/careerUi";
import { CareerPageTitle } from "@/components/career/CareerPageTitle";
import { ErrorBanner } from "@/components/career/hub/hubShared";
import { ListPlayerSheet } from "@/components/career/ListPlayerSheet";
import { TileMood } from "@/components/career/locker/lockerUi";
import { PlayerMoodSheet } from "@/components/career/locker/PlayerMoodSheet";
import { CoachReleaseModal } from "@/components/career/market/CoachContract";
import { OfferFact } from "@/components/career/market/MarketRows";
import { PlayerSheet, squadSheetData } from "@/components/career/PlayerSheet";
import { RenewalReadout, renewalRunwayOf, renewalTermsOf } from "@/components/career/RenewalReadout";
import { RosterSeasonStats } from "@/components/career/RosterSeasonStats";
import { SalaryNegotiator } from "@/components/career/SalaryNegotiator";
import { CoachSheet } from "@/components/career/squad/CoachSheet";
import { ContractsTable } from "@/components/career/squad/ContractsTable";
import { GamePlanBoard } from "@/components/career/plan/GamePlanBoard";
import { LineupBoard, lineupAfter } from "@/components/career/squad/LineupBoard";
import { Button } from "@/components/ui/Button";
import { ChevronRightIcon } from "@/components/ui/icons";
import { Modal } from "@/components/ui/Modal";
import { PhoneTabs, usePhoneView } from "@/components/ui/PhoneTabs";

/** The screen's views on a phone: who plays, how, and the contracts (with the season's numbers). */
const VIEWS = ["lineup", "plan", "contracts"] as const;

const RENEW_LENGTHS = [1, 2, 3] as const;

/** The one sheet open over the screen, and whose it is. */
type OpenSheet = { kind: "player" | "mood" | "renew" | "list" | "release"; id: string } | { kind: "coach" | "coachRelease" };

export function SquadScreen() {
  const mounted = useMounted();
  const save = useCareerSave();
  const t = useCopy();
  const C = useCareerCopy();
  const setStarters = useCareerStore((s) => s.setStarters);
  const releasePlayer = useCareerStore((s) => s.releasePlayer);
  const renewPlayer = useCareerStore((s) => s.renewPlayer);
  const lastError = useCareerStore((s) => s.lastError);
  const clearError = useCareerStore((s) => s.clearError);
  // rc.34 (UX-06): opening a player's contract clears its "New" mark.
  const markCareerSeen = useCareerStore((s) => s.markCareerSeen);

  const phone = usePhoneView(VIEWS);
  const [swapIn, setSwapIn] = useState<string | null>(null);
  const [sheet, setSheet] = useState<OpenSheet | null>(null);
  const [renewLen, setRenewLen] = useState<1 | 2 | 3>(2);
  /** rc.33 (ECO-10/11): the renewal offer on the table: weekly wage + prize share (empty = his ask). */
  const [renewOffer, setRenewOffer] = useState<ContractOffer>({});

  const team = useMemo(() => (save ? userTeamPreview(save) : null), [save]);

  if (!mounted || !save || !team) {
    return (
      <div className="mx-auto max-w-6xl px-3 py-4 sm:px-4 sm:py-6" aria-busy>
        <div className="mb-4 h-11 w-80 max-w-full animate-pulse rounded-lg bg-white/5 sm:mb-6" />
        <div className="h-80 animate-pulse rounded-xl bg-white/5 sm:h-[27rem]" />
        <div className="mt-4 h-72 animate-pulse rounded-xl bg-white/5" />
      </div>
    );
  }

  const player = sheet && "id" in sheet ? (save.squad.find((p) => p.id === sheet.id) ?? null) : null;
  const of = (kind: OpenSheet["kind"]): SquadPlayer | null => (sheet?.kind === kind ? player : null);
  const close = () => setSheet(null);
  const open = (p: SquadPlayer) => {
    markCareerSeen([contractNewKey(p.id, p.contractEndSeason)]);
    setSheet({ kind: "player", id: p.id });
  };
  const openRenew = (p: SquadPlayer) => {
    markCareerSeen([contractNewKey(p.id, p.contractEndSeason)]);
    setRenewLen(2);
    setRenewOffer({});
    setSheet({ kind: "renew", id: p.id });
  };
  const openCoach = () => {
    clearError();
    setSheet({ kind: "coach" });
  };
  // R40, rc.30: an event in progress froze its team: no swap and no release until it ends.
  const locked = save.activeEvent !== null;

  const shown = of("player");
  const shownStarts = shown ? save.starterIds.includes(shown.id) : false;
  const bench = save.squad.filter((p) => !save.starterIds.includes(p.id));
  const listError = shown ? (listingPlanFor(save, shown.id)?.error ?? null) : null;

  const renew = of("renew");
  const talk = renew ? renewalTalkFor(save, renew, renewLen, renewOffer) : null;
  const renewBill = renew
    ? payrollProjection({
        squadSalaries: save.squad.map((p) => ({ id: p.id, amount: p.salaryPerSplit })),
        coachSalary: save.coach?.salaryPerSplit ?? null,
        remove: [renew.id],
        add: [talk?.offered.wagePerSplit ?? renew.salaryPerSplit],
      })
    : null;
  const closeRenew = () => {
    close();
    clearError();
  };
  const season = save.boxStats?.find((s) => s.seasonIndex === save.clock.seasonIndex);
  const hasStats = FEATURES.matchdayBoxScore && Object.keys(season?.players ?? {}).length > 0;
  const release = of("release");
  const listing = of("list");

  return (
    <div className="mx-auto max-w-6xl px-3 py-3 sm:px-4 sm:py-6">
      <CareerPageTitle />
      <PhoneTabs
        label={C.nav.squad}
        value={phone.view}
        onChange={phone.setView}
        items={[{ value: "lineup", label: C.nav.lineup }, { value: "plan", label: C.gamePlan.title }, { value: "contracts", label: C.squad.contracts }]}
      />
      {sheet ? null : <ErrorBanner />}

      <div className="grid grid-cols-[minmax(0,1fr)] gap-4 max-sm:gap-3">
        <div className={phone.only("lineup")}>
          <LineupBoard save={save} C={C} team={team} swapIn={swapIn} onSwapIn={setSwapIn} onOpen={open} onCoach={openCoach} />
        </div>

        <div className={phone.only("plan")}>
          <GamePlanBoard save={save} C={C} />
        </div>

        <section data-tour="squad-contracts" className={cx("panel p-4 sm:p-5", phone.only("contracts"))}>
          <ContractsTable save={save} C={C} onOpen={open} onRenew={openRenew} onCoach={openCoach} />
        </section>

        {hasStats ? (
          <section className={cx("panel p-4 sm:p-5", phone.only("contracts"))}>
            <h2 className="card-title mb-3">{C.boxScore.seasonTitle}</h2>
            <div className="[&_td]:!py-2.5">
              <RosterSeasonStats save={save} />
            </div>
          </section>
        ) : null}
      </div>

      <PlayerSheet
        data={shown ? squadSheetData(save, shown, C, t.STAT_LABELS) : null}
        onClose={close}
        actions={
          shown ? (
            <>
              <Button variant="danger" disabled={locked} title={locked ? C.market.errors.rosterLocked : undefined} onClick={() => setSheet({ kind: "release", id: shown.id })}>
                {C.squad.release}
              </Button>
              <Button
                disabled={Boolean(listError)}
                title={listError ? ((C.market.errors as Record<string, string>)[listError] ?? C.market.errors.unknown) : undefined}
                onClick={() => setSheet({ kind: "list", id: shown.id })}
              >
                {C.market.transferList.listForSale}
              </Button>
              {bench
                .filter((p) => shownStarts || p.id === shown.id)
                .map((p) => (
                  <Button
                    key={p.id}
                    disabled={locked || save.phase === "ended"}
                    onClick={() => {
                      close();
                      if (shownStarts) return setStarters(lineupAfter(save, p.id, shown.id));
                      setSwapIn(p.id);
                      phone.setView("lineup");
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                  >
                    {shownStarts ? C.launch.swapWith(p.name) : C.squad.swapIn}
                  </Button>
                ))}
              <Button
                variant="primary"
                onClick={() => openRenew(shown)}
              >
                {C.squad.renew}
              </Button>
            </>
          ) : undefined
        }
      >
        {shown && FEATURES.lockerRoom ? (
          <button type="button" onClick={() => setSheet({ kind: "mood", id: shown.id })} aria-label={C.squad.openMood(shown.name)} className="row-link rounded-xl border border-line bg-white/[0.03] px-4 py-2">
            <span className="text-sm text-sub">{C.squad.mood}</span>
            <TileMood save={save} C={C} playerId={shown.id} />
            <ChevronRightIcon className="row-chevron size-4" />
          </button>
        ) : null}
      </PlayerSheet>

      {FEATURES.lockerRoom ? <PlayerMoodSheet save={save} C={C} playerId={of("mood")?.id ?? null} onClose={close} /> : null}
      {sheet?.kind === "coach" && save.coach ? <CoachSheet save={save} coach={save.coach} C={C} onClose={closeRenew} onRelease={() => setSheet({ kind: "coachRelease" })} /> : null}
      <CoachReleaseModal save={save} C={C} coach={sheet?.kind === "coachRelease" ? save.coach : null} onClose={close} />
      {listing ? <ListPlayerSheet key={listing.id} save={save} open playerId={listing.id} onClose={close} /> : null}

      <Modal
        open={Boolean(release)}
        onClose={close}
        title={release ? C.squad.releaseConfirm(release.name) : ""}
        actions={
          <>
            <Button variant="ghost" onClick={close}>
              {C.common.cancel}
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                if (release) releasePlayer(release.id);
                close();
              }}
            >
              {C.squad.release}
            </Button>
          </>
        }
      >
        {release ? (
          <dl>
            <OfferFact label={C.squad.severance} value={formatMoney(severanceFor(release, save.clock.seasonIndex))} tone="bad" />
            <OfferFact label={C.squad.wageSaved} value={wageLabel(C, release.salaryPerSplit)} />
          </dl>
        ) : null}
      </Modal>

      <Modal open={Boolean(renew)} onClose={closeRenew} title={renew ? `${C.squad.renew} ${renew.name}` : ""} wide>
        {renew && talk ? (
          <div className="space-y-6 pr-1.5">
            {/* rc.36: a refused offer is answered in the talk itself. */}
            {lastError && lastError !== "negotiationCounter" ? (
              <p role="alert" className="text-sm font-semibold text-bad">
                {(C.market.errors as Record<string, string>)[lastError] ?? C.market.errors.unknown}
              </p>
            ) : null}
            <RenewalReadout terms={renewalTermsOf(save, renew, renewLen)} C={C} />
            <SalaryNegotiator
              key={renew.id}
              talk={talk}
              onChange={setRenewOffer}
              length={{
                value: renewLen,
                options: RENEW_LENGTHS,
                onChange: setRenewLen,
              }}
              facts={
                <>
                  <OfferFact label={C.player.contract} value={C.squad.expires(seasonLabelFor(save.clock.seasonIndex + renewLen))} />
                  {renewBill ? (
                    <OfferFact label={C.market.cons.wages} value={C.market.wageBillTo(formatMoney(renewBill.now), formatMoney(renewBill.after))} />
                  ) : null}
                  <OfferFact label={C.market.cons.runway} value={C.market.runwayValue(renewalRunwayOf(save, renew, renewalTermsOf(save, renew, renewLen)))} />
                </>
              }
              onSend={() => {
                renewPlayer(renew.id, renewLen, renewOffer);
                const error = useCareerStore.getState().lastError;
                if (!error) {
                  closeRenew();
                  return "signed";
                }
                if (error !== "negotiationCounter") return "error";
                // rc.36: the talk shows his answer itself: no error lingers into other screens.
                useCareerStore.getState().clearError();
                return "refused";
              }}
            />
          </div>
        ) : null}
      </Modal>
    </div>
  );
}
