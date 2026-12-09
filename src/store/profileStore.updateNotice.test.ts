import { beforeEach, describe, expect, it } from "vitest";
import { isNewcomerProfile, skipUpdateNoticeForNewcomer, useProfileStore } from "./profileStore";

const base = useProfileStore.getState();

function setProfile(patch: { runsCompleted?: number; xp?: number; seenTutorial?: boolean; seenUpdate22?: boolean }) {
  useProfileStore.setState({
    runsCompleted: patch.runsCompleted ?? 0,
    xp: patch.xp ?? 0,
    flags: {
      ...base.flags,
      seenTutorial: patch.seenTutorial ?? false,
      ...(patch.seenUpdate22 === undefined ? {} : { seenUpdate22: patch.seenUpdate22 }),
    },
  });
}

describe("2.2 update notice: newcomers skip it", () => {
  beforeEach(() => {
    useProfileStore.setState({ ...base, flags: { ...base.flags } });
  });

  it("a profile that never played is a newcomer", () => {
    setProfile({});
    expect(isNewcomerProfile(useProfileStore.getState())).toBe(true);
  });

  it("any run, any XP (career included) or the tour seen makes a returning player", () => {
    setProfile({ runsCompleted: 1 });
    expect(isNewcomerProfile(useProfileStore.getState())).toBe(false);
    setProfile({ xp: 40 });
    expect(isNewcomerProfile(useProfileStore.getState())).toBe(false);
    setProfile({ seenTutorial: true });
    expect(isNewcomerProfile(useProfileStore.getState())).toBe(false);
  });

  it("marks the notice seen for a newcomer", () => {
    setProfile({});
    skipUpdateNoticeForNewcomer();
    useProfileStore.getState().recordLogin();
    expect(useProfileStore.getState().xp).toBeGreaterThan(0);
    expect(useProfileStore.getState().flags.seenUpdate22).toBe(true);
  });

  it("leaves it pending for a returning player who has not seen it", () => {
    setProfile({ runsCompleted: 12, xp: 900, seenTutorial: true });
    skipUpdateNoticeForNewcomer();
    expect(useProfileStore.getState().flags.seenUpdate22).toBeFalsy();
  });

  it("a career-only veteran (XP, no draft run, tour never seen) still gets it", () => {
    setProfile({ xp: 250 });
    skipUpdateNoticeForNewcomer();
    expect(useProfileStore.getState().flags.seenUpdate22).toBeFalsy();
  });
});
