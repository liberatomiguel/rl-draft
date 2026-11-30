/**
 * Dictionaries that load on demand (French, v2.2; docs/FRENCH-PLAN.md §3.3).
 *
 * English and Portuguese stay static imports. French is an `import()` chunk:
 * only a player who uses French downloads it (a static import would add about
 * a Portuguese dictionary's weight to every page for every player). Until the
 * chunk lands, readers fall back to English, as every page already does before
 * mount; then `version` moves and the subscribed hooks render again.
 *
 * A failed load (offline, or a chunk from an older deploy) leaves English in
 * place; the next `ensure` tries again.
 */

import type { UiLocale } from "@/lib/locale";

export interface LazyDictionaries<T> {
  /** The dictionary for `lang` if it is loaded (EN and PT always are). */
  get(lang: UiLocale): T | undefined;
  /** Start loading `lang` if it is lazy and not loaded yet. Resolves when settled. */
  ensure(lang: UiLocale): Promise<void>;
  /**
   * Make `lang` available now, without a load: a route whose static HTML is in
   * a lazy language (the French career landing) imports that dictionary itself
   * and registers it, so the build and the hydration both render it.
   */
  register(lang: UiLocale, dict: T): void;
  subscribe(listener: () => void): () => void;
  /** Moves each time a dictionary lands (the `useSyncExternalStore` snapshot). */
  version(): number;
}

export function lazyDictionaries<T>(
  eager: Partial<Record<UiLocale, T>>,
  loaders: Partial<Record<UiLocale, () => Promise<T>>>,
): LazyDictionaries<T> {
  const dicts: Partial<Record<UiLocale, T>> = { ...eager };
  const pending = new Map<UiLocale, Promise<void>>();
  const listeners = new Set<() => void>();
  let version = 0;

  return {
    get: (lang) => dicts[lang],
    ensure(lang) {
      if (dicts[lang]) return Promise.resolve();
      const inFlight = pending.get(lang);
      if (inFlight) return inFlight;
      const load = loaders[lang];
      if (!load) return Promise.resolve();
      const p = load()
        .then((dict) => {
          dicts[lang] = dict;
          version += 1;
          for (const l of [...listeners]) l();
        })
        .catch((error: unknown) => {
          // Stay in English; a later ensure() retries. Say why outside production.
          if (process.env.NODE_ENV === "development") console.error(`[i18n] the ${lang} dictionary did not load`, error);
        })
        .finally(() => pending.delete(lang));
      pending.set(lang, p);
      return p;
    },
    register(lang, dict) {
      if (dicts[lang]) return;
      dicts[lang] = dict;
      version += 1;
      for (const l of [...listeners]) l();
    },
    subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    version: () => version,
  };
}
