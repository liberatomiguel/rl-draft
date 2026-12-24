import type { useProfileStore } from "@/store/profileStore";

/** The saved profile, as the page's boards read it. */
export type PlayerProfile = ReturnType<typeof useProfileStore.getState>;
