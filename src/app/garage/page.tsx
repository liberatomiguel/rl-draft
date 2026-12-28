import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FEATURES } from "@/config/balance";
import { SITE } from "@/config/site";
import { pageMetadata } from "@/lib/contentMeta";
import { OnlineGarage } from "@/components/garage/OnlineGarage";

// Per-device, like /profile: never indexed.
export const metadata: Metadata = pageMetadata({
  title: `Garage: Your Car · ${SITE.name}`,
  description: `Build your ${SITE.name} car: bodies, decals, wheels, boosts and goal explosions, unlocked in the draft, the challenges and both careers.`,
  path: "/garage",
  index: false,
});

export default function Page() {
  // The playtest build has no cosmetics.
  if (FEATURES.playtest) notFound();
  return <OnlineGarage />;
}
