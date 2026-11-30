"use client";

/**
 * v2.2.1: the Home's "install the app" card, phones only (hidden from sm up).
 * It waits until the player has played (a finished run or a career), never on
 * a first visit, and "Not now" keeps it away for INSTALL_SNOOZE_DAYS. Android
 * replays Chrome's install prompt; iPhone, and an Android Chrome that has not
 * offered one, get the two taps in a sheet. A quiet board: the screen's filled
 * buttons stay the two modes.
 */

import { useEffect, useState, useSyncExternalStore } from "react";
import { useCopy } from "@/content/copy";
import { trackEvent } from "@/lib/analytics";
import {
  hasInstallPrompt,
  installPlatformOf,
  installSnoozed,
  isStandalone,
  runInstallPrompt,
  shouldOfferInstall,
  snoozeInstall,
  subscribeInstallPrompt,
  type InstallPlatform,
} from "@/lib/installApp";
import { buttonClass } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";

export function InstallAppCard({ played }: { played: boolean }) {
  const { HOME } = useCopy();
  const I = HOME.install;
  const [platform, setPlatform] = useState<InstallPlatform | null>(null);
  const [hidden, setHidden] = useState(true);
  const [steps, setSteps] = useState(false);
  const canPrompt = useSyncExternalStore(subscribeInstallPrompt, hasInstallPrompt, () => false);

  // Read the device after mount (the static HTML has no card), deferred a tick (React Compiler rule).
  useEffect(() => {
    const t = window.setTimeout(() => {
      const p = installPlatformOf(navigator.userAgent, navigator.maxTouchPoints);
      setPlatform(p);
      setHidden(!shouldOfferInstall({ platform: p, standalone: isStandalone(), snoozed: installSnoozed(), played }));
    }, 0);
    return () => window.clearTimeout(t);
  }, [played]);

  const visible = !hidden && platform !== null;
  useEffect(() => {
    if (visible) trackEvent("app_install", { action: "shown", platform: platform! });
  }, [visible, platform]);

  if (!visible || !platform) return null;

  const install = async () => {
    trackEvent("app_install", { action: "clicked", platform });
    if (platform === "android" && canPrompt) {
      const outcome = await runInstallPrompt();
      if (outcome) {
        trackEvent("app_install", { action: outcome === "accepted" ? "prompt_accepted" : "prompt_dismissed", platform });
        if (outcome === "accepted") setHidden(true);
        return;
      }
    }
    trackEvent("app_install", { action: "steps", platform });
    setSteps(true);
  };
  const notNow = () => {
    snoozeInstall();
    trackEvent("app_install", { action: "not_now", platform });
    setHidden(true);
  };
  const lines = platform === "ios" ? I.stepsIos : I.stepsAndroid;

  return (
    <>
      <section className="panel flex items-center gap-3 p-4 sm:hidden">
        {/* eslint-disable-next-line @next/next/no-img-element -- the app's own icon, a static file */}
        <img src="/apple-icon.png" alt="" width={44} height={44} className="h-11 w-11 shrink-0 rounded-[10px]" />
        <div className="min-w-0 flex-1">
          <p className="display text-[15px] font-semibold text-ink">{I.title}</p>
          <p className="mt-0.5 text-xs leading-snug text-sub">{I.body}</p>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1">
          <button type="button" onClick={install} className={buttonClass("secondary", "sm")}>
            {I.action}
          </button>
          <button type="button" onClick={notNow} className="min-h-8 px-1 text-xs text-faint underline-offset-4 hover:text-sub hover:underline">
            {I.notNow}
          </button>
        </div>
      </section>
      <Modal open={steps} title={I.stepsTitle} onClose={() => setSteps(false)}>
        <ol className="space-y-2 text-sm leading-relaxed text-sub">
          {lines.map((line, i) => (
            <li key={i} className="flex gap-3">
              <span className="display w-4 shrink-0 font-bold text-ink">{i + 1}</span>
              <span>{line}</span>
            </li>
          ))}
        </ol>
        <p className="mt-3 text-xs text-faint">{I.stepsNote}</p>
      </Modal>
    </>
  );
}
