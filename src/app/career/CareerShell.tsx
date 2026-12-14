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
import { useEffect, useLayoutEffect } from "react";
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
import { CareerCloudSync } from "@/components/career/cloud/CareerCloudSync";
import { CareerCloudConflict } from "@/components/career/cloud/CareerCloudConflict";
import { CareerCloudToast } from "@/components/career/cloud/CareerCloudToast";
import { MandatePrompt } from "@/components/career/board/MandateParts";
import { pendingMandateOf } from "@/store/boardFlow";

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
      {bar ? (
        <div className="border-b border-line">
          <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-3 sm:px-4">
            <div className="h-9 w-9 animate-pulse rounded-lg bg-white/5" />
            <div className="h-8 w-32 animate-pulse rounded-lg bg-white/5" />
            <div className="h-9 w-24 animate-pulse rounded-lg bg-white/5" />
          </div>
          <div className="mx-auto max-w-6xl px-3 pb-1.5 sm:px-4">
            <div className="h-7 animate-pulse rounded-md bg-white/5" />
          </div>
        </div>
      ) : null}
      <div className="mx-auto max-w-6xl px-3 py-5 sm:px-4">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="space-y-4 lg:col-span-2">
            <div className={`h-60 ${block}`} />
            <div className={`h-24 ${block}`} />
            <div className={`h-28 ${block}`} />
          </div>
          <div className="hidden space-y-4 lg:block">
            <div className={`h-20 ${block}`} />
            <div className={`h-48 ${block}`} />
            <div className={`h-36 ${block}`} />
          </div>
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

  useEffect(() => {
    if (!mounted) return;
    if (bare) return;
    if (!hasAnySave) {
      // v2.0.33: a newcomer from the search pages keeps their ?start=quick.
      router.replace(newCareerHref(window.location.search));
      return;
    }
    if (!hasActive) {
      router.replace("/career/saves");
    }
  }, [mounted, bare, hasAnySave, hasActive, router]);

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

  // Mobile redesign, stage 3: while the career's own chrome is up, a phone shows
  // one bar on top (the career's; the site header scrolls away) and one on the
  // bottom (the career's tabs, in place of the site nav). The rules hang on
  // this attribute in globals.css; the wizard and the slot picker keep the site's.
  const chrome = mounted && !bare && hasActive;
  useEffect(() => {
    if (!chrome) return;
    document.documentElement.dataset.career = "on";
    return () => {
      delete document.documentElement.dataset.career;
    };
  }, [chrome]);

  // SSR-safe skeleton until the persisted store hydrates. v2.0 (P1): a drawn one. The shell was
  // an empty block for as long as the career's JavaScript took to start (one to two seconds on a
  // phone) and again while the next career screen loaded; the page looked stuck.
  if (!mounted) {
    return <CareerSkeleton bar={!bare} />;
  }
  if (destination && destination !== pathname) return <CareerSkeleton bar />;
  if (!bare && !hasActive) return <CareerSkeleton bar={false} />;

  return (
    <div className="pb-4 md:pb-8">
      {/* v2.0.26: the cloud save. The sync and its notices run on every career route, the picker included. */}
      <CareerCloudSync />
      <CareerCloudConflict />
      <CareerCloudToast />
      {!bare && hasActive ? (
        <>
          <CareerTopBar />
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
      {children}
    </div>
  );
}
