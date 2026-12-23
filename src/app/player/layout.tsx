/**
 * Player Career: the /player route (SERVER component, docs/PLAYER-CAREER.md).
 * Never indexed: the screen depends on the save on the device. With
 * FEATURES.playerCareer off it is a 404, and scripts/postexport.mjs deletes the
 * files the export writes.
 */

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FEATURES } from "@/config/balance";

export const metadata: Metadata = {
  title: "Player Career",
  robots: { index: false, follow: false },
};

export default function PlayerLayout({ children }: { children: React.ReactNode }) {
  if (!FEATURES.playerCareer) notFound();
  return children;
}
