"use client";

/**
 * Careers: a manager's and a player's on the same shelf, the last played first.
 * A club stands on its own field with its mark, a player on his colour with his
 * car. The career played last has the filled button; export and delete stay
 * quiet, and an empty slot starts a career of either kind or takes a save file.
 *
 * The two kinds keep their own stores, three slots each: the shelf shows
 * `SAVE_PLACES` places, and more only for whoever already had more careers.
 */

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { SAVE_PLACES } from "@/config/saves";
import { useCareerCopy } from "@/content/careerCopy";
import { useCopy } from "@/content/copy";
import { readAllCareers, type HomePlayerCareer } from "@/lib/homeCareers";
import { openCareer } from "@/lib/openCareer";
import { playerColorOf } from "@/lib/playerColor";
import { cx } from "@/lib/util";
import { CareerPageTitle } from "@/components/career/CareerPageTitle";
import { ClubField } from "@/components/career/ClubField";
import { MarkPlate } from "@/components/career/wizard/SetupFrame";
import { LookStill } from "@/components/garage/Car";
import { CountryChip } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { TrophyIcon } from "@/components/ui/icons";
import { Modal } from "@/components/ui/Modal";
import { PageTitle } from "@/components/ui/PageTitle";
import { CAREER_CLOUD_AUDIENCE } from "@/lib/careerCloudGate";
import { useAccountStore } from "@/store/accountStore";
import { useCareerCloudStore, type SlotCloud } from "@/store/careerCloudStore";
import { importSaveFile, type SaveFileImportError } from "@/store/careerSaveTransfer";
import { CloudStatusLine } from "@/components/career/cloud/CloudStatusLine";
import { usePlayerCloud } from "@/components/career/cloud/usePlayerCloud";
import { downloadSlotFile } from "@/components/career/cloud/downloadSave";
import { ProDoor } from "@/components/career/pro/ProDoor";
import { slotMetaFor, useCareerStore, type CareerSlotView } from "@/store/careerStore";
import { useMounted } from "@/store/useMounted";
import { CareerBook } from "@/components/saga/CareerBook";

// From md the site's own <main> pads this page: it is not under the career bar.
const PAGE = "mx-auto max-w-6xl px-3 py-4 sm:px-4 sm:py-6";
const GRID = "grid gap-3 sm:gap-4 md:grid-cols-2";

const readPlayers = (): HomePlayerCareer[] => readAllCareers().filter((c) => c.kind === "player");

/** The player's careers, read from their saved key. `changed`: what the account copy last did to them. */
function usePlayerCareers(changed: unknown) {
  const [players, setPlayers] = useState<HomePlayerCareer[]>([]);
  useEffect(() => {
    const read = () => setPlayers(readPlayers());
    const timer = window.setTimeout(read, 0);
    window.addEventListener("storage", read);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("storage", read);
    };
  }, [changed]);
  const remove = async (slot: number) => {
    const { playerActions } = await import("@/store/playerStore");
    playerActions.remove(slot);
    setPlayers((list) => list.filter((c) => c.slot !== slot));
  };
  return { players, remove };
}

export function SavesScreen() {
  const C = useCareerCopy();
  const router = useRouter();
  const mounted = useMounted();
  const slots = useCareerStore((s) => s.slots);
  const activeSlot = useCareerStore((s) => s.activeSlot);
  const selectSlot = useCareerStore((s) => s.selectSlot);
  const deleteSlot = useCareerStore((s) => s.deleteSlot);

  const metas = useMemo(() => slotMetaFor(slots), [slots]);
  const playerCloud = usePlayerCloud();
  const { players, remove: removePlayer } = usePlayerCareers(playerCloud?.slots);
  const [confirmSlot, setConfirmSlot] = useState<number | null>(null);
  const [confirmPlayer, setConfirmPlayer] = useState<HomePlayerCareer | null>(null);
  const cloudActive = useCareerCloudStore((s) => s.active);
  const cloudSlots = useCareerCloudStore((s) => s.slots);
  const syncNow = useCareerCloudStore((s) => s.syncNow);
  const clubWaiting = useCareerCloudStore((s) => s.waiting);
  const signedIn = useAccountStore((s) => s.status === "signedIn");

  if (!mounted) {
    return (
      <div className={PAGE} aria-busy>
        <div className="mb-6 h-9 w-44 animate-pulse rounded-lg bg-white/5" />
        <div className={cx(GRID, "lg:grid-cols-4")}>
          {Array.from({ length: SAVE_PLACES }, (_, i) => <div key={i} className="h-56 animate-pulse rounded-2xl bg-white/5 md:h-[25rem]" />)}
        </div>
      </div>
    );
  }

  const waits = (slot: number) => Number(cloudActive && ["newer", "syncing"].includes(cloudSlots[slot]?.status ?? ""));
  const confirmMeta = confirmSlot !== null ? metas[confirmSlot] : null;
  // Seasons of history at stake: archived seasons + the one in progress.
  const confirmSeasons =
    confirmSlot !== null ? (slots[confirmSlot]?.history.length ?? 0) + 1 : 1;

  const resume = (slot: number) => {
    selectSlot(slot);
    router.push("/career");
  };

  // The career played last is the one the screen leads with.
  const taken = [
    ...metas.flatMap((meta, slot) => (meta ? [{ kind: "club" as const, slot, at: meta.lastPlayedAt, meta }] : [])),
    ...players.map((player) => ({ kind: "player" as const, slot: player.slot, at: player.playedAt, player })),
  ].sort((a, b) => b.at - a.at);
  // An empty place stands for a free manager slot: a save file goes there.
  // The one the account is bringing a career to comes first.
  const free = metas.flatMap((meta, slot) => (meta ? [] : [slot])).sort((a, b) => waits(b) - waits(a));
  const places = Math.max(0, SAVE_PLACES - taken.length);
  // Careers of the account with no place here, both kinds.
  const waiting = cloudActive ? clubWaiting + (playerCloud?.waiting ?? 0) : 0;
  const shown = taken.length + places;

  const open = activeSlot !== null && Boolean(slots[activeSlot]);

  return (
    <div className={PAGE}>
      {/* The Club area's title needs an open career; without one this is a page of its own. */}
      {open ? <CareerPageTitle /> : <PageTitle title={C.saves.title} />}

      {waiting > 0 ? <p className="panel mb-4 px-4 py-3 text-[15px] leading-snug text-ink" role="status">{C.cloud.waiting(waiting)}</p> : null}

      <ul className={cx(GRID, shown > SAVE_PLACES ? "lg:grid-cols-3" : "lg:grid-cols-4")}>
        {taken.map((c, i) =>
          c.kind === "club" ? (
            <SlotCard
              key={`club${c.slot}`}
              meta={c.meta}
              latest={i === 0}
              onResume={() => resume(c.slot)}
              onDelete={() => setConfirmSlot(c.slot)}
              onExport={() => downloadSlotFile(c.slot)}
              cloud={cloudActive ? cloudSlots[c.slot] : undefined}
              onRetry={() => void syncNow()}
            />
          ) : (
            <PlayerSlotCard
              key={`player${c.slot}`}
              career={c.player}
              latest={i === 0}
              onResume={() => void openCareer(c.player).then((href) => router.push(href))}
              onDelete={() => setConfirmPlayer(c.player)}
              cloud={playerCloud?.active ? playerCloud.slots[c.slot] : undefined}
              onRetry={() => void playerCloud?.syncNow()}
            />
          ),
        )}
        {Array.from({ length: places }, (_, i) => (
          <EmptyCard
            key={`empty${free[i] ?? `p${i}`}`}
            slot={free[i] ?? null}
            lead={taken.length === 0 && i === 0}
            onFound={() => router.push("/career/new")}
            cloud={cloudActive && free[i] !== undefined ? cloudSlots[free[i]] : undefined}
            onRetry={() => void syncNow()}
          />
        ))}
      </ul>

      <p className="mt-4 text-[13px] leading-snug text-sub">
        {cloudActive
          ? C.cloud.helpActive
          : CAREER_CLOUD_AUDIENCE === "all" && !signedIn
            ? `${C.cloud.helpLocal}. ${C.cloud.helpSignIn}`
            : C.cloud.helpLocal}
      </p>

      <CareerBook />

      {/* v2.2 Pro (R150): the door into the player career (staging only). */}
      <ProDoor />

      <Modal
        open={confirmSlot !== null}
        title={C.saves.delete}
        onClose={() => setConfirmSlot(null)}
        actions={
          <>
            <Button variant="ghost" onClick={() => setConfirmSlot(null)}>
              {C.common.cancel}
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                if (confirmSlot !== null) deleteSlot(confirmSlot);
                setConfirmSlot(null);
              }}
            >
              {C.saves.delete}
            </Button>
          </>
        }
      >
        {confirmMeta ? (
          <p>
            {C.saves.deleteConfirm(confirmMeta.orgName, confirmSeasons)}
            {cloudActive ? ` ${C.cloud.deleteAlso}` : ""}
          </p>
        ) : null}
      </Modal>

      <Modal
        open={confirmPlayer !== null}
        title={C.saves.delete}
        onClose={() => setConfirmPlayer(null)}
        actions={
          <>
            <Button variant="ghost" onClick={() => setConfirmPlayer(null)}>
              {C.common.cancel}
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                if (confirmPlayer) void removePlayer(confirmPlayer.slot);
                setConfirmPlayer(null);
              }}
            >
              {C.saves.delete}
            </Button>
          </>
        }
      >
        {confirmPlayer ? (
          <p>
            {C.saves.deletePlayer(confirmPlayer.name)}
            {cloudActive ? ` ${C.cloud.deleteAlso}` : ""}
          </p>
        ) : null}
      </Modal>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Career slots
// ---------------------------------------------------------------------------

function SlotCard({ meta, latest, onResume, onDelete, onExport, cloud, onRetry }: {
  meta: CareerSlotView;
  latest: boolean;
  onResume: () => void;
  onDelete: () => void;
  onExport: () => void;
  cloud?: SlotCloud;
  onRetry: () => void;
}) {
  const C = useCareerCopy();
  return (
    <li className="min-w-0">
      <ClubField identity={meta} className="club-lead h-full" markClassName="-right-16 -top-10 size-64 md:-right-24 md:-top-14 md:size-80">
        <div className="flex h-full flex-col p-4 max-sm:p-3 sm:p-5">
          <div className="flex min-w-0 items-center gap-4 md:flex-col md:items-start md:gap-6">
            <MarkPlate identity={meta} className="size-16 md:size-28" markClassName="!size-12 md:!size-20" />
            <div className="min-w-0">
              <h2 className="display line-clamp-2 text-2xl font-bold uppercase leading-none [overflow-wrap:anywhere] md:text-[2rem] lg:max-xl:text-2xl">{meta.orgName}</h2>
              <p className="mt-2 text-[15px] font-semibold">{meta.seasonLabel}</p>
              <p className="mt-0.5 truncate text-[15px]">{meta.managerName}</p>
              {meta.champion ? <p className="mt-1.5 flex items-center gap-1.5 text-[15px] font-semibold"><TrophyIcon className="size-4" />{C.saves.champion}</p> : null}
              {meta.ended ? <p className="mt-1.5 text-[15px]">{C.saves.archived}</p> : null}
            </div>
          </div>
          <div className="mt-auto pt-6 max-sm:pt-3">
            {cloud ? <CloudStatusLine cloud={cloud} occupied onRetry={onRetry} className="mb-3 !text-inherit" /> : null}
            <button type="button" className={cx("club-button w-full", !latest && "club-button-quiet")} onClick={onResume}>{C.saves.resume}</button>
            <div className="mt-2 flex gap-1 *:flex-auto max-sm:mt-1">
              <button type="button" className={QUIET} onClick={onExport}>{C.cloud.exportSave}</button>
              <button type="button" className={QUIET} aria-label={`${C.saves.delete}: ${meta.orgName}`} onClick={onDelete}>{C.saves.delete}</button>
            </div>
          </div>
        </div>
      </ClubField>
    </li>
  );
}

/** A player's career: his overall where a club has its mark, and his car across the top. */
function PlayerSlotCard({ career, latest, onResume, onDelete, cloud, onRetry }: { career: HomePlayerCareer; latest: boolean; onResume: () => void; onDelete: () => void; cloud?: SlotCloud; onRetry: () => void }) {
  const C = useCareerCopy();
  const { HOME } = useCopy();
  const color = playerColorOf(career);
  return (
    <li className="min-w-0">
      <div className="club-field club-lead h-full rounded-2xl" data-club-ink={color.tone} style={{ "--club": color.field, "--club-ink": color.ink } as CSSProperties}>
        <div className="flex h-full flex-col p-4 max-sm:p-3 sm:p-5">
          <div className="flex min-w-0 items-center gap-4 md:flex-col md:items-start md:gap-6">
            <span className="relative size-16 shrink-0 md:h-28 md:w-full">
              <LookStill look={career.car} className="!absolute -left-3 top-1/2 w-[5.5rem] -translate-y-1/2 md:-right-8 md:left-auto md:w-[15rem]" />
              <span className="display absolute left-0 top-0 text-[3.25rem] font-bold leading-[0.8] tabular-nums max-md:hidden">{career.overall}</span>
            </span>
            <div className="min-w-0">
              <h2 className="display line-clamp-2 text-2xl font-bold uppercase leading-none [overflow-wrap:anywhere] md:text-[2rem] lg:max-xl:text-2xl">{career.name}</h2>
              <p className="mt-2 text-[15px] font-semibold">{HOME.playerTitle}, {career.season}</p>
              <p className="mt-0.5 flex items-center gap-1.5 text-[15px]"><CountryChip code={career.country} /><span className="min-w-0 truncate">{career.team ?? HOME.careerFacts.noTeam}</span></p>
              {career.over ? <p className="mt-1.5 text-[15px]">{C.saves.retired}</p> : null}
            </div>
          </div>
          <div className="mt-auto pt-6 max-sm:pt-3">
            {cloud ? <CloudStatusLine cloud={cloud} occupied onRetry={onRetry} className="mb-3 !text-inherit" /> : null}
            <button type="button" className={cx("club-button w-full", !latest && "club-button-quiet")} onClick={onResume}>{career.over ? C.saves.see : C.saves.resume}</button>
            <button type="button" className={cx(QUIET, "mt-2 w-full max-sm:mt-1")} aria-label={`${C.saves.delete}: ${career.name}`} onClick={onDelete}>{C.saves.delete}</button>
          </div>
        </div>
      </div>
    </li>
  );
}

/** An action that must not compete with Continue: its word alone. */
const QUIET = "display min-h-10 rounded-lg px-2 text-[15px] font-semibold transition-colors hover:bg-black/10 focus-visible:outline-2 focus-visible:outline-current";

function EmptyCard({ slot, lead, onFound, cloud, onRetry }: { /** The manager slot it stands for; none left, only a player's career starts here. */ slot: number | null; /** No career yet: this card carries the page's action. */ lead: boolean; onFound: () => void; cloud?: SlotCloud; onRetry: () => void }) {
  const C = useCareerCopy();
  const fileRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<SaveFileImportError | null>(null);

  const onFile = async (input: HTMLInputElement) => {
    const file = input.files?.[0];
    if (!file || slot === null) return;
    let text: string;
    try {
      text = await file.text();
    } catch {
      setError("unreadable");
      input.value = "";
      return;
    }
    setError(importSaveFile(slot, text));
    input.value = "";
  };

  return (
    <li className="panel flex min-w-0 flex-col !rounded-2xl p-4 max-sm:p-3 sm:p-5">
      <div className={cx("flex min-w-0 items-center gap-4 md:flex-col md:items-start md:gap-6", !lead && "max-sm:sr-only")}>
        <span aria-hidden className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-white/[0.03] text-2xl md:rounded-2xl md:text-4xl font-light leading-none text-faint md:size-28">+</span>
        <h2 className="display text-lg font-bold uppercase leading-none text-sub md:text-[2rem] lg:max-xl:text-2xl">{C.saves.emptySlot}</h2>
      </div>
      {/* A second empty slot on a phone is its two buttons on one line. */}
      <div className={cx("mt-auto pt-6", lead ? "max-sm:pt-3" : "max-sm:grid max-sm:grid-cols-2 max-sm:items-center max-sm:gap-x-2 max-sm:pt-0 max-sm:[&>p]:col-span-2")}>
        {cloud ? <CloudStatusLine cloud={cloud} occupied={false} onRetry={onRetry} className="mb-3" /> : null}
        {error ? <p role="alert" className="mb-3 text-[13px] text-bad">{C.cloud.importErrors[error]}</p> : null}
        {lead ? (
          <Button variant="primary" size="lg" full onClick={onFound}>{C.saves.newCareer}</Button>
        ) : (
          // The same cut as the careers' own buttons, in the page's ink.
          <button type="button" className="club-button club-button-quiet w-full" style={{ "--club-ink": "var(--ink)" } as CSSProperties} onClick={onFound}>{C.saves.newCareer}</button>
        )}
        {slot === null ? null : <>
        <input ref={fileRef} type="file" accept=".json,application/json" className="hidden" tabIndex={-1} onChange={(e) => void onFile(e.currentTarget)} />
        <button
          type="button"
          className={cx(QUIET, "mt-2 w-full text-sub hover:text-ink", lead ? "max-sm:mt-1" : "max-sm:mt-0 max-sm:min-h-11 max-sm:text-[13px] max-sm:leading-tight")}
          onClick={() => {
            setError(null);
            fileRef.current?.click();
          }}
        >
          {C.cloud.importSave}
        </button>
        </>}
      </div>
    </li>
  );
}
