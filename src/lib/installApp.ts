/**
 * v2.2.1: installing Rocket Draft on a phone's home screen (the site's own
 * manifest; no store, no service worker). Android's Chrome hands the page an
 * install prompt (`beforeinstallprompt`) that the Home card replays on a
 * press; iPhone has none, so the card shows Safari's two taps. Nothing here
 * imports the dataset (shared path, #142).
 *
 * Measured: `app_install` (shown / clicked / prompt_accepted /
 * prompt_dismissed / steps / not_now / installed) and `session_started.installed`.
 */
import { registerSessionProps, trackEvent } from "./analytics";

export type InstallPlatform = "android" | "ios";

/** The phone this user agent is, for the install hint; null on a computer. */
export function installPlatformOf(userAgent: string, maxTouchPoints = 0): InstallPlatform | null {
  if (/android/i.test(userAgent)) return "android";
  if (/iphone|ipad|ipod/i.test(userAgent)) return "ios";
  // iPadOS reports a Mac; a touch screen gives it away.
  if (/macintosh/i.test(userAgent) && maxTouchPoints > 1) return "ios";
  return null;
}

/** Running from the home screen (the installed app), not in a browser tab. */
export function isStandalone(): boolean {
  try {
    return (
      window.matchMedia?.("(display-mode: standalone)").matches === true ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true
    );
  } catch {
    return false;
  }
}

/** "Not now" keeps the card away this long. */
export const INSTALL_SNOOZE_DAYS = 30;
const SNOOZE_KEY = "rocket-draft:install-hint";

export function installSnoozed(now = Date.now()): boolean {
  try {
    const at = Number(localStorage.getItem(SNOOZE_KEY));
    return Number.isFinite(at) && at > 0 && now - at < INSTALL_SNOOZE_DAYS * 86_400_000;
  } catch {
    return false;
  }
}

export function snoozeInstall(now = Date.now()): void {
  try {
    localStorage.setItem(SNOOZE_KEY, String(now));
  } catch {
    // private mode: the card comes back next visit, nothing breaks
  }
}

/** Should the Home card show: a phone, not installed, not snoozed, and a player who has played. */
export function shouldOfferInstall(s: { platform: InstallPlatform | null; standalone: boolean; snoozed: boolean; played: boolean }): boolean {
  return s.platform !== null && !s.standalone && !s.snoozed && s.played;
}

// ---------------------------------------------------------------------------
// Android's prompt, captured once per page load
// ---------------------------------------------------------------------------

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

let deferred: BeforeInstallPromptEvent | null = null;
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((l) => l());

/** Mounted once on every page (AppShell): keeps Chrome's prompt and counts installs. */
export function listenForInstall(): () => void {
  const onPrompt = (e: Event) => {
    // Chrome's own mini-bar stays away; the Home card offers it at a better moment.
    e.preventDefault();
    deferred = e as BeforeInstallPromptEvent;
    notify();
  };
  const onInstalled = () => {
    deferred = null;
    notify();
    trackEvent("app_install", { action: "installed", platform: installPlatformOf(navigator.userAgent, navigator.maxTouchPoints) ?? "other" });
  };
  window.addEventListener("beforeinstallprompt", onPrompt);
  window.addEventListener("appinstalled", onInstalled);
  return () => {
    window.removeEventListener("beforeinstallprompt", onPrompt);
    window.removeEventListener("appinstalled", onInstalled);
  };
}

export function hasInstallPrompt(): boolean {
  return deferred !== null;
}

export function subscribeInstallPrompt(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Replays Chrome's prompt; null when there is none (the card shows the menu steps instead). */
export async function runInstallPrompt(): Promise<"accepted" | "dismissed" | null> {
  const e = deferred;
  if (!e) return null;
  deferred = null;
  notify();
  try {
    await e.prompt();
    return (await e.userChoice).outcome;
  } catch {
    return null;
  }
}

// The installed app's sessions, so its retention can be read against the browser's.
registerSessionProps(() => ({ installed: typeof window === "undefined" ? null : isStandalone() }));
