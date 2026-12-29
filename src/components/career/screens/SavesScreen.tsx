"use client";

/**
 * Careers: one card per slot, each on its own club's field. The career played
 * last has the filled button; export and delete stay quiet, and an empty slot
 * starts a career or takes a save file.
 */

import { useRouter } from "next/navigation";
import { useMemo, useRef, useState } from "react";
import { FEATURES } from "@/config/balance";
import { useCareerCopy } from "@/content/careerCopy";
import { cx } from "@/lib/util";
import { CareerPageTitle } from "@/components/career/CareerPageTitle";
import { ClubField } from "@/components/career/ClubField";
import { MarkPlate } from "@/components/career/wizard/SetupFrame";
import { Button } from "@/components/ui/Button";
import { TrophyIcon } from "@/components/ui/icons";
import { Modal } from "@/components/ui/Modal";
import { PageTitle } from "@/components/ui/PageTitle";
import { CAREER_CLOUD_AUDIENCE } from "@/lib/careerCloudGate";
import { useAccountStore } from "@/store/accountStore";
import { useCareerCloudStore, type SlotCloud } from "@/store/careerCloudStore";
import { importSaveFile, type SaveFileImportError } from "@/store/careerSaveTransfer";
import { CloudStatusLine } from "@/components/career/cloud/CloudStatusLine";
import { downloadSlotFile } from "@/components/career/cloud/downloadSave";
import { ProDoor } from "@/components/career/pro/ProDoor";
import { slotMetaFor, useCareerStore, type CareerSlotView } from "@/store/careerStore";
import { useMounted } from "@/store/useMounted";

// From md the site's own <main> pads this page: it is not under the career bar.
const PAGE = "mx-auto max-w-6xl px-3 py-4 sm:px-4 sm:py-6";

export function SavesScreen() {
  const C = useCareerCopy();
  const router = useRouter();
  const mounted = useMounted();
  const slots = useCareerStore((s) => s.slots);
  const activeSlot = useCareerStore((s) => s.activeSlot);
  const selectSlot = useCareerStore((s) => s.selectSlot);
  const deleteSlot = useCareerStore((s) => s.deleteSlot);

  const metas = useMemo(() => slotMetaFor(slots), [slots]);
  const [confirmSlot, setConfirmSlot] = useState<number | null>(null);
  const cloudActive = useCareerCloudStore((s) => s.active);
  const cloudSlots = useCareerCloudStore((s) => s.slots);
  const signedIn = useAccountStore((s) => s.status === "signedIn");

  if (!mounted) {
    return (
      <div className={PAGE} aria-busy>
        <div className="mb-6 h-9 w-44 animate-pulse rounded-lg bg-white/5" />
        <div className="grid gap-4 md:grid-cols-3">
          {slots.map((_, i) => <div key={i} className="h-56 animate-pulse rounded-2xl bg-white/5 md:h-[25rem]" />)}
        </div>
      </div>
    );
  }

  const confirmMeta = confirmSlot !== null ? metas[confirmSlot] : null;
  // Seasons of history at stake: archived seasons + the one in progress.
  const confirmSeasons =
    confirmSlot !== null ? (slots[confirmSlot]?.history.length ?? 0) + 1 : 1;

  const resume = (slot: number) => {
    selectSlot(slot);
    router.push("/career");
  };

  // The career played last is the one the screen leads with.
  let lastSlot = -1;
  metas.forEach((m, i) => {
    if (m && (lastSlot < 0 || m.lastPlayedAt > (metas[lastSlot]?.lastPlayedAt ?? 0))) lastSlot = i;
  });

  const open = activeSlot !== null && Boolean(slots[activeSlot]);

  return (
    <div className={PAGE}>
      {/* The Club area's title needs an open career; without one this is a page of its own. */}
      {open ? <CareerPageTitle /> : <PageTitle title={C.saves.title} />}

      <ul className="grid gap-3 sm:gap-4 md:grid-cols-3">
          {metas.map((meta, slot) =>
            meta ? (
              <SlotCard
                key={slot}
                meta={meta}
                latest={slot === lastSlot}
                onResume={() => resume(slot)}
                onDelete={() => setConfirmSlot(slot)}
                onExport={() => downloadSlotFile(slot)}
                cloud={cloudActive ? cloudSlots[slot] : undefined}
              />
            ) : (
              <EmptyCard
                key={slot}
                slot={slot}
                lead={lastSlot < 0 && slot === 0}
                onFound={() => router.push("/career/new")}
                cloud={cloudActive ? cloudSlots[slot] : undefined}
              />
            ),
          )}
      </ul>

      <p className="mt-4 text-[13px] leading-snug text-sub">
        {cloudActive
          ? C.cloud.helpActive
          : CAREER_CLOUD_AUDIENCE === "all" && !signedIn
            ? `${C.cloud.helpLocal}. ${C.cloud.helpSignIn}`
            : C.cloud.helpLocal}
      </p>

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
    </div>
  );
}

// ---------------------------------------------------------------------------
// Career slots
// ---------------------------------------------------------------------------

function SlotCard({ meta, latest, onResume, onDelete, onExport, cloud }: {
  meta: CareerSlotView;
  latest: boolean;
  onResume: () => void;
  onDelete: () => void;
  onExport: () => void;
  cloud?: SlotCloud;
}) {
  const C = useCareerCopy();
  return (
    <li className="min-w-0">
      <ClubField identity={meta} className="club-lead h-full" markClassName="-right-16 -top-10 size-64 md:-right-24 md:-top-14 md:size-80">
        <div className="flex h-full flex-col p-4 max-sm:p-3 sm:p-5">
          <div className="flex min-w-0 items-center gap-4 md:flex-col md:items-start md:gap-6">
            <MarkPlate identity={meta} className="size-16 md:size-28" markClassName="!size-12 md:!size-20" />
            <div className="min-w-0">
              <h2 className="display line-clamp-2 text-2xl font-bold uppercase leading-none [overflow-wrap:anywhere] md:text-[2rem]">{meta.orgName}</h2>
              <p className="mt-2 text-[15px] font-semibold">{meta.seasonLabel}</p>
              <p className="mt-0.5 truncate text-[15px]">{meta.managerName}</p>
              {meta.champion ? <p className="mt-1.5 flex items-center gap-1.5 text-[15px] font-semibold"><TrophyIcon className="size-4" />{C.saves.champion}</p> : null}
              {meta.ended ? <p className="mt-1.5 text-[15px]">{C.saves.archived}</p> : null}
            </div>
          </div>
          <div className="mt-auto pt-6 max-sm:pt-3">
            {cloud ? <CloudStatusLine cloud={cloud} occupied className="mb-3 !text-inherit" /> : null}
            <button type="button" className={cx("club-button w-full", !latest && "club-button-quiet")} onClick={onResume}>{C.saves.resume}</button>
            <div className="mt-2 grid grid-cols-2 gap-2 max-sm:mt-1">
              <button type="button" className={QUIET} onClick={onExport}>{C.cloud.exportSave}</button>
              <button type="button" className={QUIET} aria-label={`${C.saves.delete}: ${meta.orgName}`} onClick={onDelete}>{C.saves.delete}</button>
            </div>
          </div>
        </div>
      </ClubField>
    </li>
  );
}

/** An action that must not compete with Continue: its word alone. */
const QUIET = "display min-h-10 rounded-lg px-2 text-[15px] font-semibold transition-colors hover:bg-black/10 focus-visible:outline-2 focus-visible:outline-current";

function EmptyCard({ slot, lead, onFound, cloud }: { slot: number; /** No career yet: this card carries the page's action. */ lead: boolean; onFound: () => void; cloud?: SlotCloud }) {
  const C = useCareerCopy();
  const fileRef = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<SaveFileImportError | null>(null);
  const newLabel = FEATURES.realOrgStart ? C.saves.newCareer : C.saves.empty;

  const onFile = async (input: HTMLInputElement) => {
    const file = input.files?.[0];
    if (!file) return;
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
        <h2 className="display text-lg font-bold uppercase leading-none text-sub md:text-[2rem]">{C.saves.emptySlot}</h2>
      </div>
      {/* A second empty slot on a phone is its two buttons on one line. */}
      <div className={cx("mt-auto pt-6", lead ? "max-sm:pt-3" : "max-sm:grid max-sm:grid-cols-2 max-sm:items-center max-sm:gap-x-2 max-sm:pt-0 max-sm:[&>p]:col-span-2")}>
        {cloud ? <CloudStatusLine cloud={cloud} occupied={false} className="mb-3" /> : null}
        {error ? <p role="alert" className="mb-3 text-[13px] text-bad">{C.cloud.importErrors[error]}</p> : null}
        {lead ? (
          <Button variant="primary" size="lg" full onClick={onFound}>{newLabel}</Button>
        ) : (
          // The same cut as the careers' own buttons, in the page's ink.
          <button type="button" className="club-button club-button-quiet w-full" style={{ "--club-ink": "var(--ink)" } as React.CSSProperties} onClick={onFound}>{newLabel}</button>
        )}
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
      </div>
    </li>
  );
}
