/** Build career references independently of authoring order; ambiguous groups require a review. */
export function buildCareerHistory({ playerCards, lineups, seasons, review }) {
  const lineupById = new Map(lineups.map(l => [l.id, l]));
  const seasonById = new Map(seasons.map(s => [s.id, s]));
  const groups = new Map(), orgGroups = new Map();
  for (const card of playerCards) {
    if (lineupById.get(card.lineupId)?.national) continue;
    const key = `${card.playerId}/${card.seasonId}`;
    const group = groups.get(key) ?? []; group.push(card); groups.set(key, group);
  }
  for (const lineup of lineups) {
    if (lineup.national || lineup.rareSpawn) continue;
    const key = `${lineup.orgId}/${lineup.seasonId}`;
    const group = orgGroups.get(key) ?? []; group.push(lineup); orgGroups.set(key, group);
  }
  const choose = (groups, decisions, refKey, kind) => {
    for (const key of Object.keys(decisions)) {
      if (!groups.has(key) || groups.get(key).length < 2) throw new Error(`Career ${kind}: stale review ${key}`);
    }
    return [...groups.entries()].map(([key, group]) => {
      if (group.length === 1) return group[0];
      const choice = decisions[key];
      const selected = group.find(row => row.id === choice?.[refKey]);
      if (!selected || !choice.reason?.trim()) throw new Error(`Career ${kind}: missing/invalid explicit review for ${key}`);
      return selected;
    });
  };
  const chronological = (a,b) => seasonById.get(a.seasonId).order - seasonById.get(b.seasonId).order || a.id.localeCompare(b.id);
  const anchors = choose(groups, review.players, "cardId", "player").sort(chronological);
  const rosters = choose(orgGroups, review.rosters, "lineupId", "roster").sort(chronological);
  return { playerCardIds: anchors.map(c => c.id), lineupIds: rosters.map(l => l.id) };
}
