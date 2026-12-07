"use client";

/**
 * rc4 F3 (R383–R385, DESIGN-DECISIONS #339–#340): THE decision card. It draws
 * the one model (`decisionCards.ts`) for every source: the subject's mark (a
 * player's face and mood, an org's logo and stars, an event's brand and tier),
 * the category's mark and name, the title, one line of context, the one figure
 * that matters, then two to four options SIDE BY SIDE, each with its gains in
 * the good colour and its costs in the bad colour, and under them what happens
 * if no answer comes and when (or that the clock waits).
 *
 * An option is the whole tile (as the weekly insert's were): one tap answers
 * in place. The default a lapse takes is tagged on its tile. A bid or a trade
 * still opens the Market's confirm before it commits (DecisionBlock).
 */

import type { CareerCopy } from "@/content/careerCopy";
import type { CareerSave } from "@/engine/career/types";
import { cx } from "@/lib/util";
import { AppLink } from "@/components/ui/AppLink";
import { Badge } from "@/components/ui/Badge";
import { OrgMark } from "@/components/career/OrgMark";
import { TeamStars } from "@/components/career/TeamStars";
import { EventBrand, eventBrandIdOf } from "@/components/career/event/EventBrand";
import { DECISION_TITLE, TierChip } from "@/components/career/hub/hubShared";
import { MoodMark, PlayerFace } from "@/components/career/locker/lockerUi";
import { MailCategoryIcon } from "@/components/career/news/MailCategoryIcon";
import type { DecisionCardModel, DecisionLine, DecisionOption } from "./decisionCards";

/** A plus or a minus in a ring: the side a line is on, in its colour. */
function SideMark({ good }: { good: boolean }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" className={cx("mt-[3px] h-3.5 w-3.5 shrink-0", good ? "text-good" : "text-bad")} aria-hidden>
      <circle cx="8" cy="8" r="6.6" />
      <path d={good ? "M5.2 8h5.6M8 5.2v5.6" : "M5.2 8h5.6"} />
    </svg>
  );
}

function Lines({ lines, good, C }: { lines: DecisionLine[]; good: boolean; C: CareerCopy }) {
  const X = C.rc4Decisions;
  return (
    <span className="block space-y-1">
      <span className="sr-only">{good ? X.ui.gains : X.ui.costs}</span>
      {lines.map((l, i) => (
        <span key={`${l.text}-${i}`} className="flex items-start gap-1.5 text-xs leading-snug">
          <SideMark good={good} />
          <span className="min-w-0 flex-1 text-sub">{l.text}</span>
          {l.value ? <span className={cx("display shrink-0 font-bold tabular-nums", good ? "text-good" : "text-bad")}>{l.value}</span> : null}
        </span>
      ))}
    </span>
  );
}

function OptionTile({ option, C, onChoose, busy }: { option: DecisionOption; C: CareerCopy; onChoose: (o: DecisionOption) => void; busy: boolean }) {
  const X = C.rc4Decisions;
  return (
    <button
      type="button"
      disabled={busy}
      onClick={() => onChoose(option)}
      className="flex min-h-24 flex-col rounded-lg border border-line px-3.5 py-3 text-left transition-colors hover:border-orange/60 focus-visible:border-orange/60 disabled:opacity-60"
    >
      <span className="display text-[15px] font-semibold leading-snug text-ink">{option.label}</span>
      <span className="mt-2 block space-y-2">
        {option.pros.length > 0 ? <Lines lines={option.pros} good C={C} /> : null}
        {option.cons.length > 0 ? <Lines lines={option.cons} good={false} C={C} /> : null}
        {option.pros.length === 0 && option.cons.length === 0 ? <span className="block text-xs text-faint">{X.ui.nothing}</span> : null}
      </span>
      {option.lapse ? <span className="mt-auto pt-2.5 text-[11px] font-semibold uppercase tracking-[0.05em] text-faint">{X.ui.lapseTag}</span> : null}
    </button>
  );
}

function SubjectMark({ model, save }: { model: DecisionCardModel; save: CareerSave }) {
  const s = model.subject;
  // A bid for a player leads with the bidder's logo (his mood rides the kicker).
  if (s.type === "player" && s.orgRef) return <OrgMark save={save} orgRef={s.orgRef} size="lg" />;
  if (s.type === "player") return <PlayerFace overall={s.overall} />;
  if (s.type === "org" && s.orgRef) return <OrgMark save={save} orgRef={s.orgRef} size="lg" />;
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
  const X = C.rc4Decisions;
  const s = model.subject;
  const n = model.options.length;
  const orgRef = s.type === "org" ? s.orgRef : s.type === "player" ? s.orgRef : undefined;
  const stars = orgRef ? (save.world.orgs[orgRef]?.stars ?? 0) : 0;
  return (
    <div>
      {/* Header: the subject's mark, the category's mark and name (and a player's mood), the title; the figure on the right. */}
      <div className="flex items-start gap-3">
        <SubjectMark model={model} save={save} />
        <div className="min-w-0 flex-1">
          <p className="kicker flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="inline-flex items-center gap-1.5">
              <MailCategoryIcon category={model.category} className="h-4 w-4" />
              {X.category[model.category]}
            </span>
            {s.type === "player" && s.mood ? <MoodMark mood={s.mood} C={C} /> : null}
            {s.type === "event" && s.tier ? <TierChip tier={s.tier} club={s.club} /> : null}
            {model.tags.map((t) => (
              <Badge key={t.label} tone={t.tone}>
                {t.label}
              </Badge>
            ))}
          </p>
          <h2 className={cx(DECISION_TITLE, "mt-1.5")}>{model.title}</h2>
        </div>
        {model.figure ? (
          <div className="shrink-0 text-right max-sm:hidden">
            <p className="display text-2xl font-bold leading-none tabular-nums text-ink">{model.figure.value}</p>
            <p className="kicker mt-1">{model.figure.label}</p>
          </div>
        ) : null}
      </div>

      {/* One line of context; on a phone the figure joins it. */}
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-sub">
        {model.context}
        {model.figure ? (
          <span className="sm:hidden">
            {" "}
            <span className="display font-semibold text-ink">{model.figure.value}</span>
          </span>
        ) : null}
      </p>
      {stars > 0 ? <TeamStars stars={stars} size="sm" className="mt-1.5" /> : null}

      {/* The options side by side: each with its gains (good) and costs (bad). */}
      <div className={cx("mt-4 grid grid-cols-1 gap-2.5", n >= 4 ? "sm:grid-cols-2 xl:grid-cols-4" : n === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2")}>
        {model.options.map((o) => (
          <OptionTile key={o.key} option={o} C={C} onChoose={onChoose} busy={busy} />
        ))}
      </div>

      {/* What happens without an answer, and when; or that the clock waits. */}
      <div className="mt-2.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        {model.lapse ? (
          <p className="text-xs text-faint">{model.lapse}</p>
        ) : model.holds ? (
          <p className="text-xs font-semibold text-orange-bright">{X.ui.clockWaits}</p>
        ) : (
          <span />
        )}
        {model.links?.map((l) => (
          <AppLink key={l.href} href={l.href} className="text-xs font-semibold text-blue-bright underline-offset-4 hover:underline">
            {l.label}
          </AppLink>
        ))}
      </div>
    </div>
  );
}
