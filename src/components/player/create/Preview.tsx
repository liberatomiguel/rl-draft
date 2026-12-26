"use client";

/** Player Career: day one, on the colour he picked. The tag is typed on it, and his car and his attributes follow every choice. */

import { useMemo, type RefObject } from "react";
import { PC_CREATE, type OriginId } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { ageAt, seasonLabel } from "@/engine/player/calendar";
import { newGarage } from "@/engine/player/garage";
import type { ArchetypeId, Attrs, PlayerSave, Region } from "@/engine/player/types";
import { CountryChip } from "@/components/ui/Badge";
import { CarStage } from "../garage/CarStage";
import { useCountryNames } from "../profile/country";
import { Field } from "../profile/Field";
import { Radar } from "../profile/Radar";
import { colorOf, ovrText } from "../shared";

export interface Draft {
  name: string;
  country: string;
  region: Region;
  color: string;
  archetype: ArchetypeId;
  origin: OriginId;
  attrs: Attrs;
}

export function Preview({ C, d, short, input, onName, onStart, onSurprise }: { C: PlayerCopy; d: Draft; short: boolean; input: RefObject<HTMLInputElement | null>; onName: (v: string) => void; onStart: () => void; onSurprise: () => void }) {
  const country = useCountryNames();
  // Only what the car and the colour read: he does not exist yet.
  const him = useMemo(() => ({ me: { name: d.name, color: d.color }, team: null, garage: newGarage(d.color) }) as unknown as Pick<PlayerSave, "me" | "team" | "garage">, [d.name, d.color]);
  return (
    <div className="lg:sticky lg:top-20">
      <Field c={colorOf(him)} className="p-4 sm:p-5">
        <label className="block">
          <span className="text-[15px] font-semibold">{C.CREATE.name}</span>
          <input
            ref={input}
            value={d.name}
            onChange={(e) => onName(e.target.value)}
            placeholder={C.SELF.create.tag}
            maxLength={PC_CREATE.nameMax}
            autoComplete="off"
            spellCheck={false}
            aria-invalid={short}
            aria-describedby={short ? "tag-short" : undefined}
            className="display mt-1 block min-h-11 w-full rounded-none border-0 border-b-2 border-current bg-transparent px-0 text-[1.75rem] font-bold leading-none text-inherit sm:min-h-14 sm:text-[2.25rem] placeholder:text-[1.25rem] sm:placeholder:text-[1.5rem] placeholder:font-semibold placeholder:text-current placeholder:opacity-55 focus:border-b-4 focus:outline-none sm:text-[2.5rem]"
          />
        </label>
        {short ? (
          <p id="tag-short" role="alert" className="mt-1.5 text-[15px] font-semibold">
            {C.SELF.create.tagShort}
          </p>
        ) : null}
        <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 max-sm:mt-2 max-sm:text-[13px] text-[15px] font-semibold">
          <span className="flex items-center gap-2">
            <CountryChip code={d.country} />
            {country(d.country)}
          </span>
          <span>{C.SELF.create.day(seasonLabel(0), ageAt(0))}</span>
        </p>
        <div className="relative">
          <CarStage s={him} className="-mx-4 h-24 sm:h-48" />
        </div>
        <div className="on-club relative max-sm:flex max-sm:items-center max-sm:gap-3">
          <div className="max-sm:shrink-0 sm:absolute sm:-top-4 sm:left-0">
            <span className="display block text-[3.5rem] font-bold tabular-nums leading-[0.8]">{ovrText(d.attrs)}</span>
            <span className="mt-1.5 block text-[15px] font-semibold">{C.UI.overall}</span>
          </div>
          <Radar C={C} attrs={d.attrs} tone="currentColor" className="mx-auto w-full max-w-[21rem] max-sm:max-w-[11rem]" />
        </div>
        <div className="mt-3 hidden gap-2 lg:grid">
          <button type="button" className="club-button w-full" onClick={onStart}>
            {C.CREATE.start}
          </button>
          <button type="button" className="club-button club-button-quiet w-full" onClick={onSurprise}>
            {C.CREATE.quick}
          </button>
        </div>
      </Field>
    </div>
  );
}
