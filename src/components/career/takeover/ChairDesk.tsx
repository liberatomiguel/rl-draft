"use client";

/**
 * From the player career to this one: the club's offer to a retired player to
 * stay as manager, and, once taken, where they work. Loaded by the player's
 * last page only.
 */

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { FEATURES } from "@/config/balance";
import { useCareerCopy, type CareerCopy } from "@/content/careerCopy";
import type { PlayerCopy } from "@/content/playerCopy";
import { seasonLabelFor } from "@/engine/career/calendar";
import { chairOffer, chairSeason, chairSeed, toManagerCareer, type ChairInput, type ChairOffer } from "@/engine/player/chair";
import { matesOf } from "@/engine/player/team";
import type { PlayerSave } from "@/engine/player/types";
import type { CareerSave } from "@/engine/career/types";
import { formatMoney } from "@/lib/format";
import { objectiveText } from "@/components/career/board/briefLines";
import { moneyGoalText, squadGoalText } from "@/components/career/board/MandateParts";
import { ClubField } from "@/components/career/ClubField";
import { SquadCard } from "@/components/career/hub/SquadBlock";
import { MATCH_VIEW_DEFAULT } from "@/components/career/MatchViewChoices";
import { proceduralCrestFor, type UserOrgIdentity } from "@/components/career/OrgMark";
import { MarkPlate } from "@/components/career/wizard/SetupFrame";
import { AppLink } from "@/components/ui/AppLink";
import { Button } from "@/components/ui/Button";
import { matchViewPrefs, type CreateCareerInput } from "@/store/careerFlow";
import { useCareerStore } from "@/store/careerStore";
import { playerActions } from "@/store/playerStore";
import { takeoverPreviewOf, type TakeoverPreview } from "@/store/takeoverPreview";
import { ArrivalSplash } from "./ArrivalSplash";
import { freePlace } from "@/lib/homeCareers";
import { SAVE_PLACES } from "@/config/saves";

interface Desk {
  offer: ChairOffer;
  input: ChairInput;
  seed: number;
  preview: TakeoverPreview;
}

function deskOf(s: PlayerSave): Desk | null {
  const offer = chairOffer(s);
  if (!offer) return null;
  const crest = proceduralCrestFor(offer.name, offer.name);
  // A club of their own wears their colour, as the player's card does.
  const colors = offer.ref ? crest.colors : { ...crest.colors, primary: s.me.color };
  const input = toManagerCareer(s, offer, { crestId: crest.crestId, colors });
  const seed = chairSeed(s);
  return { offer, input, seed, preview: takeoverPreviewOf(input, seed) };
}

export function ChairDesk({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const router = useRouter();
  const slots = useCareerStore((x) => x.slots);
  const [arrived, setArrived] = useState(false);
  if (!FEATURES.careerMode) return null;
  const chair = s.chair;
  const at = chair?.k === "manager" ? slots.findIndex((x) => x?.careerId === chair.careerId) : -1;
  const job = at >= 0 ? slots[at] : null;
  return (
    <>
      {chair?.k === "manager" && job ? (
        <Working C={C} save={job} since={chair.season} onOpen={() => (useCareerStore.getState().selectSlot(at), router.push("/career"))} />
      ) : chair?.k === "closed" ? (
        <Passed C={C} s={s} />
      ) : (
        <Offer C={C} s={s} gone={chair?.k === "manager"} onTaken={() => setArrived(true)} />
      )}
      {arrived ? <ArrivalSplash onDone={() => router.push("/career")} /> : null}
    </>
  );
}

function Lead({ identity, title, line, children }: { identity: UserOrgIdentity; title: string; line: string; children: React.ReactNode }) {
  return (
    <ClubField identity={identity} markClassName="-right-10 -top-10 size-56 sm:-right-6 sm:-top-16 sm:size-[24rem]">
      <div className="p-4 sm:p-6">
        <div className="flex items-center gap-4">
          <MarkPlate identity={identity} className="size-20 sm:size-28" markClassName="max-sm:!size-14" />
          <div className="min-w-0">
            <h2 className="display text-[1.5rem] font-bold uppercase leading-none [overflow-wrap:anywhere] sm:text-[2.25rem]">{title}</h2>
            <p className="mt-2 text-[15px] font-semibold leading-snug">{line}</p>
          </div>
        </div>
        <div className="mt-5 flex flex-wrap items-end justify-between gap-x-8 gap-y-5 sm:mt-7">{children}</div>
      </div>
    </ClubField>
  );
}

function Offer({ C, s, gone, onTaken }: { C: PlayerCopy; s: PlayerSave; gone: boolean; onTaken: () => void }) {
  const K = useCareerCopy();
  const H = C.CHAIR;
  const slots = useCareerStore((x) => x.slots);
  const desk = useMemo(() => deskOf(s), [s]);
  if (!desk) return null;
  const { offer, input, seed, preview } = desk;
  const { way, name } = offer;
  const season = chairSeason(s);
  const slot = freePlace(slots);
  const D = K.takeover.dossier;
  const money = [
    { label: D.cash, value: preview.cash },
    ...(preview.money ? [{ label: D.budget, value: preview.money.budget.amount }] : []),
    { label: D.wages, value: preview.weekWages },
  ];
  const take = () => {
    const viewer = FEATURES.matchViewer && FEATURES.matchdayDecisions;
    const full: CreateCareerInput = viewer ? { ...input, prefs: matchViewPrefs(MATCH_VIEW_DEFAULT) } : input;
    useCareerStore.getState().createCareer(slot, full, seed);
    const made = useCareerStore.getState().slots[slot];
    if (!made?.careerId) return;
    playerActions.setChair({ k: "manager", careerId: made.careerId, org: name, season });
    onTaken();
  };
  return (
    <section>
      {gone ? <p className="mb-3 text-[15px] text-sub">{H.gone}</p> : null}
      <Lead identity={preview.save.identity} title={H.title[way](name)} line={`${H.line[way](seasonLabelFor(season))}${slot >= 0 ? "" : ` ${H.full(SAVE_PLACES)}`}`}>
        <dl className="flex min-w-0 gap-x-5 sm:gap-x-8">
          {money.map((f) => (
            <div key={f.label} className="flex min-w-0 flex-col-reverse justify-end gap-1.5">
              <dt className="text-[13px] leading-tight">{f.label}</dt>
              <dd className="display text-2xl font-bold leading-none tabular-nums sm:text-[2rem]">{formatMoney(f.value, { compact: true })}</dd>
            </div>
          ))}
        </dl>
        <div className="flex flex-wrap gap-2 max-sm:w-full">
          {slot >= 0 ? (
            <button type="button" className="club-button max-sm:w-full" onClick={take}>{way === "own" ? H.found : H.take}</button>
          ) : (
            <AppLink href="/career/saves" className="club-button max-sm:w-full">{H.toSlots}</AppLink>
          )}
          <button type="button" className="club-button club-button-quiet max-sm:w-full" onClick={() => playerActions.setChair({ k: "closed" })}>{H.pass}</button>
        </div>
      </Lead>
      <Terms C={C} K={K} s={s} preview={preview} own={way === "own"} />
    </section>
  );
}

/** What the job is: the team and who changed in it, the coach, the goals, and what the player's career gives it. */
function Terms({ C, K, s, preview, own }: { C: PlayerCopy; K: CareerCopy; s: PlayerSave; preview: TakeoverPreview; own: boolean }) {
  const H = C.CHAIR;
  const D = K.takeover.dossier;
  const { save, mandate: m, coach } = preview;
  const before = matesOf(s).map((p) => p.n);
  const after = preview.starters.map((p) => p.name);
  const left = before.filter((n) => !after.includes(n));
  const joined = after.filter((n) => !before.includes(n));
  const changes = [left.length ? H.leave(left) : "", joined.length ? H.join(joined) : ""].filter(Boolean).join(". ");
  const goals = m ? [objectiveText(K, m.classification.objective), moneyGoalText(K, m.money), squadGoalText(K, m.squad)] : [];
  return (
    <div className="mt-4 grid grid-cols-[minmax(0,1fr)] gap-4 lg:grid-cols-2">
      <div className="min-w-0">
        <h3 className="sr-only">{H.roster}</h3>
        <div className="grid gap-2 sm:grid-cols-3 sm:gap-3">
          {preview.starters.map((p) => <SquadCard key={p.id} save={save} p={p} C={K} />)}
        </div>
        <dl className="mt-4 space-y-2.5 px-1">
          {before.length && changes ? <Term label={H.changes}>{changes}</Term> : null}
          <Term label={D.coach}>{coach ? `${coach.name}, ${Math.round(coach.overall)} ${K.common.ovr}` : D.noCoach}</Term>
        </dl>
      </div>
      <dl className="panel space-y-2.5 p-4 sm:p-5">
        {goals.length ? (
          <Term label={K.takeover.pick.goals}>
            <ul className="space-y-1">{goals.map((g) => <li key={g}>{g}</li>)}</ul>
          </Term>
        ) : null}
        {save.manager ? <Term label={H.bring}>{own ? H.bringRep(save.manager.reputation) : H.bringLine(save.manager.reputation, save.board?.confidence ?? 0)}</Term> : null}
        <Term label={H.world}>{H.worldLine}</Term>
        <Term label={H.money}>{H.moneyLine}</Term>
      </dl>
    </div>
  );
}

function Term({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[6.5rem_minmax(0,1fr)] gap-x-4 text-[15px] leading-snug sm:grid-cols-[8.5rem_minmax(0,1fr)]">
      <dt className="text-sub">{label}</dt>
      <dd className="text-ink">{children}</dd>
    </div>
  );
}

function Working({ C, save, since, onOpen }: { C: PlayerCopy; save: CareerSave; since: number; onOpen: () => void }) {
  const H = C.CHAIR;
  const now = save.clock.seasonIndex;
  return (
    <Lead identity={save.identity} title={H.works(save.identity.orgName)} line={`${H.since(seasonLabelFor(since))}${now > since ? `. ${H.now(seasonLabelFor(now))}` : ""}`}>
      <button type="button" className="club-button max-sm:w-full" onClick={onOpen}>{H.open}</button>
    </Lead>
  );
}

function Passed({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const H = C.CHAIR;
  const offer = chairOffer(s);
  if (!offer) return null;
  return (
    <div className="panel flex flex-wrap items-center justify-between gap-3 p-4 sm:px-5">
      <p className="text-[15px] font-semibold text-ink">{H.still[offer.way](offer.name)}</p>
      <Button onClick={() => playerActions.setChair(null)}>{H.see}</Button>
    </div>
  );
}
