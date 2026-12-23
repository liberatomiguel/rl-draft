"use client";

/**
 * The post, shown as it will look, with what it does. The tone drives the
 * preview (the feed's own manager post) and the figures under it, which are
 * `postEffectsOf`: the action itself run on the save and read back, so the
 * sheet never shows an effect the game does not apply. Publish posts and opens
 * the fan feed.
 */

import { localEventName, localFeedPost } from "@/components/career/clubEraUi";
import { useMemo, useState } from "react";
import type { CareerCopy } from "@/content/careerCopy";
import { managerPostForOffer } from "@/engine/career/fanFeed";
import { feedTextOf } from "@/engine/career/fanFeedText";
import type { FanTone, FeedOffer } from "@/engine/career/fanFeedTypes";
import type { CareerSave } from "@/engine/career/types";
import { cx } from "@/lib/util";
import { followersOf, postEffectsOf, type PostEffects } from "@/store/fanFeedFlow";
import { useUiLocale } from "@/content/copy";
import { compactCount } from "./FanFeedView";
import { Button } from "@/components/ui/Button";
import { Hint } from "@/components/ui/Hint";
import { Modal } from "@/components/ui/Modal";
import { Tabs } from "@/components/ui/Tabs";
import { ManagerPostBody, ProfileHeader } from "./FeedPostParts";

const TONES: FanTone[] = ["humble", "confident", "provocative"];

const pct = (p: number): string => `${p > 0 ? "+" : "−"}${Math.round(Math.abs(p) * 1000) / 10}%`;
const signed = (n: number): string => (n > 0 ? `+${n}` : n < 0 ? `−${Math.abs(n)}` : "0");

export function PostSheet({
  save,
  C,
  offer,
  open,
  onClose,
  onPublish,
  initialTone,
}: {
  save: CareerSave;
  C: CareerCopy;
  offer: FeedOffer;
  open: boolean;
  onClose: () => void;
  onPublish: (tone: FanTone) => void;
  /** rc.5: the tone picked on HQ's card (the sheet is keyed by it, so it opens on that tone). */
  initialTone?: FanTone;
}) {
  const F = C.feed;
  const U = F.ui;
  const [tone, setTone] = useState<FanTone>(initialTone ?? "humble");
  const lang = useUiLocale();
  const effects = useMemo(
    () => Object.fromEntries(TONES.map((t) => [t, postEffectsOf(save, t)])) as Record<FanTone, PostEffects | null>,
    [save],
  );
  const text = feedTextOf(localFeedPost(C, managerPostForOffer(save, offer, tone)), F);
  const fx = effects[tone];
  const followers = followersOf(save) ?? 0;

  return (
    <Modal
      open={open}
      wide
      title={U.sheetTitle}
      onClose={onClose}
      actions={
        <>
          <Button variant="ghost" onClick={onClose}>
            {U.cancel}
          </Button>
          <Button variant="primary" onClick={() => onPublish(tone)} disabled={!fx}>
            {U.publish}
          </Button>
        </>
      }
    >
      <div className="space-y-5">
        <Tabs full label={U.tone} value={tone} onChange={setTone} items={TONES.map((t) => ({ value: t, label: F.tones[t].label }))} />

        {/* The post where it will live: the club's profile and the draft under it. */}
        <div className="rounded-xl bg-bg p-4">
          <ProfileHeader
            save={save}
            C={C}
            followers={compactCount(followers, lang)}
            after={fx && fx.followers !== 0 ? { text: U.afterPost(compactCount(Math.max(0, followers + fx.followers), lang)), good: fx.followers > 0 } : null}
          />
          <div className="mt-4 border-t border-line pt-4">
            <ManagerPostBody
              save={save}
              C={C}
              text={text}
              time={U.justNow}
              moment={{ moment: offer.moment, event: localEventName(C, offer.event), opponentRef: offer.opponentRef, opponentName: offer.opponentName, us: offer.us, them: offer.them, won: offer.won }}
            />
          </div>
        </div>

        {fx ? (
          <dl>
            <Effect label={U.fx.followers} value={pct(fx.followersPct)} n={fx.followers} />
            {fx.morale !== 0 ? <Effect label={U.fx.morale} value={signed(fx.morale)} n={fx.morale} /> : null}
            {fx.board !== 0 ? <Effect label={U.fx.board} value={signed(fx.board)} n={fx.board} /> : null}
            {fx.receiptPct !== null && fx.backedUpPct !== null ? (
              <>
                <Effect label={U.fx.backedUp(offer.opponentName)} hint={U.receiptNote} value={`${pct(fx.backedUpPct)} ${U.followersLabel}`} n={fx.backedUpPct} />
                <Effect label={U.fx.receipt(offer.opponentName)} value={`${pct(fx.receiptPct)} ${U.followersLabel}`} n={fx.receiptPct} />
              </>
            ) : null}
          </dl>
        ) : null}
      </div>
    </Modal>
  );
}

function Effect({ label, hint, value, n }: { label: string; hint?: string; value: string; n: number }) {
  return (
    <div className="flex min-h-10 items-center justify-between gap-4 border-b border-line text-[15px] last:border-b-0">
      <dt className="flex items-center gap-2 text-sub">
        {label}
        {hint ? <Hint label={label}>{hint}</Hint> : null}
      </dt>
      <dd className={cx("shrink-0 font-semibold tabular-nums", n > 0 ? "text-good" : n < 0 ? "text-bad" : "text-sub")}>{value}</dd>
    </div>
  );
}
