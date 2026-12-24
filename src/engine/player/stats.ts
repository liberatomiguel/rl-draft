/** Player Career: lines of numbers. Pure. */

import type { StatLine } from "./types";
import { round2 } from "./rand";

export const emptyStats = (): StatLine => ({ series: 0, seriesWon: 0, games: 0, gamesWon: 0, goals: 0, assists: 0, saves: 0, shots: 0, demos: 0, ratingSum: 0, mvps: 0, earned: 0 });
export const meanRating = (l: StatLine): number => (l.games ? round2(l.ratingSum / l.games) : 0);
