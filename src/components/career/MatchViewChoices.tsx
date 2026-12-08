"use client";

/**
 * v2.2.16 (FEATURES.matchViewer): the three ways to follow a series: Results (no viewer, the coach
 * decides), Highlights (the viewer's goals and big saves, the approach is yours), Full match (the whole
 * game, the whole plan and the timeout). The wizard, the takeover and Training show it.
 *
 * `layout="row"` (v2.3.0, the career setup): three tiles, each a short muted clip of what that view
 * looks like (Miguel: "gifs mostrando como é a visualização de cada um dos modos, tocando 1 gif de cada
 * vez, sem demorar muito; ao passar o mouse em cima o hover toca o gif também"). The clips play one
 * after the other while the row is on screen; hovering or focusing a tile plays its own. Nothing plays
 * under the OS reduced-motion setting or "Reduce visual effects" (a hover still does: it is asked for).
 * Clips load only once the row is in view (preload="none", a poster frame until then). What each view
 * means (your calls, the time per game) is in the setup summary beside the row.
 *
 * `layout="stack"`: one under the other, words only (Training's side rail).
 */

import { useEffect, useRef, useState, type ComponentType } from "react";
import type { CareerCopy } from "@/content/careerCopy";
import type { MatchView } from "@/engine/career/types";
import { matchViewClipSrc } from "@/lib/assets";
import { useOsReducedMotion } from "@/lib/useOsReducedMotion";
import { cx } from "@/lib/util";
import { useSettings } from "@/store/settingsStore";
import { Badge } from "@/components/ui/Badge";
import { BoltIcon, ClipboardIcon, MonitorIcon } from "@/components/ui/icons";

const OPTIONS: readonly { id: MatchView; Icon: ComponentType<{ className?: string }>; tone: string }[] = [
  { id: "off", Icon: ClipboardIcon, tone: "text-sub" },
  { id: "highlights", Icon: BoltIcon, tone: "text-blue-bright" },
  { id: "full", Icon: MonitorIcon, tone: "text-orange-bright" },
];

/** The choice a new career starts on. */
export const MATCH_VIEW_DEFAULT: MatchView = "highlights";

/** A tile without a clip holds its turn in the sequence this long (UI pacing). */
const NO_CLIP_TURN_MS = 2500;

export function MatchViewChoices({
  C,
  label,
  value,
  onChange,
  layout = "row",
}: {
  C: CareerCopy;
  label: string;
  value: MatchView;
  onChange: (view: MatchView) => void;
  layout?: "row" | "stack";
}) {
  if (layout === "stack") return <StackChoices C={C} label={label} value={value} onChange={onChange} />;
  return <PreviewChoices C={C} label={label} value={value} onChange={onChange} />;
}

function PreviewChoices({ C, label, value, onChange }: { C: CareerCopy; label: string; value: MatchView; onChange: (view: MatchView) => void }) {
  const V = C.matchView;
  const rowRef = useRef<HTMLDivElement>(null);
  const osReduced = useOsReducedMotion();
  const reduceEffects = useSettings((s) => s.reduceEffects);
  const still = osReduced || reduceEffects;
  const [inView, setInView] = useState(false);
  const [seen, setSeen] = useState(false);
  const [turn, setTurn] = useState(0);
  const [hovered, setHovered] = useState<MatchView | null>(null);
  // The browser refused to start a clip on its own (a data saver, a low-power mode): the sequence stops
  // there, and only a hover plays.
  const [refused, setRefused] = useState(false);

  // Clips load and play only while the row is on screen.
  useEffect(() => {
    const el = rowRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) setSeen(true);
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const playing: MatchView | null = hovered ?? (still || refused || !inView ? null : OPTIONS[turn].id);
  const next = (id: MatchView) => {
    if (hovered) return;
    const i = OPTIONS.findIndex((o) => o.id === id);
    setTurn((i + 1) % OPTIONS.length);
  };

  return (
    <div ref={rowRef} className="grid gap-2.5 sm:grid-cols-3" role="radiogroup" aria-label={label}>
      {OPTIONS.map(({ id, Icon, tone }, i) => {
        const active = value === id;
        const o = V.options[id];
        return (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => {
              onChange(id);
              setTurn(i);
            }}
            onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(id)}
            onPointerLeave={() => setHovered((h) => (h === id ? null : h))}
            onFocus={() => setHovered(id)}
            onBlur={() => setHovered((h) => (h === id ? null : h))}
            className={cx(
              "panel flex min-w-0 flex-row overflow-hidden p-0 text-left transition-colors sm:flex-col",
              active ? "panel-glow-orange" : "sm:hover:!border-line-strong",
            )}
          >
            <span className="relative block w-36 shrink-0 sm:w-full">
              <ClipFrame
                view={id}
                playing={playing === id}
                warm={seen}
                loop={hovered === id}
                Icon={Icon}
                tone={tone}
                onDone={() => next(id)}
                onRefused={() => setRefused(true)}
              />
              {id === MATCH_VIEW_DEFAULT ? (
                <Badge tone="blue" className="absolute left-2 top-2 max-sm:hidden">
                  {V.recommended}
                </Badge>
              ) : null}
            </span>
            <span className="flex w-full min-w-0 flex-col justify-center gap-1 px-3 py-2.5">
              <span className="display truncate text-base font-bold text-ink">{o.title}</span>
              {id === MATCH_VIEW_DEFAULT ? (
                <Badge tone="blue" className="self-start sm:hidden">
                  {V.recommended}
                </Badge>
              ) : null}
              <span className="text-xs leading-snug text-sub">{o.watch} · {o.time}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}

/**
 * One tile's picture: the clip (16:9, muted, inline) or, without one, the view's icon. `playing`
 * starts it from the top; `onDone` passes the turn on (at the clip's end, or after NO_CLIP_TURN_MS);
 * `onRefused` reports a play the browser would not start.
 */
function ClipFrame({
  view,
  playing,
  warm,
  loop,
  Icon,
  tone,
  onDone,
  onRefused,
}: {
  view: MatchView;
  playing: boolean;
  /** The row is on screen: the poster may load. */
  warm: boolean;
  loop: boolean;
  Icon: ComponentType<{ className?: string }>;
  tone: string;
  onDone: () => void;
  onRefused: () => void;
}) {
  const clip = matchViewClipSrc(view);
  // The effect keys on the URL: matchViewClipSrc builds a new object on every render.
  const hasClip = clip !== null;
  const ref = useRef<HTMLVideoElement>(null);
  const doneRef = useRef(onDone);
  const refusedRef = useRef(onRefused);
  useEffect(() => {
    doneRef.current = onDone;
    refusedRef.current = onRefused;
  });

  useEffect(() => {
    const video = ref.current;
    if (!hasClip || !video) {
      if (!playing) return;
      const t = setTimeout(() => doneRef.current(), NO_CLIP_TURN_MS);
      return () => clearTimeout(t);
    }
    if (!playing) {
      video.pause();
      if (video.currentTime > 0) video.currentTime = 0;
      return;
    }
    video.currentTime = 0;
    // A pause before the play started rejects with AbortError: nothing to do. Any other refusal stops
    // the sequence (passing the turn on would spin through three refusals forever).
    video.play().catch((e: unknown) => {
      if (e instanceof DOMException && e.name === "AbortError") return;
      refusedRef.current();
    });
  }, [playing, hasClip]);

  return (
    <span className="relative block aspect-video w-full overflow-hidden border-line bg-raised max-sm:border-r sm:border-b" aria-hidden>
      {clip ? (
        <video
          ref={ref}
          className="absolute inset-0 h-full w-full object-cover"
          src={warm || playing ? clip.video : undefined}
          poster={warm || playing ? clip.poster : undefined}
          muted
          playsInline
          preload="none"
          loop={loop}
          disablePictureInPicture
          tabIndex={-1}
          onEnded={() => doneRef.current()}
        />
      ) : (
        <span className="absolute inset-0 flex items-center justify-center">
          <Icon className={cx("size-8", tone, playing ? "opacity-100" : "opacity-60")} />
        </span>
      )}
    </span>
  );
}

function StackChoices({ C, label, value, onChange }: { C: CareerCopy; label: string; value: MatchView; onChange: (view: MatchView) => void }) {
  const V = C.matchView;
  return (
    <div className="grid grid-cols-1 gap-2" role="radiogroup" aria-label={label}>
      {OPTIONS.map(({ id, Icon, tone }) => {
        const active = value === id;
        const o = V.options[id];
        return (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(id)}
            className={cx("panel flex flex-col p-3.5 text-left transition-colors", active ? "panel-glow-orange" : "hover:!border-line-strong")}
          >
            <span className="flex min-h-6 items-center gap-2">
              <Icon className={cx("size-5 shrink-0", tone)} />
              <span className="display text-base font-bold text-ink">{o.title}</span>
              <span className="display ml-auto text-xs font-semibold tabular-nums text-sub">{o.time}</span>
            </span>
            <span className="mt-1.5 block text-[13px] leading-snug text-ink/85">{o.line}</span>
            <span className="mt-2 flex items-baseline gap-2 text-[13px]">
              <span className="text-faint">{V.rows.calls}</span>
              <span className="display font-semibold text-ink">{o.calls}</span>
            </span>
          </button>
        );
      })}
    </div>
  );
}
