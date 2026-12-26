"use client";

/**
 * v2.3 friends league: the two ways to play with friends, on top of /league and
 * /duel, the league first (Miguel, 18/12). Two small cards in the card stock: the one on screen is pressed (its
 * hairline orange), the other is a link. Light: no dataset.
 */

import { FEATURES, LEAGUE } from "@/config/balance";
import { useCopy } from "@/content/copy";
import { cx } from "@/lib/util";
import { sfx } from "@/lib/sfx";
import { AppLink } from "@/components/ui/AppLink";
import { Badge } from "@/components/ui/Badge";

export function FriendsModes({ current, className }: { current: "duel" | "league"; className?: string }) {
  const { LEAGUE_UI: L } = useCopy();
  if (!FEATURES.friendsLeague) return null;
  const items = [
    { key: "league" as const, href: "/league", name: L.pickLeague, hint: L.pickLeagueHint, figure: `${LEAGUE.maxTeams}` },
    { key: "duel" as const, href: "/duel", name: L.pickDuel, hint: L.pickDuelHint, figure: "1v1" },
  ];
  return (
    <nav aria-label={L.friendsLabel} className={cx("grid grid-cols-2 gap-2 sm:gap-3", className)}>
      {items.map((it) => {
        const on = it.key === current;
        return (
          <AppLink
            key={it.key}
            href={it.href}
            aria-current={on ? "page" : undefined}
            onClick={() => (on ? undefined : sfx.click())}
            className={cx(
              "card-texture flex min-h-11 min-w-0 items-center gap-3 rounded-xl border px-3 py-2.5 transition-colors max-sm:py-1.5 sm:px-4 sm:py-3",
              on ? "border-orange bg-orange/[0.06]" : "border-line bg-surface hover:border-line-strong",
            )}
          >
            <span className={cx("display w-10 shrink-0 text-center text-xl font-bold tabular-nums sm:text-2xl", on ? "text-ink" : "text-sub")} aria-hidden>
              {it.figure}
            </span>
            <span className="min-w-0">
              <span className="flex items-center gap-2">
                <span className={cx("display text-[15px] font-semibold uppercase tracking-[0.05em]", on ? "text-ink" : "text-sub")}>{it.name}</span>
                {it.key === "league" ? <Badge tone="orange">{L.newTag}</Badge> : null}
              </span>
              <span className="mt-0.5 block text-xs text-faint max-sm:hidden sm:truncate">{it.hint}</span>
            </span>
          </AppLink>
        );
      })}
    </nav>
  );
}
