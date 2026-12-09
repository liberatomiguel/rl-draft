// The tournament's broadcast starts at noon in Brasília (15:00 UTC) each day.
const FIRST_DAY = "2026-12-09";
const LAST_DAY = "2026-12-13";
const BRASILIA_OFFSET_MS = 3 * 60 * 60 * 1000;
export const KICKOFF_NOTICE_END = Date.parse("2026-12-14T03:00:00Z");

export function kickoffBroadcastDay(now: number): string | null {
  const local = new Date(now - BRASILIA_OFFSET_MS);
  const day = local.toISOString().slice(0, 10);
  return day >= FIRST_DAY && day <= LAST_DAY && local.getUTCHours() >= 12 ? day : null;
}

/**
 * The notice links Portuguese and Spanish streams, so it is for Latin America
 * only. A static site has no request geography: the device's IANA time zone
 * stands in for it (no network, no permission). Mexico, Central America, the
 * Spanish-speaking Caribbean and South America; the US, Canada and the rest of
 * the Caribbean read false.
 */
const LATAM_ZONES = new Set([
  // Mexico
  "America/Mexico_City", "America/Cancun", "America/Merida", "America/Monterrey", "America/Matamoros",
  "America/Chihuahua", "America/Ciudad_Juarez", "America/Ojinaga", "America/Mazatlan", "America/Bahia_Banderas",
  "America/Hermosillo", "America/Tijuana", "America/Ensenada", "America/Santa_Isabel", "Mexico/General",
  "Mexico/BajaNorte", "Mexico/BajaSur",
  // Central America
  "America/Guatemala", "America/Belize", "America/El_Salvador", "America/Tegucigalpa", "America/Managua",
  "America/Costa_Rica", "America/Panama",
  // Spanish-speaking Caribbean
  "America/Havana", "Cuba", "America/Santo_Domingo", "America/Puerto_Rico",
  // South America
  "America/Bogota", "America/Caracas", "America/Guayaquil", "Pacific/Galapagos", "America/Lima",
  "America/La_Paz", "America/Santiago", "America/Punta_Arenas", "Chile/Continental", "Pacific/Easter",
  "Chile/EasterIsland", "America/Asuncion", "America/Montevideo", "America/Buenos_Aires", "America/Cordoba",
  "America/Catamarca", "America/Jujuy", "America/Mendoza", "America/Rosario",
  // Brazil
  "America/Sao_Paulo", "America/Bahia", "America/Fortaleza", "America/Recife", "America/Maceio",
  "America/Belem", "America/Araguaina", "America/Santarem", "America/Manaus", "America/Boa_Vista",
  "America/Porto_Velho", "America/Cuiaba", "America/Campo_Grande", "America/Rio_Branco", "America/Eirunepe",
  "America/Noronha", "America/Porto_Acre", "Brazil/East", "Brazil/West", "Brazil/Acre", "Brazil/DeNoronha",
]);

export function isLatinAmericaTimeZone(timeZone: string | undefined): boolean {
  if (!timeZone) return false;
  return LATAM_ZONES.has(timeZone) || timeZone.startsWith("America/Argentina/");
}

export function deviceInLatinAmerica(): boolean {
  try {
    return isLatinAmericaTimeZone(Intl.DateTimeFormat().resolvedOptions().timeZone);
  } catch {
    return false;
  }
}
