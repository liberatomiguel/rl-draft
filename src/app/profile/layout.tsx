import type { Metadata } from "next";
import { SITE } from "@/config/site";
import { pageMetadata } from "@/lib/contentMeta";

// The page itself is a Client Component, so its metadata lives here. Before
// v2.0 it had none and inherited the home's title and canonical.
// v2.2.10: noindex, follow. The page is per-device (its static HTML is ~75
// words of empty shell), was already out of the sitemap, and Search Console
// showed it only as a brand sitelink (563 impressions, 2 clicks, 2–29/11).
export const metadata: Metadata = pageMetadata({
  title: `Your Profile: Rank, Season Rating & Stats · ${SITE.name}`,
  description: `Your ${SITE.name} profile: rank and Season Rating, badges, banners and titles, lifetime stats, achievements and run history. Saved on this device; sign in to back it up.`,
  path: "/profile",
  index: false,
});

export default function ProfileLayout({ children }: { children: React.ReactNode }) {
  return children;
}
