/** Player Career, French: an event's name inside a sentence, with its article ("le Major", "la Coupe locale", "les Worlds", "l'Open national"). */

const VOWEL = /^[aeiouyàâäéèêëîïôöùûü]/i;
const FEMININE = /^(coupe|community cup)/i;
const PLURAL = /^(finales|qualifications|worlds)/i;

export const leEv = (name: string | number): string => {
  const n = String(name);
  return PLURAL.test(n) ? `les ${n}` : FEMININE.test(n) ? `la ${n}` : VOWEL.test(n) ? `l'${n}` : `le ${n}`;
};
export const auEv = (name: string | number): string => {
  const n = String(name);
  return PLURAL.test(n) ? `aux ${n}` : FEMININE.test(n) ? `à la ${n}` : VOWEL.test(n) ? `à l'${n}` : `au ${n}`;
};
export const duEv = (name: string | number): string => {
  const n = String(name);
  return PLURAL.test(n) ? `des ${n}` : FEMININE.test(n) ? `de la ${n}` : VOWEL.test(n) ? `de l'${n}` : `du ${n}`;
};

export const num = (v: number): string => v.toLocaleString("fr-FR");
/** Money keeps the dollar form of the whole game ("$5,280"). */
export const usd = (v: number): string => `$${v.toLocaleString("en-US")}`;
/** "0 victoire", "1 victoire", "2 victoires". */
export const count = (v: number, one: string, many: string): string => `${num(v)} ${Math.abs(v) < 2 ? one : many}`;
/** Names inside a sentence start small. */
export const low = (x: string | number): string => `${String(x).charAt(0).toLowerCase()}${String(x).slice(1)}`;
