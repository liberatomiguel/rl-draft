"use client";

/**
 * v2.4.16: a goal of a watched game as a video, to share. The screen keeps each game's source as the stage hands it
 * over (`MatchStage`'s `onClipSource`), so the sheet still works after the stage has moved on to the next game.
 * The video is made on the device, on request (the bundle's `recordClip`); nothing leaves it until the player
 * picks a way out.
 */

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { SITE } from "@/config/site";
import { useCopy, useUiLocale } from "@/content/copy";
import { trackEvent } from "@/lib/analytics";
import { withReferral } from "@/lib/referral";
import { shareLinkOf } from "@/lib/share/links";
import { canNativeShare, channelHref, copyTextToClipboard, downloadBlob, nativeShare, openChannel, type ShareChannel } from "@/lib/share/shareActions";
import { markShared } from "@/lib/share/shareMarks";
import { cx } from "@/lib/util";
import { useOverlayHold } from "@/store/overlayHoldStore";
import { useReferral } from "@/components/share/useReferral";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { ChevronRightIcon } from "@/components/ui/icons";
import { leaveStageFullscreen } from "./useStageFullscreen";
import { clipsSupported, loadMatchViewer, type ViewerClipGoal, type ViewerClipSource } from "./viewerApi";

/** A series keeps its last games only: each source holds a whole recording. */
const KEPT = 3;

const noSubscribe = () => () => {};

export interface ClipShare {
  /** The game `key` has been kept and has a goal to make a video of. */
  has: (key: string | number) => boolean;
  keep: (key: string | number, source: ViewerClipSource) => void;
  /** Open the sheet on the game `key`. */
  share: (key: string | number) => void;
  /** The sheet is open: the screen holds its next step meanwhile. */
  open: boolean;
  source: ViewerClipSource | null;
  close: () => void;
}

export function useClipShare(): ClipShare {
  const supported = useSyncExternalStore(noSubscribe, clipsSupported, () => false);
  const [kept, setKept] = useState<readonly (readonly [string, ViewerClipSource])[]>([]);
  const [picked, setPicked] = useState<ViewerClipSource | null>(null);
  const keep = useCallback((key: string | number, source: ViewerClipSource) => {
    setKept((list) => [...list.filter(([k]) => k !== String(key)), [String(key), source] as const].slice(-KEPT));
  }, []);
  const close = useCallback(() => setPicked(null), []);
  const of = (key: string | number) => kept.find(([k]) => k === String(key))?.[1] ?? null;
  return {
    has: (key) => supported && (of(key)?.goals.length ?? 0) > 0,
    keep,
    share: (key) => {
      const source = of(key);
      if (!source) return;
      // The sheet lives on the page, which a full screen stage would cover.
      leaveStageFullscreen();
      setPicked(source);
    },
    open: picked !== null,
    source: picked,
    close,
  };
}

type Surface = "career" | "league";

export function ClipSheet({ clips, surface, gameMode }: { clips: ClipShare; surface: Surface; gameMode: "career" | "draft" }) {
  return clips.source ? <Sheet source={clips.source} onClose={clips.close} surface={surface} gameMode={gameMode} /> : null;
}

type Step =
  | { at: "pick" }
  | { at: "recording"; goal: ViewerClipGoal; done: number }
  | { at: "done"; goal: ViewerClipGoal; blob: Blob; name: string; href: string }
  | { at: "failed"; goal: ViewerClipGoal };

/** Regulation time left, or "+" and the overtime played: as the stage's scoreboard writes it. */
function clockOf(goal: ViewerClipGoal): string {
  const s = goal.overtime ? Math.floor(goal.clock) : Math.ceil(goal.clock - 1e-4);
  return `${goal.overtime ? "+" : ""}${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

function fileName(goal: ViewerClipGoal, ext: string): string {
  const who = goal.scorer
    .normalize("NFD")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return `rocket-draft-${who || "goal"}.${ext}`;
}

function Sheet({ source, onClose, surface, gameMode }: { source: ViewerClipSource; onClose: () => void; surface: Surface; gameMode: "career" | "draft" }) {
  const { STAGE_UI: S, SHARE_UI } = useCopy();
  const locale = useUiLocale();
  const referral = useReferral(true);
  const url = withReferral(shareLinkOf(SITE.url, locale === "pt" ? "/pt" : "/", surface), referral.code);
  const native = useSyncExternalStore(noSubscribe, canNativeShare, () => false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const abort = useRef<AbortController | null>(null);
  const href = useRef<string | null>(null);
  const [step, setStep] = useState<Step>({ at: "pick" });
  const [notice, setNotice] = useState<string | null>(null);
  // Unlock pop-ups wait until the sheet closes.
  useOverlayHold("ceremony", true);

  const drop = useCallback(() => {
    abort.current?.abort();
    abort.current = null;
    if (href.current) URL.revokeObjectURL(href.current);
    href.current = null;
  }, []);
  useEffect(() => drop, [drop]);

  useEffect(() => {
    if (!notice) return;
    const t = window.setTimeout(() => setNotice(null), 3200);
    return () => window.clearTimeout(t);
  }, [notice]);

  const record = async (goal: ViewerClipGoal) => {
    drop();
    const ac = new AbortController();
    abort.current = ac;
    setNotice(null);
    setStep({ at: "recording", goal, done: 0 });
    try {
      const mod = await loadMatchViewer();
      if (!mod.recordClip) throw new Error("no videos in this bundle");
      const out = await mod.recordClip(source, goal.t, {
        brand: SITE.domain,
        canvas: canvasRef.current ?? undefined,
        signal: ac.signal,
        // In steps of 2%: a state change a picture would take from the recording.
        onProgress: (p) => setStep((s) => (s.at === "recording" && Math.round(p * 50) !== Math.round(s.done * 50) ? { ...s, done: p } : s)),
      });
      if (ac.signal.aborted) return;
      href.current = URL.createObjectURL(out.blob);
      setStep({ at: "done", goal, blob: out.blob, name: fileName(goal, out.ext), href: href.current });
    } catch {
      if (!ac.signal.aborted) setStep({ at: "failed", goal });
    }
  };
  const back = () => {
    drop();
    setNotice(null);
    setStep({ at: "pick" });
  };

  const track = (channel: ShareChannel) => {
    trackEvent("content_shared", { surface, channel, format: "clip", gameMode });
    markShared();
  };

  const done = step.at === "done" ? step : null;
  const file = done ? new File([done.blob], done.name, { type: done.blob.type }) : null;
  const sendsFile = native && file !== null && Boolean(navigator.canShare?.({ files: [file] }));
  const text = done ? S.clipText(done.goal.scorer, done.goal.teamName) : "";

  const onDownload = () => {
    if (!done) return;
    downloadBlob(done.blob, done.name);
    track("download");
    setNotice(S.saved);
  };
  const onNative = async () => {
    const outcome = await nativeShare({ text, url, title: S.shareGoal, file });
    if (outcome === "shared") track("native");
    else if (outcome === "unsupported") onDownload();
  };
  const onLink = (channel: "whatsapp" | "x" | "reddit" | "telegram") => {
    openChannel(channelHref(channel, text, url, text));
    track(channel);
  };
  const onCopy = async () => {
    const ok = await copyTextToClipboard(`${text} ${url}`);
    if (ok) track("copyText");
    setNotice(ok ? SHARE_UI.textCopied : SHARE_UI.copyFailed);
  };

  return (
    <Modal open title={S.shareGoal} onClose={onClose} wide>
      <div className="space-y-4">
        {step.at === "pick" ? (
          <ul>
            {source.goals.map((g) => (
              <li key={g.t} className="border-b border-line last:border-b-0">
                <button type="button" onClick={() => void record(g)} className="row-link px-1">
                  <span className="display w-12 shrink-0 text-base font-semibold tabular-nums text-faint">{clockOf(g)}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[15px] font-semibold text-ink">{g.scorer}</span>
                    <span className="block truncate text-[13px] text-sub">{g.assist ? S.assist(g.assist) : g.teamName}</span>
                  </span>
                  <span className="display shrink-0 text-lg font-bold tabular-nums">
                    <span className={g.team === 0 ? "text-ink" : "text-faint"}>{g.score[0]}</span>
                    <span className="text-faint">-</span>
                    <span className={g.team === 1 ? "text-ink" : "text-faint"}>{g.score[1]}</span>
                  </span>
                  <ChevronRightIcon className="row-chevron h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
        ) : null}

        {/* Always in the page, so it is there when the recording asks for it. */}
        <canvas ref={canvasRef} aria-hidden className={cx("mx-auto max-h-[52vh] max-w-full rounded-lg border border-line bg-[#070a11]", step.at !== "recording" && "hidden")} />

        {step.at === "recording" ? (
          <div className="space-y-2">
            <p className="text-[15px] font-semibold text-ink" role="status">
              {S.recording}
            </p>
            <ProgressBar value={step.done} label={S.recording} />
            <p className="text-sm text-sub">{S.recordingHint}</p>
            <Button full onClick={back}>
              {S.cancel}
            </Button>
          </div>
        ) : null}

        {done ? (
          <>
            <video src={done.href} aria-label={S.videoLabel} controls autoPlay loop muted playsInline className="mx-auto max-h-[52vh] max-w-full rounded-lg border border-line bg-[#070a11]" />
            <div className="space-y-2">
              <Button variant="primary" full size="lg" onClick={() => (sendsFile ? void onNative() : onDownload())}>
                {sendsFile ? S.shareVideo : S.downloadVideo}
              </Button>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                <Button onClick={() => onLink("whatsapp")}>{SHARE_UI.whatsapp}</Button>
                <Button onClick={() => onLink("x")}>{SHARE_UI.x}</Button>
                <Button onClick={() => onLink("reddit")}>{SHARE_UI.reddit}</Button>
                <Button onClick={() => onLink("telegram")}>{SHARE_UI.telegram}</Button>
                <Button variant="ghost" onClick={() => void onCopy()}>
                  {SHARE_UI.copyText}
                </Button>
                {sendsFile ? (
                  <Button variant="ghost" onClick={onDownload}>
                    {S.downloadVideo}
                  </Button>
                ) : null}
                <Button variant="ghost" onClick={back}>
                  {S.otherGoal}
                </Button>
              </div>
            </div>
            <p role="status" aria-live="polite" className="min-h-5 text-center text-sm text-sub">
              {notice ?? (sendsFile ? "" : S.attachHint)}
            </p>
          </>
        ) : null}

        {step.at === "failed" ? (
          <div className="space-y-3">
            <p role="alert" className="text-[15px] text-ink">
              {S.failed}
            </p>
            <div className="flex flex-wrap gap-2">
              <Button onClick={() => void record(step.goal)}>{S.retry}</Button>
              <Button variant="ghost" onClick={back}>
                {S.otherGoal}
              </Button>
            </div>
          </div>
        ) : null}
      </div>
    </Modal>
  );
}
