"use client";

/** Worlds, stories and eras: the small pieces the start, the card and the book share. */

import type { EraGoalId, SagaMode } from "@/config/sagas";
import type { SagaCopy } from "@/content/sagaCopy";
import { goalTarget, type SagaGhost, type SagaRule } from "@/engine/sagas";
import { UserOrgMark } from "@/components/career/OrgMark";
import { CountryChip } from "@/components/ui/Badge";
import { StarIcon } from "@/components/ui/icons";
import { cx } from "@/lib/util";

export const ruleName = (S: SagaCopy, r: SagaRule): string => S.rule[r.id].n(r);
export const ruleLine = (S: SagaCopy, r: SagaRule, mode: SagaMode): string => (mode === "player" ? (S.rule[r.id].me ?? S.rule[r.id].d)(r) : S.rule[r.id].d(r));
export const goalText = (S: SagaCopy, id: EraGoalId, mode: SagaMode): string => S.goal[id](goalTarget(id, mode));

/** What something is worth, up to three. */
export function Stars({ S, n, className }: { S: SagaCopy; n: number; className?: string }) {
  return (
    <span role="img" aria-label={S.card.stars(n)} className={cx("inline-flex shrink-0 gap-0.5 text-amber-300", className)}>
      {Array.from({ length: n }, (_, i) => <StarIcon key={i} className="size-4" />)}
    </span>
  );
}

export function RuleText({ S, r, mode, className }: { S: SagaCopy; r: SagaRule; mode: SagaMode; className?: string }) {
  return (
    <span className={cx("block min-w-0", className)}>
      <span className="block text-base font-bold leading-tight text-ink">{ruleName(S, r)}</span>
      <span className="mt-1 block text-sm leading-snug text-sub">{ruleLine(S, r, mode)}</span>
    </span>
  );
}

/** The champion that comes back: a club by its crest, a player by his country. */
export function GhostRow({ S, ghost, mode, regionName, className }: { S: SagaCopy; ghost: SagaGhost; mode: SagaMode; regionName: string; className?: string }) {
  return (
    <div className={cx("flex min-w-0 items-center gap-3.5", className)}>
      {mode === "manager" && ghost.crestId && ghost.colors ? (
        <UserOrgMark
          identity={{
            crestId: ghost.crestId,
            colors: { ...ghost.colors, tertiary: ghost.colors.tertiary ?? "#f5f7fa" },
            abbrev: ghost.abbrev ?? ghost.name.slice(0, 3).toUpperCase(),
            ...(ghost.realOrgRef ? { realOrgRef: ghost.realOrgRef } : {}),
          }}
          size="lg"
        />
      ) : ghost.country ? (
        <CountryChip code={ghost.country} />
      ) : null}
      <span className="min-w-0">
        <span className="display block truncate text-xl font-bold leading-tight text-ink">{ghost.name}</span>
        <span className="mt-0.5 block text-sm leading-snug text-sub">{mode === "manager" ? S.start.ghostClub(regionName, ghost.worlds) : S.start.ghostPlayer(ghost.worlds)}</span>
      </span>
    </div>
  );
}
