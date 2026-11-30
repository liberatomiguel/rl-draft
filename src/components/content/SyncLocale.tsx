"use client";

import type { PageLocale } from "@/lib/locale";
import { useLayoutEffect } from "react";
import { useSettings } from "@/store/settingsStore";

/**
 * Aligns the session language to a page's locale. Rendered on /pt routes (and,
 * v2.2 #318, on the French career landing with "fr") so a
 * visitor who lands on a Portuguese URL (from search or a shared link) gets the
 * whole UI — header, footer, game — in PT, matching the content they opened.
 * Renders nothing. EN routes deliberately do NOT force EN: they respect a
 * returning player's saved preference (like the rest of the app).
 * A layout effect: the switch re-renders before the browser paints, so a
 * client navigation into a /pt page never shows one frame of EN.
 */
export function SyncLocale({ locale }: { locale: PageLocale }) {
  useLayoutEffect(() => {
    const s = useSettings.getState();
    if (s.lang !== locale) s.set("lang", locale);
  }, [locale]);
  return null;
}
