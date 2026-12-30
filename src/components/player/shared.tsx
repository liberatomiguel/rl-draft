"use client";

/** Player Career: the pieces every screen shares (docs/PLAYER-CAREER.md). */

import { useSyncExternalStore, type ReactNode } from "react";
import { AMBITIONS, BRANDS, PC_RANKED, PC_RANKS, STATS, rankEmblem, type ActivityId, type AmbitionId, type BrandId, type QueueId } from "@/config/playerCareer";
import { usePlayerCopy, type PlayerCopy } from "@/content/playerCopy";
import { orgById } from "@/data";
import { seasonLabel } from "@/engine/player/calendar";
import { overallOf } from "@/engine/player/growth";
import { rankView, type RankView } from "@/engine/player/ranked";
import type { Attrs, EventKind, NewsItem, PcPlayer, PlayerSave, RecordId } from "@/engine/player/types";
import { UserCrest } from "@/components/career/UserCrest";
import { CountryChip } from "@/components/ui/Badge";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { RankBadge } from "@/components/ui/RankBadge";
import { TeamLogo } from "@/components/ui/TeamLogo";
import { VideoIcon, CheckIcon, ChevronRightIcon, HandshakeIcon, HeartPulseIcon, SwordsIcon, DumbbellIcon, TentIcon, WhistleIcon } from "@/components/ui/icons";
import { formatMoney } from "@/lib/format";
import { clubColorOf, type ClubColor } from "@/lib/orgColor";
import { isClubName } from "@/engine/player/names";
import { orgLogoSrc } from "@/lib/assets";
import { cx } from "@/lib/util";
import { activePlayer, usePlayerStore } from "@/store/playerStore";
import { crestOfName, madeCrest } from "./crest";

export const usePlayerSave = (): PlayerSave | null => usePlayerStore(activePlayer);

// ---- where he is (the hash, so Back works) ------------------------------------

export type Area = "home" | "player" | "compete" | "team" | "life";
export const AREAS: readonly Area[] = ["home", "player", "compete", "team", "life"];
const GO = "player-go";

function subscribe(cb: () => void): () => void {
  window.addEventListener("popstate", cb);
  window.addEventListener("hashchange", cb);
  window.addEventListener(GO, cb);
  return () => {
    window.removeEventListener("popstate", cb);
    window.removeEventListener("hashchange", cb);
    window.removeEventListener(GO, cb);
  };
}
const hashNow = () => window.location.hash.slice(1);

/** The area on screen and the view inside it (`#player/mechanics`). */
export function useWhere(): { area: Area; view: string } {
  const hash = useSyncExternalStore(subscribe, hashNow, () => "");
  const [area, view = ""] = hash.split("/");
  return { area: (AREAS as readonly string[]).includes(area) ? (area as Area) : "home", view };
}

export function go(area: Area, view = ""): void {
  const to = area === "home" && !view ? "" : view ? `${area}/${view}` : area;
  if (hashNow() !== to) window.history.pushState(null, "", to ? `#${to}` : window.location.pathname);
  window.dispatchEvent(new Event(GO));
  window.scrollTo(0, 0);
}

/** Turn to another view of the page he is on: the address follows, Back still leaves the page and the scroll stays. */
export function turn(area: Area, view: string): void {
  window.history.replaceState(window.history.state, "", `#${view ? `${area}/${view}` : area}`);
  window.dispatchEvent(new Event(GO));
}

/** The head of a board that opens the screen it is about. */
export function Head({ title, to, view, right }: { title: ReactNode; to?: Area; view?: string; right?: ReactNode }) {
  return (
    <div className="card-head">
      {to ? (
        <button type="button" onClick={() => go(to, view)} className="group min-w-0 text-left">
          <h2 className="card-title flex items-center gap-1.5">
            <span className="min-w-0">{title}</span>
            <ChevronRightIcon className="size-4 shrink-0 text-faint transition-colors group-hover:text-ink" />
          </h2>
        </button>
      ) : (
        <h2 className="card-title">{title}</h2>
      )}
      {right}
    </div>
  );
}

/** A view of the area, from the ones it has. */
export const viewOf = <T extends string>(view: string, list: readonly T[]): T => (list.includes(view as T) ? (view as T) : list[0]);

// ---- numbers and names -------------------------------------------------------

export const num = (C: PlayerCopy, v: number, digits = 0): string => v.toLocaleString(C.NUM.locale, { minimumFractionDigits: digits, maximumFractionDigits: digits });
export const compact = (C: PlayerCopy, v: number): string => (v < 10_000 ? num(C, Math.round(v)) : v.toLocaleString(C.NUM.locale, { notation: "compact", maximumFractionDigits: 1 }));
export const ovrText = (a: Attrs): string => String(Math.floor(overallOf(a)));
export const eventName = (C: PlayerCopy, kind: EventKind, split = 0): string => C.eventName(kind, split, C.EVENT[kind]);
export const placeText = (C: PlayerCopy, kind: EventKind, place: number): string => (kind === "qualifier" ? C.qualPlace(place) : C.place(place));
export const rankText = (C: PlayerCopy, index: number): string => C.rankName(PC_RANKS[index]?.art ?? "gold", PC_RANKS[index]?.div ?? 0);
export const signed = (C: PlayerCopy, v: number, digits = 0): string => `${v > 0 ? "+" : ""}${num(C, v, digits)}`;

export function recordText(C: PlayerCopy, id: RecordId, v: number): string {
  return id === "prize" ? formatMoney(v, { compact: true }) : id === "rating" ? num(C, v, 1) : id === "rank" ? `#${v}` : num(C, v);
}

/** A news line in words. */
export function newsText(C: PlayerCopy, n: NewsItem): string {
  const p: Record<string, string | number> = { ...n.p };
  if (p.kind && n.k !== "signed") p.event = eventName(C, p.kind as EventKind, Number(p.split ?? 0));
  if (p.place && p.kind) p.placeName = placeText(C, p.kind as EventKind, Number(p.place));
  if (n.k === "rank") p.rankName = rankText(C, Number(p.rank));
  if (n.k === "mech") {
    p.mechName = C.MECH[p.mech as keyof PlayerCopy["MECH"]]?.n ?? "";
    p.levelName = C.MECH_LEVEL[Number(p.level)] ?? "";
  }
  if (n.k === "goal") p.goalName = C.GOAL[p.goal as keyof PlayerCopy["GOAL"]] ?? "";
  if (n.k === "ambition") p.ambName = C.GOLDEN.k[p.amb as AmbitionId]?.(AMBITIONS[p.amb as AmbitionId].of) ?? "";
  if (n.k === "chapter") p.chapterName = C.CHAPTER.list[Number(p.n) - 1]?.n ?? "";
  if (n.k === "ask") p.askName = C.ASK.k[p.ask as keyof PlayerCopy["ASK"]["k"]]?.(Number(p.to)) ?? "";
  if (n.k === "season") p.seasonName = seasonLabel(Number(p.season));
  if (n.k === "card") p.cardName = C.CARD[p.card as keyof PlayerCopy["CARD"]] ?? "";
  if (n.k === "deal" || n.k === "dealDone") p.brandName = BRANDS[p.brand as BrandId]?.name ?? "";
  if (n.k === "award" || n.k === "nominee") p.awardName = C.AWARD[p.award as keyof PlayerCopy["AWARD"]] ?? "";
  if (n.k === "record") {
    p.recordName = C.PLAYER.recordName[p.id as RecordId] ?? "";
    p.vText = recordText(C, p.id as RecordId, Number(p.v));
  }
  return C.NEWS[n.k]?.(p) ?? "";
}

export const formTone = (form: number): number => Math.min(4, Math.max(0, Math.round((form + 10) / 5)));

/** The colour of his career: his team's from the day he has one, the one he picked until then. */
export function colorOf(s: Pick<PlayerSave, "me" | "team">): ClubColor {
  const t = s.team;
  if (t?.org && orgById.has(t.org)) return clubColorOf({ realOrgRef: t.org, colors: { primary: s.me.color } });
  return clubColorOf({ colors: t?.name ? crestOfName(t.name, t.crest).colors : { primary: s.me.color } });
}

// ---- marks --------------------------------------------------------------------

const LOGO_BOX = { xs: "!size-5", sm: "!size-7", md: "!size-10", lg: "!size-16" } as const;

/** Logos drawn in near-black alone: on the night they are drawn in white. */
const DARK = new Set(["team-envy", "alpine-esports", "sapphire", "solary"]);

/**
 * An org wears its logo, or a crest drawn from its name when it has none. A team without an org (PC138) wears the game's
 * standard mark, the Octane; his own, the crest he made for it.
 */
export function TeamMark({ id, name, size = "sm", className }: { id: string | null; name: string; size?: "xs" | "sm" | "md" | "lg"; className?: string }) {
  // In a 1v1 cup the side is a person: the rank in its id stands for a crest.
  if (id && /^(duel|duo):/.test(id)) return <RankBadge rank={rankBadge(Number(id.split(":")[2]))} variant="menu" size="sm" className={cx(LOGO_BOX[size], className)} />;
  // A logo takes the box a crest has, so names line up in a list of both.
  if (id && orgById.has(id) && orgLogoSrc(id, 64)) return <TeamLogo orgId={id} size={size === "xs" ? "sm" : size} className={cx(!className?.includes("size-") && LOGO_BOX[size], DARK.has(id) && "brightness-0 invert", className)} />;
  return <NamedCrest org={id} name={name} size={size} className={className} />;
}

function NamedCrest({ org, name, size, className }: { org: string | null; name: string; size: "xs" | "sm" | "md" | "lg"; className?: string }) {
  // His own team wears the crest he made.
  const made = usePlayerStore((st) => {
    const t = activePlayer(st)?.team;
    return t && t.name === name ? madeCrest(name, t.crest) : undefined;
  });
  const club = usePlayerStore((st) => isClubName(name) || Object.values(activePlayer(st)?.scene.orgs ?? {}).some((o) => o.ref === org || o.n === name));
  const plain = !made && !club ? orgLogoSrc("_octane-fallback", 72) : null;
  // eslint-disable-next-line @next/next/no-img-element
  if (plain) return <img src={plain} alt={name} title={name} width={72} height={72} loading="lazy" decoding="async" className={cx("shrink-0 object-contain", !className?.includes("size-") && LOGO_BOX[size], className)} />;
  const crest = crestOfName(name, made);
  return <UserCrest crestId={crest.crestId} colors={crest.colors} abbrev={crest.abbrev} size={size} className={className} />;
}

const ACT_ICON: Record<ActivityId, (p: { className?: string }) => ReactNode> = {
  ranked: SwordsIcon,
  train: DumbbellIcon,
  team: WhistleIcon,
  scrim: HandshakeIcon,
  content: VideoIcon,
  camp: TentIcon,
  rest: HeartPulseIcon,
};
export function ActIcon({ a, className }: { a: ActivityId; className?: string }) {
  const Icon = ACT_ICON[a];
  return <Icon className={className ?? "size-5"} />;
}

// ---- figures --------------------------------------------------------------------

export function Fig({ label, value, tone, size = "md", className }: { label: ReactNode; value: ReactNode; tone?: "good" | "bad"; size?: "sm" | "md" | "lg"; className?: string }) {
  return (
    <div className={cx("min-w-0", className)}>
      <div className="text-[13px] leading-tight text-sub">{label}</div>
      <div className={cx("display mt-1 font-bold tabular-nums leading-none", size === "lg" ? "text-3xl" : size === "md" ? "text-xl" : "text-base", tone === "good" ? "text-good" : tone === "bad" ? "text-bad" : "text-ink")}>{value}</div>
    </div>
  );
}

export function Delta({ v, digits = 1, suffix = "" }: { v: number; digits?: number; suffix?: string }) {
  const C = usePlayerCopy();
  const r = Number(v.toFixed(digits));
  if (!r) return null;
  return <span className={cx("tabular-nums", r > 0 ? "text-good" : "text-bad")}>{`${signed(C, r, digits)}${suffix}`}</span>;
}

export function Meter({ label, value, right, tone = "blue", line, className }: { label: ReactNode; value: number; right?: ReactNode; tone?: "blue" | "orange" | "good" | "gold"; /** All on one line, for a few of them stacked. */ line?: boolean; className?: string }) {
  if (line)
    return (
      <div className={cx("flex items-center gap-2.5 text-[13px] leading-5", className)}>
        <span className="w-14 shrink-0 text-sub">{label}</span>
        <ProgressBar value={value / 100} tone={tone} className="min-w-0 flex-1 !h-1.5" label={typeof label === "string" ? label : undefined} />
        <span className="w-12 shrink-0 text-right font-semibold tabular-nums text-ink">{right ?? Math.round(value)}</span>
      </div>
    );
  return (
    <div className={cx("min-w-0", className)}>
      <div className="flex items-baseline justify-between gap-2 text-[13px]">
        <span className="flex min-w-0 items-center gap-1 text-sub">{label}</span>
        <span className="font-semibold tabular-nums text-ink">{right ?? Math.round(value)}</span>
      </div>
      <ProgressBar value={value / 100} tone={tone} className="mt-1.5 !h-1.5" label={typeof label === "string" ? label : undefined} />
    </div>
  );
}

export const energyTone = (e: number): "good" | "blue" | "orange" => (e >= 55 ? "good" : e >= 30 ? "blue" : "orange");

/** The points a block, an event or a story gave, by attribute. */
export function Gains({ C, g, className }: { C: PlayerCopy; g: Partial<Attrs>; className?: string }) {
  // What moved, not the crumbs every block leaves in the other attributes.
  const top = Math.max(...STATS.map((k) => Math.abs(g[k] ?? 0)));
  const list = STATS.filter((k) => Math.abs(g[k] ?? 0) >= Math.max(0.005, top * 0.25)).sort((a, b) => (g[b] ?? 0) - (g[a] ?? 0));
  if (!list.length) return null;
  return (
    <ul className={cx("flex flex-wrap gap-x-4 gap-y-1 text-sm text-sub", className)}>
      {list.map((k) => (
        <li key={k}>
          {C.ATTR[k]}{" "}
          <span className="font-semibold">
            <Delta v={g[k] ?? 0} digits={2} />
          </span>
        </li>
      ))}
    </ul>
  );
}

// ---- the card ----------------------------------------------------------------------

/** His card: flat, on the colour of his club (or his own). */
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
  const c = colorOf({ me: me as PcPlayer, team: org ? ({ org } as PlayerSave["team"]) : null });
  return (
    <div className={cx("panel w-full overflow-hidden", className)}>
      <div className="flex items-center gap-3 p-3.5" style={{ background: c.field, color: c.ink }}>
        <span className="display text-2xl font-bold tabular-nums leading-none">{Math.floor(ovr ?? overallOf(attrs))}</span>
        <span className="display min-w-0 flex-1 truncate text-xl font-bold uppercase leading-none">{me.name}</span>
        {team ? (
          <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#0b1020]">
            <TeamMark id={org ?? null} name={team} size="sm" />
          </span>
        ) : null}
      </div>
      <div className="p-3.5">
        <div className="flex items-center gap-2 text-[13px] text-sub">
          <CountryChip code={me.country} />
          <span className="truncate">{kicker ?? C.ARCH[me.archetype].n}</span>
        </div>
        <dl className={cx("mt-3 grid gap-x-3 gap-y-1.5", slim ? "grid-cols-1" : "grid-cols-2")}>
          {STATS.map((k) => (
            <div key={k} className="flex items-baseline justify-between gap-1">
              <dt className="truncate text-[13px] text-sub">{C.ATTR[k]}</dt>
              <dd className="text-sm font-bold tabular-nums text-ink">{Math.floor(attrs[k])}</dd>
            </div>
          ))}
        </dl>
        {foot ? <div className="mt-3 text-[13px] text-sub">{foot}</div> : null}
      </div>
    </div>
  );
}

/** The badge of a rank by its place on the ladder. */
export const rankBadge = (i: number) => {
  const r = PC_RANKS[i] ?? PC_RANKS[0];
  return { id: rankEmblem(r), label: r.art };
};

export const rankOf = (q: QueueId, mmr: number) => {
  const v = rankView(q, mmr);
  return { ...v, badge: { id: rankEmblem(v), label: v.art } };
};

/** The rank with its division, as the game writes it. */
export const rankFull = (C: PlayerCopy, r: RankView): string => (r.sub ? `${rankText(C, r.index)}, ${C.divisionShort(r.sub)}` : rankText(C, r.index));
/** What comes next on the ladder, and the MMR to it: the next division, or the next rank from the last one. Null at the top. */
export const nextStep = (C: PlayerCopy, r: RankView, mmr: number): { v: number; to: string } | null =>
  r.subNext === null ? null : { v: Math.max(1, Math.ceil(r.subNext - mmr - 1e-6)), to: r.sub < PC_RANKED.divisions ? C.divisionShort(r.sub + 1) : rankText(C, r.index + 1) };

/** The way through a rank, cut in its divisions. `from`: where he was before the games that just went by; what they added is green. */
export function RankBar({ C, r, from, ink, className }: { C: PlayerCopy; r: RankView; from?: number; /** On the field of his colour. */ ink?: boolean; className?: string }) {
  const parts = r.sub ? PC_RANKED.divisions : 1;
  const part = (v: number, i: number) => `scaleX(${Math.min(1, Math.max(0, v * parts - i))})`;
  const fill = "absolute inset-0 origin-left transition-transform duration-700 motion-reduce:transition-none";
  return (
    <span role="progressbar" aria-label={rankFull(C, r)} aria-valuenow={Math.round(r.progress * 100)} aria-valuemin={0} aria-valuemax={100} className={cx("flex h-2 gap-[3px] overflow-hidden rounded-full", className)}>
      {Array.from({ length: parts }, (_, i) => (
        <span key={i} className={cx("relative min-w-0 flex-1 overflow-hidden", ink ? "bg-[color-mix(in_srgb,var(--club-ink)_18%,transparent)]" : "bg-white/[0.1]")}>
          {from === undefined ? null : <span className={cx(fill, "bg-good")} style={{ transform: part(r.progress, i) }} />}
          <span className={cx(fill, ink ? "bg-[var(--club-ink)]" : "bg-blue-bright")} style={{ transform: part(from === undefined ? r.progress : Math.min(from, r.progress), i) }} />
        </span>
      ))}
    </span>
  );
}

/** The mark of a choice where more than one may be on. */
export function Tick({ on, ink }: { on: boolean; ink?: boolean }) {
  return (
    <span aria-hidden className={cx("grid size-5 shrink-0 place-items-center rounded", ink ? (on ? "bg-[var(--club-ink)] text-[var(--club)]" : "shadow-[inset_0_0_0_2px_color-mix(in_srgb,var(--club-ink)_50%,transparent)]") : on ? "bg-ink text-bg" : "shadow-[inset_0_0_0_2px_rgba(255,255,255,0.35)]")}>
      {on ? <CheckIcon className="size-4" /> : null}
    </span>
  );
}

/** A choice among a few: one picked, the ground says which. */
export function Choice({ on, onClick, title, desc, right, disabled, className }: { on: boolean; onClick: () => void; title: ReactNode; desc?: ReactNode; right?: ReactNode; disabled?: boolean; className?: string }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={on}
      disabled={disabled}
      onClick={onClick}
      className={cx("flex min-h-11 w-full items-start justify-between gap-3 rounded-lg px-3 py-2.5 text-left transition-colors disabled:cursor-not-allowed disabled:opacity-45", on ? "picked" : "bg-white/[0.04] enabled:hover:bg-white/[0.07]", className)}
    >
      <span className="min-w-0">
        <span className="block text-[15px] font-semibold leading-snug text-ink">{title}</span>
        {desc ? <span className="mt-0.5 block text-[13px] leading-snug text-sub">{desc}</span> : null}
      </span>
      {right ? <span className="shrink-0 text-[13px] tabular-nums text-sub">{right}</span> : null}
    </button>
  );
}
