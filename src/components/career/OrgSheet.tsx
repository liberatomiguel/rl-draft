"use client";

/**
 * A club's sheet: its crest, stars and season points, then the lineup and the
 * coach. Opened from the standings, an event's lobby, the market and the news.
 * Read only: the world stays the world.
 */

import type { ReactNode } from "react";
import { useCareerCopy } from "@/content/careerCopy";
import { Modal } from "@/components/ui/Modal";
import { CountryChip } from "@/components/ui/Badge";
import { ageOf, playerViewById } from "@/engine/career/development";
import { isLocalRef, localRegionOf } from "@/engine/career/localScene";
import type { CareerSave } from "@/engine/career/types";
import { OrgMark } from "./OrgMark";
import { TeamStars } from "./TeamStars";
import { localSideRatingOf, localSideTeamOf, viewCtxOf } from "./careerUi";

interface RosterLine {
  key: string;
  overall?: number;
  name: string;
  country?: string;
  /** His age, or his place in the squad. */
  note?: string;
}

function Sheet({
  save,
  orgRef,
  name,
  under,
  facts,
  roster,
  note,
  onClose,
}: {
  save: CareerSave;
  orgRef: string;
  name: string;
  under: ReactNode;
  facts: { label: string; value: ReactNode }[];
  roster: RosterLine[];
  note?: string;
  onClose: () => void;
}) {
  const C = useCareerCopy();
  return (
    <Modal open onClose={onClose} title={name}>
      <div className="space-y-5 pr-1.5">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
          <div className="flex items-center gap-4">
            <OrgMark save={save} orgRef={orgRef} size="lg" />
            <div className="flex items-center gap-2 text-sm text-sub">{under}</div>
          </div>
          <dl className="flex gap-8">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="kicker">{f.label}</dt>
                <dd className="display mt-1 text-xl font-bold leading-none tabular-nums text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        {note ? <p className="text-sm text-sub">{note}</p> : null}
        <ul aria-label={C.orgSheet.roster}>
          {roster.map((p) => (
            <li key={p.key} className="flex min-h-12 items-center gap-3 border-t border-line py-2 first:border-t-0">
              {p.overall !== undefined ? <span className="display w-9 shrink-0 text-2xl font-bold leading-none tabular-nums text-ink">{Math.round(p.overall)}</span> : null}
              {p.country ? <CountryChip code={p.country} /> : null}
              <span className="min-w-0 flex-1 truncate font-semibold text-ink">{p.name}</span>
              {p.note ? <span className="shrink-0 text-sm text-sub">{p.note}</span> : null}
            </li>
          ))}
        </ul>
      </div>
    </Modal>
  );
}

/** Season Points, only where the season awards them (a club season does not). */
function pointsFact(save: CareerSave, region: string, ref: string, label: string) {
  const value = (save.competition.seasonPoints as Record<string, Record<string, number> | undefined>)[region]?.[ref];
  return value ? [{ label, value }] : [];
}

export function OrgSheet({
  save,
  orgRef,
  onClose,
}: {
  save: CareerSave;
  /** World org ref; null closes the sheet. */
  orgRef: string | null;
  onClose: () => void;
}) {
  const C = useCareerCopy();
  if (!orgRef) return null;

  if (orgRef === "user") {
    const starts = (id: string) => save.starterIds.includes(id);
    const squad = [...save.squad].sort((a, b) => Number(starts(b.id)) - Number(starts(a.id)));
    return (
      <Sheet
        save={save}
        orgRef="user"
        name={save.identity.orgName}
        under={save.identity.region}
        facts={save.coach ? [{ label: C.orgSheet.coach, value: save.coach.name }] : []}
        roster={squad.map((p) => ({
          key: p.id,
          overall: p.overall,
          name: p.name,
          country: p.country,
          note: starts(p.id) ? C.player.age(ageOf(p.birthYear, save.clock.seasonIndex)) : C.hub.cardReserve,
        }))}
        onClose={onClose}
      />
    );
  }

  if (isLocalRef(orgRef)) {
    // rc.2: a local amateur side, built from the procedural team. R49: its own region, rating and points.
    const team = localSideTeamOf(save, orgRef);
    const region = localRegionOf(orgRef) ?? save.identity.region;
    return (
      <Sheet
        save={save}
        orgRef={orgRef}
        name={team.name}
        under={region}
        facts={[
          { label: C.player.overall, value: Math.round(localSideRatingOf(save, orgRef)) },
          ...pointsFact(save, region, orgRef, C.orgSheet.points),
        ]}
        roster={team.playerNames.map((name) => ({ key: name, name }))}
        note={C.orgSheet.localHint}
        onClose={onClose}
      />
    );
  }

  const org = save.world.orgs[orgRef];
  if (!org) return null;
  const ctx = viewCtxOf(save);
  return (
    <Sheet
      save={save}
      orgRef={org.ref}
      name={org.name}
      under={
        <>
          <TeamStars stars={org.stars} size="sm" />
          {org.region}
        </>
      }
      facts={[
        ...pointsFact(save, org.region, org.ref, C.orgSheet.points),
        ...(org.coachOverall !== undefined ? [{ label: C.orgSheet.coach, value: org.coachOverall }] : []),
      ]}
      roster={org.playerIds
        .map((id) => playerViewById(id, ctx))
        .filter((v): v is NonNullable<typeof v> => v !== null)
        .map((p) => ({ key: p.id, overall: p.overall, name: p.name, country: p.country, note: C.player.age(p.age) }))}
      note={org.projectKit ? C.endless.projectKit(save.clock.seasonIndex - org.projectKit.since + 1, org.projectKit.items.join(",")) : undefined}
      onClose={onClose}
    />
  );
}
