"use client";

import { usePlayerCloudStore } from "@/store/playerCloudStore";
import { CareerCloudToast } from "./CareerCloudToast";

/** What the Player Career says about the account. */
export function PlayerCloudNotices() {
  const state = usePlayerCloudStore();
  return <CareerCloudToast state={state} />;
}
