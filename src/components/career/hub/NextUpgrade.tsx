"use client";

/**
 * HQ's next upgrade: the one thing the club can buy next, what it gives, its
 * price and its button, then how far the club has come (an org's facilities by
 * level, a founded club's reputation toward the next unlock). The rest of the
 * list is on Finances.
 */

import type { ReactNode } from "react";
import type { CareerCopy } from "@/content/careerCopy";
import { careerNewSummary, toolboxNewKey, type ToolboxItemId } from "@/engine/career/careerNew";
import type { GearItemId } from "@/engine/career/economy";
import { ladderOf, type LadderRungId } from "@/engine/career/ladder";
import { nextLevelGearOf, orgOperationsOf } from "@/engine/career/orgCatalogue";
import type { CareerSave } from "@/engine/career/types";
import { formatMoney } from "@/lib/format";
import { cx } from "@/lib/util";
import { backerLineOf, gearRefusalOf } from "@/store/careerFlow";
import { toolboxOf, toolboxRefusalOf, type ToolboxItem } from "@/store/careerHq";
import { useCareerStore } from "@/store/careerStore";
import { facilityNextEffectOf, orgItemNameOf } from "@/components/career/finances/operationsView";
import { refusalTextOf } from "@/components/career/finances/refusals";
import { RungIcon } from "@/components/career/ladder/LadderParts";
import { BoardHead } from "@/components/ui/BoardHead";
import { Button } from "@/components/ui/Button";
import { HqIcon, PcIcon } from "@/components/ui/icons";
import { NewDot } from "@/components/ui/NewDot";
import { ProgressBar } from "@/components/ui/ProgressBar";

const compact = (n: number) => formatMoney(n, { compact: true });
const OPS_HREF = "/career/finances?part=build";
/** Unlocks shown while there is nothing to buy. */
const UNLOCKS = 3;
const LADDER_HREF = "/career/finances?part=build";

/** The offer itself: its picture on the left, name and effect, then price and button on one line. */
function Offer({ icon, name, effect, price, unit, note, action }: { icon: ReactNode; name: string; effect: string; price: string; unit?: string; note?: string | null; action: ReactNode }) {
  return (
    <div className="rounded-xl border border-line bg-white/[0.03] p-3 sm:p-4">
      <div className="flex gap-3">
        <span aria-hidden className="flex size-14 shrink-0 items-center justify-center rounded-lg bg-orange text-paper-ink [&_svg]:size-8">{icon}</span>
        <div className="min-w-0 flex-1">
          <h3 className="display text-balance text-lg font-bold leading-tight text-ink">{name}</h3>
          <p className="mt-1 text-sm leading-snug text-sub">{effect}</p>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-between gap-3">
        <p className="min-w-0">
          <span className="display text-xl font-bold leading-none tabular-nums text-ink">{price}</span>
          {unit ? <span className="ml-1.5 text-sm text-sub">{unit}</span> : null}
        </p>
        {action}
      </div>
      {note ? <p className="mt-2 text-sm leading-snug text-orange-bright">{note}</p> : null}
    </div>
  );
}

function OrgUpgrade({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const buyGear = useCareerStore((s) => s.buyGear);
  const ops = orgOperationsOf(save, { floor: backerLineOf(save).floor });
  if (!ops) return null;
  const O = C.orgmode.ops;
  const G = C.orgmode.org;
  const next = [...ops.facilities].filter((f) => f.next).sort((a, b) => a.next!.price - b.next!.price)[0] ?? null;
  if (!next?.next) return null;
  const gear = nextLevelGearOf(save.finances.gear, next.id);
  const refusal = save.phase === "ended" ? "blocked" : gear ? gearRefusalOf(save, gear) : "maxed";
  const state = next.next.state;
  const can = !refusal && state === "available";
  const note = can || save.phase === "ended"
    ? null
    : state === "needsApproval" && next.next.confidence !== null
      ? O.needs(next.next.confidence, Math.round(save.board?.confidence ?? 0))
      : state === "frozen"
        ? O.frozen
        : refusalTextOf(C, refusal ?? "funds");
  const iconOf = (id: string) => (id === "trainingCentre" ? <PcIcon /> : <HqIcon />);
  return (
    <section id="career-progression" className="panel scroll-mt-36 p-4 max-sm:hidden sm:p-5">
      <BoardHead title={O.title} href={OPS_HREF} />
      <Offer
        icon={iconOf(next.id)}
        name={G.levelName(orgItemNameOf(C, next.id), next.next.level)}
        effect={facilityNextEffectOf(C, next)}
        price={compact(next.next.price)}
        note={note}
        action={<Button size="md" className="min-w-28" disabled={!can} onClick={() => gear && buyGear(gear)}>{O.buy}</Button>}
      />
      <ul className="mt-5 space-y-4">
        {ops.facilities.map((f) => (
          <li key={f.id}>
            <p className="text-sm font-semibold text-ink">{orgItemNameOf(C, f.id)}</p>
            <span className="mt-2 flex gap-1" role="img" aria-label={f.level > 0 ? G.level(f.level, f.maxLevel) : G.notBuilt}>
              {Array.from({ length: f.maxLevel }, (_, i) => (
                <span key={i} className={cx("h-2 flex-1 rounded-full", i < f.level ? "bg-orange" : "bg-white/10")} />
              ))}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

const rungOf = (id: ToolboxItemId): LadderRungId => (id === "psych" ? "psychologist" : id);

function FoundedUpgrade({ save, C }: { save: CareerSave; C: CareerCopy }) {
  const buyGear = useCareerStore((s) => s.buyGear);
  const runBootcamp = useCareerStore((s) => s.runBootcamp);
  const setPsychologist = useCareerStore((s) => s.setPsychologist);
  const markCareerSeen = useCareerStore((s) => s.markCareerSeen);
  const markCareerAnnounced = useCareerStore((s) => s.markCareerAnnounced);
  const T = C.toolbox;
  const E = C.orgmode.org;
  const ended = save.phase === "ended";
  const refusalOf = (i: ToolboxItem) => (ended ? "blocked" : toolboxRefusalOf(save, i.id));
  // What the club can pay for now, else the first one it can almost pay for.
  const open = toolboxOf(save).filter((i) => i.status === "buyable");
  const item = open.find((i) => !refusalOf(i)) ?? open[0] ?? null;
  const refusal = item ? refusalOf(item) : null;
  const locked = ladderOf(save).filter((r) => r.status === "locked").slice(0, item ? 1 : UNLOCKS);
  if (!item && locked.length === 0) return null;
  const fresh = item ? careerNewSummary(save).keys.has(toolboxNewKey(item.id)) : false;
  const buy = (i: ToolboxItem) => {
    markCareerSeen([toolboxNewKey(i.id)]);
    markCareerAnnounced([toolboxNewKey(i.id)]);
    if (i.kind === "gear") buyGear(i.id as GearItemId);
    else if (i.kind === "bootcamp") runBootcamp();
    else setPsychologist(true);
  };
  const effectOf = (i: ToolboxItem) =>
    i.kind === "psychologist"
      ? E.deptEffect.deptPsychology(i.stats?.clutch ?? 0, i.stats?.consistency ?? 0)
      : i.kind === "bootcamp"
        ? C.finances.desk.campEffect(String(i.ratingEdge))
        : E.levelEffect(i.trainingPct, i.buffLevels, i.ratingEdge);
  return (
    <section id="career-progression" className="panel scroll-mt-36 p-4 max-sm:hidden sm:p-5">
      <BoardHead title={C.nav.upgrades} href={LADDER_HREF} right={fresh ? <NewDot label={T.newTag} /> : null} />
      {item ? (
        <Offer
          icon={<RungIcon id={rungOf(item.id)} />}
          name={C.ladder.rung[rungOf(item.id)]}
          effect={effectOf(item)}
          price={item.kind === "psychologist" ? compact(item.weekly) : item.free ? C.common.free : compact(item.price)}
          unit={item.kind === "psychologist" ? C.orgmode.ops.weekly : undefined}
          note={refusal && !ended ? refusalTextOf(C, refusal) : null}
          action={
            <Button size="md" className="min-w-28" disabled={Boolean(refusal)} onClick={() => buy(item)}>
              {item.kind === "psychologist" ? T.hire : item.kind === "bootcamp" ? C.finances.desk.run : T.buy}
            </Button>
          }
        />
      ) : null}
      {locked.length > 0 ? (
        <div className={cx(item && "mt-5")}>
          <p className="text-sm text-sub">{locked.length > 1 ? C.finances.desk.unlocks : C.ladder.next}</p>
          <ul className="mt-3 space-y-5">
            {locked.map((r) => (
              <li key={r.id}>
                <p className="flex items-center gap-2.5 text-[15px] font-semibold text-ink">
                  <RungIcon id={r.id} className="size-5 shrink-0 text-orange-bright" />
                  {C.ladder.rung[r.id]}
                </p>
                <div className="mt-2.5 flex items-center gap-3">
                  <ProgressBar value={save.reputation / r.gate} tone="orange" className="h-2 flex-1" label={C.ladder.rung[r.id]} />
                  <span className="shrink-0 text-sm font-semibold tabular-nums text-ink">{C.ladder.progress(Math.round(save.reputation), r.gate)}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  );
}

export function NextUpgrade({ save, C }: { save: CareerSave; C: CareerCopy }) {
  return orgOperationsOf(save, { floor: backerLineOf(save).floor }) ? <OrgUpgrade save={save} C={C} /> : <FoundedUpgrade save={save} C={C} />;
}
