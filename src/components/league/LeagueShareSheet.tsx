"use client";

/**
 * The share sheet of a finished Friends League (Miguel, 18/12): the result as an image (post and story, the run's
 * renderer) with a link to the game. A friend shares their own place; a screen with no seat shares the champion.
 */

import { useMemo } from "react";
import { SITE } from "@/config/site";
import { useCopy, useUiLocale } from "@/content/copy";
import type { LeagueEntrant, LeagueSetup } from "@/engine/league/leagueRules";
import type { LeagueResult } from "@/engine/league/leagueSim";
import { resolveShareFonts } from "@/lib/share/canvasKit";
import { buildLeagueShare } from "@/lib/share/leagueShare";
import { shareLinkOf } from "@/lib/share/links";
import { renderRunImage, type ShareFormat } from "@/lib/share/runImage";
import { shareBannerUrl } from "@/lib/share/shareBanner";
import { useProfileStore } from "@/store/profileStore";
import { ShareSheet } from "@/components/share/ShareSheet";

export function LeagueShareSheet({
  open,
  onClose,
  result,
  setup,
  seats,
  mine,
}: {
  open: boolean;
  onClose: () => void;
  result: LeagueResult;
  setup: LeagueSetup;
  seats: readonly LeagueEntrant[];
  /** This screen's seat, or null (a replay link: the image is the champion's). */
  mine: number | null;
}) {
  const copy = useCopy();
  const locale = useUiLocale();
  const cosmetics = useProfileStore((s) => s.cosmetics);
  const bannerUrl = useMemo(() => shareBannerUrl(cosmetics), [cosmetics]);
  const subject = mine ?? result.champion;
  const bundle = useMemo(
    () => (subject === null ? null : buildLeagueShare({ result, setup, seats, subject, mine: mine !== null, copy, bannerUrl })),
    [result, setup, seats, subject, mine, copy, bannerUrl],
  );
  const formats = useMemo(() => {
    if (!bundle) return undefined;
    const draw = (format: ShareFormat) => async () => renderRunImage(bundle.image, format, await resolveShareFonts());
    return { post: draw("post"), story: draw("story") };
  }, [bundle]);
  if (!bundle) return null;
  // The link brings friends to the game itself (always the production site), tagged as a league share.
  const url = shareLinkOf(SITE.url, locale === "pt" ? "/pt" : "/", "league");
  return (
    <ShareSheet
      open={open}
      onClose={onClose}
      title={copy.LEAGUE_UI.shareSheetTitle}
      surface="league"
      gameMode="draft"
      text={bundle.text}
      url={url}
      formats={formats}
      fileName={bundle.fileName}
    />
  );
}
