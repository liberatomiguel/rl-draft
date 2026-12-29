"use client";

/**
 * The document's `<html>` element, with its language (rc.32, DRAFT-11; #148).
 *
 * The root layout is a Server Component and cannot see the URL, but in the
 * static export each page's HTML is rendered with its own pathname, so this
 * Client Component can: `/pt` and the PT content pages export `lang="pt-BR"`
 * and PT chrome (every `useCopy()` below reads `UrlLocaleContext` until the
 * client has mounted), the rest `lang="en"`, exactly as before. After mount
 * `lang` follows the player's language, as SettingsEffects used to set it.
 *
 * v2.2 (#318): the French career landing exports `lang="fr"` and French
 * chrome. French is a lazy dictionary, so before mount a URL in a language
 * that is not loaded yet waits here for it (`useUrlDictionary`) instead of
 * rendering English: the build's render and the hydration both read French.
 *
 * React owns only `lang` and the font `className` (constant) here; the classes
 * and styles SettingsEffects and the dialog lock add to <html> at runtime are
 * left alone, because React only writes a prop when its value changes.
 */

import { usePathname } from "next/navigation";
import { use } from "react";
// v2.0.14: installed with the root chunk, before React commits (page translation crash).
import "@/lib/domGuard";
import { DICTS, UrlLocaleContext } from "@/content/copy";
import { HTML_LANG, landingLangOf, localeOfPath, type UiLocale } from "@/lib/locale";
import { useSettings } from "@/store/settingsStore";
import { useMounted } from "@/store/useMounted";

/** The first load of each lazy dictionary, so every retry waits on the same promise. */
const firstLoads = new Map<UiLocale, Promise<void>>();

/**
 * v2.2 (#318): suspend until the URL's dictionary is loaded, when it is a lazy
 * one (French, on the French career landing). A client component's module is
 * evaluated only when React first renders it, which is after the header, so
 * the route's own registration (`RegisterFrench`) comes too late for the
 * chrome; what it does is put French in the route's chunk, so here in the
 * browser the wait is for a script the page's HTML already loads. If the load
 * fails, the promise still settles and the page renders in English.
 */
function useUrlDictionary(lang: UiLocale | null): void {
  if (!lang || DICTS.get(lang)) return;
  let load = firstLoads.get(lang);
  if (!load) {
    load = DICTS.ensure(lang);
    firstLoads.set(lang, load);
  }
  use(load);
}

export function LocaleRoot({ className, children }: { className: string; children: React.ReactNode }) {
  const pathname = usePathname();
  const urlLocale = localeOfPath(pathname);
  const lang = useSettings((s) => s.lang);
  const mounted = useMounted();
  useUrlDictionary(mounted ? null : urlLocale);
  return (
    <UrlLocaleContext value={urlLocale}>
      <html lang={landingLangOf(pathname) ?? HTML_LANG[mounted ? lang : urlLocale]} className={className}>
        {children}
      </html>
    </UrlLocaleContext>
  );
}
