/** The refs of the legend lineups, apart from `endless.ts`: a crest reads them, and must not bring the world with it. */
export const LEGEND_REF_PREFIX = "legend:";
export const isLegendRef = (ref: string) => ref.startsWith(LEGEND_REF_PREFIX);
