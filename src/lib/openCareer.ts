/**
 * Going on with a career from outside it: the Home's lead, its list of saves
 * and the navbar. Each store loads only when another slot was open (#60).
 */

import { readHomeCareers, type HomeCareerInfo } from "./homeCareers";

/** Opens the career in its own slot and says where it lives. */
export async function openCareer(career: Pick<HomeCareerInfo, "kind" | "slot">): Promise<string> {
  try {
    if (career.kind === "club") {
      const { useCareerStore } = await import("@/store/careerStore");
      if (useCareerStore.getState().activeSlot !== career.slot) useCareerStore.getState().selectSlot(career.slot);
      return "/career";
    }
    const { playerActions, usePlayerStore } = await import("@/store/playerStore");
    if (usePlayerStore.getState().activeSlot !== career.slot) playerActions.select(career.slot);
  } catch {
    // Offline, or a deploy replaced the chunk: the career's own screen still opens.
  }
  return career.kind === "club" ? "/career" : "/player";
}

let wantsNew = false;
/** Did a "new career" door send him here? The address cannot say it: the page mounts before it changes. */
export const askedNewPlayer = (): boolean => wantsNew;
export const newPlayerSeen = (): void => void (wantsNew = false);

/** A new player career: whatever was open is left where it was, and the page opens on day one. */
export async function openNewPlayer(): Promise<string> {
  try {
    const { playerActions } = await import("@/store/playerStore");
    playerActions.select(null);
    wantsNew = true;
  } catch {
    // The page still opens, on the career it had.
  }
  return "/player";
}

/** The career played last, of either kind; with none, the career's own front page. */
export async function openLatestCareer(): Promise<string> {
  try {
    const { careersSettled } = await import("@/store/cloudRefresh");
    await careersSettled();
  } catch {
    // The chunk did not load: what is on the device opens.
  }
  const [latest] = readHomeCareers();
  return latest ? openCareer(latest) : "/career";
}
