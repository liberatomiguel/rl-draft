/** Player Career: the chair. What a retired player takes into the manager's career, inside the limits CAREER_BOARD already uses. */

export const PC_CHAIR = {
  /** By legacy tier (PC_LEGACY.tiers): the manager's own reputation. A first-time manager starts at 30; the elite clubs answer from 65. */
  reputation: [30, 32, 35, 39, 44, 50, 56],
  /** By legacy tier: the board's confidence on day one. Everybody else starts at 75. */
  confidence: [75, 76, 77, 79, 81, 83, 85],
  /** Prestige from the Worlds a club won in his world: [titles, prestige]. */
  prestige: [
    [0, 0],
    [1, 2],
    [3, 3],
  ],
  /** A club that lost players signs from smaller ones, as long as they are at most this far under its level. */
  replace: 14,
  /** Free agents of a region, by how far they are from its middle club. */
  freeAgents: [2, 0, -2, -4, -6, -8],
  /** And its young ones: overall against the same club, age, and the ceiling they can reach. */
  prospects: [
    { o: -9, age: 16, p: 90 },
    { o: -11, age: 16, p: 84 },
    { o: -7, age: 18, p: 83 },
    { o: -8, age: 17, p: 81 },
  ],
  /** Names of the free agents to come that are checked against the players already in the world. */
  nameGuard: 48,
} as const;
