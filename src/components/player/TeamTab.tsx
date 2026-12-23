"use client";

/** Player Career: where he plays and what he has done. The team, the offers, the record, titles, history, cards, legacy. */

import { useState } from "react";
import type { PlayerCopy } from "@/content/playerCopy";
import { seasonLabel } from "@/engine/player/calendar";
import { legacyOf, legacyTier } from "@/engine/player/legacy";
import { canLeave } from "@/engine/player/offers";
import { meanRating } from "@/engine/player/season";
import { matesOf, myStyle, myTeamStrength, teamFacility } from "@/engine/player/team";
import type { PlayerSave, ScenePlayer } from "@/engine/player/types";
import { Badge, CountryChip } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { TrophyIcon } from "@/components/ui/icons";
import { formatMoney } from "@/lib/format";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { AsksPanel } from "./Asks";
import { OfferList } from "./Offers";
import { Radar } from "./Radar";
import { Fig, Meter, PlayerCard, TeamMark, eventName, num, placeText } from "./shared";

function ceilingOf(p: ScenePlayer): 0 | 1 | 2 {
  const gap = p.p - p.o;
  return gap >= 10 ? 2 : gap >= 4 ? 1 : 0;
}

function TeamBlock({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const [asking, setAsking] = useState(false);
  const t = s.team;
  if (!t) {
    return (
      <section className="panel-strong p-5">
        <div className="display text-2xl font-bold text-ink">{C.TEAM.none}</div>
        <p className="mt-1 text-sm text-sub">{C.TEAM.noneNote}</p>
      </section>
    );
  }
  const fac = teamFacility(s);
  return (
    <section className="panel p-4 sm:p-5">
      <div className="flex items-start gap-4">
        <TeamMark id={t.org} name={t.name} size="lg" />
        <div className="min-w-0 flex-1">
          <div className="display truncate text-2xl font-bold leading-tight text-ink">{t.name}</div>
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            <Badge>{C.TEAM[t.kind]}</Badge>
            <Badge tone={t.role === "starter" ? "good" : "orange"}>{C.TEAM[t.role]}</Badge>
          </div>
        </div>
        <Fig size="lg" label={C.UI.strength} value={Math.round(myTeamStrength(s))} className="text-right" />
      </div>
      <div className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
        <Meter label={C.UI.chemistry} value={t.chem} />
        <Meter label={C.UI.trust} value={t.trust} tone={t.trust < 30 ? "orange" : "good"} />
      </div>
      <p className="mt-2 text-xs text-faint">{C.TEAM.seatNote}</p>
      <ul className="mt-4 divide-y divide-line border-y border-line">
        {matesOf(s).map((p) => (
          <li key={p.id} className="flex items-center gap-3 py-2.5">
            {p.c ? <CountryChip code={p.c} /> : null}
            <span className="min-w-0 flex-1">
              <span className="display block truncate text-[15px] font-semibold text-ink">{p.n}</span>
              <span className="block text-xs text-faint">
                {C.ARCH[p.k].n}, {C.TEAM.ceiling[ceilingOf(p)].toLowerCase()}
              </span>
            </span>
            <span className="display text-xl font-bold tabular-nums text-ink">{Math.round(p.o)}</span>
          </li>
        ))}
      </ul>
      <dl className="mt-4 grid gap-y-1.5 text-sm">
        <div className="flex justify-between gap-3">
          <dt className="text-sub">{C.TEAM.style}</dt>
          <dd className="text-ink">{C.STYLE[myStyle(s)].n}</dd>
        </div>
        <div className="flex justify-between gap-3">
          <dt className="text-sub">{t.wage > 0 ? C.TEAM.wage(t.wage) : C.TEAM.noContract}</dt>
          <dd className="text-right text-ink">{t.endSeason === null ? "" : C.TEAM.until(seasonLabel(t.endSeason))}</dd>
        </div>
        {fac > 0 ? (
          <div className="flex justify-between gap-3">
            <dt className="text-sub">{C.TEAM.org}</dt>
            <dd className="text-good">{C.TEAM.facility(Math.round(fac * 100))}</dd>
          </div>
        ) : null}
      </dl>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        {canLeave(s) ? (
          <Button variant="ghost" disabled={s.phase !== "week"} onClick={() => setAsking(true)}>
            {C.TEAM.leave}
          </Button>
        ) : (
          <>
            <Button aria-pressed={s.wantsOut} onClick={() => playerActions.askOut(!s.wantsOut)}>
              {s.wantsOut ? C.TEAM.askOutOn : C.TEAM.askOut}
            </Button>
            <span className="text-xs text-faint">{C.TEAM.askOutNote}</span>
          </>
        )}
      </div>
      <Modal
        open={asking}
        title={C.TEAM.leave}
        onClose={() => setAsking(false)}
        actions={
          <>
            <Button variant="ghost" onClick={() => setAsking(false)}>
              {C.UI.cancel}
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                setAsking(false);
                playerActions.quitTeam();
              }}
            >
              {C.TEAM.leave}
            </Button>
          </>
        }
      >
        <p className="text-sm text-sub">{C.TEAM.leaveAsk}</p>
      </Modal>
    </section>
  );
}

export function LegacyBlock({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const points = legacyOf(s);
  const t = legacyTier(points);
  return (
    <section className="panel p-4 sm:p-5">
      <h2 className="card-title">{C.TEAM.legacy}</h2>
      <div className="mt-3 flex items-end justify-between gap-4">
        <div>
          <div className="display text-3xl font-bold leading-none text-ink">{C.TEAM.tiers[t.tier]}</div>
          <div className="mt-1 text-xs text-faint">{t.next === null ? "" : C.TEAM.toTier(t.next - points, C.TEAM.tiers[t.tier + 1])}</div>
        </div>
        <Fig label={C.TEAM.legacy} value={num(C, points)} className="text-right" />
      </div>
      <ProgressBar value={t.next === null ? 1 : (points - t.from) / (t.next - t.from)} tone="gold" className="mt-3" label={C.TEAM.legacy} />
    </section>
  );
}

export function RecordBlock({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const c = s.career;
  const S = C.TEAM.stats;
  return (
    <section className="panel p-4 sm:p-5">
      <h2 className="card-title">{C.TEAM.record}</h2>
      <div className="mt-3 grid grid-cols-3 gap-x-4 gap-y-5">
        <Fig label={S.games} value={num(C, c.games)} />
        <Fig label={S.winRate} value={c.games ? `${Math.round((c.gamesWon / c.games) * 100)}%` : "0%"} />
        <Fig label={S.rating} value={c.games ? num(C, meanRating(c), 2) : "0"} />
        <Fig label={S.goals} value={num(C, c.goals)} />
        <Fig label={S.assists} value={num(C, c.assists)} />
        <Fig label={S.saves} value={num(C, c.saves)} />
        <Fig label={S.demos} value={num(C, c.demos)} />
        <Fig label={S.mvps} value={num(C, c.mvps)} />
        <Fig label={S.earned} value={formatMoney(c.earned, { compact: true })} />
      </div>
    </section>
  );
}

export function TitlesBlock({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const big = s.titles.filter((t) => t.kind === "worlds" || t.kind === "major" || t.kind === "regional");
  const small = s.titles.length - big.length;
  return (
    <section className="panel p-4 sm:p-5">
      <h2 className="card-title">{C.TEAM.titles}</h2>
      {s.titles.length ? (
        <ul className="mt-1.5 divide-y divide-line">
          {(big.length ? big : s.titles).slice(0, 12).map((t, i) => (
            <li key={i} className="flex items-center gap-3 py-2 text-sm">
              <TrophyIcon className={cx("h-4 w-4 shrink-0", t.kind === "worlds" ? "text-amber-300" : t.kind === "major" ? "text-orange-bright" : "text-sub")} />
              <span className="min-w-0 flex-1 truncate text-ink">{eventName(C, t.kind, t.split)}</span>
              {t.mvp ? <Badge tone="gold">MVP</Badge> : null}
              <span className="text-xs text-faint">{seasonLabel(t.s)}</span>
            </li>
          ))}
          {big.length && small ? <li className="py-2 text-xs text-sub">{`+${C.REVIEW.titles(small)}`}</li> : null}
        </ul>
      ) : (
        <p className="mt-2 text-sm text-sub">{C.TEAM.noTitles}</p>
      )}
    </section>
  );
}

export function HistoryBlock({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const H = C.TEAM.cols;
  return (
    <section className="panel p-4 sm:p-5">
      <h2 className="card-title">{C.TEAM.history}</h2>
      {s.history.length ? (
        <table className="mt-2 w-full text-sm">
          <thead>
            <tr className="text-left text-[11px] text-faint">
              <th className="py-1 font-medium">{H.season}</th>
              <th className="font-medium">{H.team}</th>
              <th className="text-right font-medium">{H.ovr}</th>
              <th className="hidden text-right font-medium sm:table-cell">{H.rating}</th>
              <th className="pl-3 font-medium">{H.best}</th>
            </tr>
          </thead>
          <tbody>
            {s.history.map((h) => (
              <tr key={h.s} className="border-t border-line align-top">
                <td className="whitespace-nowrap py-2 pr-2 text-sub">{seasonLabel(h.s).replace("RLCS ", "")}</td>
                <td className="max-w-28 truncate py-2 text-ink">{h.team || C.UI.noTeam}</td>
                <td className="display py-2 text-right font-bold tabular-nums text-ink">{Math.floor(h.ovr)}</td>
                <td className="hidden py-2 text-right tabular-nums text-sub sm:table-cell">{h.rating ? num(C, h.rating, 1) : ""}</td>
                <td className="py-2 pl-3 text-xs leading-5 text-sub">{h.best ? `${C.EVENT[h.best.kind]}, ${placeText(C, h.best.kind, h.best.place).toLowerCase()}` : ""}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="mt-2 text-sm text-sub">{C.TEAM.noHistory}</p>
      )}
    </section>
  );
}

export function CardsBlock({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  return (
    <section>
      <h2 className="title-slab text-xl md:text-2xl">{C.TEAM.cards}</h2>
      {s.cards.length ? (
        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {[...s.cards].reverse().map((c, i) => (
            <PlayerCard key={i} slim C={C} me={s.me} attrs={c.attrs} ovr={c.ovr} team={c.team} org={c.org} kicker={C.CARD[c.k]} foot={`${seasonLabel(c.s)}, ${C.UI.age(c.age)}`} />
          ))}
        </div>
      ) : (
        <p className="mt-3 text-sm text-sub">{C.TEAM.noCards}</p>
      )}
    </section>
  );
}

export function TeamTab({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  return (
    <div className="space-y-8">
      <OfferList C={C} s={s} />
      <div>
        <h1 className="title-slab text-xl md:text-2xl">{C.TEAM.title}</h1>
        <div className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-2">
          <TeamBlock C={C} s={s} />
          <div className="space-y-4">
            <AsksPanel C={C} s={s} />
            <LegacyBlock C={C} s={s} />
          </div>
        </div>
      </div>
      <Radar C={C} s={s} />
      <div>
        <div className="grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-2">
          <RecordBlock C={C} s={s} />
          <TitlesBlock C={C} s={s} />
          <HistoryBlock C={C} s={s} />
        </div>
      </div>
      <CardsBlock C={C} s={s} />
    </div>
  );
}
