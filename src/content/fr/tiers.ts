/**
 * Which tier every top-level group belongs to (docs/FRENCH-PLAN.md §2), for the
 * FR coverage report. `i18n.fr.test.ts` fails when an English group has no tier,
 * so a new group is placed on purpose. T2 is everything the first session shows
 * (the HQ news ticker and the Squad mood chips pulled news, locker and media in). "enOnly" stays in English (the Pro
 * career, off in every build).
 */
export const FR_CORE_TIERS = {
  T1: ["APP", "NAV", "HOME", "NAV_UI", "RUN_UI", "SETUP", "DIFFICULTY_LABELS", "DRAFT_UI", "ONBOARDING", "TUTORIAL", "REVIEW", "TOURNAMENT_UI", "RESULTS_UI", "HOWTO", "NARRATION", "STAT_LABELS", "STAT_SHORT", "SPECIAL_TYPE_LABELS", "RARITY_LABELS", "EFFECT_LABELS", "CHEM_TIERS", "LEADERBOARDS_UI", "DATABASE_UI", "PAGE_TITLES", "COLLECTION_UI", "SETTINGS_UI", "PROFILE_UI", "GARAGE_UI", "ACH_UI", "MISSIONS_UI", "SEASON_RECAP", "QUIZ_UI", "NATIONAL_UI", "DAILY_TEXT", "DAILY_INSIGHT_UI", "RESEARCH_UI", "DUEL_MATCH_UI", "SHARE_UI", "STAGE_UI"],
  T3: ["CHALLENGES_UI", "COSMETICS", "HOME_SEO", "PRIVACY", "CHANGELOG_PAGE", "LEAGUE_UI"],
} as const;

export const FR_CAREER_TIERS = {
  T2: ["meta", "nav", "dates", "wizard", "calendar", "takeover", "launch", "tour", "common", "saves", "savesNotice", "update22", "club", "player", "ladder", "race", "moments", "hub", "toolbox", "sunday", "inserts", "ceremonies", "follow", "orgSheet", "goals", "event", "gamePlan", "seriesDesk", "boxScore", "standings", "eventStats", "squad", "market", "training", "scrim", "research", "mail", "orgmode", "board", "finances", "moneyNotice", "news", "locker", "media", "rc4Decisions", "rc4Offers"], // rc4 F3: the HQ decision card is first-session text; rc4 F4: the market's fee offers (English until translated)
  // rc4 F1: "rc4Flows" (the club era's event days) sits with the club era, in English until a batch.
  // rc4 F6: "rc4Ages" (the honours hint of a career that starts after 2026) too.
  T3: ["feed", "achievements", "share", "cloud", "endless", "clubEra", "clubPrep", "rc4Flows", "rc4Ages", "matchView"],
  enOnly: ["proWeek", "proMoments", "proCard", "pro", "proWorld"],
} as const;
