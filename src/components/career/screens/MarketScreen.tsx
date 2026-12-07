"use client";

/**
 * Road to Worlds — the transfer Market (v0.2 rebuild, day clock).
 *
 * Four tabs over the live world: Free agents & Under contract (searchable,
 * sortable PlayerCardTile grids with MEMOIZED ask quotes — the old screen
 * recomputed every ask on every render), Coaches (current staff + the
 * window's shortlist, retired real pros tagged gold) and My deals (incoming
 * AI bids with expiry dates and consequence-first confirms).
 *
 * Signing flow: card → PlayerSheet (scout report stays available between
 * windows) → offer modal with the squad slot and the length picker, the
 * "why this price" factor readout and balance/payroll consequences BEFORE
 * commit. Errors
 * surface the store's real lastError via career.market.errors.
 */

import { useEffect, useMemo, useState } from "react";
import {
  CAREER_CONTRACT,
  CAREER_EMERGENCY_SALE,
  CAREER_PAYROLL,
  CAREER_SCOUT,
  CAREER_LADDER,
  CAREER_TRANSFER, // rc4 F4
  CAREER_UNLOCKS,
} from "@/config/balance";
import { useCopy } from "@/content/copy";
import { type CareerCopy } from "@/content/careerCopy";
import { useActiveCareerCopy } from "@/components/career/orgCopy";
import {
  payrollProjection,
  repNeededForOverall,
  runwayWeeksAfter,
  scoutReportCostFor,
  signingLevelOf,
} from "@/engine/career/economy";
import { establishedOf, gateRepOf, signCapOf, signableFor } from "@/engine/career/established";
import type { ContractOffer } from "@/engine/career/contract";
import { growthModelOf, signsForFinalSeason } from "@/engine/career/development";
import type {
  CareerPlayerView,
  PotentialBand,
  TradeProposal,
  TransferOffer,
} from "@/engine/career/types";
import type { Region } from "@/engine/types";
import { formatMoney, formatMoneyDelta } from "@/lib/format";
import { cx } from "@/lib/util";
import {
  agreedFeeOfferFor, // rc4 F4
  backerLineOf,
  coachCandidatesFor,
  coachContractOf,
  emptySeatPriceFor,
  feeOfferFor, // rc4 F4
  feeOffersOf, // rc4 F4
  justSignedElsewhere,
  nextBreachOutcomeOf,
  signingPlanFor,
  signingTalkFor,
  tradeCashOf,
  tradeAcceptPlanFor,
  tradeProposalsOf,
  transferListOf,
  listingPlanFor,
  rosterIsShort,
  weeklyStatementOf,
} from "@/store/careerFlow";
import { seasonLabelFor } from "@/engine/career/calendar";
import { blockbusterWhatOf } from "@/components/career/hub/NowCards";
import { AppLink } from "@/components/ui/AppLink";
import { useCareerStore } from "@/store/careerStore";
import { useMounted } from "@/store/useMounted";
import { REGION_BADGE } from "@/components/regionStyle";
import { ListPlayerSheet } from "@/components/career/ListPlayerSheet";
import { TradeSheet } from "@/components/career/TradeSheet";
import { OrgSheet } from "@/components/career/OrgSheet";
import { SalaryNegotiator } from "@/components/career/SalaryNegotiator";
import { SaleConsequences } from "@/components/career/SaleConsequences";
import { MarketValueTag } from "@/components/career/MarketValueTag";
import { RenewalsPanel } from "@/components/career/RenewalReadout";
import {
  askPackageFor,
  dateOfDay,
  daysUntilWindowCloses,
  isWindowWeek,
  seasonModelOf,
  listingFor,
  nameOfRef,
  phaseLabelOf,
  phaseOfView,
  potBandOfView,
  prizeShareLabelOf,
  statsFromView,
  upcomingStops,
  useCareerSave,
  wageLabel,
  weeklyWage,
  weekOfDay,
} from "@/components/career/careerUi";
import { formatDateTiny, formatDaysAway } from "@/components/career/dateText";
import { OrgMark } from "@/components/career/OrgMark";
import { PlayerCardTile } from "@/components/career/PlayerCardTile";
import { DealRow, OfferFact } from "@/components/career/market/MarketRows";
import { FeeOfferPanel, FeeOfferTag, feeOfferErrorText } from "@/components/career/market/FeeOfferPanel"; // rc4 F4
import { FeeOffersList } from "@/components/career/market/FeeOffersList"; // rc4 F4
import { LockIcon } from "@/components/ui/icons";
import { PlayerSheet } from "@/components/career/PlayerSheet";
import { TeamStars } from "@/components/career/TeamStars";
import { CoachAttributeLines, CoachHireCard, CoachDevelopment } from "@/components/career/training/CoachHireCard";
import { coachHireRefusalFor } from "@/engine/career/ladder";
import { Badge } from "@/components/ui/Badge";
import { Button, buttonClass } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Panel, SectionTitle } from "@/components/ui/Panel";

type Tab = "free" | "contracted" | "coaches" | "deals";
type SortKey = "ovr" | "age" | "price" | "pot";

const PAGE = 24;
const REGIONS = Object.keys(REGION_BADGE) as Region[];

interface MarketRow {
  view: CareerPlayerView;
  orgRef: string | null;
  splitsRemaining: number | null;
  /** Headline price: transfer fee when contracted, wage/split when free. */
  price: number;
  /** The transfer fee (0 for a free agent). */
  fee: number;
  salary: number;
  band: PotentialBand;
}

// ---------------------------------------------------------------------------
// lastError → the REAL career.market.errors string (dismissible)
// ---------------------------------------------------------------------------

function errorTextFor(C: CareerCopy, key: string): string {
  return feeOfferErrorText(C, key); // rc4 F4: the fee offer's refusals after the Market's
}

function MarketErrorNotice({ className }: { className?: string }) {
  const C = useActiveCareerCopy();
  const lastError = useCareerStore((s) => s.lastError);
  const clearError = useCareerStore((s) => s.clearError);
  // rc.36 (front S2): a refused offer is answered in the talk itself (SalaryNegotiator's send row).
  if (!lastError || lastError === "negotiationCounter") return null;
  return (
    <div
      role="alert"
      className={cx(
        "flex items-center justify-between gap-3 rounded-lg border border-bad/40 bg-bad/10 px-3 py-2",
        className,
      )}
    >
      <span className="text-sm text-bad">{errorTextFor(C, lastError)}</span>
      <button
        type="button"
        onClick={clearError}
        aria-label={C.common.close}
        className="shrink-0 rounded-md p-1.5 text-bad transition-colors hover:bg-white/10"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" />
        </svg>
      </button>
    </div>
  );
}

// rc.33 (ECO-12): rc.32's "List for sale" panel and the late signing are
// gone — a future update rethinks selling (ECO-06); random AI bids stay.

// ---------------------------------------------------------------------------
// Toolbar chip (tabs, sort, region filter)
// ---------------------------------------------------------------------------

function Chip({
  active,
  onClick,
  className,
  activeClass,
  children,
}: {
  active: boolean;
  onClick: () => void;
  className?: string;
  activeClass?: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cx(
        "display inline-flex min-h-9 items-center gap-1.5 rounded-md border px-2.5 text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors",
        active
          ? (activeClass ?? "border-blue/50 bg-blue/15 text-blue-bright")
          : "border-line-strong bg-white/5 text-sub hover:text-ink",
        className,
      )}
    >
      {children}
    </button>
  );
}

// ---------------------------------------------------------------------------
// Screen
// ---------------------------------------------------------------------------

export function MarketScreen() {
  const mounted = useMounted();
  const [coachType, setCoachType] = useState<"all" | "generated" | "dataset" | "real">("all");
  const save = useCareerSave();
  const t = useCopy();
  const C = useActiveCareerCopy();
  const D = C.dates;

  const signPlayer = useCareerStore((s) => s.signPlayer);
  const acceptBid = useCareerStore((s) => s.acceptBid);
  const declineBid = useCareerStore((s) => s.declineBid);
  const delistPlayer = useCareerStore((s) => s.delistPlayer);
  const withdrawTrade = useCareerStore((s) => s.withdrawTrade);
  const hireCoach = useCareerStore((s) => s.hireCoach);
  const fireCoach = useCareerStore((s) => s.fireCoach);
  const renewCoach = useCareerStore((s) => s.renewCoach);
  const coachDeal = useMemo(() => (save ? coachContractOf(save) : null), [save]);
  const buyScoutReport = useCareerStore((s) => s.buyScoutReport);

  // v2.0 (R22): deep link — /career/market#coaches opens the coaches tab.
  // rc4 F4: #deals opens the deals tab (the fee offers' inbox lines link there).
  const [tab, setTab] = useState<Tab>(() =>
    typeof window === "undefined" ? "free" : window.location.hash === "#coaches" ? "coaches" : window.location.hash === "#deals" ? "deals" : "free",
  );
  useEffect(() => {
    const syncHash = () => {
      if (window.location.hash === "#coaches") setTab("coaches");
      if (window.location.hash === "#deals") setTab("deals"); // rc4 F4
    };
    const frame = requestAnimationFrame(syncHash);
    window.addEventListener("hashchange", syncHash);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("hashchange", syncHash); };
  }, []);
  const markMailRead = useCareerStore(s => s.markMailRead);
  useEffect(() => { if (tab === "coaches") for (const m of save?.mail ?? []) if (!m.read && m.kind === "unlock" && ["coach", "exProCoach"].includes(String(m.params?.name))) markMailRead(m.id); }, [tab, save?.mail, markMailRead]);
  const [search, setSearch] = useState("");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [sort, setSort] = useState<SortKey>("ovr");
  /** v0.3: flips the current sort key's natural direction. */
  const [sortFlip, setSortFlip] = useState(false);
  const [regionFilter, setRegionFilter] = useState<Region | "all">("all");
  const [shown, setShown] = useState(PAGE);
  const [target, setTarget] = useState<MarketRow | null>(null);
  const [offerOpen, setOfferOpen] = useState(false);
  const [len, setLen] = useState<1 | 2 | 3>(2);
  /** rc.33 (ECO-10/11): the offer on the table — weekly wage + prize share (empty = his ask). */
  const [offer, setOffer] = useState<ContractOffer>({});
  /** rc.33 (UX-07): only the players the org's reputation can sign. */
  const [signableOnly, setSignableOnly] = useState(false);
  const [confirmBid, setConfirmBid] = useState<TransferOffer | null>(null);
  const [confirmFire, setConfirmFire] = useState(false);
  /** R135: the listing sheet (open + the player; null player = squad picker) and the trade sheet / confirm. */
  const [listSheet, setListSheet] = useState<{ playerId: string | null } | null>(null);
  const [tradeOpen, setTradeOpen] = useState(false);
  const [confirmTrade, setConfirmTrade] = useState<TradeProposal | null>(null);
  /** v0.3 org sheet (deals tab — inspect the bidder's roster). */
  const [sheetRef, setSheetRef] = useState<string | null>(null);

  // Render-phase pagination reset so filter switches never carry a stale page.
  const filterSig = `${tab}|${search}|${sort}|${sortFlip}|${regionFilter}|${signableOnly}`;
  const [prevSig, setPrevSig] = useState(filterSig);
  if (filterSig !== prevSig) {
    setPrevSig(filterSig);
    setShown(PAGE);
  }

  // The offer resets to his ask whenever the player changes. rc.36 (front S2): the length is one of the
  // offer's levers — the offer keeps its place when it changes, so a longer deal moves his answer.
  const offerSig = target?.view.id ?? "";
  const [prevOfferSig, setPrevOfferSig] = useState(offerSig);
  if (offerSig !== prevOfferSig) {
    setPrevOfferSig(offerSig);
    setOffer({});
  }

  // --- listing: only recomputed when the world/squad actually changes -------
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
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [save?.world.version, save?.clock.seasonIndex, save?.careerSeed, squadKey, save?.reputation]);

  // --- ask quotes + scouted bands, memoized per card (NOT per render) --------
  const rows: MarketRow[] = useMemo(() => {
    if (!save) return [];
    const quote = (
      view: CareerPlayerView,
      orgRef: string | null,
      splitsRemaining: number | null,
    ): MarketRow => {
      const pack = askPackageFor(view, {
        rep: save.reputation,
        seasonIndex: save.clock.seasonIndex,
        difficulty: save.difficulty,
        careerSeed: save.careerSeed,
        lengthSeasons: 2,
        contracted: splitsRemaining !== null ? { splitsRemaining } : undefined,
        // rc.37 (F1): the career's development model prices his arc.
        growthModel: growthModelOf(save.world),
      });
      return {
        view,
        orgRef,
        splitsRemaining,
        price: orgRef ? pack.fee : pack.salaryPerSplit,
        fee: orgRef ? pack.fee : 0,
        salary: pack.salaryPerSplit,
        band: potBandOfView(save, view),
      };
    };
    return tab === "contracted"
      ? listing.contracted.map((c) => quote(c.view, c.orgRef, c.splitsRemaining))
      : listing.freeAgents.map((v) => quote(v, null, null));
  }, [listing, tab, save]);

  const signableCount = useMemo(
    () => (save ? rows.filter((r) => signableFor(save, r.view)).length : 0),
    [rows, save],
  );
  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();
    let out = rows;
    if (q) out = out.filter((r) => r.view.name.toLowerCase().includes(q));
    if (regionFilter !== "all") out = out.filter((r) => r.view.region === regionFilter);
    // rc.33 (UX-07): the one rule a signing checks (market.signableAtRep).
    if (signableOnly && save) out = out.filter((r) => signableFor(save, r.view));
    const sorted = [...out];
    switch (sort) {
      case "ovr":
        sorted.sort((a, b) => b.view.overall - a.view.overall);
        break;
      case "age":
        sorted.sort((a, b) => a.view.age - b.view.age || b.view.overall - a.view.overall);
        break;
      case "price":
        sorted.sort((a, b) => a.price - b.price || b.view.overall - a.view.overall);
        break;
      case "pot":
        sorted.sort((a, b) => b.band.max - a.band.max || b.view.overall - a.view.overall);
        break;
    }
    // v0.3: the direction toggle flips whatever the key's natural order is.
    if (sortFlip) sorted.reverse();
    return sorted;
  }, [rows, search, regionFilter, sort, sortFlip, signableOnly, save]);

  const coaches = useMemo(() => (save ? coachCandidatesFor(save) : []), [save]);

  if (!mounted || !save) {
    return (
      <div className="mx-auto max-w-6xl space-y-4 px-3 py-5 sm:px-4" aria-busy>
        <div className="h-12 w-64 animate-pulse rounded-xl bg-white/5" />
        <div className="h-10 animate-pulse rounded-xl bg-white/5" />
        <div className="h-16 animate-pulse rounded-xl bg-white/5" />
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="h-36 animate-pulse rounded-xl bg-white/5" />
          ))}
        </div>
      </div>
    );
  }

  // --- window state ----------------------------------------------------------
  const windowOpen = isWindowWeek(weekOfDay(save.clock.day), seasonModelOf(save));
  // RTW-05 (rc.33): a squad under three signs a free agent into the empty seat, window or not.
  const emptySeatOpen = !windowOpen && rosterIsShort(save);
  const freeAgentSignable = windowOpen || emptySeatOpen;
  const closesIn = daysUntilWindowCloses(save);
  const targetLocked = target ? (!signableFor(save, target.view) || (target.orgRef !== null && gateRepOf(save) < CAREER_UNLOCKS.contractedRep)) : false;
  // rc4 F4 (R397–R402): a player under contract is bought on a fee his org agrees to (the fee first, then his terms).
  const feeOn = CAREER_TRANSFER.feeOffer.enabled;
  const feeOffers = feeOffersOf(save);
  const feeOfferOf = (playerId: string) => feeOffers.find((o) => o.playerId === playerId) ?? null;
  const targetOffer = target ? feeOfferFor(save, target.view.id) : null;
  const agreedHere = target ? agreedFeeOfferFor(save, target.view.id) : null;
  const feeStage = Boolean(target?.orgRef) && feeOn && !agreedHere;
  const nextWindowStop = windowOpen
    ? null
    : (upcomingStops(save, 12).find((s) => s.kind === "window") ?? null);

  // --- squad & money context ---------------------------------------------------
  const squadSalaries = save.squad.map((p) => ({ id: p.id, amount: p.salaryPerSplit }));
  const coachSalary = save.coach?.salaryPerSplit ?? null;
  const squadFull = save.squad.length >= CAREER_CONTRACT.squadCap;
  // What a candidate would change in the team: the starter he would replace (rc9).

  // --- deals ------------------------------------------------------------------
  const bids = save.pendingOffers.filter(
    (o) => o.status === "pending" && o.direction === "out",
  );
  // R135 (ECO-06): the transfer list and the trades proposed.
  const listed = transferListOf(save);
  const trades = tradeProposalsOf(save);
  const tradesToAnswer = trades.filter((p) => p.status !== "waiting");
  const feeToAnswer = feeOffers.filter((o) => o.status !== "waiting").length; // rc4 F4
  // rc4 F4: "Agree his terms" from the Deals tab opens his offer sheet at the agreed fee.
  const openTerms = (playerId: string) => {
    const c = listing.contracted.find((x) => x.view.id === playerId);
    if (!c) return;
    const p = packFor({ view: c.view, orgRef: c.orgRef, splitsRemaining: c.splitsRemaining, price: 0, fee: 0, salary: 0, band: potBandOfView(save, c.view) }, 2);
    setTarget({ view: c.view, orgRef: c.orgRef, splitsRemaining: c.splitsRemaining, price: p.fee, fee: p.fee, salary: p.salaryPerSplit, band: potBandOfView(save, c.view) });
    setLen(2);
    setOfferOpen(true);
  };
  const listBlock = save.squad.map((p) => listingPlanFor(save, p.id)?.error ?? null).find((e) => e === "windowClosed" || e === "listFirstWindow" || e === "listWindowClosing" || e === "listDisabled") ?? null;
  const listErrorText = (key: string): string => (C.market.errors as Record<string, string>)[key] ?? C.market.errors.unknown;
  const listedDate = (day: number): string => formatDateTiny(D, dateOfDay(save.clock.seasonIndex, day, save));

  // DEV-02 (R48): a player whose current season must be his last signs for
  // it only — the sheet offers the 1-season deal and says why.
  const finalSeason = target ? signsForFinalSeason(target.view, save.clock.seasonIndex, save.world) : false;
  const offerLen: 1 | 2 | 3 = finalSeason ? 1 : len;

  // --- live offer package (single target — cheap, always fresh) ---------------
  const packFor = (row: MarketRow, lengthSeasons: 1 | 2 | 3) =>
    askPackageFor(row.view, {
      rep: save.reputation,
      seasonIndex: save.clock.seasonIndex,
      difficulty: save.difficulty,
      careerSeed: save.careerSeed,
      lengthSeasons,
      contracted: row.splitsRemaining !== null ? { splitsRemaining: row.splitsRemaining } : undefined,
      growthModel: growthModelOf(save.world),
    });
  const pack = target ? packFor(target, offerLen) : null;
  // ECO-03 (R47): the flow's own plan — the slot and every refusal come from
  // signingPlanFor, the function signPlayerFlow applies. rc.33 (UX-07): a full
  // squad is refused there ("squadFull") — the sheet warns and points to Squad.
  const planned = target ? signingPlanFor(save, target.view.id, { lengthSeasons: offerLen, offer }) : null;
  const plan = planned && "plan" in planned ? planned.plan : null;
  const planError = planned && "error" in planned ? planned.error : null;
  // rc.33 (ECO-10/11): the talk — the engine's one answer to the offer on the table.
  // rc.35 (front N): priced on the contract length; the signing bonus is its lever.
  const talk = target && pack ? signingTalkFor(save, target.view, pack, offer, offerLen) : null;
  // rc.36 (front S2): the consequences price the offer itself — his answer comes only once it is sent.
  // rc4 F4 (R397): an agreed fee is the fee he signs on.
  const cost = pack ? (agreedHere ? agreedHere.fee : pack.fee) + (talk ? talk.offered.bonus : pack.signingBonus) : 0;
  const balanceAfter = save.finances.balance - cost;
  const blockReason = target && !freeAgentSignable && !agreedHere ? C.market.errors.windowClosed : !planError // rc4 F4: an agreed deal outlives the close
    ? null
    : planError === "squadFull"
      ? C.market.squadFullWarn(CAREER_CONTRACT.squadCap)
      : errorTextFor(C, planError); // rc4 F4
  // RTW-05 (rc.33 review): a short squad refused for money is pointed to the
  // free agent the empty seat always takes (the flow's own rule).
  const seatFallback =
    (planError === "funds" || planError === "loanRunway") && rosterIsShort(save)
      ? emptySeatPriceFor(save, offerLen)
      : null;
  const wageBill = payrollProjection({
    squadSalaries,
    coachSalary,
    remove: [],
    add: [talk?.offered.wagePerSplit ?? 0],
  });
  // rc.32 (M4): the Backer's line on this wage bill, and the runway the deal leaves.
  const backerRisk =
    pack !== null && !blockReason && balanceAfter < backerLineOf(save).floor + (talk?.offered.wagePerSplit ?? pack.salaryPerSplit);
  const runwayLeft = runwayWeeksAfter({
    balance: save.finances.balance,
    weeklyNet: weeklyStatementOf(save).net,
    upfront: cost,
    weeklyChange: -(wageBill.after - wageBill.now),
  });
  const targetBand = target ? potBandOfView(save, target.view) : null;

  const factorLabel = (key: string): string =>
    (C.market.factor as Record<string, string>)[key] ?? key;

  // The label, and its short form for the phone's one-row tab strip.
  const tabs: [Tab, string, string][] = [
    ["free", C.market.freeAgents, C.market.tabsShort.free],
    ["contracted", C.market.contracted, C.market.tabsShort.contracted],
    ["coaches", C.market.coaches, C.market.tabsShort.coaches],
    ["deals", C.market.myDeals, C.market.tabsShort.deals],
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-6 px-3 py-5 sm:px-4">
      <SectionTitle

        title={C.market.title}
        className="rise-in"
        right={
          windowOpen ? (
            <Badge tone="good">
              {closesIn !== null ? C.calendar.windowCloses(closesIn) : C.calendar.windowOpen}
            </Badge>
          ) : (
            <Badge tone="neutral">{C.market.windowClosed}</Badge>
          )
        }
      />

      <MarketErrorNotice className="rise-in" />

      {!windowOpen ? (
        <div className="rise-in text-sm">
          {nextWindowStop ? <p className="text-ink">{C.market.windowClosedHint(formatDaysAway(D, nextWindowStop.daysAway))}</p> : null}
          <p className="mt-0.5 text-[13px] text-faint">{C.market.scoutingOpen}</p>
          {emptySeatOpen ? <p className="mt-2 text-[13px] text-good">{C.market.emptySeatOpen}</p> : null}
        </div>
      ) : null}

      {/* Tabs */}
      {/* Phone: one row of four underlined tabs (`.phone-tabs`); it was a 2 x 2 grid of boxes. */}
      <div data-tour="market-tabs" className="phone-tabs rise-in sm:flex sm:flex-wrap sm:gap-2" style={{ animationDelay: "40ms" }}>
        {tabs.map(([k, label, short]) => (
          <Chip
            key={k}
            active={tab === k}
            onClick={() => setTab(k)}
            className="min-h-10 px-3.5 text-[11px]"
          >
            <span className="max-sm:hidden">{label}</span>
            <span className="sm:hidden">{short}</span>
            {k === "coaches" && save.mail.some(m => !m.read && m.kind === "unlock" && ["coach", "exProCoach"].includes(String(m.params?.name))) ? <span className="h-2 w-2 rounded-full bg-orange" aria-label={C.toolbox.newTag} /> : null}
            {k === "deals" && bids.length + tradesToAnswer.length + feeToAnswer > 0 ? (
              <span className="rounded-sm bg-orange/20 px-1.5 py-px tabular-nums text-[11px] normal-case tracking-normal text-orange-bright">
                {bids.length + tradesToAnswer.length + feeToAnswer /* rc4 F4 */}
              </span>
            ) : null}
          </Chip>
        ))}
      </div>

      {/* ================= player tabs ================= */}
      {tab === "free" || tab === "contracted" ? (
        <>
          {/* Toolbar: search · sort · region */}
          <div data-tour="market-search" className="rise-in space-y-3" style={{ animationDelay: "60ms" }}>
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={C.market.searchPlaceholder}
              aria-label={C.market.searchPlaceholder}
              className="min-h-11 w-full rounded-lg border border-line-strong bg-white/5 px-3 py-2 text-sm text-ink placeholder:text-faint focus-visible:border-blue/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue/40"
            />
            <button
              type="button"
              aria-expanded={filtersOpen}
              aria-controls="market-filters"
              onClick={() => setFiltersOpen(open => !open)}
              className="flex w-full items-center justify-between gap-2 rounded-lg border border-line px-3 text-xs font-semibold text-sub sm:hidden"
            >
              <span>{C.market.filterRegion} · {C.market.sortBy}</span>
              <span aria-hidden>{filtersOpen ? "−" : "+"}</span>
            </button>
            <div id="market-filters" className={cx("flex-wrap items-center gap-x-4 gap-y-2", filtersOpen ? "flex" : "hidden sm:flex")}>
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="kicker mr-1">{C.market.sortBy}</span>
                {(
                  [
                    ["ovr", C.market.sortOvr],
                    ["age", C.market.sortAge],
                    ["price", C.market.sortPrice],
                    ["pot", C.market.sortPot],
                  ] as [SortKey, string][]
                ).map(([k, label]) => (
                  <Chip key={k} active={sort === k} onClick={() => setSort(k)}>
                    {label}
                  </Chip>
                ))}
                <Chip
                  active={sortFlip}
                  onClick={() => setSortFlip((f) => !f)}
                  className="tabular-nums"
                >
                  <span title={sortFlip ? C.market.sortAsc : C.market.sortDesc}>
                    {sortFlip ? "↑" : "↓"}
                  </span>
                </Chip>
                <label className="ml-1 inline-flex min-h-9 cursor-pointer items-center gap-2 text-[11px] font-semibold text-sub" title={C.market.filterSignableCount(signableCount)}>
                  <input type="checkbox" checked={signableOnly} onChange={(event) => setSignableOnly(event.target.checked)} className="h-3.5 w-3.5 cursor-pointer accent-blue" />
                  {C.market.filterAvailable}
                </label>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="kicker mr-1">{C.market.filterRegion}</span>
                <Chip active={regionFilter === "all"} onClick={() => setRegionFilter("all")}>
                  {C.market.allRegions}
                </Chip>
                {REGIONS.map((r) => (
                  <Chip
                    key={r}
                    active={regionFilter === r}
                    onClick={() => setRegionFilter(r)}
                    activeClass={REGION_BADGE[r]}
                  >
                    {r}
                  </Chip>
                ))}
              </div>

            </div>
          </div>

          {visible.length === 0 ? (
            <div className="rise-in px-2 py-10 text-center">
              <p className="text-sm text-sub">{C.market.noResults}</p>
              {(search || regionFilter !== "all" || signableOnly) ? (
                <Button
                  variant="secondary"
                  size="md"
                  className="mt-4 min-h-11"
                  onClick={() => {
                    setSearch("");
                    setRegionFilter("all");
                    setSignableOnly(false);
                  }}
                >
                  {C.market.clearFilters}
                </Button>
              ) : (
                <p className="mt-1 text-[13px] text-faint">{C.market.noResultsEmpty}</p>
              )}
            </div>
          ) : (
            <>
              {/* A grid of player cards, as before: the card carries what decides a signing (overall,
                  potential, who he is) and its footer the cost and what he adds to the team. */}
              <div className="rise-in grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3" style={{ animationDelay: "80ms" }}>
                {visible.slice(0, shown).map((r) => {
                  // v0.3 visible signing gate: over-cap players stay browsable
                  // but read as locked, with the rep that opens the door.
                  const repLocked = !signableFor(save, r.view) || (tab === "contracted" && gateRepOf(save) < CAREER_UNLOCKS.contractedRep);
                  // rc.35 (front C): an org signed him in this window: no offer until the next one.
                  const justSigned = !repLocked && justSignedElsewhere(save, r.view.id);
                  const locked = repLocked || justSigned;
                  return (
                    <PlayerCardTile
                      key={r.view.id}
                      rarityFrame
                      layout="row"
                      className="!px-3.5 !py-4"
                      overlay={locked ? (
                        // rc4 F4 (item 3): under contract the badge sits at the card's foot, at the end of the
                        // club's row, so the fee (the card's lead number) and the club's mark stay readable.
                        <span className={"absolute inset-0 z-10 flex bg-bg/55 text-center transition-colors group-hover:bg-bg/40 " + (r.orgRef ? "items-end justify-end pb-2.5 pl-2 pr-3.5" : "items-center justify-center px-2")}>
                          <span className="inline-flex items-center gap-1.5 rounded-md border border-line-strong bg-raised px-2.5 py-1.5 text-xs font-medium text-ink">
                            <LockIcon className="size-3.5 shrink-0 text-blue-bright" />
                            {justSigned
                              ? C.market.justSignedTag
                              : establishedOf(save)
                                ? C.board.signCapLock(signCapOf(save))
                                : C.market.lockedAtRep(Math.max(repNeededForOverall(signingLevelOf(r.view)), r.orgRef ? CAREER_UNLOCKS.contractedRep : 0))}
                          </span>
                        </span>
                      ) : null}
                      name={r.view.name}
                      overall={r.view.overall}
                      age={r.view.age}
                      band={r.band}
                      phase={phaseLabelOf(phaseOfView(save, r.view))}
                      archetype={r.view.archetype}
                      country={r.view.country}
                      region={r.view.region}
                      onClick={() => {
                        setTarget(r);
                        setOfferOpen(false);
                        setLen(2);
                      }}
                      footer={
                        r.orgRef ? (
                          // rc4 F4 (item 3): under contract, the fee to his club is the lead number, his wage second.
                          <div className="space-y-1 border-t border-line pt-1.5">
                            <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                              <span className="inline-flex items-baseline gap-1.5">
                                <span className="kicker">{C.rc4Offers.card.fee}</span>
                                <span className="display text-[15px] font-semibold tabular-nums text-ink">{formatMoney(r.fee, { compact: true })}</span>
                              </span>
                              <span className="tabular-nums text-sub">{wageLabel(C, r.salary)}</span>
                            </div>
                            <span className="flex min-w-0 items-center gap-1.5 text-faint">
                              <OrgMark save={save} orgRef={r.orgRef} size="xs" />
                              <span className="min-w-0 flex-1 truncate">{nameOfRef(save, r.orgRef)}</span>
                              {feeOfferOf(r.view.id) ? <FeeOfferTag C={C} offer={feeOfferOf(r.view.id)!} /> : null}
                            </span>
                          </div>
                        ) : (
                        <div className="space-y-1 border-t border-line pt-1.5">
                          <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5">
                            <span className="tabular-nums text-ink">{wageLabel(C, r.salary)}</span>
                          </div>
                          <span className="flex min-w-0 items-center gap-1.5 text-faint">
                            {r.orgRef ? <OrgMark save={save} orgRef={r.orgRef} size="xs" /> : null}
                            <span className="truncate">
                              {r.orgRef ? nameOfRef(save, r.orgRef) + " · " + C.market.feeLine(formatMoney(r.fee, { compact: true })) : C.market.freeAgentTag}
                            </span>
                          </span>
                        </div>
                        )
                      }
                    />
                  );
                })}
              </div>
              {visible.length > shown ? (
                <div className="text-center">
                  <Button variant="ghost" onClick={() => setShown((n) => n + PAGE)}>
                    +{Math.min(PAGE, visible.length - shown)}
                  </Button>
                </div>
              ) : null}
            </>
          )}
        </>
      ) : null}

      {/* ================= coaches tab ================= */}
      {tab === "coaches" && gateRepOf(save) < CAREER_UNLOCKS.coachRep ? (
        // v0.3: a coach is earned — the tab stays visible, the door is locked.
        <Panel className="rise-in px-5 py-10 text-center" style={{ animationDelay: "60ms" }}>
          <LockIcon className="mx-auto h-5 w-5 text-faint" />
          <p className="mt-3 text-sm text-ink">{C.market.coachLockedAt(CAREER_UNLOCKS.coachRep)}</p>
          <p className="mt-1 text-[13px] tabular-nums text-faint">
            {C.common.rep} {Math.round(save.reputation)} / {CAREER_UNLOCKS.coachRep}
          </p>
        </Panel>
      ) : null}
      {tab === "coaches" && gateRepOf(save) >= CAREER_UNLOCKS.coachRep ? (
        <div className="rise-in space-y-4" style={{ animationDelay: "60ms" }}>
          {!save.coach ? (
            <p className="text-sm text-sub">
              {/* rc.34 (DEV-03 7-A): no coach = the base; a package lands at the coachless efficiency. */}
              {C.market.coachNoneEffects()}
            </p>
          ) : null}
          {save.coach ? (
            <Panel className="p-4 sm:p-5">
              <div className="card-head"><h3 className="card-title">{C.market.currentCoach}</h3></div>
              <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2"><span className="display truncate text-base font-bold text-ink">{save.coach.name}</span><Badge tone={save.coach.source === "generated" ? "neutral" : "gold"}>{save.coach.source === "real" ? C.market.coachRealTag : save.coach.source === "dataset" ? C.market.coachProTag : C.market.coachGenTag}</Badge></div>
                  <p className="mt-1 text-[11px] text-sub">{C.training.cycle.coach.wage} <span className="ml-1 text-sm font-bold text-ink">{wageLabel(C, save.coach.salaryPerSplit)}</span></p>
                </div>
                <div className="text-right leading-none"><div className="display text-2xl font-bold text-ink">{Math.round(save.coach.overall)}</div><div className="kicker text-faint">{C.common.ovr}</div></div>
                <Button variant="ghost" size="sm" className="col-span-2 justify-self-start text-bad" onClick={() => setConfirmFire(true)}>{C.finances.dropLabel}</Button>
              </div>
              {coachDeal ? (
                <div className={cx("mt-3 space-y-2 rounded-lg border p-3", coachDeal.lastSeason ? "border-orange/50 bg-orange/5" : "border-line bg-black/15")}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                    <p className={cx("text-xs font-semibold", coachDeal.lastSeason ? "text-orange-bright" : "text-ink")}>
                      {coachDeal.endsSeason === null ? C.launch.coachDealOpen : coachDeal.lastSeason ? C.launch.coachDealLast : C.launch.coachDealEnds(seasonLabelFor(coachDeal.endsSeason))}
                    </p>
                    <p className="text-[11px] text-sub">{C.launch.coachRenewAsk} <span className="ml-1 text-sm font-bold text-ink">{wageLabel(C, coachDeal.renewalWagePerSplit)}</span></p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {coachDeal.lengths.map((n) => (
                      <Button key={n} variant={coachDeal.lastSeason ? "primary" : "ghost"} size="sm" onClick={() => renewCoach(n)}>{C.launch.coachRenewFor(n)}</Button>
                    ))}
                  </div>
                </div>
              ) : null}
              <div className="mt-3"><CoachDevelopment coach={save.coach} C={C} /></div>
              <div className="mt-2.5"><CoachAttributeLines save={save} coach={save.coach} C={C} statLabels={t.STAT_LABELS} showImpact={false} compact /></div>
            </Panel>
          ) : null}

          <div className="space-y-3">
            <h2 className="card-title">{C.launch.coachShortlist}</h2>
            <p className="sr-only text-xs leading-relaxed text-sub sm:not-sr-only">{C.launch.coachCompare}</p>
            <select aria-label={C.launch.coachShortlist} value={coachType} onChange={event => setCoachType(event.target.value as typeof coachType)} className="w-full rounded-lg border border-line bg-raised px-3 text-ink sm:hidden">
              {(["all", "generated", "dataset", "real"] as const).map(type => <option key={type} value={type}>{type === "all" ? C.news.filter.all : C.launch.coachTypes[type]} ({coaches.filter(c => type === "all" || c.source === type).length})</option>)}
            </select>
            <div className="hidden flex-wrap gap-2 sm:flex" role="group" aria-label={C.launch.coachShortlist}>{(["all", "generated", "dataset", "real"] as const).map(type => <button key={type} type="button" aria-pressed={coachType === type} onClick={() => setCoachType(type)} className={cx("min-h-11 rounded-lg border px-3 text-xs", coachType === type ? "border-blue bg-blue/15 text-ink" : "border-line text-sub")}>{type === "all" ? C.news.filter.all : C.launch.coachTypes[type]} <span className="tabular-nums text-faint">{coaches.filter(c => type === "all" || c.source === type).length}</span></button>)}</div>
          </div>
          <div className="grid grid-cols-1 items-start gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {coaches.filter(c => coachType === "all" || c.source === coachType).map((c) => (
              // rc.34 (DEV-03 T4): the hire card compares wage, specialty, the package effect and the expected impact.
              <CoachHireCard
                key={c.id}
                save={save}
                coach={c}
                C={C}
                statLabels={t.STAT_LABELS}
                disabled={save.coach?.id === c.id}
                lockedNote={
                  coachHireRefusalFor(gateRepOf(save), c) === "exProGate"
                    ? C.market.exProLockedAt(CAREER_LADDER.exProCoachRep)
                    : null
                }
                onHire={() => hireCoach(c)}
              />
            ))}
          </div>
          {save.coach ? (
            <p className="text-center text-[11px] text-faint">{C.market.replaceWarning}</p>
          ) : null}
        </div>
      ) : null}

      {/* ================= my deals tab ================= */}
      {tab === "deals" ? (
        <div className="rise-in space-y-6" style={{ animationDelay: "60ms" }}>
          {/* rc4 F4 (R397–R403): the user's fee offers, first. */}
          {feeOn ? <FeeOffersList save={save} C={C} onTerms={openTerms} /> : null}
          {/* rc.49: the offers wear the renewals card's header and empty line (one look for both). */}
          <Panel className="p-4 sm:p-5">
            <div className="card-head">
              <h3 className="card-title">{C.launch.offersTitle}</h3>
              {bids.length > 0 ? <span className="text-xs tabular-nums text-faint">{bids.length}</span> : null}
            </div>
            {bids.length === 0 ? (
              <p className="text-[13px] text-faint">{C.market.dealsEmpty}</p>
            ) : (
              <ul>
                {bids.map((o) => {
                  const orgName = o.otherRef ? nameOfRef(save, o.otherRef) : "?";
                  const squadPlayer = save.squad.find((p) => p.id === o.playerId);
                  const orgStars = o.otherRef ? (save.world.orgs[o.otherRef]?.stars ?? 0) : 0;
                  const daysLeft = Math.max(0, o.resolveDay - save.clock.day);
                  return (
                    <DealRow
                      key={o.id}
                      title={o.playerName}
                      tags={
                        <>
                          {o.blockbuster ? <Badge tone="gold">{C.market.blockbuster}</Badge> : null}
                          {o.emergency ? <Badge tone="bad">{C.market.emergencyBadge}</Badge> : null}
                          <MarketValueTag offer={o} />
                          {o.listed ? <Badge tone="blue">{C.market.transferList.offerTag}</Badge> : null}
                        </>
                      }
                      lines={[
                        <span key="from" className="inline-flex flex-wrap items-center gap-x-2">
                          {o.otherRef ? (
                            <button
                              type="button"
                              className="min-h-6 text-blue-bright underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue/50"
                              title={C.orgSheet.viewTeam}
                              onClick={() => setSheetRef(o.otherRef!)}
                            >
                              {C.market.bidFrom(orgName)}
                            </button>
                          ) : (
                            C.market.bidFrom(orgName)
                          )}
                          <TeamStars stars={orgStars} size="xs" />
                        </span>,
                        o.listed && o.ask !== undefined && o.fee < o.ask ? (
                          <span key="counter">{C.market.transferList.counterLine(formatMoney(o.ask))}</span>
                        ) : null,
                        // rc.32 (Miguel, 30/10): the Blockbuster explained in the offer itself.
                        o.blockbuster ? <span key="bb">{blockbusterWhatOf(C, orgName)}</span> : null,
                        // rc.37 F2: so is an emergency-sale offer.
                        o.emergency ? <span key="em">{C.market.emergencyWhat(CAREER_EMERGENCY_SALE.validDays)}</span> : null,
                        squadPlayer ? `${C.common.ovr} ${Math.round(squadPlayer.overall)} · ${wageLabel(C, squadPlayer.salaryPerSplit)}` : null,
                        `${formatDateTiny(D, dateOfDay(o.resolveSeason, o.resolveDay, save))} · ${D.daysShort(daysLeft)}`,
                      ]}
                      figure={{ value: formatMoney(o.fee, { compact: true }), label: C.market.fee }}
                      actions={
                        <>
                          <Button variant="secondary" size="md" className="min-h-11 flex-1 sm:flex-none" onClick={() => setConfirmBid(o)}>
                            {C.market.accept}
                          </Button>
                          <Button variant="ghost" size="md" className="min-h-11 flex-1 sm:flex-none" onClick={() => declineBid(o.id)}>
                            {C.market.decline}
                          </Button>
                        </>
                      }
                    />
                  );
                })}
              </ul>
            )}
          </Panel>
          {/* R135 (ECO-06): the transfer list. */}
          <Panel className="p-4 sm:p-5">
            <div className="card-head">
              <h3 className="card-title">{C.market.transferList.title}</h3>
              <Button
                variant="secondary"
                size="sm"
                disabled={Boolean(listBlock)}
                onClick={() => setListSheet({ playerId: null })}
              >
                {C.market.transferList.listPlayer}
              </Button>
            </div>
            {listBlock ? <p className="mb-3 text-[13px] text-sub">{listErrorText(listBlock)}</p> : null}
            {listed.length === 0 ? (
              // The block already says why nothing can be listed; the how-to is for when it can.
              listBlock ? null : <p className="text-[13px] text-faint">{C.market.transferList.empty}</p>
            ) : (
              <ul>
                {listed.map((l) => {
                  const sp = save.squad.find((p) => p.id === l.playerId);
                  if (!sp) return null;
                  return (
                    <DealRow
                      key={l.playerId}
                      title={sp.name}
                      lines={[
                        `${C.common.ovr} ${Math.round(sp.overall)}`,
                        l.status === "waiting"
                          ? C.market.transferList.waiting(listedDate(l.answerDay))
                          : l.status === "offered"
                            ? C.market.transferList.offered
                            : l.reason === "noBuyer"
                              ? C.market.transferList.noBuyer
                              : C.market.transferList.tooDear,
                      ]}
                      figure={{ value: formatMoney(l.ask, { compact: true }), label: C.market.transferList.askLabel }}
                      actions={
                        <>
                          {l.status !== "offered" ? (
                            <Button variant="secondary" size="md" className="min-h-11" onClick={() => setListSheet({ playerId: l.playerId })}>
                              {C.market.transferList.changePrice}
                            </Button>
                          ) : null}
                          <Button variant="ghost" size="md" className="min-h-11" onClick={() => delistPlayer(l.playerId)}>
                            {C.market.transferList.withdraw}
                          </Button>
                        </>
                      }
                    />
                  );
                })}
              </ul>
            )}
          </Panel>

          {/* R135 (ECO-06): player-for-player trades. */}
          <Panel className="p-4 sm:p-5">
            <div className="card-head"><h3 className="card-title">{C.market.trade.title}</h3></div>
            {trades.length === 0 ? (
              <p className="text-[13px] text-faint">{C.market.trade.empty}</p>
            ) : (
              <ul>
                {trades.map((p) => (
                  <DealRow
                    key={p.id}
                    title={C.market.trade.row(p.giveName, p.takeName, nameOfRef(save, p.orgRef))}
                    lines={[
                      p.status === "waiting"
                        ? C.market.trade.waiting(listedDate(p.answerDay))
                        : p.status === "countered"
                          ? C.market.trade.countered(formatMoney(tradeCashOf(p)))
                          : C.market.trade.agreed,
                      p.cash > 0 ? C.market.trade.cashLine(formatMoney(p.cash)) : null,
                    ]}
                    actions={
                      p.status === "waiting" ? (
                        <Button variant="ghost" size="md" className="min-h-11" onClick={() => withdrawTrade(p.id)}>
                          {C.market.trade.withdraw}
                        </Button>
                      ) : (
                        <>
                          <Button variant="secondary" size="md" className="min-h-11 flex-1 sm:flex-none" onClick={() => setConfirmTrade(p)}>
                            {C.market.accept}
                          </Button>
                          <Button variant="ghost" size="md" className="min-h-11 flex-1 sm:flex-none" onClick={() => declineBid(p.id)}>
                            {C.market.decline}
                          </Button>
                        </>
                      )
                    }
                  />
                ))}
              </ul>
            )}
          </Panel>
          <RenewalsPanel save={save} C={C} />
        </div>
      ) : null}

      {/* ================= player sheet (browse/scout, sign entry) ================= */}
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
                // DEV-04 (rc.33): his phase, "?" until a report reveals it.
                phase: phaseLabelOf(phaseOfView(save, target.view)),
              }
            : null
        }
        onClose={() => setTarget(null)}
        actions={
          target ? (
            <>
              {targetBand && targetBand.level < CAREER_SCOUT.reportMaxLevel ? (
                <Button
                  variant="secondary"
                  size="md"
                  onClick={() => buyScoutReport(target.view.id)}
                  title={C.player.scoutHint}
                >
                  {C.player.scoutCost(formatMoney(scoutReportCostFor(save.clock.seasonIndex), { compact: true }))}
                </Button>
              ) : (
                <Badge tone="blue" className="self-center">
                  {C.player.scoutDone}
                </Badge>
              )}
              {(!windowOpen && !(freeAgentSignable && target.orgRef === null) && !targetOffer) ? <span className="self-center text-[13px] text-sub">{C.market.errors.windowClosed}</span> : targetLocked && !targetOffer ? (
                <span className="self-center" title={C.market.lockedHint}>
                  <Badge tone="neutral">
                    <LockIcon className="mr-1 inline h-3 w-3" />
                    {establishedOf(save)
                      ? C.board.signCapLock(signCapOf(save))
                      : C.market.lockedAtRep(
                          repNeededForOverall(signingLevelOf(target.view)),
                        )}
                  </Badge>
                </span>
              ) : (
                <Button
                  variant="primary"
                  size="md"
                  disabled={!windowOpen && !(freeAgentSignable && target.orgRef === null) && !targetOffer}
                  title={windowOpen || (freeAgentSignable && target.orgRef === null) || targetOffer ? undefined : C.market.windowClosed}
                  onClick={() => setOfferOpen(true)}
                >
                  {/* rc4 F4 (R397): under contract, the first step is an offer to his club. */}
                  {target.orgRef && feeOn
                    ? targetOffer
                      ? targetOffer.status === "agreed"
                        ? C.rc4Offers.offer.talkTerms
                        : C.rc4Offers.offer.viewOffer
                      : C.rc4Offers.offer.title
                    : C.market.signCta}
                </Button>
              )}
            </>
          ) : undefined
        }
      />

      {/* ================= offer modal ================= */}
      <Modal
        open={Boolean(target) && offerOpen}
        onClose={() => setOfferOpen(false)}
        title={target?.view.name ?? ""}
        wide
      >
        {target && pack ? (
          <div className="space-y-4">
            <MarketErrorNotice />

            {/* rc.33 (UX-07): a full squad only warns and points to Squad — the
                signing waits for a free seat (signingPlanFor refuses "squadFull"). */}
            {squadFull ? (
              <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                <p className="min-w-0 flex-1 text-[13px] text-sub">{C.market.squadFullWarn(CAREER_CONTRACT.squadCap)}</p>
                <AppLink href="/career/squad" className={cx(buttonClass("secondary", "md"), "min-h-11")}>
                  {C.market.toSquad}
                </AppLink>
              </div>
            ) : null}

            {/* ECO-03 (R47): the squad slot (never the price); rc.36 (front S2): the length is a lever of the talk below */}
            {plan ? (
              <p className="text-[13px] text-sub">{plan.slot === "reserve" ? C.market.slotReserve : C.market.slotStarter}</p>
            ) : null}

            {/* rc4 F4 (R397–R403): under contract, the fee his org agrees to comes first; his terms after. */}
            {target.orgRef && feeOn ? <FeeOfferPanel save={save} C={C} playerId={target.view.id} ask={target.fee} /> : null}

            {/* Asking terms: rc.36 (front S2) the talk shows his wage, share and bonus; the fee is not negotiable.
                rc9: figures in rows, the label in the faint step. */}
            {!feeStage && ((target.orgRef && !agreedHere) || squadFull) ? (
              <dl className="border-t border-line">
                {squadFull ? <OfferFact label={C.squad.wage} value={C.squad.perWeek(formatMoney(weeklyWage(pack.salaryPerSplit)))} /> : null}
                {/* rc.33 (ECO-10): the prize share he asks (rc.34: "No prize share" under the threshold). */}
                {talk && squadFull ? <OfferFact label={C.player.prizeShare} value={prizeShareLabelOf(C, { prizeSharePct: talk.ask.sharePct })} /> : null}
                {target.orgRef ? (
                  agreedHere ? null : <OfferFact label={C.market.fee} value={formatMoney(pack.fee)} /> // rc4 F4: the panel shows the agreed fee
                ) : (
                  <OfferFact label={C.market.signingBonus} value={formatMoney(pack.signingBonus)} />
                )}
              </dl>
            ) : null}

            {/* rc.33 (ECO-10/11): the contract talk. rc.36 (front S2): the levers shape the offer,
                "Send offer" gets his answer (a refusal raises what he needs this window). */}
            {talk && !squadFull && !feeStage /* rc4 F4 */ ? (
              <SalaryNegotiator
                key={target.view.id}
                talk={talk}
                onChange={setOffer}
                length={{
                  value: offerLen,
                  options: finalSeason ? ([1] as const) : ([1, 2, 3] as const),
                  onChange: setLen,
                  // rc.36 (front S2): his weekly ask at each length — the length moves the price and his floor.
                  sub: (l) => formatMoney(weeklyWage(packFor(target, l).salaryPerSplit), { compact: true }),
                  note: finalSeason ? C.market.finalSeasonDeal : undefined,
                }}
                blocked={blockReason && planError !== "squadFull" ? blockReason : null}
                onSend={() => {
                  signPlayer(target.view.id, { lengthSeasons: offerLen, offer });
                  const error = useCareerStore.getState().lastError;
                  if (!error) {
                    setOfferOpen(false);
                    setTarget(null);
                    return "signed";
                  }
                  if (error !== "negotiationCounter") return "error";
                  // rc.36 (front S2): the talk shows his answer itself — no error lingers into other screens.
                  useCareerStore.getState().clearError();
                  return "refused";
                }}
              />
            ) : null}

            {/* Why this price — the wage effects carry their unit (per split:
                converted to the weekly line they would not add up after its
                rounding); the under-contract fee is a one-off. */}
            {/* Consequences: what the deal does to the books, as three rows. */}
            {!feeStage /* rc4 F4: priced once the fee is agreed */ ? (
            <div>
              <h3 className="card-title mb-2">{C.market.consequences}</h3>
              <dl className="border-t border-line">
                <OfferFact label={C.market.cons.balance} value={formatMoney(balanceAfter)} tone={balanceAfter < 0 ? "bad" : undefined} />
                <OfferFact label={C.market.cons.wages} value={C.market.wageBillTo(formatMoney(wageBill.now), formatMoney(wageBill.after))} />
                {/* rc.32 (M4, provisional): the runway this signing leaves. */}
                <OfferFact
                  label={C.market.cons.runway}
                  value={C.market.runwayValue(runwayLeft)}
                  tone={runwayLeft === null ? "good" : runwayLeft <= CAREER_PAYROLL.runwayWarnWeeks ? "bad" : undefined}
                />
              </dl>
              {backerRisk ? (
                <p className="mt-3 text-[13px] text-bad">
                  {/* rc.33 review (ECO-08): a breach that ends the career is not the Backer's rescue. */}
                  {nextBreachOutcomeOf(save) === "insolvent" ? C.finances.endsCareerWarning : C.finances.backerWarning}
                </p>
              ) : null}
              {blockReason && planError !== "squadFull" ? <p className="mt-3 text-[13px] text-bad">{blockReason}</p> : null}
              {seatFallback && seatFallback.playerId !== target?.view.id ? (
                <p className="mt-3 text-[13px] text-good">
                  {C.market.emptySeatCheapest(seatFallback.name, formatMoney(weeklyWage(seatFallback.wagePerSplit)))}
                </p>
              ) : null}
            </div>
            ) : null}

            {/* R135 (ECO-06): a contracted player can also be bought with a player of yours. */}
            {target.orgRef ? (
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                <p className="min-w-0 flex-1 text-[13px] text-sub">{C.market.trade.proposeHint}</p>
                <Button variant="secondary" size="md" className="min-h-11" onClick={() => setTradeOpen(true)}>
                  {C.market.trade.proposeCta}
                </Button>
              </div>
            ) : null}

            {/* Why this price: a reference, out of the way. The wage effects carry their unit
                (per split: converted to the weekly line they would not add up after its
                rounding); the under-contract fee is a one-off. */}
            <details className="group border-t border-line pt-3">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 text-sm text-sub hover:text-ink [&::-webkit-details-marker]:hidden">
                <span>{C.market.whyPrice}</span>
                <span className="text-xs text-faint group-open:hidden">{C.training.effectsOpen}</span>
                <span className="hidden text-xs text-faint group-open:inline">{C.training.effectsClose}</span>
              </summary>
              <p className="mb-1 mt-1 text-xs text-faint">{C.market.whyPriceWages}</p>
              <ul>
                {pack.factors
                  .filter((f) => f.key !== "contract")
                  .map((f) => (
                    <li key={f.key} className="flex items-baseline justify-between gap-3 border-b border-line py-2 text-[13px]">
                      <span className="text-sub">{factorLabel(f.key)}</span>
                      <span className={cx("tabular-nums", f.key === "overall" ? "text-ink" : f.delta >= 0 ? "text-bad" : "text-good")}>
                        {C.market.perSplit(f.key === "overall" ? formatMoney(f.delta, { compact: true }) : formatMoneyDelta(f.delta, { compact: true }))}
                      </span>
                    </li>
                  ))}
                {pack.factors
                  .filter((f) => f.key === "contract")
                  .map((f) => (
                    <li key={f.key} className="flex items-baseline justify-between gap-3 py-2 text-[13px]">
                      <span className="text-sub">{factorLabel(f.key)}</span>
                      <span className="tabular-nums text-bad">{C.market.oneOff(formatMoney(f.delta, { compact: true }))}</span>
                    </li>
                  ))}
              </ul>
            </details>
          </div>
        ) : null}
      </Modal>

      {/* ================= accept-bid confirm ================= */}
      <Modal
        open={Boolean(confirmBid)}
        title={C.market.incomingBid}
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
              {C.common.confirm}
            </Button>
          </>
        }
      >
        {confirmBid ? (
          <div>
            <p className="display text-[15px] font-semibold text-ink">{confirmBid.playerName}</p>
            <p className="text-[13px] text-faint">
              {C.market.bidFrom(confirmBid.otherRef ? nameOfRef(save, confirmBid.otherRef) : "?")} · {formatMoney(confirmBid.fee)}
            </p>
            {/* ECO-02 (R46) / ECO-03 (R47): what the sale books — the Backer's share included. */}
            <SaleConsequences save={save} offer={confirmBid} />
          </div>
        ) : null}
      </Modal>

      {/* ================= R135: listing sheet, trade sheet, trade confirm ================= */}
      {listSheet ? (
        <ListPlayerSheet
          key={listSheet.playerId ?? "pick"}
          save={save}
          open
          playerId={listSheet.playerId}
          onClose={() => setListSheet(null)}
        />
      ) : null}
      <TradeSheet
        save={save}
        open={tradeOpen && Boolean(target?.orgRef)}
        target={target && target.orgRef ? { id: target.view.id, name: target.view.name, overall: target.view.overall, orgRef: target.orgRef } : null}
        onClose={() => setTradeOpen(false)}
        onSent={() => {
          setTradeOpen(false);
          setOfferOpen(false);
          setTarget(null);
          setTab("deals");
        }}
      />
      {(() => {
        const p = confirmTrade;
        const res = p ? tradeAcceptPlanFor(save, p.id) : null;
        const tplan = res && "plan" in res ? res.plan : null;
        const terr = res && "error" in res ? res.error : null;
        const tcash = p ? tradeCashOf(p) : 0;
        return (
          <Modal
            open={Boolean(p)}
            title={C.market.trade.confirmTitle}
            onClose={() => setConfirmTrade(null)}
            actions={
              <>
                <Button variant="ghost" onClick={() => setConfirmTrade(null)}>
                  {C.common.cancel}
                </Button>
                {tplan && p ? (
                  <Button
                    variant="primary"
                    onClick={() => {
                      acceptBid(p.id);
                      setConfirmTrade(null);
                    }}
                  >
                    {C.common.confirm}
                  </Button>
                ) : null}
              </>
            }
          >
            {p ? (
              <div>
                <p className="text-[13px] text-faint">{nameOfRef(save, p.orgRef)}</p>
                <dl className="mt-2 border-t border-line">
                  <OfferFact label={C.market.trade.leaves} value={p.giveName} />
                  <OfferFact label={C.market.trade.arrives} value={p.takeName} />
                  <OfferFact label={C.market.trade.cash} value={tcash > 0 ? formatMoney(tcash) : C.market.trade.noCash} />
                  {tplan ? (
                    <OfferFact
                      label={C.squad.wage}
                      value={C.market.trade.wageLine(wageLabel(C, tplan.signing.talk.offered.wagePerSplit), prizeShareLabelOf(C, { prizeSharePct: tplan.signing.talk.offered.sharePct }))}
                    />
                  ) : null}
                  <OfferFact label={C.market.trade.length} value={C.market.trade.lengthLine(p.lengthSeasons)} />
                </dl>
                {terr ? (
                  <p role="alert" className="mt-3 text-[13px] font-semibold text-bad">{listErrorText(terr)}</p>
                ) : null}
                <p className="mt-3 text-[13px] text-faint">{C.market.trade.irreversible}</p>
              </div>
            ) : null}
          </Modal>
        );
      })()}

      {/* ================= fire-coach confirm ================= */}
      <Modal
        open={confirmFire && Boolean(save.coach)}
        title={C.market.currentCoach}
        onClose={() => setConfirmFire(false)}
        actions={
          <>
            <Button variant="ghost" onClick={() => setConfirmFire(false)}>
              {C.common.cancel}
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                fireCoach();
                setConfirmFire(false);
              }}
            >
              {C.common.confirm}
            </Button>
          </>
        }
      >
        {save.coach ? (
          <div className="space-y-2">
            <p className="text-ink">{save.coach.name}</p>
            <p className="font-semibold text-bad">
              {C.squad.releaseFee(formatMoney(save.coach.salaryPerSplit))}
            </p>
            <p>
              {C.market.balanceAfter(
                formatMoney(save.finances.balance - save.coach.salaryPerSplit),
              )}
            </p>
            <p className="text-xs text-faint">{C.market.replaceWarning}</p>
          </div>
        ) : null}
      </Modal>

      {/* v0.3 — the bidder's roster, one tap away */}
      <OrgSheet save={save} orgRef={sheetRef} onClose={() => setSheetRef(null)} />
    </div>
  );
}
