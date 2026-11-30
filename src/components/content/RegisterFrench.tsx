"use client";

/**
 * v2.2 (DESIGN-DECISIONS #318): the French career landing's dictionary.
 *
 * French is a lazy chunk everywhere else (`DICTS`, `copy.ts`): a player who
 * picks French downloads it after the first paint, and until then the screens
 * read English. The French landing cannot wait like that: its static HTML is
 * French, chrome included (`localeOfPath` answers "fr" for its URL).
 *
 * This module imports the dictionary and registers it at module scope, and
 * only the French route renders it, so:
 *  - French is part of that route's own JavaScript: the page's HTML loads it
 *    with the rest of its scripts, and no other page's HTML does (the shared
 *    `import()` of `copy.fr` resolves to the same chunk, already loading);
 *  - a client-side navigation into the page finds French registered.
 * The first render itself (the build's and the hydration) does not rely on
 * this module: a client component's module is evaluated when React first
 * renders it, after the header, so `LocaleRoot` waits for the URL's dictionary
 * before rendering anything (`useUrlDictionary`).
 */

import { DICTS } from "@/content/copy";
import { FR } from "@/content/copy.fr";

DICTS.register("fr", FR);

export function RegisterFrench() {
  return null;
}
