"use client";

/** The glyph of each unlock (Finances' upgrades, the announcements). */

import type { LadderRungId } from "@/engine/career/ladder";
import {
  CoachIcon,
  HandshakeIcon,
  HqIcon,
  MindIcon,
  MonitorIcon,
  PcIcon,
  PeripheralsIcon,
  StarCoachIcon,
  TentIcon,
} from "@/components/ui/icons";

export function RungIcon({ id, className }: { id: LadderRungId; className?: string }) {
  switch (id) {
    case "peripherals":
      return <PeripheralsIcon className={className} />;
    case "monitors":
      return <MonitorIcon className={className} />;
    case "pcs":
      return <PcIcon className={className} />;
    case "perfCenter":
      return <HqIcon className={className} />;
    case "coach":
      return <CoachIcon className={className} />;
    case "exProCoach":
      return <StarCoachIcon className={className} />;
    case "bootcamp1":
    case "bootcamp2":
      return <TentIcon className={className} />;
    case "psychologist":
    case "physio":
      return <MindIcon className={className} />;
    case "assistant":
    case "analyst":
      return <CoachIcon className={className} />;
    default:
      return <HandshakeIcon className={className} />;
  }
}
