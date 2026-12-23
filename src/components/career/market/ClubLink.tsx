"use client";

/** A club in a deal: its crest and name, which open its roster. */

import type { CareerSave } from "@/engine/career/types";
import { nameOfRef } from "@/store/careerFlow";
import { OrgMark } from "@/components/career/OrgMark";

export function ClubLink({ save, orgRef, label, onOpen }: { save: CareerSave; orgRef: string; label: string; onOpen: (orgRef: string) => void }) {
  return (
    <button type="button" title={label} onClick={() => onOpen(orgRef)} className="inline-flex min-h-8 max-w-full items-center gap-2 text-ink underline-offset-4 hover:underline">
      <OrgMark save={save} orgRef={orgRef} size="xs" />
      <span className="truncate">{nameOfRef(save, orgRef)}</span>
    </button>
  );
}
