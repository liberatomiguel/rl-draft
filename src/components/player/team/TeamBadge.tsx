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
import { crestOfName } from "../crest";

const CrestMaker = dynamic(() => import("@/components/career/wizard/CrestMaker"), { ssr: false, loading: () => <div aria-hidden className="h-96" /> });

export interface Dress {
  name: string;
  crest: TeamCrest;
}

/** The crest a name comes with; `n`: another one of the same creator. */
export function readyCrest(name: string, n = 0): TeamCrest {
  const { crestId, colors } = rivalCrestFor(n ? `${name}:${n}` : name, name);
  return { id: crestId, colors };
}

export const dressColor = (d: Dress) => clubColorOf({ colors: d.crest.colors });

export function DressMark({ d, className }: { d: Dress; className?: string }) {
  const x = crestOfName(d.name || "?", d.crest);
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
      value={d.crest}
      abbrev={crestOfName(d.name || "?", d.crest).abbrev}
      onChange={(crest) => onChange({ ...d, crest })}
      onRandomize={() => {
        setN(n + 1);
        onChange({ ...d, crest: readyCrest(d.name || "team", n) });
      }}
    />
  );
}

/** A few to pick from, and the way to his own. */
export function ReadyMade({ C, names, d, own, onPick, onOwn }: { C: PlayerCopy; names: readonly string[]; d: Dress; own: boolean; onPick: (d: Dress) => void; onOwn: () => void }) {
  const tile = "flex min-h-28 flex-col items-center justify-center gap-2 rounded-lg px-2 py-3 text-center text-[15px] font-semibold leading-tight text-ink transition-colors";
  return (
    <div role="radiogroup" aria-label={C.DAY.mark} className="grid grid-cols-2 gap-2 sm:grid-cols-4">
      {names.map((name) => {
        const x: Dress = { name, crest: readyCrest(name) };
        const on = !own && d.name === name;
        return (
          <button key={name} type="button" role="radio" aria-checked={on} onClick={() => (sfx.click(), onPick(x))} className={cx(tile, on ? "picked" : "bg-white/[0.04] hover:bg-white/[0.07]")}>
            <DressMark d={x} className="!size-14" />
            {name}
          </button>
        );
      })}
      <button type="button" role="radio" aria-checked={own} onClick={() => (sfx.click(), onOwn())} className={cx(tile, own ? "picked" : "bg-white/[0.04] hover:bg-white/[0.07]")}>
        <span aria-hidden className="grid size-14 place-items-center rounded-lg border-2 border-dashed border-line-strong text-2xl leading-none">+</span>
        {C.DAY.own}
      </button>
    </div>
  );
}

/** Later, from the team's page. */
export function EditBadge({ C, s, onClose }: { C: PlayerCopy; s: PlayerSave; onClose: () => void }) {
  const t = s.team!;
  const [d, setD] = useState<Dress>({ name: t.name, crest: t.crest ?? readyCrest(t.name) });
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
        </div>
      </div>
      <MakeCrest d={d} onChange={setD} />
    </Modal>
  );
}

export const AGAIN = PC_RANKED.partner.again;
