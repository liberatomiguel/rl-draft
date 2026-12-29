"use client";

/**
 * /leaderboards v2 (v2.0) — boards that show who people ARE, not just a number:
 * every row carries the player's equipped title, banner (the row background)
 * and badges, straight from the public `leaderboard` view. rc.4 row order:
 * place · name · badges (featured first, a size up) · title on the left; rank
 * and the number on the right. rc.5: taller rows for bigger badges, and the
 * profile peek is a small showcase (identity + place on this board, the three
 * badges with the featured one centred and largest, then the numbers). rc.6:
 * badges carry their rarity effects (holo, sparkles, tilt) here too. Tabs: Season Rating (headline), the frozen pre-season
 * Hall of Fame, titles, Legacy overall, Regional overall. Tap a row for a
 * profile peek. Public and viewable signed out; your row is highlighted.
 */

import { useEffect, useMemo, useState } from "react";
import { FEATURES } from "@/config/balance";
import { previewLeaderboardRows } from "@/data/previewLeaderboard";
import { useCopy } from "@/content/copy";
import { rowCosmetics } from "@/engine/cosmetics";
import { rankForXp } from "@/engine/progression";
import { cx } from "@/lib/util";
import { sfx } from "@/lib/sfx";
import {
  accountsEnabled,
  fetchLeaderboard,
  type LeaderboardCategory,
  type LeaderboardRow,
} from "@/lib/supabase";
import { useAccountStore } from "@/store/accountStore";
import { isVerified } from "@/data/cosmetics";
import { VerifiedSeal } from "@/components/ui/VerifiedSeal";
import { useMounted } from "@/store/useMounted";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { Panel, SectionTitle } from "@/components/ui/Panel";
import { RankBadge } from "@/components/ui/RankBadge";
import { BadgeEmblem, BadgeRow, BannerSurface, TitleTag, useCosmeticCopy } from "@/components/cosmetics/CosmeticViews";
import type { CosmeticDef } from "@/data/cosmetics";

/** rc.5 badge boxes (px) — layout, not gameplay. */
const ROW_BADGE_PX = 28;
const ROW_FEATURED_PX = 36;
const PEEK_BADGE_PX = 76;
const PEEK_FEATURED_PX = 108;

type BoardKey =
  | "season"
  | "titles"
  | "legacyTitles"
  | "samTitles"
  | "naTitles"
  | "euTitles"
  | "oceTitles"
  | "menaTitles"
  | "worlds";

/** rc.54 (Miguel, 12/11): the Season 1 boards. Every one counts this season only,
 *  so a new season is a new race. 2.0.0: the frozen pre-season board is not a tab
 *  (its places live on as each player's rewards and in the recap). */
const BOARDS: { key: BoardKey; category: LeaderboardCategory }[] = [
  { key: "season", category: "season_mmr" },
  { key: "titles", category: "season_titles" },
  { key: "legacyTitles", category: "season_legacy_titles" },
  { key: "samTitles", category: "season_titles_sam" },
  { key: "naTitles", category: "season_titles_na" },
  { key: "euTitles", category: "season_titles_eu" },
  { key: "oceTitles", category: "season_titles_oce" },
  { key: "menaTitles", category: "season_titles_mena" },
  { key: "worlds", category: "season_worlds" },
];

type Row = {
  username: string;
  value: number;
  rankXp: number;
  seasonMmr: number;
  seasonTitles: number;
  championships: number;
  cosmetics: ReturnType<typeof rowCosmetics>;
  preseasonPosition: number | null;
  grants: string[];
};

function fromBoard(r: LeaderboardRow): Row {
  return {
    username: r.username,
    value: r.value,
    rankXp: r.season_xp,
    seasonMmr: r.season_mmr,
    seasonTitles: r.season_titles,
    championships: r.championships,
    cosmetics: rowCosmetics(r),
    preseasonPosition: r.preseason_position,
    grants: r.grants,
  };
}

/** rc.2: dev/staging builds without Supabase show a fictional full board. */
const previewMode = !accountsEnabled && FEATURES.previewTools;

function previewRows(board: BoardKey): Row[] {
  const all = previewLeaderboardRows();
  const key = BOARDS.find((b) => b.key === board)?.category ?? "season_mmr";
  return all
    .map((r) => fromBoard({ ...r, value: (r as unknown as Record<string, number>)[key] ?? 0 }))
    .filter((r) => r.value > 0)
    .sort((a, b) => b.value - a.value);
}

/** v2.3.11: a board read less than a minute ago is shown again without asking (each is 100 rows with cosmetics). */
const BOARD_FRESH_MS = 60_000;
const readBoards = new Map<BoardKey, { at: number; rows: Row[] }>();

async function readBoard(board: BoardKey): Promise<Row[] | null> {
  const last = readBoards.get(board);
  if (last && Date.now() - last.at < BOARD_FRESH_MS) return last.rows;
  const read = await fetchLeaderboard(BOARDS.find((b) => b.key === board)!.category, 100).catch(() => null);
  if (!read) return null;
  const rows = read.map(fromBoard);
  readBoards.set(board, { at: Date.now(), rows });
  return rows;
}

/** The rows a phone opens with; the player's own is always one of them. */
const PHONE_ROWS = 10;

export function LeaderboardsView() {
  const { LEADERBOARDS_UI: L } = useCopy();
  const mounted = useMounted();
  const username = useAccountStore((s) => s.username);
  const [board, setBoard] = useState<BoardKey>("season");
  const [loaded, setLoaded] = useState<{ board: BoardKey; rows: Row[] | null } | null>(null);
  const [attempt, setAttempt] = useState(0);
  const [whole, setWhole] = useState(false);
  const [peek, setPeek] = useState<{ row: Row; place: number } | null>(null);

  // Preview rows are derived, never fetched (no effect, no setState) — and only
  // after mount, so the exported HTML stays small.
  const preview = useMemo(() => (previewMode && mounted ? previewRows(board) : null), [board, mounted]);

  useEffect(() => {
    let alive = true;
    if (previewMode) return;
    void readBoard(board).then((rows) => {
      if (alive) setLoaded({ board, rows });
    });
    return () => {
      alive = false;
    };
  }, [board, attempt]);

  const loading = !preview && loaded?.board !== board;
  const failed = !preview && loaded?.board === board && loaded.rows === null;
  const rows = preview ?? (loaded?.board === board ? loaded.rows : null) ?? [];

  // Job: see where you stand. The one decision: which board to read. So the
  // table is the page: quiet board switches above it, real column heads, and
  // the player's own row marked by an orange hairline.
  const valueHead = board === "season" ? L.rating : L.titlesShort;
  return (
    <div className="rise-in mx-auto max-w-3xl">
      <SectionTitle as="h1" kicker={L.subtitle} kickerWide title={L.title} className="mb-6 max-sm:mb-3" />

      {!accountsEnabled && !previewMode ? (
        <Panel className="p-4 text-sm leading-relaxed text-sub">
          <p>{L.comingSoon}</p>
        </Panel>
      ) : (
        <>
          {previewMode ? (
            <p className="mb-3 text-xs text-sub">{L.previewData}</p>
          ) : null}
          {/* Phone: the nine boards are one row that scrolls sideways (five rows of boxes before). */}
          <div className="mb-3 flex flex-wrap gap-1.5 max-sm:-mx-3 max-sm:flex-nowrap max-sm:overflow-x-auto max-sm:px-3 max-sm:[scrollbar-width:none]">
            {BOARDS.map((b) => (
              <button
                key={b.key}
                type="button"
                aria-pressed={board === b.key}
                onClick={() => {
                  sfx.click();
                  setBoard(b.key);
                  setWhole(false);
                }}
                className={cx(
                  "display min-h-11 shrink-0 whitespace-nowrap rounded-md border px-3 text-xs font-semibold uppercase tracking-[0.04em] transition-colors sm:min-h-8",
                  board === b.key ? "border-orange/60 bg-white/[0.04] text-ink" : "border-transparent text-sub hover:border-line hover:text-ink",
                )}
              >
                {L.boards[b.key]}
              </button>
            ))}
          </div>
          <p className="mb-4 text-sm leading-snug text-sub max-sm:mb-2 max-sm:text-[13px]">{board === "season" ? L.seasonBoardHint : (L.boardHints[board] ?? null)}</p>

          <Panel className="divide-y divide-line overflow-hidden">
            {/* Column heads, on the same widths as the cells below. */}
            <div className="display flex items-center gap-3 px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.05em] text-faint sm:px-4">
              <span className="w-7 shrink-0">{L.rankCol}</span>
              <span className="min-w-0 flex-1">{L.peekTitle}</span>
              <span className="hidden w-28 shrink-0 sm:block">{L.rank}</span>
              <span className="w-16 shrink-0 text-right">{valueHead}</span>
            </div>
            {loading ? (
              <p className="p-4 text-sm text-sub">{L.syncing}</p>
            ) : failed ? (
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 px-4 py-2">
                <p className="text-sm text-sub">{L.loadError}</p>
                <button
                  type="button"
                  onClick={() => {
                    sfx.click();
                    setLoaded(null);
                    setAttempt((n) => n + 1);
                  }}
                  className="display min-h-11 text-[13px] font-semibold text-blue-bright md:min-h-9"
                >
                  {L.retry}
                </button>
              </div>
            ) : rows.length === 0 ? (
              <p className="p-4 text-sm text-sub">{L.empty}</p>
            ) : (
              rows.map((r, i) => {
                const isYou = !!username && r.username === username;
                const place = i + 1;
                const rank = rankForXp(r.rankXp);
                return (
                  <BannerSurface
                    motion={false}
                    displayPx={800}
                    key={`${r.username}-${i}`}
                    banner={r.cosmetics.banner}
                    className={cx("cos-banner-row", !whole && i >= PHONE_ROWS && !isYou && "max-sm:hidden", isYou && "ring-1 ring-inset ring-orange/60")}
                    plainClassName={cx(isYou && "bg-white/[0.04]")}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        sfx.click();
                        setPeek({ row: r, place });
                      }}
                      className="flex min-h-[52px] w-full items-center gap-3 px-3 py-2.5 max-sm:min-h-12 max-sm:py-1.5 text-left transition-colors hover:bg-white/5 sm:px-4"
                    >
                      <span className={cx("display w-7 shrink-0 text-base font-bold", place === 1 ? "text-amber-300" : place <= 3 ? "text-ink" : "text-sub")}>
                        {place}
                      </span>
                      <span className="flex min-w-0 flex-1 items-center gap-2.5">
                        {/* Mobile: the title sits under the name (no room beside the
                            badges); sm+: place · name · badges · title in one line. */}
                        <span className="flex min-w-0 flex-col items-start gap-1 sm:flex-row sm:items-center sm:gap-2">
                          <span className="flex min-w-0 max-w-full items-center gap-2">
                            <span className="truncate text-sm font-semibold text-ink">{r.username}</span>
                            {isVerified(r.grants) ? <VerifiedSeal size={14} className="-ml-1" /> : null}
                            {isYou ? <Badge tone="orange">{L.you}</Badge> : null}
                          </span>
                          {/* Wrapped: .cos-title sets its own display, so the
                              visibility utility lives on the wrapper. */}
                          {r.cosmetics.title ? (
                            <span className="-mx-3 -my-2 flex max-w-full overflow-hidden px-3 py-2 sm:hidden">
                              <TitleTag title={r.cosmetics.title} size="sm" />
                            </span>
                          ) : null}
                        </span>
                        <BadgeRow badges={r.cosmetics.badges} size={ROW_BADGE_PX} featuredSize={ROW_FEATURED_PX} className="shrink-0" />
                        {r.cosmetics.title ? (
                          <span className="-m-3 hidden min-w-0 overflow-hidden p-3 sm:flex">
                            <TitleTag title={r.cosmetics.title} size="sm" />
                          </span>
                        ) : null}
                      </span>
                      <span className="hidden w-28 shrink-0 items-center gap-1.5 sm:flex">
                        <RankBadge rank={rank} variant="menu" size="sm" className="!h-7 !w-7" />
                        <span className="display truncate text-[11px] font-semibold uppercase tracking-[0.04em] text-sub">{rank.label}</span>
                      </span>
                      <span className="display w-16 shrink-0 text-right text-base font-bold text-ink">{r.value}</span>
                    </button>
                  </BannerSurface>
                );
              })
            )}
          </Panel>
          {!whole && rows.length > PHONE_ROWS ? (
            <Button className="mt-3 sm:hidden" full onClick={() => setWhole(true)}>{L.showAll(rows.length)}</Button>
          ) : null}
        </>
      )}

      <Modal open={!!peek} title={L.peekTitle} onClose={() => setPeek(null)}>
        {peek ? <PeekCard row={peek.row} place={peek.place} boardLabel={L.boards[board]} /> : null}
      </Modal>
    </div>
  );
}

/** The profile peek (rc.5, reworked rc.6): the banner with rank emblem, name,
 *  title and the player's place on THIS board; the badge showcase (featured in
 *  the middle and largest, with effects); then the numbers. */
function PeekCard({ row, place, boardLabel }: { row: Row; place: number; boardLabel: string }) {
  const { LEADERBOARDS_UI: L } = useCopy();
  const copy = useCosmeticCopy();
  const rank = rankForXp(row.rankXp);
  const badges = row.cosmetics.badges;
  // Three badges: the featured one (index 0) stands in the middle, a size up.
  const showcase: { badge: CosmeticDef; featured: boolean }[] =
    badges.length === 3
      ? [
          { badge: badges[1], featured: false },
          { badge: badges[0], featured: true },
          { badge: badges[2], featured: false },
        ]
      : badges.map((badge, i) => ({ badge, featured: i === 0 }));
  return (
    <div className="space-y-3">
      <BannerSurface banner={row.cosmetics.banner} glow className="overflow-hidden rounded-xl border border-line-strong" plainClassName="panel-strong">
        <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-2 p-4 sm:flex sm:gap-x-4 sm:p-5">
          <RankBadge rank={rank} variant="menu" size="md" className="col-start-1 row-start-1 shrink-0 max-sm:size-11" />
          <div className="contents sm:block sm:min-w-0 sm:flex-1">
            <p className="col-start-2 row-start-1 flex min-w-0 items-center gap-1.5 sm:gap-2">
              <span className="display truncate text-lg font-bold uppercase leading-tight tracking-wide text-ink sm:text-2xl">{row.username}</span>
              {isVerified(row.grants) ? <VerifiedSeal size={17} className="-translate-y-[0.5px]" /> : null}
            </p>
            {row.cosmetics.title ? (
              <div className="col-span-full row-start-2 mt-2 flex min-w-0 justify-center sm:mt-1.5 sm:justify-start">
                <TitleTag title={row.cosmetics.title} size="sm" className="cos-title-wrap" />
              </div>
            ) : null}
          </div>
          <div className="col-start-3 row-start-1 shrink-0 text-right">
            <p className={cx("display text-[26px] font-bold leading-none sm:text-4xl", place === 1 ? "text-amber-300" : place <= 3 ? "text-ink" : "text-sub")}>#{place}</p>
            <p className="display ml-auto mt-1 max-w-16 wrap-anywhere text-[11px] font-semibold uppercase leading-tight tracking-[0.05em] text-sub sm:max-w-[7rem]">{boardLabel}</p>
          </div>
        </div>
      </BannerSurface>

      {/* The badges are the reward on show: no box around them, only their title. */}
      <div className="px-2 pb-2 pt-1">
        <h3 className="display mb-2 text-center text-sm uppercase leading-none text-sub">{L.peekBadges}</h3>
        {showcase.length === 0 ? (
          <p className="py-2 text-center text-sm text-sub">{L.peekNoBadges}</p>
        ) : (
          <div className="flex items-start justify-center gap-1 sm:gap-3">
            {showcase.map(({ badge, featured }) => (
              <div key={badge.id} className="flex min-w-0 flex-1 flex-col items-center gap-1.5 text-center" style={{ maxWidth: PEEK_FEATURED_PX + 16 }}>
                {/* Same box height for every badge so the names line up. */}
                <span className="flex items-end justify-center" style={{ height: PEEK_FEATURED_PX }}>
                  <BadgeEmblem badge={badge} size={featured ? PEEK_FEATURED_PX : PEEK_BADGE_PX} />
                </span>
                <span className={cx("line-clamp-2 text-xs font-semibold leading-tight", featured ? "text-ink" : "text-sub")}>{copy.name(badge.id)}</span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* One strip of three figures between hairlines, not three boxes. */}
      <div className="grid grid-cols-3 divide-x divide-line border-y border-line text-center">
        <PeekStat label={L.rating} value={String(row.seasonMmr)} />
        <PeekStat label={L.rank} value={rank.label} />
        <PeekStat label={L.titlesShort} value={String(row.championships)} />
      </div>
    </div>
  );
}

function PeekStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="min-w-0 px-2 py-3">
      <p className="display truncate text-xl font-bold leading-none text-ink">{value}</p>
      <p className="mt-1.5 text-xs text-sub">{label}</p>
    </div>
  );
}
