"use client";

import { useCareerCloudStore } from "@/store/careerCloudStore";
import { CareerCloudToast } from "./CareerCloudToast";
import { usePlayerCloud } from "./usePlayerCloud";

/** What the career screens say about the account: both careers, one line at a time. */
export function CloudNotices() {
  const club = useCareerCloudStore();
  const player = usePlayerCloud();
  return (
    <>
      <CareerCloudToast state={club} />
      {player && !club.notice ? <CareerCloudToast state={player} /> : null}
    </>
  );
}
