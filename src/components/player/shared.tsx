"use client";

/** Player Career: the pieces every screen shares (docs/PLAYER-CAREER.md). */

import { useSyncExternalStore, type ReactNode } from "react";
import type { ActivityId } from "@/config/playerCareer";
import { PC_RANKS, STATS } from "@/config/playerCareer";
import { PC_DRILL, type AskKind, type PersonaId } from "@/config/playerPlays";
import { usePlayerCopy, type PlayerCopy } from "@/content/playerCopy";
import { orgById } from "@/data";
import { seasonLabel } from "@/engine/player/calendar";
import { overallOf } from "@/engine/player/growth";
import { rankView } from "@/engine/player/ranked";
import type { Attrs, BlockLog, EventKind, NewsItem, PcPlayer, PlayerSave, StatKey } from "@/engine/player/types";
import { proceduralCrestFor } from "@/components/career/OrgMark";
import { UserCrest } from "@/components/career/UserCrest";
import { Badge, CountryChip } from "@/components/ui/Badge";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { TeamLogo } from "@/components/ui/TeamLogo";
import { ChatIcon, GaugeIcon, HandshakeIcon, HeartPulseIcon, MonitorIcon, SwordsIcon, TargetIcon } from "@/components/ui/icons";
import { formatMoney } from "@/lib/format";
import { cx } from "@/lib/util";
import { activePlayer, usePlayerStore } from "@/store/playerStore";

export const usePlayerSave = (): PlayerSave | null => usePlayerStore(activePlayer);

// ---- tabs (the hash, so Back works) ----------------------------------------

export type PlayerTab = "home" | "training" | "world" | "team" | "life";
export const PLAYER_TABS: readonly PlayerTab[] = ["home", "training", "world", "team", "life"];
const TAB_EVENT = "player-tab";

function subscribeTab(cb: () => void): () => void {
  window.addEventListener("popstate", cb);
  window.addEventListener("hashchange", cb);
  window.addEventListener(TAB_EVENT, cb);
  return () => {
    window.removeEventListener("popstate", cb);
    window.removeEventListener("hashchange", cb);
    window.removeEventListener(TAB_EVENT, cb);
  };
}
const tabNow = (): PlayerTab => {
  const h = window.location.hash.slice(1) as PlayerTab;
  return PLAYER_TABS.includes(h) ? h : "home";
};
export const usePlayerTab = (): PlayerTab => useSyncExternalStore(subscribeTab, tabNow, () => "home");

export function goTab(tab: PlayerTab): void {
  if (tabNow() !== tab) window.history.pushState(null, "", tab === "home" ? window.location.pathname : `#${tab}`);
  window.dispatchEvent(new Event(TAB_EVENT));
  window.scrollTo(0, 0);
}

// ---- numbers and names -------------------------------------------------------

export const num = (C: PlayerCopy, v: number, digits = 0): string => v.toLocaleString(C.NUM.locale, { minimumFractionDigits: digits, maximumFractionDigits: digits });
export const compact = (C: PlayerCopy, v: number): string => (v < 10_000 ? num(C, v) : v.toLocaleString(C.NUM.locale, { notation: "compact", maximumFractionDigits: 1 }));
export const ovrText = (a: Attrs): string => String(Math.floor(overallOf(a)));
export const eventName = (C: PlayerCopy, kind: EventKind, split = 0): string => C.eventName(kind, split, C.EVENT[kind]);
export const placeText = (C: PlayerCopy, kind: EventKind, place: number): string => (kind === "qualifier" ? C.qualPlace(place) : C.place(place));
export const rankText = (C: PlayerCopy, index: number): string => C.rankName(PC_RANKS[index]?.art ?? "gold", PC_RANKS[index]?.div ?? 0);

/** A news line in words. */
export function newsText(C: PlayerCopy, n: NewsItem): string {
  const p: Record<string, string | number> = { ...n.p };
  if (p.kind && n.k !== "signed") p.event = eventName(C, p.kind as EventKind, Number(p.split ?? 0));
  if (p.place && p.kind) p.placeName = placeText(C, p.kind as EventKind, Number(p.place));
  if (n.k === "rank") p.rankName = rankText(C, Number(p.rank));
  if (n.k === "mech") p.mechName = C.MECH[p.mech as keyof PlayerCopy["MECH"]]?.n ?? "";
  if (n.k === "goal") p.goalName = C.ROAD.goal[p.goal as string] ?? "";
  if (n.k === "ask") p.askName = C.ASKS.k[p.ask as AskKind](Number(p.to));
  if (n.k === "persona") p.personaName = C.PERSONA[p.persona as PersonaId].n;
  if (n.k === "season") p.seasonName = seasonLabel(Number(p.season));
  if (n.k === "card") p.cardName = C.CARD[p.card as keyof PlayerCopy["CARD"]] ?? "";
  return C.NEWS[n.k]?.(p) ?? "";
}

/** What a block did, in a figure and a line. */
export function blockLines(C: PlayerCopy, b: BlockLog): { big: string; small: string; good?: boolean } {
  if (b.out) return { big: C.LOG.burnout, small: "" };
  if (b.a === "ranked") return { big: C.LOG.mmr(b.mmr ?? 0), small: C.LOG.ranked(b.wins ?? 0, (b.games ?? 0) - (b.wins ?? 0)), good: (b.mmr ?? 0) > 0 };
  if (b.a === "lab" && b.mech) return { big: C.MECH[b.mech].n, small: b.level ? C.UI.level(b.level) : `+${num(C, b.mechPts ?? 0, 1)}`, good: Boolean(b.level) };
  if (b.how === "family") return { big: `+${Math.round(b.energy)}`, small: C.STORY.formUp };
  if (b.a === "scrim") return { big: C.LOG.chem(Math.round((b.chem ?? 0) * 10) / 10), small: "" };
  if (b.a === "stream") return { big: `+${formatMoney(b.money ?? 0)}`, small: `+${compact(C, b.fans ?? 0)} ${C.UI.fans.toLowerCase()}` };
  if (b.a === "rest") return { big: `+${Math.round(b.energy)}`, small: b.auto ? C.LOG.auto : C.UI.energy };
  const top = Object.entries(b.g).sort((x, y) => (y[1] ?? 0) - (x[1] ?? 0))[0];
  return top ? { big: `+${num(C, top[1] ?? 0, 2)}`, small: C.ATTR[top[0] as keyof PlayerCopy["ATTR"]] } : { big: C.HOME.done, small: "" };
}

export function BlockResult({ C, b, small }: { C: PlayerCopy; b: BlockLog; small?: boolean }) {
  const l = blockLines(C, b);
  return (
    <div className="min-w-0">
      <div className={cx("display font-bold leading-tight tabular-nums", small ? "truncate text-sm sm:text-lg" : "text-3xl", l.good ? "text-good" : "text-ink")}>{l.big}</div>
      {l.small ? <div className={cx("mt-0.5 text-sub", small ? "truncate text-[11px] sm:text-xs" : "text-sm")}>{l.small}</div> : null}
      {b.rank && b.rank[1] > b.rank[0] ? (
        <div className={cx("mt-1.5", small ? "hidden sm:block" : "")}>
          <Badge tone="gold">{rankText(C, b.rank[1])}</Badge>
        </div>
      ) : null}
      {b.met && !small ? <div className="mt-1 text-sm text-sub">{C.LOG.met(b.met)}</div> : null}
    </div>
  );
}

export const formTone = (form: number): number => Math.min(4, Math.max(0, Math.round((form + 10) / 5)));

// ---- marks --------------------------------------------------------------------

/** A real org's logo, or a crest drawn from the name. */
export function TeamMark({ id, name, size = "sm", className }: { id: string | null; name: string; size?: "xs" | "sm" | "md" | "lg"; className?: string }) {
  if (id && orgById.has(id)) return <TeamLogo orgId={id} size={size} className={className} />;
  // Seeded by the name alone: the same team wears the same crest in an offer, on his card and in a bracket.
  const crest = proceduralCrestFor(name, name);
  return <UserCrest crestId={crest.crestId} colors={crest.colors} abbrev={crest.abbrev} size={size} className={className} />;
}

const ACT_ICON: Record<ActivityId, (p: { className?: string }) => ReactNode> = {
  ranked: SwordsIcon,
  train: TargetIcon,
  lab: GaugeIcon,
  scrim: HandshakeIcon,
  vod: MonitorIcon,
  stream: ChatIcon,
  rest: HeartPulseIcon,
};
export function ActIcon({ a, className }: { a: ActivityId; className?: string }) {
  const Icon = ACT_ICON[a];
  return <Icon className={className ?? "h-5 w-5"} />;
}

// ---- figures --------------------------------------------------------------------

export function Fig({ label, value, tone, size = "md", className }: { label: ReactNode; value: ReactNode; tone?: "good" | "bad" | "orange"; size?: "sm" | "md" | "lg"; className?: string }) {
  return (
    <div className={cx("min-w-0", className)}>
      <div
        className={cx(
          "display font-bold tabular-nums leading-none",
          size === "lg" ? "text-4xl" : size === "md" ? "text-2xl" : "text-lg",
          tone === "good" ? "text-good" : tone === "bad" ? "text-bad" : tone === "orange" ? "text-orange-bright" : "text-ink",
        )}
      >
        {value}
      </div>
      <div className="mt-1 text-xs leading-tight text-faint">{label}</div>
    </div>
  );
}

export function Delta({ v, digits = 1, suffix = "" }: { v: number; digits?: number; suffix?: string }) {
  const C = usePlayerCopy();
  const r = Number(v.toFixed(digits));
  if (!r) return null;
  return <span className={cx("tabular-nums", r > 0 ? "text-good" : "text-bad")}>{`${r > 0 ? "+" : ""}${num(C, r, digits)}${suffix}`}</span>;
}

export function Meter({ label, value, right, tone = "blue", className }: { label: string; value: number; right?: ReactNode; tone?: "blue" | "orange" | "good" | "gold"; className?: string }) {
  return (
    <div className={cx("min-w-0", className)}>
      <div className="flex items-baseline justify-between gap-2 text-xs">
        <span className="text-sub">{label}</span>
        <span className="display font-semibold tabular-nums text-ink">{right ?? Math.round(value)}</span>
      </div>
      <ProgressBar value={value / 100} tone={tone} className="mt-1.5 !h-1.5" label={label} />
    </div>
  );
}

export const energyTone = (e: number): "good" | "blue" | "orange" => (e >= 55 ? "good" : e >= 30 ? "blue" : "orange");

/** The points a block, an event or a story gave, by attribute. */
export function Gains({ C, g, className }: { C: PlayerCopy; g: Partial<Attrs>; className?: string }) {
  const list = STATS.filter((k) => Math.abs(g[k] ?? 0) >= 0.005).sort((a, b) => (g[b] ?? 0) - (g[a] ?? 0));
  if (!list.length) return null;
  return (
    <ul className={cx("flex flex-wrap gap-x-3 gap-y-1 text-xs text-sub", className)}>
      {list.map((k) => (
        <li key={k}>
          {C.ATTR[k]} <Delta v={g[k] ?? 0} digits={2} />
        </li>
      ))}
    </ul>
  );
}

export function AttrBars({ C, attrs, from, gold = [], grades, pick, picked }: { C: PlayerCopy; attrs: Attrs; from?: Attrs; gold?: readonly StatKey[]; grades?: Partial<Record<StatKey, number>>; pick?: (k: StatKey) => void; picked?: StatKey | "auto" }) {
  return (
    <ul className={cx("grid sm:grid-cols-2", pick ? "grid-cols-2 gap-2" : "gap-x-6 gap-y-1")}>
      {STATS.map((k) => {
        const row = (
          <>
            <span className="flex items-baseline justify-between gap-2">
              <span className="truncate text-sm text-ink">{C.ATTR[k]}</span>
              <span className="display shrink-0 text-lg font-bold tabular-nums leading-none text-ink">
                {from ? <span className="mr-1.5 text-xs font-semibold"><Delta v={attrs[k] - from[k]} /></span> : null}
                {Math.floor(attrs[k])}
                {pick ? <span className="text-xs font-semibold text-faint">{num(C, attrs[k] % 1 >= 0.95 ? 0.9 : attrs[k] % 1, 1).slice(1)}</span> : null}
              </span>
            </span>
            <ProgressBar value={(attrs[k] - 30) / 69} tone={gold.includes(k) ? "gold" : attrs[k] >= 88 ? "orange" : "blue"} className="mt-1.5 !h-1.5" />
          </>
        );
        return (
          <li key={k}>
            {pick ? (
              <button
                type="button"
                aria-pressed={picked === k}
                onClick={() => pick(k)}
                className={cx("w-full rounded-lg border p-2.5 text-left transition-colors", picked === k ? "border-orange" : "border-line hover:border-line-strong")}
              >
                {row}
                <span className="mt-1.5 block text-xs text-faint">{C.ATTR_DESC[k]}</span>
                {grades?.[k] === undefined ? null : <span className="mt-0.5 block text-xs text-sub">{`${C.DRILL.grade[grades[k]!]}: ${C.DRILL.bonus(Math.round(PC_DRILL.bonus[grades[k]!] * 100))}`}</span>}
              </button>
            ) : (
              <div className="py-1.5">{row}</div>
            )}
          </li>
        );
      })}
    </ul>
  );
}

// ---- the card ----------------------------------------------------------------------

/** His card, cut from the same stock as the draft's. */
export function PlayerCard({
  C,
  me,
  attrs = me.attrs,
  ovr,
  team,
  org,
  kicker,
  foot,
  slim,
  className,
}: {
  C: PlayerCopy;
  me: Pick<PcPlayer, "name" | "country" | "region" | "archetype" | "color" | "attrs">;
  attrs?: Attrs;
  ovr?: number;
  team?: string;
  org?: string | null;
  kicker?: string;
  foot?: string;
  /** A card in a row of cards: the attributes in one column. */
  slim?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cx("relative w-full overflow-hidden rounded-[14px] border bg-gradient-to-b from-[#121a2c] to-[#0a0e17]", className)}
      style={{ borderColor: `color-mix(in srgb, ${me.color} 55%, transparent)` }}
    >
      <div className="card-texture absolute inset-0" aria-hidden />
      <div className="relative p-3.5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="display text-[2.6rem] font-bold leading-[0.9] tabular-nums text-ink">{Math.floor(ovr ?? overallOf(attrs))}</div>
            <div className="mt-1.5 flex items-center gap-1.5">
              <CountryChip code={me.country} />
              <span className="text-xs text-faint">{me.region}</span>
            </div>
          </div>
          {team ? <TeamMark id={org ?? null} name={team} size="md" /> : null}
        </div>
        <div className="mt-4 h-0.5 w-10" style={{ background: me.color }} aria-hidden />
        <div className="display mt-2 truncate text-xl font-semibold leading-tight text-ink">{me.name}</div>
        <div className="mt-0.5 truncate text-xs text-sub">{kicker ?? C.ARCH[me.archetype].n}</div>
        <dl className={cx("mt-3 grid gap-x-4 gap-y-1 border-t border-line pt-3", slim ? "grid-cols-1" : "grid-cols-2")}>
          {STATS.map((k) => (
            <div key={k} className="flex items-baseline justify-between gap-1">
              <dt className="truncate text-[11px] text-faint">{C.ATTR[k]}</dt>
              <dd className="display text-sm font-bold tabular-nums text-ink">{Math.floor(attrs[k])}</dd>
            </div>
          ))}
        </dl>
        {foot ? <div className="mt-3 border-t border-line pt-2.5 text-xs text-sub">{foot}</div> : null}
      </div>
    </div>
  );
}

export const rankOf = (mmr: number) => {
  const v = rankView(mmr);
  return { ...v, badge: { id: v.art, label: v.art } };
};
