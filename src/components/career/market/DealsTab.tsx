"use client";

/**
 * Everything on the table: the bids for the squad and the trades to answer
 * first, then the offers out and the transfer list. A section shows only when
 * it holds something; the list's button is always here.
 */

import { CAREER_EMERGENCY_SALE, CAREER_TRANSFER } from "@/config/balance";
import type { CareerCopy } from "@/content/careerCopy";
import type { CareerSave, TradeProposal, TransferOffer } from "@/engine/career/types";
import { formatMoney } from "@/lib/format";
import { feeOffersOf, listingPlanFor, nameOfRef, tradeCashOf, tradeProposalsOf, transferListOf } from "@/store/careerFlow";
import { useCareerStore } from "@/store/careerStore";
import { dateOfDay } from "@/components/career/careerUi";
import { formatDateTiny } from "@/components/career/dateText";
import { blockbusterWhatOf } from "@/components/career/hub/NowCards";
import { ClubLink } from "@/components/career/market/ClubLink";
import { FeeOffersList } from "@/components/career/market/FeeOffersList";
import { DealRow } from "@/components/career/market/MarketRows";
import { MarketValueTag } from "@/components/career/MarketValueTag";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";

/** The bids for the squad still waiting for an answer. */
export function openBidsOf(save: CareerSave): TransferOffer[] {
  return save.pendingOffers.filter((o) => o.status === "pending" && o.direction === "out");
}

/** The deals waiting for the manager: the tab's count. */
export function dealsToAnswerOf(save: CareerSave): number {
  return openBidsOf(save).length + tradeProposalsOf(save).filter((p) => p.status !== "waiting").length + feeOffersOf(save).filter((o) => o.status !== "waiting").length;
}

const LIST_BLOCKS = ["windowClosed", "listFirstWindow", "listWindowClosing", "listDisabled"];

export function DealsTab({
  save,
  C,
  onAcceptBid,
  onAcceptTrade,
  onList,
  onTerms,
  onClub,
}: {
  save: CareerSave;
  C: CareerCopy;
  onAcceptBid: (o: TransferOffer) => void;
  onAcceptTrade: (p: TradeProposal) => void;
  /** The listing sheet: a player to re-price, or null to pick one. */
  onList: (playerId: string | null) => void;
  onTerms: (playerId: string) => void;
  onClub: (orgRef: string) => void;
}) {
  const declineBid = useCareerStore((s) => s.declineBid);
  const delistPlayer = useCareerStore((s) => s.delistPlayer);
  const withdrawTrade = useCareerStore((s) => s.withdrawTrade);
  const M = C.market;
  const L = M.transferList;
  const bids = openBidsOf(save);
  const trades = tradeProposalsOf(save);
  const listed = transferListOf(save);
  const offers = CAREER_TRANSFER.feeOffer.enabled ? feeOffersOf(save) : [];
  const nothing = bids.length + trades.length + listed.length + offers.length === 0;
  const block = save.squad.map((p) => listingPlanFor(save, p.id)?.error ?? null).find((e) => e !== null && LIST_BLOCKS.includes(e)) ?? null;
  const blockText = block ? ((M.errors as Record<string, string>)[block] ?? M.errors.unknown) : null;
  const date = (day: number, season = save.clock.seasonIndex) => formatDateTiny(C.dates, dateOfDay(season, day, save));
  const overallOf = (id: string) => save.squad.find((p) => p.id === id)?.overall;

  return (
    <div className="space-y-4">
      {bids.length > 0 ? (
        <section className="panel p-4 sm:p-5">
          <h2 className="card-title mb-4">{C.launch.offersTitle}</h2>
          <ul className="grid gap-2">
            {bids.map((o) => (
              <DealRow
                key={o.id}
                overall={overallOf(o.playerId)}
                on={{ save, orgRef: "user" }}
                title={o.playerName}
                tags={
                  <>
                    <MarketValueTag offer={o} />
                    {o.blockbuster ? <Hint label={M.blockbuster}>{blockbusterWhatOf(C, o.otherRef ? nameOfRef(save, o.otherRef) : "?")}</Hint> : null}
                    {o.emergency ? <Hint label={M.emergencyBadge}>{M.emergencyWhat(CAREER_EMERGENCY_SALE.validDays)}</Hint> : null}
                    {o.listed ? <Badge tone="blue">{L.offerTag}</Badge> : null}
                  </>
                }
                club={o.otherRef ? <ClubLink save={save} orgRef={o.otherRef} label={C.orgSheet.viewTeam} onOpen={onClub} /> : null}
                lines={[
                  o.listed && o.ask !== undefined && o.fee < o.ask ? L.counterLine(formatMoney(o.ask)) : null,
                  M.offerUntil(date(o.resolveDay, o.resolveSeason)),
                ]}
                figure={{ value: formatMoney(o.fee, { compact: true }), label: C.rc4Offers.card.fee }}
                actions={
                  <>
                    <Button variant="ghost" className="min-h-11" onClick={() => declineBid(o.id)}>
                      {M.decline}
                    </Button>
                    <Button className="min-h-11" onClick={() => onAcceptBid(o)}>
                      {M.accept}
                    </Button>
                  </>
                }
              />
            ))}
          </ul>
        </section>
      ) : null}

      {offers.length > 0 ? <FeeOffersList save={save} C={C} onTerms={onTerms} onClub={onClub} /> : null}

      {trades.length > 0 ? (
        <section className="panel p-4 sm:p-5">
          <h2 className="card-title mb-4">{M.trade.title}</h2>
          <ul className="grid gap-2">
            {trades.map((p) => (
              <DealRow
                key={p.id}
                on={{ save, orgRef: p.orgRef }}
                title={M.trade.row(p.giveName, p.takeName, nameOfRef(save, p.orgRef))}
                lines={[
                  p.status === "waiting" ? M.trade.waiting(date(p.answerDay)) : p.status === "countered" ? M.trade.countered(formatMoney(tradeCashOf(p))) : M.trade.agreed,
                  p.cash > 0 && p.status !== "countered" ? M.trade.cashLine(formatMoney(p.cash)) : null,
                ]}
                actions={
                  p.status === "waiting" ? (
                    <Button variant="ghost" className="min-h-11" onClick={() => withdrawTrade(p.id)}>
                      {M.trade.withdraw}
                    </Button>
                  ) : (
                    <>
                      <Button variant="ghost" className="min-h-11" onClick={() => declineBid(p.id)}>
                        {M.decline}
                      </Button>
                      <Button className="min-h-11" onClick={() => onAcceptTrade(p)}>
                        {M.accept}
                      </Button>
                    </>
                  )
                }
              />
            ))}
          </ul>
        </section>
      ) : null}

      <section className="panel p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <div className="min-w-0">
            <h2 className="card-title">{nothing ? M.nothingOpen : L.title}</h2>
            {blockText ? <p className="mt-1.5 text-sm text-sub">{blockText}</p> : null}
          </div>
          <Button className="min-h-11" disabled={Boolean(block)} onClick={() => onList(null)}>
            {L.listPlayer}
          </Button>
        </div>
        {listed.length > 0 ? (
          <ul className="mt-4 grid gap-2">
            {listed.map((l) => {
              const sp = save.squad.find((p) => p.id === l.playerId);
              if (!sp) return null;
              return (
                <DealRow
                  key={l.playerId}
                  overall={sp.overall}
                  on={{ save, orgRef: "user" }}
                  title={sp.name}
                  lines={[l.status === "waiting" ? L.waiting(date(l.answerDay)) : l.status === "offered" ? L.offered : l.reason === "noBuyer" ? L.noBuyer : L.tooDear]}
                  figure={{ value: formatMoney(l.ask, { compact: true }), label: L.askLabel }}
                  actions={
                    <>
                      <Button variant="ghost" className="min-h-11" onClick={() => delistPlayer(l.playerId)}>
                        {L.withdraw}
                      </Button>
                      {l.status !== "offered" ? (
                        <Button className="min-h-11" onClick={() => onList(l.playerId)}>
                          {L.changePrice}
                        </Button>
                      ) : null}
                    </>
                  }
                />
              );
            })}
          </ul>
        ) : null}
      </section>
    </div>
  );
}
