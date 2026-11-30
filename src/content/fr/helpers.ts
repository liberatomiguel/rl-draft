/**
 * French grammar helpers shared by every French fragment (v2.2 FRENCH).
 * See GLOSSARY.md. A fragment that needs something more specific writes it
 * in its own file; add here only what several fragments use.
 */

const VOWEL_START = /^[aeiouyàâäéèêëîïôöùûüœæ]/i;

/** Whether a name takes elision ("d'Oxygen", "qu'Endpoint"). Names starting with h do not. */
export function elides(name: string): boolean {
  return VOWEL_START.test(name.trim());
}

/** "de Vitality", "d'Oxygen". */
export function de(name: string | number): string {
  const n = String(name);
  return elides(n) ? `d'${n}` : `de ${n}`;
}

/** "que Vitality", "qu'Oxygen". */
export function que(name: string | number): string {
  const n = String(name);
  return elides(n) ? `qu'${n}` : `que ${n}`;
}

/** French plural: 0 and 1 are singular ("0 victoire", "1 victoire", "2 victoires"). */
export function plural(n: number | string, one: string, many: string): string {
  return Math.abs(Number(n)) < 2 ? one : many;
}

/** "A", "A et B", "A, B et C". */
export function joinFr(items: readonly string[]): string {
  const xs = items.filter((x) => x !== "");
  if (xs.length <= 1) return xs[0] ?? "";
  return `${xs.slice(0, -1).join(", ")} et ${xs[xs.length - 1]}`;
}

/** "1er" / "1re", "2e", "3e". */
export function ordinalFr(n: number | string, feminine = false): string {
  const k = Number(n);
  if (k === 1) return feminine ? "1re" : "1er";
  return `${n}e`;
}

/** Small counts in words, as the English copy does ("deux", "trois"); beyond ten, digits. */
export function countWordFr(n: number, feminine = false): string {
  if (n === 1) return feminine ? "une" : "un";
  return ["zéro", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix"][n] ?? String(n);
}
