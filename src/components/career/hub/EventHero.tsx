"use client";

/**
 * Matchday. On the day of an event HQ's lead stops being the calendar: the
 * whole card becomes the broadcast's stage, blue, with the club on its colour
 * on one side and the opponent on theirs on the other. A day of several series
 * has no one opponent, so that side holds everyone in the event.
 */

import type { CSSProperties, ReactNode } from "react";
import type { CareerSave } from "@/engine/career/types";
import { cx } from "@/lib/util";
import { clubColorOf } from "@/lib/orgColor";
import { logoRefOf } from "@/lib/orgRef";
import { hasOrgLogo } from "@/lib/assets";
import { nameOfRef } from "@/components/career/careerUi";
import { OrgMark, orgCrestFor } from "@/components/career/OrgMark";
import { isLegendRef } from "@/engine/career/endless";
import { isLocalRef } from "@/engine/career/localScene";

/** The title of whatever takes HQ's field. */
export const FIELD_TITLE = "display text-balance text-[clamp(1.75rem,8.6vw,2.25rem)] font-bold uppercase leading-[0.95] sm:text-[2.75rem]";

export interface MatchSide {
  ref: string;
  name?: string;
  line?: string | null;
}

interface Ground {
  field: string;
  ink: string;
  tone: "dark" | "light";
  mark: "flat" | "drawn" | "crest";
}

/** Too close to tell two sides apart. */
const NEAR = 110;
const AWAY: Ground = { field: "#060a18", ink: "#ffffff", tone: "light", mark: "crest" };

/** Below this, the whole field shows, the shared mark included. */
const MIN_CRESTS = 6;

function distance(a: string, b: string): number {
  const rgb = (h: string) => [1, 3, 5].map((i) => Number.parseInt(h.slice(i, i + 2), 16));
  const [x, y] = [rgb(a), rgb(b)];
  return Math.hypot(...x.map((v, i) => v - y[i]));
}

function groundOf(save: CareerSave, ref: string): Ground {
  if (ref === "user") {
    const own = clubColorOf(save.identity);
    return logoRefOf(save.identity) ? own : { ...own, mark: "crest" };
  }
  if (ref.startsWith("fill:") || isLocalRef(ref)) {
    return { ...clubColorOf({ colors: orgCrestFor(save, ref, nameOfRef(save, ref)).colors }), mark: "crest" };
  }
  return clubColorOf({ realOrgRef: ref, colors: { primary: "" } });
}

function Side({ save, side, ground, away }: { save: CareerSave; side: MatchSide; ground: Ground; away?: boolean }) {
  return (
    <div
      className={cx("stage-side", away && "stage-side-away")}
      data-club-ink={ground.tone}
      data-mark={ground.mark}
      style={{ "--club": ground.field, color: ground.ink } as CSSProperties}
    >
      <OrgMark save={save} orgRef={side.ref} size="lg" loading="eager" className="!size-20 shrink-0 sm:!size-28" />
      <div className="min-w-0 max-w-full">
        <p className="display text-lg font-bold uppercase leading-[1.05] [overflow-wrap:anywhere] sm:text-2xl">{side.name ?? nameOfRef(save, side.ref)}</p>
        {side.line ? <p className="mt-1 text-sm font-semibold tabular-nums sm:text-base">{side.line}</p> : null}
      </div>
    </div>
  );
}

function Field({ save, refs, label }: { save: CareerSave; refs: readonly string[]; label: string }) {
  const cols = refs.length > 16 ? 6 : refs.length > 8 ? 4 : Math.max(2, Math.ceil(refs.length / 2));
  return (
    <ul
      aria-label={label}
      style={{ "--cols": cols, "--narrow": refs.length > 12 ? 4 : Math.min(cols, 3) } as CSSProperties}
      className="stage-field grid w-full grid-cols-[repeat(var(--narrow),minmax(0,1fr))] gap-1 sm:grid-cols-[repeat(var(--cols),minmax(0,1fr))] sm:gap-2"
    >
      {refs.map((ref) => (
        <li key={ref} title={nameOfRef(save, ref)} className="flex items-center justify-center py-1 sm:py-2">
          <OrgMark save={save} orgRef={ref} size="md" className={refs.length > 12 ? "!size-7 sm:!size-10" : "!size-9 sm:!size-12"} />
          <span className="sr-only">{nameOfRef(save, ref)}</span>
        </li>
      ))}
    </ul>
  );
}

/** The field as crests: the teams without a logo are left out while enough others have one. */
function crestsOf(refs: readonly string[]): readonly string[] {
  const own = refs.filter((r) => r.startsWith("fill:") || isLocalRef(r) || isLegendRef(r) || hasOrgLogo(r));
  return own.length >= MIN_CRESTS ? own : refs;
}

export function EventStage({
  save,
  title,
  stage,
  facts,
  user,
  opponent,
  field,
  fieldLabel,
  pending,
  vs,
  children,
}: {
  save: CareerSave;
  title: string;
  /** The phase of the event, on the slab. */
  stage?: string | null;
  facts: (string | null | undefined)[];
  user: MatchSide;
  /** One tie; without it the other side holds `field`. */
  opponent: MatchSide | null;
  field: readonly string[];
  fieldLabel: string;
  /** Said when there is neither an opponent nor a field yet. */
  pending: string;
  vs: string;
  /** The day's choices and its button. */
  children: ReactNode;
}) {
  const shown = facts.filter((f): f is string => Boolean(f));
  const home = groundOf(save, "user");
  const theirs = opponent ? groundOf(save, opponent.ref) : AWAY;
  const away = distance(home.field, theirs.field) < NEAR ? AWAY : theirs;
  const others = crestsOf(field.filter((r) => r !== "user"));
  return (
    <section data-tour="career-advance" className="stage rise-in">
      <header className="px-4 pt-5 sm:px-7 sm:pt-6">
        {stage ? <p className="stage-tag display">{stage}</p> : null}
        <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-2">
          <h1 className={FIELD_TITLE}>{title}</h1>
          {shown.length > 0 ? (
            <ul className="flex flex-wrap gap-x-6 gap-y-1 text-base font-semibold sm:text-lg">
              {shown.map((f) => <li key={f}>{f}</li>)}
            </ul>
          ) : null}
        </div>
      </header>

      <div className={cx("stage-arena mt-5 sm:mt-6", !opponent && "stage-arena-field")}>
        <Side save={save} side={user} ground={home} />
        {opponent ? (
          <Side save={save} side={opponent} ground={away} away />
        ) : (
          <div className="stage-side stage-side-away" style={{ "--club": AWAY.field, color: AWAY.ink } as CSSProperties}>
            {others.length > 0 ? <Field save={save} refs={others} label={fieldLabel} /> : <p className="text-center text-sm font-semibold sm:text-base">{pending}</p>}
          </div>
        )}
        {opponent ? <span className="stage-vs display">{vs}</span> : null}
      </div>

      <div className="px-4 pb-4 pt-4 sm:px-7 sm:pb-6 sm:pt-5">{children}</div>
    </section>
  );
}
