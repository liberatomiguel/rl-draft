"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { AppLink } from "@/components/ui/AppLink";
import { CountryChip } from "@/components/ui/Badge";
import { Button, buttonClass } from "@/components/ui/Button";
import { hasOpenDialog, subscribeToDialogs } from "@/components/ui/dialog";
import { Modal } from "@/components/ui/Modal";
import { FEATURES } from "@/config/balance";
import { useCopy } from "@/content/copy";
import { trackEvent } from "@/lib/analytics";
import { matchViewClipSrc, partnerLogoSrc } from "@/lib/assets";
import { KICKOFF_NOTICE_END, deviceInLatinAmerica, kickoffBroadcastDay } from "@/lib/kickoffNotice";
import { isNewcomerProfile, useProfileStore } from "@/store/profileStore";
import { selectHeld, useOverlayHold, useOverlayHolds } from "@/store/overlayHoldStore";
import { useMounted } from "@/store/useMounted";

const KICKOFF_SEEN_KEY = "rd:rlcs-club-kickoff-2026:seen";
const KICKOFF_DELAY_MS = 5_000;
const KICKOFF_CHECK_MS = 30_000;
const STREAMS = [
  { id: "duds", brand: "duds", country: "BR", url: "https://www.twitch.tv/dudsmelow" },
  { id: "rocketStreet", brand: "rocketstreet", country: "MX", url: "https://www.twitch.tv/rocketstreetlive" },
] as const;
const VIEWER_SHOTS = ["full", "highlights"] as const;
let lastKickoffDay: string | null = null;

function claimKickoffDay(day: string): boolean {
  if (lastKickoffDay === day) return false;
  lastKickoffDay = day;
  try {
    if (window.localStorage.getItem(KICKOFF_SEEN_KEY) === day) return false;
    window.localStorage.setItem(KICKOFF_SEEN_KEY, day);
  } catch {
    // Storage may be disabled. The in-memory marker still covers this visit.
  }
  return true;
}

export function LaunchNotice() {
  const { launch: L, kickoffLive: K } = useCopy().HOME;
  const mounted = useMounted();
  const updateDue = useProfileStore((s) => !s.flags.seenUpdate22 && !isNewcomerProfile(s));
  const held = useOverlayHolds(selectHeld);
  const hasDialog = useSyncExternalStore(subscribeToDialogs, hasOpenDialog, () => false);
  const [broadcastDay, setBroadcastDay] = useState<string | null>(null);
  const [notice, setNotice] = useState<"update" | "kickoff" | null>(null);
  useOverlayHold("intro", notice !== null);

  useEffect(() => {
    if (Date.now() >= KICKOFF_NOTICE_END || !deviceInLatinAmerica()) return;
    let interval: ReturnType<typeof setInterval> | undefined;
    const updateDay = () => {
      const now = Date.now();
      const day = kickoffBroadcastDay(now);
      setBroadcastDay(day);
      if (!day) setNotice((current) => current === "kickoff" ? null : current);
      if (now >= KICKOFF_NOTICE_END) clearInterval(interval);
    };
    const start = setTimeout(() => {
      interval = setInterval(updateDay, KICKOFF_CHECK_MS);
      updateDay();
    }, KICKOFF_DELAY_MS);
    return () => {
      clearTimeout(start);
      clearInterval(interval);
    };
  }, []);

  useEffect(() => {
    if (!mounted || notice || held || hasDialog) return;
    if (!(FEATURES.matchViewer && updateDue) && !broadcastDay) return;
    // Let the route's own dialogs and held overlays mount first.
    const frame = requestAnimationFrame(() => {
      if (selectHeld(useOverlayHolds.getState()) || hasOpenDialog()) return;
      const profile = useProfileStore.getState();
      if (FEATURES.matchViewer && !profile.flags.seenUpdate22 && !isNewcomerProfile(profile)) {
        profile.markFlag("seenUpdate22");
        setNotice("update");
        trackEvent("update_notice", { notice: "2.2", action: "shown" });
      } else if (broadcastDay && kickoffBroadcastDay(Date.now()) === broadcastDay && claimKickoffDay(broadcastDay)) {
        setNotice("kickoff");
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [mounted, notice, held, hasDialog, updateDue, broadcastDay]);

  const close = () => setNotice(null);

  if (notice === "kickoff") {
    return (
      <Modal
        open
        wide
        className="!max-w-xl"
        title={K.title}
        onClose={close}
        actions={<Button variant="primary" onClick={close}>{K.close}</Button>}
      >
        <div className="relative mb-3 overflow-hidden rounded-xl border border-line-strong bg-bg-raised">
          {/* eslint-disable-next-line @next/next/no-img-element -- optimized static tournament artwork */}
          <img
            src="/announcements/rlcs-club-kickoff.webp"
            alt=""
            width={1100}
            height={688}
            className="block aspect-[2.55/1] w-full object-cover object-top"
          />
          <span className="display absolute bottom-2 left-2 inline-flex items-center gap-1.5 rounded-sm border border-bad/40 bg-bg-raised px-2 py-1 text-xs font-semibold tracking-wider text-bad">
            <span className="h-1.5 w-1.5 rounded-full bg-bad" aria-hidden />
            {K.live}
          </span>
        </div>
        <p>{K.body}</p>
        <div className="mt-4 grid grid-cols-2 gap-2 sm:gap-3">
          {STREAMS.map(({ id, brand, country, url }) => {
            const logo = partnerLogoSrc(brand);
            return (
              <AppLink
                key={id}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => {
                  trackEvent("kickoff_stream_clicked", { channel: id });
                  close();
                }}
                className="group flex min-w-0 flex-col items-center rounded-xl border border-line-strong bg-surface text-center transition-colors hover:border-blue-bright focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-blue-bright"
              >
                <span className="card-texture flex h-20 w-full items-center justify-center rounded-t-xl bg-bg-raised sm:h-24">
                  {logo ? (
                    // eslint-disable-next-line @next/next/no-img-element -- existing partner art served through the static manifest
                    <img src={logo} alt="" width={96} height={72} className="h-14 w-20 object-contain sm:h-[4.5rem] sm:w-28" />
                  ) : null}
                </span>
                <span className="flex w-full flex-1 flex-col items-center gap-1.5 border-t border-line px-1.5 pb-2.5 pt-2.5 sm:px-3 sm:pt-3">
                  <span className="display text-[15px] font-semibold leading-tight text-ink sm:text-lg">{K[id].label}</span>
                  <span className="flex flex-wrap items-center justify-center gap-1.5 text-xs leading-tight text-sub">
                    <span className="inline-flex" aria-hidden><CountryChip code={country} /></span>
                    {K[id].language}
                  </span>
                </span>
                <span className="mb-3 mt-1 inline-flex min-h-9 items-center justify-center rounded-md border border-line-strong px-4 text-xs font-semibold text-sub transition-colors group-hover:border-blue-bright/60 group-hover:text-ink">
                  {K.watch}
                </span>
              </AppLink>
            );
          })}
        </div>
      </Modal>
    );
  }

  if (notice !== "update") return null;
  const closeUpdate = () => {
    trackEvent("update_notice", { notice: "2.2", action: "closed" });
    close();
  };

  return (
    <Modal
      open
      wide
      className="!max-w-3xl [&_h3]:text-xl sm:[&_h3]:text-2xl"
      title={L.title}
      onClose={closeUpdate}
      actions={(
        <>
          <AppLink href="/changelog" className={buttonClass()} onClick={() => {
            trackEvent("update_notice", { notice: "2.2", action: "changelog" });
            close();
          }}>{L.changelog}</AppLink>
          <Button variant="primary" onClick={closeUpdate}>{L.play}</Button>
        </>
      )}
    >
      <p className="max-w-[62ch] text-sm leading-relaxed text-sub sm:text-base">{L.intro}</p>
      <div className="mt-4 grid grid-cols-2 gap-2 sm:mt-5 sm:grid-cols-[1.35fr_1fr] sm:gap-3">
        {VIEWER_SHOTS.map((view) => {
          const preview = matchViewClipSrc(view);
          if (!preview) return null;
          return (
            <figure key={view} className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-line-strong bg-bg-raised">
              {/* eslint-disable-next-line @next/next/no-img-element -- Lightweight captures from the bundled match viewer. */}
              <img src={preview.poster} alt={L.viewer[view].alt} width={480} height={270} className="aspect-[4/3] w-full flex-1 object-cover sm:aspect-video" />
              <figcaption className="display flex min-h-11 items-center border-t border-line px-2.5 py-2 text-xs font-semibold leading-tight text-ink sm:px-3 sm:text-sm">{L.viewer[view].label}</figcaption>
            </figure>
          );
        })}
      </div>
      <ul className="mt-4 divide-y divide-line border-y border-line">
        {L.notes.map((note) => (
          <li key={note} className="flex gap-2.5 py-2.5 sm:px-1">
            <span aria-hidden className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-[1px] bg-orange-bright" />
            {note}
          </li>
        ))}
      </ul>
    </Modal>
  );
}
