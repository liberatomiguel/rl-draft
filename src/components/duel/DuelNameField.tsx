"use client";

/** rc9 duel-ui: the optional name a side shows, with its visible label (the link carries at most 16 characters). */

import { useId } from "react";
import { DUEL_MATCH } from "@/config/balance";
import { useCopy } from "@/content/copy";

export function DuelNameField({
  value,
  onChange,
  hint,
  required = false,
}: {
  value: string;
  onChange: (v: string) => void;
  /** Replaces the duel's "optional" line (the league asks for a name, v2.3.7). */
  hint?: string;
  required?: boolean;
}) {
  const { DUEL_MATCH_UI: D } = useCopy();
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="kicker mb-2 block text-faint">
        {D.nameLabel}
      </label>
      <input
        id={id}
        type="text"
        value={value}
        maxLength={DUEL_MATCH.maxNameLength}
        autoComplete="nickname"
        required={required}
        aria-required={required || undefined}
        spellCheck={false}
        onChange={(e) => onChange(e.target.value)}
        aria-describedby={`${id}-hint`}
        className="min-h-11 w-full rounded-[7px] border border-line-strong bg-surface px-3 text-[15px] text-ink placeholder:text-faint"
      />
      <p id={`${id}-hint`} className="mt-1.5 text-xs text-faint">
        {hint ?? D.nameHint}
      </p>
    </div>
  );
}
