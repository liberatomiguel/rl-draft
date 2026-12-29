"use client";

/**
 * THE decision card (rc4 F3, R383–R385). It draws the one model
 * (`decisionCards.ts`) for every source: who it is about, the title, the one
 * line the player needs, then two to four equal tiles, each with what it gives
 * and what it costs. A tile is the answer: one tap takes it (a sale or a trade
 * still opens its confirm). What a silence does sits behind the title's "?".
 */

import type { CareerCopy } from "@/content/careerCopy";
import type { CareerSave } from "@/engine/career/types";
import { cx } from "@/lib/util";
import { AppLink } from "@/components/ui/AppLink";
import { Badge } from "@/components/ui/Badge";
import { Hint } from "@/components/ui/Hint";
import { ChevronRightIcon } from "@/components/ui/icons";
import { OrgMark } from "@/components/career/OrgMark";
import { EventBrand, eventBrandIdOf } from "@/components/career/event/EventBrand";
import { DECISION_TITLE } from "@/components/career/hub/hubShared";
import { MoodMark, PlayerFace } from "@/components/career/locker/lockerUi";
import type { DecisionCardModel, DecisionLine, DecisionOption } from "./decisionCards";

function Lines({ lines, good, C }: { lines: readonly DecisionLine[]; good: boolean; C: CareerCopy }) {
  const tone = good ? "text-good" : "text-bad";
  return (
    <>
      <span className="sr-only">{good ? C.rc4Decisions.ui.gains : C.rc4Decisions.ui.costs}</span>
      {lines.map((l, i) => (
        <span key={`${l.text}-${i}`} className="flex items-baseline gap-2 text-[13px] leading-snug sm:text-sm">
          <span aria-hidden className={cx("w-3 shrink-0 text-center font-bold", tone)}>{good ? "+" : "−"}</span>
          <span className="min-w-0 flex-1 text-sub">{l.text}</span>
          {l.value ? <span className={cx("shrink-0 font-bold tabular-nums", tone)}>{l.value}</span> : null}
        </span>
      ))}
    </>
  );
}

/** The answers side by side, all the same size. */
export function OptionGrid({ n, children }: { n: number; children: React.ReactNode }) {
  return (
    <div className={cx("mt-5 grid grid-cols-1 gap-1.5 max-sm:mt-2.5 sm:gap-3", n >= 4 ? "sm:grid-cols-2 lg:grid-cols-4" : n === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2")}>
      {children}
    </div>
  );
}

/** One answer: the whole tile is the button. */
export function OptionTile({
  C,
  label,
  pros = [],
  cons = [],
  onClick,
  disabled,
}: {
  C: CareerCopy;
  label: string;
  pros?: readonly DecisionLine[];
  cons?: readonly DecisionLine[];
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className="group flex min-h-14 min-w-0 flex-col rounded-xl bg-ink/[0.08] p-4 text-left max-sm:min-h-11 max-sm:px-3 max-sm:py-2 transition-colors hover:bg-ink/[0.15] disabled:opacity-50"
    >
      <span className="flex w-full items-center justify-between gap-3">
        <span className="display text-base font-bold leading-tight text-ink sm:text-lg">{label}</span>
        <ChevronRightIcon className="size-4 shrink-0 text-faint transition-colors group-hover:text-ink" />
      </span>
      {pros.length + cons.length > 0 ? (
        <span className="mt-3 block w-full space-y-1.5 max-sm:mt-1 max-sm:space-y-0">
          {pros.length > 0 ? <Lines lines={pros} good C={C} /> : null}
          {cons.length > 0 ? <Lines lines={cons} good={false} C={C} /> : null}
        </span>
      ) : null}
    </button>
  );
}

function SubjectMark({ model, save }: { model: DecisionCardModel; save: CareerSave }) {
  const s = model.subject;
  if (s.type === "player") {
    return (
      <span className="flex shrink-0 items-center gap-2">
        <PlayerFace overall={s.overall} />
        {s.orgRef ? <OrgMark save={save} orgRef={s.orgRef} size="md" className="max-sm:hidden" /> : null}
      </span>
    );
  }
  if (s.type === "org" && s.orgRef) return <OrgMark save={save} orgRef={s.orgRef} size="md" className="shrink-0" />;
  if (s.type === "event" && eventBrandIdOf(s.brand)) return <EventBrand name={s.brand} size="lg" />;
  return null;
}

export function DecisionCard({
  save,
  C,
  model,
  onChoose,
  busy = false,
}: {
  save: CareerSave;
  C: CareerCopy;
  model: DecisionCardModel;
  onChoose: (option: DecisionOption) => void;
  busy?: boolean;
}) {
  const s = model.subject;
  // Only what makes this one unusual (a Blockbuster, an emergency sale) wears a badge.
  const tags = model.tags.filter((t) => t.tone !== "blue");
  return (
    <div>
      <div className="flex items-center gap-3 sm:gap-4">
        <SubjectMark model={model} save={save} />
        <div className="min-w-0 flex-1">
          {tags.length > 0 ? <p className="mb-1.5 flex flex-wrap gap-1.5">{tags.map((t) => <Badge key={t.label} tone={t.tone}>{t.label}</Badge>)}</p> : null}
          <h2 className={cx(DECISION_TITLE, "text-balance")}>
            {model.title}
            {model.lapse ? <span className="ml-2 inline-flex align-middle"><Hint label={model.title}>{model.lapse}</Hint></span> : null}
          </h2>
        </div>
        {model.kind === "talk" && s.type === "player" && s.mood ? <MoodMark mood={s.mood} C={C} className="max-sm:hidden" /> : null}
      </div>
      {model.restates ? null : <p className="mt-3 text-[15px] leading-snug text-sub max-sm:mt-1.5 max-sm:text-sm">{model.context}</p>}
      <OptionGrid n={model.options.length}>
        {model.options.map((o) => (
          <OptionTile key={o.key} C={C} label={o.label} pros={o.pros} cons={o.cons} onClick={() => onChoose(o)} disabled={busy} />
        ))}
      </OptionGrid>
      {model.links?.map((l) => (
        <AppLink key={l.href} href={l.href} className="mt-3 inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-sub transition-colors hover:text-ink">
          {l.label}
          <ChevronRightIcon className="size-4" />
        </AppLink>
      ))}
    </div>
  );
}
