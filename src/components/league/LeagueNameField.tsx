"use client";

/**
 * v2.3.7 (Miguel, 19/12: "people are joining without a name, and nobody knows who is who"): the name a seat
 * shows in the room and the chat. A signed-in player starts from their account's name (they can still change
 * it); a guest has to type one before they can join or create.
 */

import { useCopy } from "@/content/copy";
import { useAccountStore } from "@/store/accountStore";
import { DuelNameField } from "@/components/duel/DuelNameField";

/** The signed-in account's name, or "" for a guest. */
export function useAccountName(): string {
  return useAccountStore((s) => s.username) ?? "";
}

/**
 * The name a form shows: what the player typed, else the account's name, else the one this device remembers.
 * `typed` is null until the player edits the field.
 */
export function leagueNameOf(typed: string | null, account: string, remembered: string): string {
  return typed ?? (account || remembered);
}

export function LeagueNameField({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const { LEAGUE_UI: L } = useCopy();
  const account = useAccountName();
  const fromAccount = Boolean(account) && value.trim() === account.trim();
  return <DuelNameField value={value} onChange={onChange} required hint={fromAccount ? L.nameAccountHint : L.nameGuestHint} />;
}
