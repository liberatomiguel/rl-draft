"use client";

/**
 * v2.0.34 (player survey): the one-off HQ card that tells a returning player
 * about several careers and the account copy. Who and how often:
 * `lib/careerSavesNotice.ts`.
 */
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useMounted } from "@/store/useMounted";
import { useCareerCopy } from "@/content/careerCopy";
import { careerSavesNoticeDue, settleCareerSavesNotice } from "@/lib/careerSavesNotice";
import { Button } from "@/components/ui/Button";
import { CloseIcon } from "@/components/ui/icons";
import { Panel } from "@/components/ui/Panel";

export function SavesNotice({ clock, startSeasonIndex = 0 }: { clock: { seasonIndex: number; day: number }; startSeasonIndex?: number }) {
  const C = useCareerCopy().savesNotice;
  const router = useRouter();
  const [answered, setAnswered] = useState(false);
  // Read on the client only: the server export never knows the device's answer.
  const mounted = useMounted();
  if (!mounted || answered || !careerSavesNoticeDue(clock, startSeasonIndex)) return null;
  const settle = (outcome: "opened" | "dismissed") => {
    settleCareerSavesNotice(outcome);
    setAnswered(true);
    if (outcome === "opened") router.push("/career/saves");
  };
  return (
    <Panel className="rise-in flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3 max-sm:flex-nowrap max-sm:gap-x-2 max-sm:py-1 max-sm:pr-1 sm:px-5">
      <p className="min-w-0 flex-1 basis-56 text-sm leading-tight text-ink max-sm:basis-0">{C.title}</p>
      <div className="flex shrink-0 gap-1">
        <Button variant="secondary" size="sm" onClick={() => settle("opened")}>
          {C.open}
        </Button>
        <Button variant="ghost" size="sm" aria-label={C.dismiss} onClick={() => settle("dismissed")}>
          <span className="max-sm:hidden">{C.dismiss}</span>
          <CloseIcon className="size-4 sm:hidden" />
        </Button>
      </div>
    </Panel>
  );
}
