import { createContext } from "react";

/**
 * v2.3 friends league: a draft played inside the league's page (not on /play)
 * goes back to the room through this, without leaving the page. RunStepper's
 * back button calls it when it is set.
 */
export const RunBackContext = createContext<(() => void) | null>(null);
