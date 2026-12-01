/**
 * 2.2.12: the 2.1 update notice is for players who were here before 2.1. A
 * newcomer (no run, no XP, first-run tour not seen) has it marked as seen on
 * load, so a visitor from a link meets the game, not "2.1 is here".
 */

import { beforeEach, describe, expect, it } from "vitest";
import { isNewcomerProfile, skipUpdateNoticeForNewcomer, useProfileStore } from "./profileStore";

const base = useProfileStore.getState();

function setProfile(patch: { runsCompleted?: number; xp?: number; seenTutorial?: boolean; seenUpdate21?: boolean }) {
  useProfileStore.setState({
    runsCompleted: patch.runsCompleted ?? 0,
    xp: patch.xp ?? 0,
    flags: {
      ...base.flags,
      seenTutorial: patch.seenTutorial ?? false,
      ...(patch.seenUpdate21 === undefined ? {} : { seenUpdate21: patch.seenUpdate21 }),
    },
  });
}

describe("2.1 update notice: newcomers skip it", () => {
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
    expect(useProfileStore.getState().flags.seenUpdate21).toBe(true);
  });

  it("leaves it pending for a returning player who has not seen it", () => {
    setProfile({ runsCompleted: 12, xp: 900, seenTutorial: true });
    skipUpdateNoticeForNewcomer();
    expect(useProfileStore.getState().flags.seenUpdate21).toBeFalsy();
  });

  it("a career-only veteran (XP, no draft run, tour never seen) still gets it", () => {
    setProfile({ xp: 250 });
    skipUpdateNoticeForNewcomer();
    expect(useProfileStore.getState().flags.seenUpdate21).toBeFalsy();
  });
});
