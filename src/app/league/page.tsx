import type { Metadata } from "next";
import { SITE } from "@/config/site";
import { pageMetadata } from "@/lib/contentMeta";
import { duelShareSrc } from "@/lib/assets";
import { LeagueView } from "./LeagueView";

// v2.3 friends league (docs/FRIENDS-LEAGUE.md).
const TITLE = `Friends League: Draft RLCS Teams, Play Groups and Playoffs · ${SITE.name}`;

// The league lives in the URL hash (`/league#j=…`), read on the client: the
// static page is the same file for every room. Not for search results.
export const metadata: Metadata = pageMetadata({
  title: TITLE,
  description: `You're invited to a ${SITE.name} league: draft a roster from RLCS history on boards of the same level as your friends, then watch your teams play groups and playoffs. Free, no sign-up.`,
  path: "/league",
  index: false,
  image: { url: duelShareSrc(), alt: "Rocket Draft friends league: draft a team from RLCS history and play your friends in groups and playoffs" },
});

export default function LeaguePage() {
  return <LeagueView />;
}
