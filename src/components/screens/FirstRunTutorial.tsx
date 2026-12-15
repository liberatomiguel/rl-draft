"use client";

/**
 * First-launch feature tour (v1.3.1) — a short full-screen, multi-step intro to
 * what each part of the game is (draft, collection, ranks, difficulties). Shown
 * once, then dismissed (profile flag `seenTutorial`). Client-only and mounted-
 * gated, so it renders nothing on the server — zero SEO / page-speed impact.
 * Portaled to <body> so it sits above everything and isn't trapped by any
 * transformed ancestor (project pitfall: position:fixed inside an animated box).
 *
 * rc.29 (E2E DRAFT-13): skipped for a player who already finished a run (their
 * first stop was /play); it holds the daily-login calendar and the unlock
 * pop-ups behind it (they open once it is done, never stacked under it);
 * Escape skips it; the focus starts inside it and the page under it is locked.
 */

import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useCopy } from "@/content/copy";
import { cx } from "@/lib/util";
import { sfx } from "@/lib/sfx";
import { useMounted } from "@/store/useMounted";
import { useOverlayHold } from "@/store/overlayHoldStore";
import { selectTutorialDue, useProfileStore } from "@/store/profileStore";
import { Button } from "@/components/ui/Button";
import { useDialogFocus, usePageScrollLock } from "@/components/ui/dialog";

export function FirstRunTutorial() {
  const mounted = useMounted();
  const due = useProfileStore(selectTutorialDue);
  const markFlag = useProfileStore((s) => s.markFlag);
  const skipAllTours = useProfileStore((s) => s.skipAllTours);
  const { TUTORIAL: T } = useCopy();
  const [step, setStep] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const show = mounted && due;
  // OBS-01: the store reports where the tour closed (`ux_tutorial`).
  // v2.3.0: Skip (or Escape) means "no tutorials": the draft and career tours stay closed too.
  const finish = (outcome: "completed" | "skipped" = "skipped") => {
    markFlag("seenTutorial", { step: step + 1, outcome });
    if (outcome === "skipped") skipAllTours();
  };

  useOverlayHold("intro", show);
  usePageScrollLock(show);
  useDialogFocus(rootRef, show, { onEscape: () => finish("skipped") });

  if (!show) return null;

  const steps = T.steps;
  const cur = steps[step];
  const last = step === steps.length - 1;

  return createPortal(
    <div
      ref={rootRef}
      tabIndex={-1}
      style={{ outline: "none" }}
      className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={T.title}
    >
      {/* Skip sits on the non-scrolling backdrop and respects the safe-area so it
          never tucks under a notch/dynamic island on mobile (v1.4). */}
      <button
        onClick={() => finish("skipped")}
        className="absolute right-[max(1rem,env(safe-area-inset-right))] top-[max(1rem,env(safe-area-inset-top))] z-10 inline-flex min-h-11 items-center rounded-md px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-sub transition-colors hover:text-ink"
      >
        {T.skip}
      </button>

      {/* Scroll wrapper: min-h-full keeps the card centered but lets it scroll
          instead of clipping top/bottom on short (e.g. landscape) viewports. */}
      <div className="absolute inset-0 overflow-y-auto">
      <div className="flex min-h-full items-center justify-center p-6">
      <div key={step} className="rise-in w-full max-w-md text-center">
        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-2xl border border-orange/30 bg-orange/10 text-orange-bright shadow-[0_0_30px_rgba(249,115,22,0.18)]">
          <TutorialIcon name={cur.icon} />
        </div>
        <p className="kicker text-orange-bright">{T.kicker}</p>
        <h2 className="display mt-2 text-2xl font-bold uppercase tracking-wide text-ink">
          {cur.title}
        </h2>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-sub">{cur.body}</p>

        {/* Progress dots */}
        <div className="mt-7 flex items-center justify-center gap-1.5">
          {steps.map((_, i) => (
            <span
              key={i}
              className={cx(
                "h-1.5 rounded-full transition-all",
                i === step ? "w-5 bg-orange" : "w-1.5 bg-white/20",
              )}
            />
          ))}
        </div>

        <div className="mt-7 flex items-center justify-center gap-3">
          {step > 0 ? (
            <Button variant="ghost" onClick={() => setStep((s) => s - 1)}>
              {T.back}
            </Button>
          ) : null}
          <Button
            variant="primary"
            onClick={() => {
              if (last) {
                sfx.start();
                finish("completed");
              } else {
                sfx.click();
                setStep((s) => s + 1);
              }
            }}
          >
            {last ? T.done : T.next}
          </Button>
        </div>
      </div>
      </div>
      </div>
    </div>,
    document.body,
  );
}

function TutorialIcon({ name }: { name: string }) {
  const common = {
    viewBox: "0 0 24 24",
    className: "h-9 w-9",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  switch (name) {
    case "draft": // cards / picking
      return (
        <svg {...common}>
          <rect x="3" y="5" width="11" height="14" rx="2" />
          <path d="M17 7l4 1-2 12-4-1" />
        </svg>
      );
    case "career": // road to worlds / career mode
      return (
        <svg {...common}>
          <path d="M4 20c3-6 5.5-9 8-12l4-4" />
          <path d="M16 4h4v4" />
          <path d="M4 20h6" />
        </svg>
      );
    case "field": // team / pitch
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M12 4v16M3 12h18" />
          <circle cx="12" cy="12" r="2.5" />
        </svg>
      );
    case "collection": // album
      return (
        <svg {...common}>
          <path d="M4 5a2 2 0 0 1 2-2h9l5 5v11a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2Z" />
          <path d="M14 3v5h5M8 13h8M8 17h5" />
        </svg>
      );
    case "rank": // medal / ladder
      return (
        <svg {...common}>
          <circle cx="12" cy="9" r="5" />
          <path d="M8.5 13.5 7 21l5-3 5 3-1.5-7.5" />
        </svg>
      );
    case "difficulty": // flame
      return (
        <svg {...common}>
          <path d="M12 3c1 3 4 4.5 4 8a4 4 0 0 1-8 0c0-1.5.7-2.5 1.5-3.5C10.5 9 11.5 7 12 3Z" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="8.5" />
          <circle cx="12" cy="12" r="3.5" />
        </svg>
      );
  }
}
