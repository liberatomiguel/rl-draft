"use client";

/**
 * Road to Worlds — the career shell (v1.5).
 *
 * Client half of the /career route group, rendered by the server
 * `layout.tsx` — which already 404s the whole group when FEATURES.careerMode
 * is off, so the shell only ever renders with the flag ON.
 *
 * Guards the route group: no saves → the creation wizard; saves but none
 * active → the slot picker. Renders the persistent CareerTopBar everywhere
 * except the wizard. The careerStore is PERSISTENT — AppShell's leave-run
 * clearing never touches it.
 */

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useLayoutEffect, useState } from "react";
import { useCareerNavigation, finishCareerNavigation } from "@/components/career/careerNavigation";
import { useCareerCopy } from "@/content/careerCopy";
import { pendingDecisionsOf } from "@/store/careerDecisions";
import { SponsorDecisionPrompt } from "@/components/career/sponsors/SponsorDecisionPrompt";
import { useMounted } from "@/store/useMounted";
import { useCareerStore } from "@/store/careerStore";
import { newCareerHref } from "@/lib/careerEntry";
import { CareerAutopilot } from "@/components/career/CareerAutopilot";
import { SponsorAutoBootcamp } from "@/components/career/sponsors/SponsorAutoBootcamp";
import { CareerAnnouncement } from "@/components/career/news/CareerAnnouncement";
import { CareerToaster } from "@/components/career/CareerToaster";
import { CareerTopBar } from "@/components/career/CareerTopBar";
import { CareerTour } from "@/components/career/tour/CareerTour";
import { ScrimBroadcast } from "@/components/career/ScrimBroadcast";
import { MoneyNoticeModal } from "@/components/career/MoneyNoticeModal";
import { TrainingReportModal } from "@/components/career/training/TrainingReportModal";
import { useCareerCloudStore } from "@/store/careerCloudStore";
import { CareerCloudSync } from "@/components/career/cloud/CareerCloudSync";
import { CloudNotices } from "@/components/career/cloud/CloudNotices";
import { MandatePrompt } from "@/components/career/board/MandateParts";
import { pendingMandateOf } from "@/store/boardFlow";
import { clubColorOf } from "@/lib/orgColor";
import { useLiveLocked } from "@/components/career/liveLock";

// Full-screen routes without the career top bar. EXACT match — "/career/news"
// must NOT be caught by a "/career/new" prefix (that hid the nav in the inbox).
// v2.2 Pro (R150): the player career has its own screens and save, so the manager guards skip it.
const BARE_ROUTES = ["/career/new", "/career/saves", "/career/pro"];
const isBareRoute = (pathname: string | null): boolean =>
  BARE_ROUTES.some((r) => pathname === r || pathname?.startsWith(`${r}/`));

/**
 * v2.0 (P1): the shell's placeholder — the top bar's footprint and a few panels, in the
 * pulse the screens' own skeletons use (HubScreen). Shapes only: no text, no data, nothing
 * to translate. `bar` is off on the wizard and the slot picker, which have no top bar.
 */
function CareerSkeleton({ bar }: { bar: boolean }) {
  const block = "animate-pulse rounded-2xl bg-white/5";
  return (
    <div className="min-h-[60vh] pb-20 md:pb-8" aria-busy>
      {bar ? <div className="h-12 bg-raised sm:hidden" /> : null}
      <div className="mx-auto max-w-6xl px-3 py-4 sm:px-4">
        <div className={`h-72 ${block}`} />
        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className={`h-72 lg:col-span-2 ${block}`} />
          <div className={`h-72 ${block}`} />
        </div>
      </div>
    </div>
  );
}

export function CareerShell({ children }: { children: React.ReactNode }) {
  const C = useCareerCopy();
  const mounted = useMounted();
  const router = useRouter();
  const pathname = usePathname();
  const destination = useCareerNavigation(s => s.destination);
  useLayoutEffect(() => { if (destination === pathname) finishCareerNavigation(); }, [destination, pathname]);
  useEffect(() => {
    if (!destination) return;
    const timer = setTimeout(finishCareerNavigation, 8000);
    return () => clearTimeout(timer);
  }, [destination]);
  const slots = useCareerStore((s) => s.slots);
  const activeSlot = useCareerStore((s) => s.activeSlot);

  const save = activeSlot === null ? null : slots[activeSlot];
  // The board's package comes first (v2.2): the sponsor popup waits until it is answered.
  const boardFirst = save ? pendingDecisionsOf(save).some(d => d.kind === "board") : false;
  const sponsor = save && !boardFirst ? pendingDecisionsOf(save).find(d => d.kind === "sponsor" && !d.parked) : null;
  // v2.2 MANDATE: on HQ and Board, the mandate renders inline in the page so it
  // does not fire a redundant full-screen modal on Day 1. The modal fallback only
  // covers other routes if the player navigated away before acknowledging it.
  const mandatePending = save ? pendingMandateOf(save) !== null : false;
  const mandateInlineHere = pathname === "/career" || pathname === "/career/board";
  const showMandateModal = mandatePending && !mandateInlineHere;
  // Sponsors render inline on HQ and in Finances; only pop a modal on deadline day
  // when the player is away from both screens so normal browsing is never interrupted.
  const showSponsorModal = Boolean(
    sponsor && save && !sponsor.canWait && pathname !== "/career" && pathname !== "/career/finances",
  );
  const hasAnySave = slots.some(Boolean);
  const hasActive = activeSlot !== null && Boolean(slots[activeSlot]);
  const bare = isBareRoute(pathname);
  const live = useLiveLocked();

  // With nothing here, the account speaks first: a new device may be about to get its careers.
  const [asked, setAsked] = useState(false);
  useEffect(() => void useCareerCloudStore.getState().ready().then(() => setAsked(true)), []);

  useEffect(() => {
    if (!mounted) return;
    if (bare) return;
    if (!hasAnySave) {
      if (!asked) return;
      // v2.0.33: a newcomer from the search pages keeps their ?start=quick.
      router.replace(newCareerHref(window.location.search));
      return;
    }
    if (!hasActive) {
      router.replace("/career/saves");
    }
  }, [mounted, bare, hasAnySave, hasActive, asked, router]);

  // v0.3 mobile fix: switching career screens always lands at the top —
  // Next preserves scroll on client nav, which read as broken on phones.
  // A layout effect, so it runs before any screen's own mount-time scroll
  // (passive effects run child-first: the Calendar's jump to the current month
  // must land last, now that screens render their content on the first pass).
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  // rc.2: leaving a screen pauses the clock — autoplay only runs while the
  // player is looking at the hub.
  const setAutoAdvance = useCareerStore((s) => s.setAutoAdvance);
  useEffect(() => {
    setAutoAdvance(false);
  }, [pathname, setAutoAdvance]);

  // While a career is open its bar sits under the site's, and the site's footer and
  // bottom nav are off (globals.css reads this attribute). The wizard and the slot
  // picker keep the site's.
  const chrome = mounted && !bare && hasActive;
  useLayoutEffect(() => {
    if (!chrome) return;
    document.documentElement.dataset.career = "on";
    document.documentElement.dataset.oneBar = "on";
    return () => {
      delete document.documentElement.dataset.career;
      delete document.documentElement.dataset.oneBar;
    };
  }, [chrome]);

  // The club's colour on every career screen, portals included (`--club`, globals.css).
  const club = chrome && save ? clubColorOf(save.identity) : null;
  const field = club?.field;
  const ink = club?.ink;
  const accent = club?.accent;
  const tone = club?.tone;
  useLayoutEffect(() => {
    if (!field || !ink || !accent || !tone) return;
    const root = document.documentElement;
    root.style.setProperty("--club", field);
    root.style.setProperty("--club-ink", ink);
    root.style.setProperty("--club-accent", accent);
    root.dataset.clubInk = tone;
    return () => {
      root.style.removeProperty("--club");
      root.style.removeProperty("--club-ink");
      root.style.removeProperty("--club-accent");
      delete root.dataset.clubInk;
    };
  }, [field, ink, accent, tone]);

  // SSR-safe skeleton until the persisted store hydrates. v2.0 (P1): a drawn one. The shell was
  // an empty block for as long as the career's JavaScript took to start (one to two seconds on a
  // phone) and again while the next career screen loaded; the page looked stuck.
  if (!mounted) {
    // The site's own header stands in the bar's place until then.
    return <CareerSkeleton bar={false} />;
  }
  if (destination && destination !== pathname) return <CareerSkeleton bar />;
  if (!bare && !hasActive) return <CareerSkeleton bar={false} />;

  return (
    // No box on a phone: it outlives the wizard, and would count as moved when the site's bar goes.
    <div className="max-sm:contents sm:pb-4 md:pb-8">
      {/* v2.0.26: the cloud save. The sync and its notices run on every career route, the picker included. */}
      <CareerCloudSync />
      <CloudNotices />
      {!bare && hasActive ? (
        <>
          <ScrimBroadcast />
          <CareerAutopilot />
          <CareerToaster />
          {/* T1 (v2.0): the guided tour and its help button. */}
          <CareerTour />
          <CareerAnnouncement />
          <SponsorAutoBootcamp />
          {/* rc.34: the money notice (the emergency loan, its deadline) on every career screen. */}
          {showMandateModal ? <MandatePrompt /> : showSponsorModal && sponsor && save ? <SponsorDecisionPrompt key={sponsor.id} save={save} C={C} canWait={sponsor.canWait} onSign={id => useCareerStore.getState().chooseSponsor(id)} onLater={() => useCareerStore.getState().parkDecision(sponsor.id)} /> : <MoneyNoticeModal />}
          {/* rc.35 (front T): a finished training cycle's results, once per cycle. */}
          {!showSponsorModal && !showMandateModal ? <TrainingReportModal /> : null}
        </>
      ) : null}
      {!bare && hasActive ? (
        <div className={live ? undefined : "career-frame"}>
          <CareerTopBar />
          <div className="min-w-0">{children}</div>
        </div>
      ) : (
        children
      )}
    </div>
  );
}
