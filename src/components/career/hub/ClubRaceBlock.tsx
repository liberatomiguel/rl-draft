"use client";

/**
 * Club era (stage B, B2): the HQ race in a club season. It reads the user's
 * league (or Challenger League) table — the position and record, the gap to
 * the Club Finale line (the playoffs line in the Challenger League) and the
 * matchdays left — not the empty Season Points. Same rail recipe as the
 * classic RaceBlock: the top two, both sides of the line, the user.
 */

import type { CareerCopy } from "@/content/careerCopy";
import type { CareerSave, ClubSeasonState } from "@/engine/career/types";
import { cx } from "@/lib/util";
import { nameOfRef } from "@/components/career/careerUi";
import { OrgMark } from "@/components/career/OrgMark";
import { REGION_BADGE } from "@/components/regionStyle";
import { AppLink } from "@/components/ui/AppLink";
import { Badge } from "@/components/ui/Badge";
import { RAIL_HEAD, RAIL_TITLE } from "@/components/career/hub/hubShared";
import { formatDateTiny } from "@/components/career/dateText";
import { clubSeatsDateOf, clubTableViewOf, userClubTableKind, type ClubTableView } from "@/components/career/clubRaceView";
import { clubLineText, clubLineTone } from "@/components/career/standings/ClubStandings";

function compactIndices(view: ClubTableView): number[] {
  const user = view.rows.findIndex((r) => r.user);
  return [...new Set([0, 1, view.cut - 1, view.cut, user])].filter((i) => i >= 0 && i < view.rows.length).sort((a, b) => a - b);
}

export function ClubRaceBlock({ save, club, C }: { save: CareerSave; club: ClubSeasonState; C: CareerCopy }) {
  const R = C.clubEra.race;
  const region = save.identity.region;
  const kind = userClubTableKind(club, region);
  const view = kind ? clubTableViewOf(club, kind, region) : null;
  const idx = view ? compactIndices(view) : [];
  const lineLabel = view?.kind === "chal" ? R.playoffLine : R.finaleLine;

  return (
    <div>
      <div className={RAIL_HEAD}>
        <h3 className={RAIL_TITLE}>{R.railTitle}</h3>
        <Badge className={REGION_BADGE[region]}>{region}</Badge>
      </div>
      {view && view.user ? (
        <>
          <p className="kicker mb-1">{R.tabs[view.kind]}</p>
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <p className={cx("display text-xl font-bold", view.started ? "text-ink" : "text-sub")}>
              {view.started ? R.rank(view.user.rank, view.user.wins, view.user.losses) : R.roundsLeft(view.roundsLeft)}
            </p>
            {view.started ? <span className={cx("text-xs font-semibold", clubLineTone(view))}>{clubLineText(C, view)}</span> : null}
          </div>
          <ul className="mt-2 space-y-0.5">
            {idx.map((i, k) => {
              const r = view.rows[i];
              const prev = k > 0 ? view.rows[idx[k - 1]] : null;
              return (
                <li key={r.ref}>
                  {prev && prev.rank <= view.cut && r.rank > view.cut ? (
                    <div className="my-1.5 flex items-center gap-2" aria-hidden>
                      <span className="flex-1 border-t border-dashed border-blue/60" />
                      <span className="kicker text-blue-bright">{lineLabel}</span>
                      <span className="flex-1 border-t border-dashed border-blue/60" />
                    </div>
                  ) : prev && r.rank > prev.rank + 1 ? (
                    <p className="text-center text-[11px] leading-3 text-faint" aria-hidden>
                      ···
                    </p>
                  ) : null}
                  <div className={cx("flex items-center gap-2 rounded-md px-1.5 py-1", r.user && "border border-orange/40 bg-orange/10")}>
                    <span className="display w-5 shrink-0 text-right text-xs font-bold text-faint">{view.started ? r.rank : "–"}</span>
                    <OrgMark save={save} orgRef={r.ref} size="xs" />
                    <span className={cx("min-w-0 flex-1 truncate text-xs", r.user ? "font-bold text-ink" : "text-sub")}>{nameOfRef(save, r.ref)}</span>
                    {view.bonus && r.rank === view.cut ? <Badge tone="blue" className="shrink-0 !px-1 !py-0 !text-[10px]">{R.londonTag}</Badge> : null}
                    <span className="display shrink-0 text-xs font-bold tabular-nums text-ink">
                      {r.wins}
                      <span className="text-faint">-{r.losses}</span>
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </>
      ) : (
        <p className="text-sm text-sub">
          {Object.keys(club.league).length === 0 ? R.seatsPending(formatDateTiny(C.dates, clubSeatsDateOf(save))) : R.noSeat}
        </p>
      )}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <p className="text-[11px] text-faint">{view ? R.roundsLeft(view.roundsLeft) : ""}</p>
        <AppLink href="/career/standings" className="text-xs font-semibold text-blue-bright hover:underline">
          {C.race.open}
        </AppLink>
      </div>
    </div>
  );
}
