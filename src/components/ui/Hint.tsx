"use client";

/**
 * A secondary explanation, one tap away: a small "?" beside the thing it
 * explains. Opens on click, on focus and under the pointer; Escape, a tap
 * elsewhere or a scroll closes it. Drawn on <body>, so no parent clips it.
 */

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";

const WIDTH = 260;
const GAP = 8;

export function Hint({ children, label }: { children: React.ReactNode; label: string }) {
  const id = useId();
  const ref = useRef<HTMLButtonElement>(null);
  const [at, setAt] = useState<{ left: number; top: number; above: boolean } | null>(null);
  const close = useCallback(() => setAt(null), []);
  const open = () => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    const above = r.bottom > window.innerHeight * 0.65;
    setAt({
      left: Math.max(GAP, Math.min(r.left + r.width / 2 - WIDTH / 2, window.innerWidth - WIDTH - GAP)),
      top: above ? r.top - GAP : r.bottom + GAP,
      above,
    });
  };

  const shown = at !== null;
  useEffect(() => {
    if (!shown) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") close(); };
    const onDown = (e: PointerEvent) => { if (!ref.current?.contains(e.target as Node)) close(); };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("scroll", close, true);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("scroll", close, true);
    };
  }, [shown, close]);

  return (
    <>
      <button
        ref={ref}
        type="button"
        aria-label={label}
        aria-describedby={shown ? id : undefined}
        onClick={open}
        onFocus={open}
        onBlur={close}
        onMouseEnter={open}
        onMouseLeave={close}
        className="hint-button relative inline-flex size-4 shrink-0 items-center justify-center rounded-full bg-white/10 align-middle text-[11px] font-semibold leading-none text-sub transition-colors before:absolute before:-inset-3.5 hover:text-ink"
      >
        ?
      </button>
      {at
        ? createPortal(
            <div
              id={id}
              role="tooltip"
              style={{ left: at.left, top: at.top, width: WIDTH, transform: at.above ? "translateY(-100%)" : undefined }}
              className="pointer-events-none fixed z-[70] rounded-lg bg-picked px-3 py-2.5 text-[13px] leading-snug text-ink shadow-[0_8px_24px_rgba(0,0,0,0.5)]"
            >
              {children}
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
