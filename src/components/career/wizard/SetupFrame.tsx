"use client";

/**
 * The frame of creating a career, shared by founding a club and taking one
 * over: the question and its answers on the left, and on the right the club as
 * it stands, on its own field, with the one button. On a phone the field is a
 * band over the answers and the button stays on the bottom edge.
 */

import type { ReactNode } from "react";
import { cx } from "@/lib/util";
import { ClubField } from "@/components/career/ClubField";
import { UserOrgMark, type UserOrgIdentity } from "@/components/career/OrgMark";
import { Button } from "@/components/ui/Button";
import { HeavyTap } from "@/components/ui/HeavyTap";
import { ArrowLeftIcon } from "@/components/ui/icons";

/** The way back, always in the same place: over the title. */
export function BackButton({ onClick, label, className }: { onClick: () => void; label: string; className?: string }) {
  return (
    <button type="button" onClick={onClick} className={cx("-ml-1 flex min-h-11 shrink-0 items-center gap-1.5 px-1 text-sm font-semibold text-sub transition-colors hover:text-ink", className)}>
      <ArrowLeftIcon className="size-4 shrink-0" />
      {label}
    </button>
  );
}

/** The club's mark on the page's own dark, so any crest or logo reads on any field. */
export function MarkPlate({ identity, className, markClassName }: { identity: UserOrgIdentity; className?: string; markClassName?: string }) {
  return (
    <span className={cx("grid shrink-0 place-items-center rounded-2xl bg-bg", className)}>
      <UserOrgMark key={identity.realOrgRef ?? "crest"} identity={identity} size="xl" loading="eager" className={markClassName} />
    </span>
  );
}

export interface SetupFact {
  label: string;
  value: ReactNode;
}

export function SetupFrame({
  identity,
  name,
  namePending,
  facts,
  action,
  children,
}: {
  identity: UserOrgIdentity;
  name: string;
  /** What stands in the name's place until there is one. */
  namePending?: string;
  facts: readonly SetupFact[];
  action: { label: string; run: () => void; disabled?: boolean };
  children: ReactNode;
}) {
  return (
    <>
      <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-8">
        <div className="min-w-0">{children}</div>
        <div className="sticky top-16 z-20 max-lg:order-first lg:top-20">
        <ClubField identity={identity} markClassName="-right-6 -top-8 size-40 lg:-right-16 lg:-top-16 lg:size-80">
          <div className="flex items-center gap-3 p-3 lg:min-h-[30rem] lg:flex-col lg:items-stretch lg:gap-0 lg:p-6">
            <MarkPlate identity={identity} className="size-16 lg:size-32" markClassName="max-lg:!size-12" />
            <p className={cx("display min-w-0 text-2xl font-bold uppercase leading-none [overflow-wrap:anywhere] lg:mt-5 lg:text-[2.25rem]", !name && "opacity-55")}>{name || namePending}</p>
            <dl className="mt-auto space-y-1.5 pt-6 text-[15px] max-lg:hidden">
              {facts.map((f) => (
                <div key={f.label} className="flex items-baseline justify-between gap-4">
                  <dt className="shrink-0">{f.label}</dt>
                  <dd className="min-w-0 truncate text-right font-bold">{f.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-5 max-lg:hidden">
              <HeavyTap className="club-button w-full" onClick={action.run} disabled={action.disabled}>{action.label}</HeavyTap>
            </div>
          </div>
        </ClubField>
        </div>
      </div>
      <div className="action-dock mt-6 lg:hidden">
        <Button heavy variant="primary" size="lg" full onClick={action.run} disabled={action.disabled}>{action.label}</Button>
      </div>
    </>
  );
}

/** One answer among equals: its name, and what it holds under it. */
export function ChoiceTile({
  active,
  onPick,
  label,
  className,
  dataRef,
  focusable = true,
  onKeyDown,
  children,
}: {
  active: boolean;
  onPick: () => void;
  label?: string;
  className?: string;
  /** The answer's id, for a group that moves with the arrow keys. */
  dataRef?: string;
  focusable?: boolean;
  onKeyDown?: (e: React.KeyboardEvent<HTMLButtonElement>) => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={active}
      aria-label={label}
      data-ref={dataRef}
      tabIndex={focusable ? undefined : -1}
      onClick={onPick}
      onKeyDown={onKeyDown}
      className={cx("min-h-14 min-w-0 rounded-xl p-4 text-left transition-colors", active ? "picked" : "bg-surface hover:bg-white/[0.07]", className)}
    >
      {children}
    </button>
  );
}
