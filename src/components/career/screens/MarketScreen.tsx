"use client";

/**
 * The transfer market over the live world: free agents, players under
 * contract, coaches and the deals on the table, one view at a time (the view
 * is in the URL). A player opens his sheet, and the sheet opens the offer.
 */

import { useCallback, useEffect, useMemo, useState } from "react";
import { CAREER_SCOUT, CAREER_TRANSFER } from "@/config/balance";
import { signCapOf } from "@/engine/career/established";
import { scoutReportCostFor } from "@/engine/career/economy";
import type { CareerPlayerView, TradeProposal, TransferOffer } from "@/engine/career/types";
import { formatMoney } from "@/lib/format";
import { useUrlState } from "@/lib/urlState";
import { usePhone } from "@/lib/usePhone";
import { feeOfferFor, rosterIsShort, tradeAcceptPlanFor, tradeCashOf } from "@/store/careerFlow";
import { useCareerStore } from "@/store/careerStore";
import { useMounted } from "@/store/useMounted";
import {
  daysUntilWindowCloses,
  isWindowWeek,
  listingFor,
  nameOfRef,
  phaseLabelOf,
  phaseOfView,
  potBandOfView,
  prizeShareLabelOf,
  seasonModelOf,
  statsFromView,
  upcomingStops,
  useCareerSave,
  wageLabel,
  weekOfDay,
} from "@/components/career/careerUi";
import { CareerPageTitle } from "@/components/career/CareerPageTitle";
import { formatDaysAway } from "@/components/career/dateText";
import { ListPlayerSheet } from "@/components/career/ListPlayerSheet";
import { CoachesTab } from "@/components/career/market/CoachesTab";
import { DealsTab, dealsToAnswerOf } from "@/components/career/market/DealsTab";
import { feeOfferErrorText } from "@/components/career/market/FeeOfferPanel";
import { OfferFact } from "@/components/career/market/MarketRows";
import { OfferSheet, packFor } from "@/components/career/market/OfferSheet";
import { gainOver, lockTextOf, weakestStarterOf, type MarketRow } from "@/components/career/market/marketRow";
import { PlayerGrid } from "@/components/career/market/PlayerGrid";
import { SquadBar } from "@/components/career/market/SquadBar";
import { useActiveCareerCopy } from "@/components/career/orgCopy";
import { OrgMark } from "@/components/career/OrgMark";
import { OrgSheet } from "@/components/career/OrgSheet";
import { PlayerSheet } from "@/components/career/PlayerSheet";
import { SaleConsequences } from "@/components/career/SaleConsequences";
import { TradeSheet } from "@/components/career/TradeSheet";
import { Button } from "@/components/ui/Button";
import { CloseIcon, LockIcon } from "@/components/ui/icons";
import { Modal } from "@/components/ui/Modal";
import { NewDot } from "@/components/ui/NewDot";
import { Tabs } from "@/components/ui/Tabs";

const TABS = ["free", "contracted", "coaches", "deals"] as const;
const COACH_UNLOCKS = ["coach", "exProCoach"];

export function MarketScreen() {
  const mounted = useMounted();
  const save = useCareerSave();
  const C = useActiveCareerCopy();
  const acceptBid = useCareerStore((s) => s.acceptBid);
  const buyScoutReport = useCareerStore((s) => s.buyScoutReport);
  const markMailRead = useCareerStore((s) => s.markMailRead);
  const lastError = useCareerStore((s) => s.lastError);
  const clearError = useCareerStore((s) => s.clearError);

  const phone = usePhone();
  const [tab, setTab] = useUrlState("tab", TABS, "free");
  // Mail, news and HQ link to #coaches and #deals: the hash becomes the tab, then goes.
  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash.slice(1);
      if (hash !== "coaches" && hash !== "deals") return;
      const url = new URL(window.location.href);
      url.hash = "";
      window.history.replaceState(window.history.state, "", url);
      setTab(hash);
    };
    const frame = requestAnimationFrame(syncHash);
    window.addEventListener("hashchange", syncHash);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", syncHash);
    };
  }, [setTab]);
  const unlockMail = (save?.mail ?? []).filter((m) => !m.read && m.kind === "unlock" && COACH_UNLOCKS.includes(String(m.params?.name)));
  const unlockIds = unlockMail.map((m) => m.id).join("|");
  useEffect(() => {
    if (tab === "coaches" && unlockIds) for (const id of unlockIds.split("|")) markMailRead(id);
  }, [tab, unlockIds, markMailRead]);

  /** The player on the table: his sheet, then the offer. */
  const [target, setTarget] = useState<MarketRow | null>(null);
  const [offerOpen, setOfferOpen] = useState(false);
  const [tradeOpen, setTradeOpen] = useState(false);
  const [confirmBid, setConfirmBid] = useState<TransferOffer | null>(null);
  const [confirmTrade, setConfirmTrade] = useState<TradeProposal | null>(null);
  /** R135: the listing sheet (null player = pick one). */
  const [listSheet, setListSheet] = useState<{ playerId: string | null } | null>(null);
  const [clubRef, setClubRef] = useState<string | null>(null);

  // --- listing: only recomputed when the world or the squad changes --------
  const squadKey = save?.squad.map((p) => p.id).join(",") ?? "";
  const listing = useMemo(() => {
    if (!save) return { freeAgents: [], contracted: [] };
    return listingFor({
      world: save.world,
      squadIds: save.squad.map((p) => p.id),
      seasonIndex: save.clock.seasonIndex,
      careerSeed: save.careerSeed,
      // rc.32: always a page of free agents this org can actually sign.
      signableCap: signCapOf(save),
      freeAgentsOnly: false,
      allContracted: true,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [save?.world.version, save?.clock.seasonIndex, save?.careerSeed, squadKey, save?.reputation]);

  // --- ask quotes and scouted bands, memoized per card -----------------------
  const quote = useCallback(
    (view: CareerPlayerView, orgRef: string | null, splitsRemaining: number | null): MarketRow | null => {
      if (!save) return null;
      const pack = packFor(save, { view, splitsRemaining }, 2);
      return { view, orgRef, splitsRemaining, price: orgRef ? pack.fee : pack.salaryPerSplit, fee: orgRef ? pack.fee : 0, bonus: pack.signingBonus, salary: pack.salaryPerSplit, band: potBandOfView(save, view) };
    },
    [save],
  );
  const rows = useMemo(() => {
    const all = tab === "contracted" ? listing.contracted.map((c) => quote(c.view, c.orgRef, c.splitsRemaining)) : tab === "free" ? listing.freeAgents.map((v) => quote(v, null, null)) : [];
    return all.filter((r): r is MarketRow => r !== null);
  }, [listing, tab, quote]);

  if (!mounted || !save) {
    return (
      <div className="mx-auto max-w-6xl px-3 py-4 sm:px-4 sm:py-6" aria-busy>
        <div className="mb-4 h-12 w-48 max-w-full animate-pulse rounded-lg bg-white/5 sm:mb-6" />
        <div className="mb-4 h-11 w-96 max-w-full animate-pulse rounded-lg bg-white/5 sm:h-9" />
        <div className="mb-4 h-24 animate-pulse rounded-xl bg-white/5 sm:h-14" />
        <div className="mb-4 h-11 animate-pulse rounded-lg bg-white/5" />
        <div className="grid gap-2 sm:grid-cols-2 sm:gap-3 xl:grid-cols-3">
          {Array.from({ length: 12 }, (_, i) => (
            <div key={i} className="h-28 animate-pulse rounded-[14px] bg-white/5" />
          ))}
        </div>
      </div>
    );
  }

  const M = C.market;
  const windowOpen = isWindowWeek(weekOfDay(save.clock.day), seasonModelOf(save));
  // RTW-05 (rc.33): a squad under three signs a free agent into the empty seat, window or not.
  const emptySeatOpen = !windowOpen && rosterIsShort(save);
  const freeAgentSignable = windowOpen || emptySeatOpen;
  const closesIn = daysUntilWindowCloses(save);
  const opens = windowOpen ? null : (upcomingStops(save, 12).find((s) => s.kind === "window") ?? null);
  const tabs = (short: boolean) => [
    { value: "free" as const, label: short ? M.tabsShort.free : M.freeAgents },
    { value: "contracted" as const, label: short ? M.tabsShort.contracted : M.contracted },
    { value: "coaches" as const, label: M.coaches, mark: unlockMail.length > 0 ? <NewDot label={C.toolbox.newTag} /> : undefined },
    { value: "deals" as const, label: short ? M.tabsShort.deals : M.myDeals, count: dealsToAnswerOf(save) },
  ];

  const targetOffer = target ? feeOfferFor(save, target.view.id) : null;
  const weakest = weakestStarterOf(save);
  const targetGain = target ? gainOver(weakest, target) : 0;
  const targetBand = target ? potBandOfView(save, target.view) : null;
  const targetLock = target && !targetOffer ? (freeAgentSignable && (windowOpen || target.orgRef === null) ? lockTextOf(save, C, target) : M.errors.windowClosed) : null;
  const closeTarget = () => {
    setOfferOpen(false);
    setTarget(null);
  };
  // rc4 F4: "Agree his terms" in the deals opens his offer at the agreed fee.
  const openTerms = (playerId: string) => {
    const c = listing.contracted.find((x) => x.view.id === playerId);
    if (!c) return;
    setTarget(quote(c.view, c.orgRef, c.splitsRemaining));
    setOfferOpen(true);
  };

  const tradePlan = confirmTrade ? tradeAcceptPlanFor(save, confirmTrade.id) : null;
  const tradeOk = tradePlan && "plan" in tradePlan ? tradePlan.plan : null;
  const tradeError = tradePlan && "error" in tradePlan ? tradePlan.error : null;

  return (
    <div className="mx-auto max-w-6xl px-3 py-3 sm:px-4 sm:py-6">
      <CareerPageTitle
        right={phone ? undefined :
          <p className="text-sm font-semibold text-sub">
            {windowOpen ? (closesIn !== null ? C.calendar.windowCloses(closesIn) : C.calendar.windowOpen) : opens ? M.windowClosedHint(formatDaysAway(C.dates, opens.daysAway)) : M.windowClosed}
          </p>
        }
      />

      {/* rc.36: a refused offer is answered in the talk itself; the offer sheet shows its own errors. */}
      {lastError && lastError !== "negotiationCounter" && !offerOpen ? (
        <div role="alert" className="mb-4 flex items-center justify-between gap-3 rounded-lg bg-bad/10 py-1 pl-4 pr-1">
          <span className="text-sm text-bad">{feeOfferErrorText(C, lastError)}</span>
          <button type="button" onClick={clearError} aria-label={C.common.close} className="flex size-11 shrink-0 items-center justify-center rounded-lg text-bad hover:bg-white/10">
            <CloseIcon className="size-4" />
          </button>
        </div>
      ) : null}

      <div data-tour="market-tabs" className="mb-3 sm:mb-4 phone-strip">
        <Tabs label={M.title} value={tab} onChange={setTab} items={tabs(false)} className="max-sm:hidden" />
        {/* A phone fits the four names in one row by their short forms. */}
        <Tabs label={M.title} value={tab} onChange={setTab} items={tabs(true)} full className="sm:hidden [&>button]:px-1" />
      </div>

      {tab === "free" && emptySeatOpen ? <p className="mb-4 text-sm text-good">{M.emptySeatOpen}</p> : null}

      {tab === "free" || tab === "contracted" ? (
        <SquadBar
          save={save}
          C={C}
          window={{ open: windowOpen, text: windowOpen ? (closesIn !== null ? C.calendar.windowClosesIn(closesIn) : C.calendar.windowOpen) : opens ? C.calendar.windowOpensIn(opens.daysAway) : M.windowClosed }}
        />
      ) : null}
      {tab === "free" || tab === "contracted" ? (
        <PlayerGrid
          key={tab}
          save={save}
          C={C}
          rows={rows}
          onOpen={(r) => {
            setOfferOpen(false);
            setTarget(r);
          }}
        />
      ) : null}
      {tab === "coaches" ? <CoachesTab save={save} C={C} /> : null}
      {tab === "deals" ? (
        <DealsTab save={save} C={C} onAcceptBid={setConfirmBid} onAcceptTrade={setConfirmTrade} onList={(playerId) => setListSheet({ playerId })} onTerms={openTerms} onClub={setClubRef} />
      ) : null}

      <PlayerSheet
        data={
          target && !offerOpen
            ? {
                name: target.view.name,
                overall: target.view.overall,
                age: target.view.age,
                archetype: target.view.archetype,
                country: target.view.country,
                region: target.view.region,
                band: targetBand ?? { min: 60, max: 99, level: 0 },
                stats: statsFromView(target.view),
                // DEV-04 (rc.33): his phase, unknown until a report reveals it.
                phase: phaseLabelOf(phaseOfView(save, target.view)),
                mark: target.orgRef ? <OrgMark save={save} orgRef={target.orgRef} size="md" /> : undefined,
                facts: [
                  { label: M.club, value: target.orgRef ? nameOfRef(save, target.orgRef) : M.freeAgentTag },
                  ...(target.orgRef ? [{ label: M.fee, value: formatMoney(target.fee) }] : []),
                  { label: C.squad.wage, value: wageLabel(C, target.salary) },
                  ...(weakest && targetGain > 0 ? [{ label: M.comparedWith(weakest.name), value: <span className="tabular-nums text-good">+{targetGain}</span> }] : []),
                ],
              }
            : null
        }
        onClose={closeTarget}
        actions={
          target ? (
            <>
              {targetLock ? (
                <span className="mr-auto flex items-center gap-2 self-center text-sm text-sub">
                  <LockIcon className="size-4 shrink-0" />
                  {targetLock}
                </span>
              ) : null}
              {targetBand && targetBand.level < CAREER_SCOUT.reportMaxLevel ? (
                <Button className="min-h-11" onClick={() => buyScoutReport(target.view.id)} title={C.player.scoutHint}>
                  {C.player.scoutCost(formatMoney(scoutReportCostFor(save.clock.seasonIndex), { compact: true }))}
                </Button>
              ) : null}
              {targetLock ? null : (
                <Button variant="primary" className="min-h-11" onClick={() => setOfferOpen(true)}>
                  {/* rc4 F4 (R397): under contract, the first step is an offer to his club. */}
                  {target.orgRef && CAREER_TRANSFER.feeOffer.enabled
                    ? targetOffer
                      ? targetOffer.status === "agreed"
                        ? C.rc4Offers.offer.talkTerms
                        : C.rc4Offers.offer.viewOffer
                      : C.rc4Offers.offer.title
                    : M.signCta}
                </Button>
              )}
            </>
          ) : undefined
        }
      />

      {target && offerOpen && !tradeOpen ? (
        <OfferSheet key={target.view.id} save={save} C={C} row={target} freeAgentSignable={freeAgentSignable} onClose={() => setOfferOpen(false)} onSigned={closeTarget} onTrade={() => setTradeOpen(true)} />
      ) : null}
      <TradeSheet
        save={save}
        open={tradeOpen && Boolean(target?.orgRef)}
        target={target && target.orgRef ? { id: target.view.id, name: target.view.name, overall: target.view.overall, orgRef: target.orgRef } : null}
        onClose={() => setTradeOpen(false)}
        onSent={() => {
          setTradeOpen(false);
          closeTarget();
          setTab("deals");
        }}
      />

      {listSheet ? <ListPlayerSheet key={listSheet.playerId ?? "pick"} save={save} open playerId={listSheet.playerId} onClose={() => setListSheet(null)} /> : null}

      <Modal
        open={Boolean(confirmBid)}
        title={confirmBid ? confirmBid.playerName : ""}
        onClose={() => setConfirmBid(null)}
        actions={
          <>
            <Button variant="ghost" onClick={() => setConfirmBid(null)}>
              {C.common.cancel}
            </Button>
            <Button
              variant="primary"
              onClick={() => {
                if (confirmBid) acceptBid(confirmBid.id);
                setConfirmBid(null);
              }}
            >
              {M.accept}
            </Button>
          </>
        }
      >
        {confirmBid ? (
          <div>
            <div className="flex items-center justify-between gap-4">
              <span className="flex min-w-0 items-center gap-2.5 text-[15px] font-semibold text-ink">
                {confirmBid.otherRef ? <OrgMark save={save} orgRef={confirmBid.otherRef} size="sm" /> : null}
                <span className="truncate">{confirmBid.otherRef ? nameOfRef(save, confirmBid.otherRef) : "?"}</span>
              </span>
              <span className="display shrink-0 text-xl font-bold leading-none tabular-nums text-ink">{formatMoney(confirmBid.fee)}</span>
            </div>
            <SaleConsequences save={save} offer={confirmBid} />
          </div>
        ) : null}
      </Modal>

      <Modal
        open={Boolean(confirmTrade)}
        title={M.trade.confirmTitle}
        onClose={() => setConfirmTrade(null)}
        actions={
          <>
            <Button variant="ghost" onClick={() => setConfirmTrade(null)}>
              {C.common.cancel}
            </Button>
            {tradeOk && confirmTrade ? (
              <Button
                variant="primary"
                onClick={() => {
                  acceptBid(confirmTrade.id);
                  setConfirmTrade(null);
                }}
              >
                {M.accept}
              </Button>
            ) : null}
          </>
        }
      >
        {confirmTrade ? (
          <div>
            <dl>
              <OfferFact label={M.club} value={nameOfRef(save, confirmTrade.orgRef)} />
              <OfferFact label={M.trade.leaves} value={confirmTrade.giveName} />
              <OfferFact label={M.trade.arrives} value={confirmTrade.takeName} />
              <OfferFact label={M.trade.cash} value={tradeCashOf(confirmTrade) > 0 ? formatMoney(tradeCashOf(confirmTrade)) : M.trade.noCash} />
              {tradeOk ? (
                <>
                  <OfferFact label={C.squad.wage} value={wageLabel(C, tradeOk.signing.talk.offered.wagePerSplit)} />
                  <OfferFact label={C.player.prizeShare} value={prizeShareLabelOf(C, { prizeSharePct: tradeOk.signing.talk.offered.sharePct })} />
                </>
              ) : null}
              <OfferFact label={M.trade.length} value={M.trade.lengthLine(confirmTrade.lengthSeasons)} />
            </dl>
            {tradeError ? (
              <p role="alert" className="mt-3 text-sm font-semibold text-bad">
                {(M.errors as Record<string, string>)[tradeError] ?? M.errors.unknown}
              </p>
            ) : (
              <p className="mt-3 text-sm text-sub">{M.trade.irreversible}</p>
            )}
          </div>
        ) : null}
      </Modal>

      <OrgSheet save={save} orgRef={clubRef} onClose={() => setClubRef(null)} />
    </div>
  );
}
