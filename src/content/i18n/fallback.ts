/**
 * Partial dictionaries over English (French, v2.2; docs/FRENCH-PLAN.md §3.2).
 *
 * A translation that is not required key by key: `DeepPartial<Copy>` lets the
 * French file hold only what is translated, and `withFallback` merges it over
 * the English dictionary once, when the French chunk loads. Anything the French
 * file does not have reads in English, so a new feature can ship in EN + PT
 * first and be translated later (the FR report in `i18n.fr.test.ts` lists what
 * is missing or stale).
 *
 * Leaves: strings, functions and arrays are replaced whole; plain objects are
 * merged key by key. A key English does not have is ignored here and fails the
 * FR test.
 */

type AnyFn = (...args: never[]) => unknown;

/** Every group optional all the way down; strings, functions and arrays stay whole. */
export type DeepPartial<T> = T extends AnyFn
  ? T
  : T extends readonly unknown[]
    ? T
    : T extends object
      ? { [K in keyof T]?: DeepPartial<T[K]> }
      : T;

export function isPlainObject(value: unknown): value is Record<string, unknown> {
  if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

/**
 * `over` merged onto `base`: plain objects key by key, every other value (a
 * string, a function, an array) taken whole from `over`, passed through `leaf`
 * (French typography for the French file). Keys `base` lacks are dropped.
 */
export function withFallback<T>(base: T, over: NoInfer<DeepPartial<T>> | undefined, leaf: (value: unknown) => unknown = (v) => v): T {
  if (over === undefined) return base;
  if (isPlainObject(base) && isPlainObject(over)) {
    const out: Record<string, unknown> = { ...base };
    for (const key of Object.keys(over)) {
      if (!(key in base)) continue;
      out[key] = withFallback(base[key], over[key] as DeepPartial<unknown>, leaf);
    }
    return out as T;
  }
  return leaf(over) as T;
}

// --- French typography ---------------------------------------------------

const NBSP = " ";
const NNBSP = " ";

/**
 * French spacing, applied to the French leaves only (translators type normal
 * spaces): a no-break space before ":" and a narrow no-break space before
 * "; ! ? %" and inside « ». Only a space that is already there changes, so
 * times (18:00), ratios (3:1) and URLs are untouched. A sentence that ends in
 * an abbreviation ("le 7 janv.") keeps one full stop.
 */
export function frenchTypography(text: string): string {
  return text
    .replace(/ :/g, `${NBSP}:`)
    .replace(/ ([;!?%»])/g, `${NNBSP}$1`)
    .replace(/« /g, `«${NNBSP}`)
    .replace(/(?<!\.)\.\.(?!\.)/g, ".");
}

/** French typography for whatever a French leaf is or returns. */
export function frenchValue(value: unknown): unknown {
  if (typeof value === "string") return frenchTypography(value);
  if (typeof value === "function") {
    const fn = value as (...args: unknown[]) => unknown;
    return (...args: unknown[]) => frenchValue(fn(...args));
  }
  if (Array.isArray(value)) return value.map(frenchValue);
  // A React element is a plain object too: leave it whole.
  if (isPlainObject(value) && !("$$typeof" in value)) {
    const out: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value)) out[k] = frenchValue(v);
    return out;
  }
  return value;
}
