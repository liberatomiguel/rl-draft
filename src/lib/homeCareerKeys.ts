/** Whether this browser holds a career of either kind, without reading it (a save can pass 1 MB). */

import { FEATURES } from "@/config/balance";

export const CAREER_KEY = "rocket-draft:career:v1";
export const PLAYER_KEY = "rocket-draft:player:v1";

/** Three empty slots are far shorter than any career. */
const EMPTY_MAX = 2000;

export function storedText(key: string): string | null {
  try {
    const raw = window.localStorage.getItem(key);
    return raw && raw.length > EMPTY_MAX ? raw : null;
  } catch {
    return null;
  }
}

/** The same question before the first paint (inline in app/page.tsx): globals.css keeps the career card's place. */
export const HAS_CAREER_SCRIPT = `try{for(var k of ${JSON.stringify(FEATURES.playerCareer ? [CAREER_KEY, PLAYER_KEY] : [CAREER_KEY])})if((localStorage.getItem(k)||"").length>${EMPTY_MAX})document.documentElement.dataset.hasCareer=""}catch(e){}`;

export const hasStoredCareer = (): boolean => storedText(CAREER_KEY) !== null || (FEATURES.playerCareer && storedText(PLAYER_KEY) !== null);
