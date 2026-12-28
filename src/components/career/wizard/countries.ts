/**
 * Road to Worlds — wizard-local country list + quick-start banks.
 *
 * Every country (ISO 3166-1 alpha-2) and the region it plays the RLCS in: the
 * manager's and the player's flag, and the home region of both wizards. Flags
 * are in public/flags (the dataset's, one sprite) and public/flags/world.
 */

import type { Region } from "@/engine/types";

export interface WizardCountry {
  code: string;
  name: string;
  region: Region;
}

export const WIZARD_COUNTRIES: WizardCountry[] = [
  // North and Central America, the Caribbean
  { code: "US", name: "United States", region: "NA" },
  { code: "CA", name: "Canada", region: "NA" },
  { code: "MX", name: "Mexico", region: "NA" },
  { code: "PR", name: "Puerto Rico", region: "NA" },
  { code: "CR", name: "Costa Rica", region: "NA" },
  { code: "CU", name: "Cuba", region: "NA" },
  { code: "DO", name: "Dominican Republic", region: "NA" },
  { code: "GT", name: "Guatemala", region: "NA" },
  { code: "HN", name: "Honduras", region: "NA" },
  { code: "HT", name: "Haiti", region: "NA" },
  { code: "JM", name: "Jamaica", region: "NA" },
  { code: "NI", name: "Nicaragua", region: "NA" },
  { code: "PA", name: "Panama", region: "NA" },
  { code: "SV", name: "El Salvador", region: "NA" },
  { code: "BS", name: "Bahamas", region: "NA" },
  { code: "BB", name: "Barbados", region: "NA" },
  { code: "BZ", name: "Belize", region: "NA" },
  { code: "TT", name: "Trinidad & Tobago", region: "NA" },
  { code: "AG", name: "Antigua & Barbuda", region: "NA" },
  { code: "DM", name: "Dominica", region: "NA" },
  { code: "GD", name: "Grenada", region: "NA" },
  { code: "KN", name: "St. Kitts & Nevis", region: "NA" },
  { code: "LC", name: "St. Lucia", region: "NA" },
  { code: "VC", name: "St. Vincent & Grenadines", region: "NA" },
  { code: "BM", name: "Bermuda", region: "NA" },
  // South America
  { code: "BR", name: "Brazil", region: "SAM" },
  { code: "AR", name: "Argentina", region: "SAM" },
  { code: "CL", name: "Chile", region: "SAM" },
  { code: "PE", name: "Peru", region: "SAM" },
  { code: "CO", name: "Colombia", region: "SAM" },
  { code: "UY", name: "Uruguay", region: "SAM" },
  { code: "PY", name: "Paraguay", region: "SAM" },
  { code: "BO", name: "Bolivia", region: "SAM" },
  { code: "EC", name: "Ecuador", region: "SAM" },
  { code: "VE", name: "Venezuela", region: "SAM" },
  { code: "GY", name: "Guyana", region: "SAM" },
  { code: "SR", name: "Suriname", region: "SAM" },
  // Europe
  { code: "FR", name: "France", region: "EU" },
  { code: "GB", name: "United Kingdom", region: "EU" },
  { code: "DE", name: "Germany", region: "EU" },
  { code: "ES", name: "Spain", region: "EU" },
  { code: "IT", name: "Italy", region: "EU" },
  { code: "NL", name: "Netherlands", region: "EU" },
  { code: "BE", name: "Belgium", region: "EU" },
  { code: "PT", name: "Portugal", region: "EU" },
  { code: "SE", name: "Sweden", region: "EU" },
  { code: "NO", name: "Norway", region: "EU" },
  { code: "DK", name: "Denmark", region: "EU" },
  { code: "FI", name: "Finland", region: "EU" },
  { code: "IS", name: "Iceland", region: "EU" },
  { code: "IE", name: "Ireland", region: "EU" },
  { code: "PL", name: "Poland", region: "EU" },
  { code: "CZ", name: "Czechia", region: "EU" },
  { code: "SK", name: "Slovakia", region: "EU" },
  { code: "AT", name: "Austria", region: "EU" },
  { code: "CH", name: "Switzerland", region: "EU" },
  { code: "LU", name: "Luxembourg", region: "EU" },
  { code: "LI", name: "Liechtenstein", region: "EU" },
  { code: "MC", name: "Monaco", region: "EU" },
  { code: "AD", name: "Andorra", region: "EU" },
  { code: "SM", name: "San Marino", region: "EU" },
  { code: "VA", name: "Vatican City", region: "EU" },
  { code: "MT", name: "Malta", region: "EU" },
  { code: "CY", name: "Cyprus", region: "EU" },
  { code: "GR", name: "Greece", region: "EU" },
  { code: "AL", name: "Albania", region: "EU" },
  { code: "BA", name: "Bosnia & Herzegovina", region: "EU" },
  { code: "BG", name: "Bulgaria", region: "EU" },
  { code: "HR", name: "Croatia", region: "EU" },
  { code: "HU", name: "Hungary", region: "EU" },
  { code: "ME", name: "Montenegro", region: "EU" },
  { code: "MK", name: "North Macedonia", region: "EU" },
  { code: "RS", name: "Serbia", region: "EU" },
  { code: "SI", name: "Slovenia", region: "EU" },
  { code: "XK", name: "Kosovo", region: "EU" },
  { code: "RO", name: "Romania", region: "EU" },
  { code: "MD", name: "Moldova", region: "EU" },
  { code: "EE", name: "Estonia", region: "EU" },
  { code: "LV", name: "Latvia", region: "EU" },
  { code: "LT", name: "Lithuania", region: "EU" },
  { code: "UA", name: "Ukraine", region: "EU" },
  { code: "BY", name: "Belarus", region: "EU" },
  { code: "RU", name: "Russia", region: "EU" },
  { code: "GE", name: "Georgia", region: "EU" },
  { code: "AM", name: "Armenia", region: "EU" },
  { code: "AZ", name: "Azerbaijan", region: "EU" },
  { code: "TR", name: "Türkiye", region: "EU" },
  { code: "IL", name: "Israel", region: "EU" },
  { code: "FO", name: "Faroe Islands", region: "EU" },
  { code: "GI", name: "Gibraltar", region: "EU" },
  // Middle East & North Africa
  { code: "SA", name: "Saudi Arabia", region: "MENA" },
  { code: "AE", name: "United Arab Emirates", region: "MENA" },
  { code: "QA", name: "Qatar", region: "MENA" },
  { code: "KW", name: "Kuwait", region: "MENA" },
  { code: "BH", name: "Bahrain", region: "MENA" },
  { code: "OM", name: "Oman", region: "MENA" },
  { code: "YE", name: "Yemen", region: "MENA" },
  { code: "JO", name: "Jordan", region: "MENA" },
  { code: "LB", name: "Lebanon", region: "MENA" },
  { code: "SY", name: "Syria", region: "MENA" },
  { code: "IQ", name: "Iraq", region: "MENA" },
  { code: "IR", name: "Iran", region: "MENA" },
  { code: "PS", name: "Palestinian Territories", region: "MENA" },
  { code: "EG", name: "Egypt", region: "MENA" },
  { code: "LY", name: "Libya", region: "MENA" },
  { code: "TN", name: "Tunisia", region: "MENA" },
  { code: "DZ", name: "Algeria", region: "MENA" },
  { code: "MA", name: "Morocco", region: "MENA" },
  // Oceania
  { code: "AU", name: "Australia", region: "OCE" },
  { code: "NZ", name: "New Zealand", region: "OCE" },
  { code: "FJ", name: "Fiji", region: "OCE" },
  { code: "PG", name: "Papua New Guinea", region: "OCE" },
  { code: "SB", name: "Solomon Islands", region: "OCE" },
  { code: "VU", name: "Vanuatu", region: "OCE" },
  { code: "WS", name: "Samoa", region: "OCE" },
  { code: "TO", name: "Tonga", region: "OCE" },
  { code: "KI", name: "Kiribati", region: "OCE" },
  { code: "TV", name: "Tuvalu", region: "OCE" },
  { code: "NR", name: "Nauru", region: "OCE" },
  { code: "FM", name: "Micronesia", region: "OCE" },
  { code: "MH", name: "Marshall Islands", region: "OCE" },
  { code: "PW", name: "Palau", region: "OCE" },
  // Asia-Pacific
  { code: "JP", name: "Japan", region: "APAC" },
  { code: "KR", name: "South Korea", region: "APAC" },
  { code: "KP", name: "North Korea", region: "APAC" },
  { code: "CN", name: "China", region: "APAC" },
  { code: "TW", name: "Taiwan", region: "APAC" },
  { code: "HK", name: "Hong Kong SAR China", region: "APAC" },
  { code: "MO", name: "Macao SAR China", region: "APAC" },
  { code: "MN", name: "Mongolia", region: "APAC" },
  { code: "SG", name: "Singapore", region: "APAC" },
  { code: "MY", name: "Malaysia", region: "APAC" },
  { code: "TH", name: "Thailand", region: "APAC" },
  { code: "ID", name: "Indonesia", region: "APAC" },
  { code: "PH", name: "Philippines", region: "APAC" },
  { code: "VN", name: "Vietnam", region: "APAC" },
  { code: "KH", name: "Cambodia", region: "APAC" },
  { code: "LA", name: "Laos", region: "APAC" },
  { code: "MM", name: "Myanmar (Burma)", region: "APAC" },
  { code: "BN", name: "Brunei", region: "APAC" },
  { code: "TL", name: "Timor-Leste", region: "APAC" },
  { code: "IN", name: "India", region: "APAC" },
  { code: "PK", name: "Pakistan", region: "APAC" },
  { code: "BD", name: "Bangladesh", region: "APAC" },
  { code: "LK", name: "Sri Lanka", region: "APAC" },
  { code: "NP", name: "Nepal", region: "APAC" },
  { code: "BT", name: "Bhutan", region: "APAC" },
  { code: "MV", name: "Maldives", region: "APAC" },
  { code: "AF", name: "Afghanistan", region: "APAC" },
  { code: "KZ", name: "Kazakhstan", region: "APAC" },
  { code: "KG", name: "Kyrgyzstan", region: "APAC" },
  { code: "TJ", name: "Tajikistan", region: "APAC" },
  { code: "TM", name: "Turkmenistan", region: "APAC" },
  { code: "UZ", name: "Uzbekistan", region: "APAC" },
  // Sub-Saharan Africa
  { code: "ZA", name: "South Africa", region: "SSA" },
  { code: "NG", name: "Nigeria", region: "SSA" },
  { code: "KE", name: "Kenya", region: "SSA" },
  { code: "GH", name: "Ghana", region: "SSA" },
  { code: "SN", name: "Senegal", region: "SSA" },
  { code: "CI", name: "Côte d'Ivoire", region: "SSA" },
  { code: "CM", name: "Cameroon", region: "SSA" },
  { code: "CD", name: "Congo - Kinshasa", region: "SSA" },
  { code: "CG", name: "Congo - Brazzaville", region: "SSA" },
  { code: "GA", name: "Gabon", region: "SSA" },
  { code: "GQ", name: "Equatorial Guinea", region: "SSA" },
  { code: "AO", name: "Angola", region: "SSA" },
  { code: "MZ", name: "Mozambique", region: "SSA" },
  { code: "ZW", name: "Zimbabwe", region: "SSA" },
  { code: "ZM", name: "Zambia", region: "SSA" },
  { code: "MW", name: "Malawi", region: "SSA" },
  { code: "BW", name: "Botswana", region: "SSA" },
  // Not its ISO code (NA): that is the region North America everywhere in the game.
  { code: "NAM", name: "Namibia", region: "SSA" },
  { code: "LS", name: "Lesotho", region: "SSA" },
  { code: "SZ", name: "Eswatini", region: "SSA" },
  { code: "MG", name: "Madagascar", region: "SSA" },
  { code: "MU", name: "Mauritius", region: "SSA" },
  { code: "SC", name: "Seychelles", region: "SSA" },
  { code: "KM", name: "Comoros", region: "SSA" },
  { code: "TZ", name: "Tanzania", region: "SSA" },
  { code: "UG", name: "Uganda", region: "SSA" },
  { code: "RW", name: "Rwanda", region: "SSA" },
  { code: "BI", name: "Burundi", region: "SSA" },
  { code: "ET", name: "Ethiopia", region: "SSA" },
  { code: "ER", name: "Eritrea", region: "SSA" },
  { code: "DJ", name: "Djibouti", region: "SSA" },
  { code: "SO", name: "Somalia", region: "SSA" },
  { code: "SS", name: "South Sudan", region: "SSA" },
  { code: "SD", name: "Sudan", region: "SSA" },
  { code: "TD", name: "Chad", region: "SSA" },
  { code: "CF", name: "Central African Republic", region: "SSA" },
  { code: "NE", name: "Niger", region: "SSA" },
  { code: "ML", name: "Mali", region: "SSA" },
  { code: "BF", name: "Burkina Faso", region: "SSA" },
  { code: "BJ", name: "Benin", region: "SSA" },
  { code: "TG", name: "Togo", region: "SSA" },
  { code: "GW", name: "Guinea-Bissau", region: "SSA" },
  { code: "GN", name: "Guinea", region: "SSA" },
  { code: "SL", name: "Sierra Leone", region: "SSA" },
  { code: "LR", name: "Liberia", region: "SSA" },
  { code: "GM", name: "Gambia", region: "SSA" },
  { code: "CV", name: "Cape Verde", region: "SSA" },
  { code: "ST", name: "São Tomé & Príncipe", region: "SSA" },
  { code: "MR", name: "Mauritania", region: "SSA" },
];

/** A country's name in the language of a page (`en`, `pt-BR`, `fr`). */
export function countryNames(lang: string): (code: string) => string {
  let names: Intl.DisplayNames | null = null;
  try {
    names = new Intl.DisplayNames([lang], { type: "region" });
  } catch {
    // An old browser: the list's own names, in English.
  }
  return (code) => {
    const cc = code.toUpperCase();
    try {
      return names?.of(cc === "NAM" ? "NA" : cc) ?? countryByCode(cc)?.name ?? code;
    } catch {
      return code;
    }
  };
}

export function countryByCode(code: string): WizardCountry | undefined {
  const cc = code.toUpperCase();
  return WIZARD_COUNTRIES.find((c) => c.code === cc);
}

/** Home-region inference for the wizard's step-3 pre-select. */
export function regionForCountry(code: string): Region | null {
  return countryByCode(code)?.region ?? null;
}

/** Tag auto-suggestion: initials for multi-word names, first letters otherwise. */
export function suggestAbbrev(orgName: string): string {
  const words = orgName
    .replace(/[^\p{L}\p{N} ]/gu, "")
    .split(" ")
    .filter(Boolean);
  let tag = "";
  if (words.length >= 2) {
    tag = words
      .slice(0, 4)
      .map((w) => w[0])
      .join("");
    if (tag.length < 2) tag = words[0].slice(0, 3);
  } else if (words.length === 1) {
    tag = words[0].slice(0, 3);
  }
  return tag
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, "")
    .slice(0, 4);
}

/**
 * Quick-start banks (wizard-local, generated-content style — same category as
 * the fictional player/filler banks in src/data/career/names.ts, but kept in
 * the wizard namespace and deliberately DISJOINT from FILLER_ORG_NAME_BANK so
 * a quick-started org never shares a name with a world filler org).
 */
export const QUICKSTART_ORG_NAMES: string[] = [
  "Horizon Peak", "Solstice Club", "Ninefold", "Kite Theory", "Ember Row",
  "Quarter Pipe", "Halcyon Works", "Tidal Mark", "Northlight", "Vermilion Co",
  "Longshot Society", "Gravity Well", "Second Wind", "Latchkey", "Crosswire",
  "Monarch Lane", "Outlier Group", "Daybreak Unit",
];

export const QUICKSTART_MANAGER_NAMES: string[] = [
  "Alex Mercer", "Sam Okoye", "Dana Cruz", "Riko Tanaka", "Lena Vogel",
  "Marco Sales", "Jules Baptiste", "Noa Berg", "Tariq Rahman", "Ivy Chen",
];
