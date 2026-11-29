"use client";

/**
 * The v2.0.0 launch announcement ("Rocket Draft 2.0 is here"): what Season 1
 * brings, with real captures of the new screens. Built on the 2.0 teaser that
 * production showed before the launch (v1.4.7), same portal / focus trap.
 *
 * Shown ONCE per player (`flags.seenLaunchNotice`, synced), on the home page,
 * after the first-run tutorial. v2.0.24: only to a player who has a pre-season
 * (`legacy.preseason`): "2.0 is here" and "claim your pre-season rewards" say
 * nothing to someone who never played 1.x, and it was the second of three
 * full-screen pop-ups a newcomer had to close before seeing the game. It comes
 * BEFORE the pre-season recap: a veteran who logs in from here gets the recap
 * with the board places already synced. The primary action opens the inline
 * sign-in dialog (v1.4.8) for a guest; the secondary one goes to the changelog.
 */

import { useEffect, useRef } from "react";
import { trackEvent } from "@/lib/analytics";
import { createPortal } from "react-dom";
import { AppLink } from "@/components/ui/AppLink";
import { Button } from "@/components/ui/Button";
import { useCopy } from "@/content/copy";
import { selectTutorialDue, useProfileStore } from "@/store/profileStore";
import { useOverlayHold, useOverlayHolds } from "@/store/overlayHoldStore";
import { useMounted } from "@/store/useMounted";
import styles from "./LaunchNotice.module.css";

const ITEMS = ["design", "mobile", "career"] as const;

export function LaunchNotice() {
  const { HOME } = useCopy();
  const L = HOME.launch;
  const mounted = useMounted();
  // 2.1.0: the 2.1 update notice, once per player (synced), to anyone past the first-run tutorial.
  const seen = useProfileStore((s) => Boolean(s.flags.seenUpdate21));
  const tutorialDue = useProfileStore(selectTutorialDue);
  const markFlag = useProfileStore((s) => s.markFlag);
  const dialog = useRef<HTMLDivElement>(null);
  // 2.1.1 fix: mounted in AppShell on every game route, so it waits for a live
  // tournament or a ceremony before it opens (neither can start while it is
  // open). Its "intro" hold is a layout effect, in place before the browser
  // paints, so the login calendar (which waits one frame) never opens first.
  const busy = useOverlayHolds((s) => s.holds.live > 0 || s.holds.ceremony > 0);
  const open = mounted && !seen && !tutorialDue && !busy;
  // The login calendar, the unlock pop-ups and the pre-season recap wait behind it.
  useOverlayHold("intro", open);

  useEffect(() => {
    if (open) trackEvent("update_notice", { notice: "2.1", action: "shown" });
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        useProfileStore.getState().markFlag("seenUpdate21");
        trackEvent("update_notice", { notice: "2.1", action: "closed" });
      }
      if (e.key !== "Tab") return;
      const focusable = dialog.current?.querySelectorAll<HTMLElement>("button:not([disabled]), a[href], [tabindex='0']");
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === dialog.current)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (document.activeElement === last || document.activeElement === dialog.current)) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
      previous?.focus();
    };
  }, [open]);

  if (!open) return null;
  const close = (action: "closed" | "changelog" = "closed") => {
    markFlag("seenUpdate21");
    trackEvent("update_notice", { notice: "2.1", action });
  };

  return createPortal(
    <div className={styles.overlay}>
      <button className={styles.backdrop} onClick={() => close()} aria-label={L.close} tabIndex={-1} />
      <div ref={dialog} tabIndex={-1} role="dialog" aria-modal="true" aria-labelledby="launch-title" className={styles.dialog}>
        <header className={styles.header}>
          <span className={styles.brand}>
            ROCKET<span>DRAFT</span> <span className={styles.release}>/ 2.1</span>
          </span>
          <button className={styles.close} onClick={() => close()} aria-label={L.close}>
            ✕
          </button>
        </header>
        <div className={styles.content}>
          <div className={styles.intro}>
            <h2 id="launch-title" className="display">
              {L.title}
            </h2>
          </div>
          <section className={styles.showcase}>
            <ul className="grid gap-3 sm:grid-cols-3">
              {ITEMS.map((key) => (
                <li key={key} className="rounded-xl border border-line bg-white/[0.03] p-4">
                  <h3 className="display text-base font-bold uppercase text-ink">{L.items[key].title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-sub">{L.items[key].body}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>
        <footer className={styles.footer}>
          <div>
            <p className={styles.accountTitle}>{L.saveTitle}</p>
            <p>{L.saveBody}</p>
          </div>
          <div className={styles.actions}>
            <AppLink href="/changelog" onClick={() => close("changelog")} className={styles.secondary}>
              {L.changelog}
            </AppLink>
            <Button variant="primary" onClick={() => close()}>
              {L.play}
            </Button>
          </div>
        </footer>
      </div>
    </div>,
    document.body,
  );
}
