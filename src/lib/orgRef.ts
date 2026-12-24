/** A generated club (a filler of the world) has a ref and no logo: it wears its crest. */
export const isGeneratedRef = (ref: string): boolean => ref.startsWith("fill:");

/** The dataset org whose logo and colour a manager's club wears; undefined for a founded or a generated one. */
export const logoRefOf = (identity: { realOrgRef?: string }): string | undefined =>
  identity.realOrgRef && !isGeneratedRef(identity.realOrgRef) ? identity.realOrgRef : undefined;
