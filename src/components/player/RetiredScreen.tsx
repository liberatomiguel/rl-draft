"use client";

/** Player Career: the last chapter. The club's offer to stay as manager, then the whole career on one page. */

import { FEATURES } from "@/config/balance";
import { chairOffer } from "@/engine/player/chair";
import { PhoneTabs, usePhoneView } from "@/components/ui/PhoneTabs";
import { useState } from "react";
import dynamic from "next/dynamic";
import type { PlayerCopy } from "@/content/playerCopy";
import { seasonLabel } from "@/engine/player/calendar";
import { legacyOf, legacyTier } from "@/engine/player/legacy";
import type { AwardId, EventKind, PlayerSave } from "@/engine/player/types";
import { Button } from "@/components/ui/Button";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { LegacyBoard, NumbersBoard, RecordsBoard, TitlesBoard } from "./Record";
import { ClubsBoard, ResultsBoard, SeasonsBoard } from "./retired/Seasons";
import { PlayerCard, TeamMark, eventName } from "./shared";

const ChairDesk = dynamic(() => import("@/components/career/takeover/ChairDesk").then((m) => m.ChairDesk), {
  ssr: false,
  loading: () => <div aria-hidden className="h-64 rounded-2xl bg-white/[0.04]" />,
});

const FIRST_CARDS = 4;
const PHONE_CARDS = 2;
const WEIGHT: Partial<Record<EventKind, number>> = { worlds: 100, major: 30, regional: 8, invite: 8 };

/** The season that weighed the most: the titles first, then his level. */
function bestSeason(s: PlayerSave) {
  const worth = (n: number) => s.titles.filter((t) => t.s === n).reduce((a, t) => a + (WEIGHT[t.kind] ?? 2), 0);
  return [...s.history].sort((a, b) => worth(b.s) - worth(a.s) || b.ovr - a.ovr)[0];
}

function BestSeason({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const h = bestSeason(s);
  if (!h) return null;
  const won = new Map<string, number>();
  const order: EventKind[] = ["worlds", "major", "invite", "regional", "finals", "rising", "contender", "open", "community", "local"];
  for (const k of order) for (const t of s.titles) if (t.s === h.s && t.kind === k) won.set(eventName(C, k), (won.get(eventName(C, k)) ?? 0) + 1);
  return (
    <section className="panel p-4 sm:p-5">
      <h2 className="card-title">{C.CHAIR.bestRun}</h2>
      <div className="mt-3 flex items-center gap-3">
        {h.team ? <TeamMark id={h.org} name={h.team} size="lg" /> : null}
        <span className="min-w-0">
          <span className="display block text-2xl font-bold leading-none text-ink">{seasonLabel(h.s)}</span>
          <span className="mt-1.5 block truncate text-[15px] text-sub">{h.team || C.UI.noTeam}</span>
        </span>
      </div>
      <p className="mt-3 text-[15px] leading-snug text-ink">{[...won].map(([t, n]) => (n > 1 ? `${t} ${C.CHAIR.times(n)}` : t)).join(", ")}</p>
    </section>
  );
}

function AwardsBoard({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const n = new Map<AwardId, number>();
  for (const a of s.history.flatMap((h) => h.awards)) n.set(a, (n.get(a) ?? 0) + 1);
  if (!n.size) return null;
  return (
    <section className="panel p-4 sm:p-5">
      <h2 className="card-title">{C.CHAIR.awards}</h2>
      <ul className="mt-2 divide-y divide-line">
        {[...n].map(([a, k]) => (
          <li key={a} className="flex items-baseline justify-between gap-3 py-2 text-[15px]">
            <span className="text-ink">{C.AWARD[a]}</span>
            <span className="display text-xl font-bold tabular-nums text-ink">{k}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Cards({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const [all, setAll] = useState(false);
  if (!s.cards.length) return null;
  const shown = all ? s.cards : [...s.cards].reverse().slice(0, FIRST_CARDS);
  return (
    <section>
      <h2 className="section-title">{C.PLAYER.cards}</h2>
      <ul className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {shown.map((c, i) => (
          <li key={`${c.k}-${c.s}`} className={!all && i >= PHONE_CARDS ? "max-sm:hidden" : undefined}>
            <PlayerCard C={C} me={s.me} attrs={c.attrs} ovr={c.ovr} team={c.team} org={c.org} kicker={C.CARD[c.k]} foot={`${seasonLabel(c.s)}, ${C.UI.age(c.age)}`} />
          </li>
        ))}
      </ul>
      {!all && s.cards.length > PHONE_CARDS ? (
        <Button className={cx("mt-4 max-sm:w-full", s.cards.length <= FIRST_CARDS && "sm:hidden")} onClick={() => setAll(true)}>
          {C.CHAIR.allCards(s.cards.length)}
        </Button>
      ) : null}
    </section>
  );
}

export function RetiredScreen({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const H = C.CHAIR;
  const [copied, setCopied] = useState(false);
  const end = s.retired!;
  // The offer to stay as manager is a view of its own while it is open, or once he took it.
  const desk = FEATURES.careerMode && s.chair?.k !== "closed" && chairOffer(s) !== null;
  const parts = desk ? (["chair", "legacy", "years", "numbers", "cards"] as const) : (["legacy", "years", "numbers", "cards"] as const);
  const phone = usePhoneView(parts);
  const best = [...s.cards].sort((a, b) => b.ovr - a.ovr)[0];
  const won = (k: EventKind) => s.titles.filter((t) => t.kind === k).length;
  const legacy = Math.round(legacyOf(s));
  const share = async () => {
    try {
      await navigator.clipboard.writeText(H.copyText({ name: s.me.name, ovr: Math.floor(s.me.peakOvr), worlds: won("worlds"), majors: won("major"), regionals: won("regional"), legacy, tier: C.PLAYER.tiers[legacyTier(legacy).tier] }));
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };
  return (
    <div className="mx-auto max-w-6xl space-y-4 px-3 py-4 sm:px-4 sm:py-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="page-title">
            <span className="title-slab">{s.me.name}</span>
          </h1>
          <p className="mt-2 text-[17px] text-sub">{H.years(seasonLabel(s.history[s.history.length - 1]?.s ?? 0), seasonLabel(end.s), end.age)}</p>
        </div>
        <div className="flex gap-2 max-sm:w-full">
          <Button variant="ghost" className="max-sm:hidden" onClick={() => void share()}>
            {copied ? H.copied : H.copy}
          </Button>
          <Button variant={s.chair?.k === "closed" ? "primary" : "secondary"} className="max-sm:w-full" onClick={() => playerActions.select(null)}>
            {H.another}
          </Button>
        </div>
      </div>
      <PhoneTabs label={s.me.name} value={phone.view} onChange={phone.setView} items={parts.map((x) => ({ value: x, label: C.PHONE[x] }))} />
      <div className={cx("empty:hidden", parts[0] === "chair" ? phone.only("chair") : phone.only("legacy"))}><ChairDesk C={C} s={s} /></div>
      <div className={cx("grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-[19rem_minmax(0,1fr)]", phone.only("legacy", "years"))}>
        <div className={cx("grid min-w-0 content-start gap-4 md:max-lg:grid-cols-2", phone.only("legacy"))}>
          <PlayerCard C={C} me={s.me} attrs={best?.attrs} ovr={s.me.peakOvr} team={best?.team} org={best?.org} kicker={H.peak} />
          <LegacyBoard C={C} s={s} />
        </div>
        <div className={cx("grid min-w-0", phone.only("years"))}><SeasonsBoard C={C} s={s} /></div>
      </div>
      <div className={cx("grid grid-cols-[minmax(0,1fr)] gap-4 md:grid-cols-2 lg:grid-cols-3", phone.only("numbers", "legacy"))}>
        <div className={cx("min-w-0 space-y-4", phone.only("numbers"))}>
          <BestSeason C={C} s={s} />
          <ClubsBoard C={C} s={s} />
        </div>
        <div className={cx("min-w-0 space-y-4", phone.only("legacy"))}>
          <TitlesBoard C={C} s={s} />
          <AwardsBoard C={C} s={s} />
        </div>
        <div className={cx("min-w-0 space-y-4", phone.only("numbers"))}>
          <NumbersBoard C={C} s={s} />
          <RecordsBoard C={C} s={s} />
        </div>
      </div>
      <div className={phone.only("years")}><ResultsBoard C={C} s={s} /></div>
      <div className={phone.only("cards")}><Cards C={C} s={s} /></div>
      <Button className="w-full sm:hidden" onClick={() => void share()}>
        {copied ? H.copied : H.copy}
      </Button>
    </div>
  );
}
