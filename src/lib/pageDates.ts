/**
 * The day each page's own content last changed (v2.4.10, #454): the sitemap's
 * `lastmod` and the articles' `dateModified`. One date for every page told
 * search engines nothing about which ones to read again.
 *
 * `src/generated/page-dates.json` is written by scripts/page-dates.mjs from the
 * export (URL path → hash of the page's text, date): postexport compares each
 * page with it, dates the ones that changed today, and corrects the files in
 * out/. Commit the JSON with the change that moved it. Server only.
 */
import ledger from "@/generated/page-dates.json";
import { CONTENT_DATE } from "@/content/pageRoutes";

export function pageDate(path: string): string {
  return (ledger as Record<string, { date: string }>)[path]?.date ?? CONTENT_DATE;
}
