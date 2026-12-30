"use client";

/** Player Career: the name and the crest of a team its own players run. Three are ready to use; or he makes his. */

import dynamic from "next/dynamic";
import { useState } from "react";
import { PC_RANKED } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { TEAM_NAME, teamNameOk } from "@/engine/player/offers";
import type { PlayerSave, TeamCrest } from "@/engine/player/types";
import { UserCrest } from "@/components/career/UserCrest";
import { rivalCrestFor } from "@/components/career/OrgMark";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { clubColorOf } from "@/lib/orgColor";
import { sfx } from "@/lib/sfx";
import { cx } from "@/lib/util";
import { playerActions } from "@/store/playerStore";
import { crestOfName, madeCrest } from "../crest";
import { orgLogoSrc } from "@/lib/assets";

const CrestMaker = dynamic(() => import("@/components/career/wizard/CrestMaker"), { ssr: false, loading: () => <div aria-hidden className="h-96" /> });

export interface Dress {
  name: string;
  /** The crest he drew; without one the team wears the standard mark (PC138). */
  crest?: TeamCrest;
}

/** The crest a name comes with; `n`: another one of the same creator. */
export function readyCrest(name: string, n = 0): TeamCrest {
  const { crestId, colors } = rivalCrestFor(n ? `${name}:${n}` : name, name);
  return { id: crestId, colors };
}

export const dressColor = (d: Dress) => clubColorOf({ colors: crestOfName(d.name || "?", d.crest).colors });

export function DressMark({ d, className }: { d: Dress; className?: string }) {
  const x = crestOfName(d.name || "?", d.crest);
  const plain = d.crest ? null : orgLogoSrc("_octane-fallback", 128);
  // eslint-disable-next-line @next/next/no-img-element
  if (plain) return <img src={plain} alt="" width={128} height={128} className={cx("object-contain", className)} />;
  return <UserCrest crestId={x.crestId} colors={x.colors} abbrev={x.abbrev} size="lg" className={className} />;
}

const FIELD = "min-h-12 w-full rounded-lg border border-line-strong bg-raised px-3 text-[17px] font-semibold text-ink";

export function NameField({ C, s, d, onChange }: { C: PlayerCopy; s: PlayerSave; d: Dress; onChange: (d: Dress) => void }) {
  const ok = d.name === s.team?.name || teamNameOk(s, d.name);
  return (
    <label className="block">
      <span className="mb-1.5 block text-[15px] font-semibold text-ink">{C.DAY.teamName}</span>
      <input className={FIELD} value={d.name} maxLength={TEAM_NAME.max} autoComplete="off" spellCheck={false} aria-invalid={!ok} onChange={(e) => onChange({ ...d, name: e.target.value })} />
      <span role="status" className={cx("mt-1.5 block text-[13px] text-orange-bright empty:hidden")}>{ok ? "" : C.DAY.nameBad}</span>
    </label>
  );
}

/** Every part of the crest, for one who wants his own. */
export function MakeCrest({ d, onChange }: { d: Dress; onChange: (d: Dress) => void }) {
  const [n, setN] = useState(1);
  return (
    <CrestMaker
      value={d.crest ?? readyCrest(d.name || "team")}
      abbrev={crestOfName(d.name || "?", d.crest).abbrev}
      onChange={(crest) => onChange({ ...d, crest })}
      onRandomize={() => {
        setN(n + 1);
        onChange({ ...d, crest: readyCrest(d.name || "team", n) });
      }}
    />
  );
}

/** Later, from the team's page. */
export function EditBadge({ C, s, onClose }: { C: PlayerCopy; s: PlayerSave; onClose: () => void }) {
  const t = s.team!;
  const [d, setD] = useState<Dress>({ name: t.name, crest: madeCrest(t.name, t.crest) });
  const ok = d.name.trim() === t.name || teamNameOk(s, d.name);
  return (
    <Modal
      open
      wide
      title={C.DAY.edit}
      onClose={onClose}
      actions={
        <Button
          variant="primary"
          disabled={!ok}
          onClick={() => {
            sfx.pick();
            playerActions.dressTeam(d.name, d.crest);
            onClose();
          }}
        >
          {C.DAY.save}
        </Button>
      }
    >
      <div className="mb-6 flex items-start gap-4">
        <span className="grid size-20 shrink-0 place-items-center rounded-xl" style={{ background: "#0b1020" }}>
          <DressMark d={d} className="!size-16" />
        </span>
        <div className="min-w-0 flex-1">
          <NameField C={C} s={s} d={d} onChange={setD} />
          {d.crest ? (
            <Button variant="ghost" onClick={() => (sfx.click(), setD({ name: d.name }))} className="mt-2">
              {C.DAY.plainCrest}
            </Button>
          ) : null}
        </div>
      </div>
      <MakeCrest d={d} onChange={setD} />
    </Modal>
  );
}

export const AGAIN = PC_RANKED.partner.again;
