/**
 * French words for the endless seasons (v2.2 ENDLESS), shared by the newsroom
 * (`career.news.ts`) and the endless group (`career.misc.ts`) so both read the
 * same. English: ENDLESS_HOSTS_EN / ENDLESS_KIT_EN in copy.career.en.ts.
 */
import { joinFr } from "./helpers";

/** The host cities, by the index the save stores. */
export const HOSTS_FR = [
  "Londres", "Paris", "Copenhague", "Stockholm", "Boston", "Dallas",
  "Los Angeles", "São Paulo", "Riyad", "Sydney", "Tokyo", "Madrid",
] as const;

export const hostFr = (i: string | number | undefined): string => HOSTS_FR[Number(i)] ?? "";

/** A rival project's kit (keys: engine/career/endless KIT_ORDER). */
export const KIT_FR: Record<string, string> = {
  facilities: "un centre de performance",
  coach: "le meilleur coach de la région",
  bench: "un remplaçant sur le banc",
  bootcamp: "un bootcamp",
  psychologist: "un psychologue du sport",
};

export const kitFr = (kit: string | number | undefined): string =>
  joinFr(String(kit ?? "").split(",").filter(Boolean).map((k) => KIT_FR[k] ?? k));
