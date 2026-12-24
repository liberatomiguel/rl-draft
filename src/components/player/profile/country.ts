"use client";

/** Player Career: a country's name in the language of the page. */

import { useMemo } from "react";
import { useSettings } from "@/store/settingsStore";

export function useCountryNames(): (code: string) => string {
  const lang = useSettings((s) => s.lang);
  return useMemo(() => {
    let names: Intl.DisplayNames | null = null;
    try {
      names = new Intl.DisplayNames([lang === "pt" ? "pt-BR" : "en"], { type: "region" });
    } catch {
      names = null;
    }
    return (code) => names?.of(code.toUpperCase()) ?? code;
  }, [lang]);
}
