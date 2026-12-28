"use client";

/** Player Career: a country's name in the language of the page. */

import { useMemo } from "react";
import { countryNames } from "@/components/career/wizard/countries";
import { useSettings } from "@/store/settingsStore";

export function useCountryNames(): (code: string) => string {
  const lang = useSettings((s) => s.lang);
  return useMemo(() => countryNames(lang === "pt" ? "pt-BR" : "en"), [lang]);
}
