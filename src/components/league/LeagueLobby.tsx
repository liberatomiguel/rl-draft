"use client";

/**
 * v2.3 friends league: the room before the reveal (Miguel, 15/12). Job: see
 * who is in and who is ready, get your own team in, and let the league start
 * on its own. The seats are the focal block (a card per seat: its mark, its
 * name, drafting or ready); beside them the start (a countdown once everyone
 * is ready, which the organizer can hold to wait for more friends), your team
 * and the invite. No seat count: the room fills as friends arrive, and the
 * format line under the seats follows.
 */

import { useEffect, useMemo, useState } from "react";
import { LEAGUE } from "@/config/balance";
import { useCopy } from "@/content/copy";
import { encodeTeam, parseTeam } from "@/engine/duelLink";
import { encodeEntry, isStaleLeague, parseEntry } from "@/engine/league/leagueCode";
import { botTeam } from "@/engine/league/leagueBot";
import { allReady, freeSeats, holdStart, readiness, removeSeat, setSeatTeam, startLeague, type RoomSeat } from "@/engine/league/leagueRoom";
import { planLeague, type LeagueSetup } from "@/engine/league/leagueRules";
import { isKnownDuelTeam } from "@/engine/duelMatch";
import { liveRooms } from "@/lib/leagueLive";
import { roomNow } from "@/lib/roomClock";
import { copyTextToClipboard } from "@/lib/share/shareActions";
import { sfx } from "@/lib/sfx";
import { cx, initials } from "@/lib/util";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { CheckIcon, CloseIcon } from "@/components/ui/icons";
import { Panel, SectionTitle } from "@/components/ui/Panel";
import { RulesStrip, SealedRoster, DuelRoster } from "@/components/duel/DuelParts";
import { DuelNameField } from "@/components/duel/DuelNameField";
import { duelTeamView } from "@/components/duel/duelTeam";
import { leagueUrl } from "./leagueNav";
import { planText } from "./planText";
import type { RoomHandle } from "./useLeagueRoom";

/** Seconds left until `endsAt`, ticking (null: no countdown). */
export function useCountdown(endsAt: number | null): number | null {
  const [now, setNow] = useState(() => roomNow());
  useEffect(() => {
    if (endsAt === null) return;
    const t = window.setInterval(() => setNow(roomNow()), 250);
    return () => window.clearInterval(t);
  }, [endsAt]);
  return endsAt === null ? null : Math.max(0, Math.ceil((endsAt - now) / 1000));
}

export function LeagueLobby({
  setup,
  invite,
  handle,
  draftInProgress,
  onDraft,
  failed,
}: {
  setup: LeagueSetup;
  invite: string;
  handle: RoomHandle;
  draftInProgress: boolean;
  onDraft: (name: string) => void;
  failed: string | null;
}) {
  const { LEAGUE_UI: L } = useCopy();
  const { room, isHost, me, status, online } = handle;
  const [name, setName] = useState(handle.myName);
  const wired = status === "live";
  // Without a wire a friend drafts on their own and sends the team as a link.
  const solo = !isHost && !wired && status !== "connecting";
  const seated = Boolean(room?.seats.some((s) => s.id === me));
  const { ready, waiting } = room ? readiness(room) : { ready: 0, waiting: 0 };
  const left = useCountdown(room?.startsAt ?? null);
  const plan = planLeague(room?.seats.length ?? 0, setup);
  const myTeamIn = Boolean(handle.myTeam);
  const needsJoin = !isHost && !seated && !solo && !handle.joined;
  const full = room ? freeSeats(room) === 0 : false;
  const everyoneIn = room ? allReady(room) : false;

  const kicker = [L.phaseDraft, room ? L.readyCount(ready, room.seats.length) : null].filter(Boolean).join(" · ");

  const addBot = () => {
    if (!room) return;
    let n = 1;
    while (room.seats.some((s) => s.id === `bot-${n}`)) n += 1;
    handle.act((s) => setSeatTeam(s, `bot-${n}`, L.botName(n), encodeTeam(botTeam(setup.rules, n)), true));
  };
  const startNow = () => {
    sfx.start();
    handle.act((s) => startLeague(s, Date.now()));
  };

  return (
    <div className="mx-auto max-w-6xl pb-8 rise-in">
      <SectionTitle
        as="h1"
        title={setup.name || L.namePlaceholder}
        kicker={kicker}
        right={<Badge tone={left !== null ? "orange" : "neutral"}>{left !== null ? L.startsIn : L.phaseDraft}</Badge>}
        className="mb-4 sm:mb-6"
      />
      {isStaleLeague(setup) ? <p className="mb-4 text-sm text-sub">{L.staleVersion}</p> : null}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-start">
        {/* The seats: the focal block. */}
        <Panel strong className="p-4 sm:p-5">
          <div className="card-head">
            <h2 className="card-title">{L.seatsTitle}</h2>
            {room ? <span className="display text-sm font-semibold tabular-nums text-sub">{L.teamsCount(room.seats.length)}</span> : null}
          </div>
          {room ? (
            <div className="mt-1 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {room.seats.map((seat) => (
                <SeatTile
                  key={seat.id}
                  seat={seat}
                  me={seat.id === me}
                  host={seat.id === room.host}
                  picks={setup.rules.mode === "quick" ? 3 : 6}
                  away={wired && !seat.bot && !online.has(seat.id)}
                  onRemove={isHost && seat.id !== room.host ? () => handle.act((s) => removeSeat(s, seat.id)) : undefined}
                />
              ))}
              {!full ? (
                <div className="flex min-h-[4.25rem] items-center gap-3 rounded-xl border border-dashed border-line-strong px-3 text-sm text-faint">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] border border-line text-lg" aria-hidden>
                    +
                  </span>
                  {L.inviteMore}
                </div>
              ) : null}
            </div>
          ) : (
            <p className="mt-2 text-sm text-sub">{status === "connecting" ? L.connecting : solo ? (status === "off" ? L.liveOff : L.liveFailed) : L.waitingHost}</p>
          )}
          {room ? <p className="mt-4 text-sm text-sub">{L.formatNow(room.seats.length, planText(L, plan))}</p> : null}
          {isHost && room && !full ? (
            <div className="mt-4">
              <Button size="sm" variant="secondary" onClick={addBot}>
                {L.addBot}
              </Button>
            </div>
          ) : null}
          {isHost && !wired ? <AddEntry setup={setup} onAdd={(id, n, team) => handle.act((s) => setSeatTeam(s, id, n, team))} /> : null}
        </Panel>

        <div className="space-y-6 max-lg:order-first">
          {/* The start: everyone ready starts a countdown; the organizer can hold it. */}
          {room && !needsJoin ? (
            <Panel strong className={cx("p-4 sm:p-5", left !== null && "border-orange")} aria-live="polite">
              {left !== null ? (
                <>
                  <p className="kicker text-faint">{L.startsIn}</p>
                  <p className="display mt-1 text-5xl font-bold leading-none tabular-nums text-ink">{left}</p>
                  <p className="mt-3 text-sm text-sub">{L.everyoneReady}</p>
                  {isHost ? (
                    <div className="mt-4 flex flex-wrap gap-2">
                      <Button variant="primary" onClick={startNow}>
                        {L.startNow}
                      </Button>
                      <Button variant="ghost" onClick={() => handle.act((s) => holdStart(s, true))}>
                        {L.holdStart}
                      </Button>
                    </div>
                  ) : null}
                </>
              ) : room.hold ? (
                <>
                  <p className="text-sm text-sub">{isHost ? L.held : L.heldGuest}</p>
                  {isHost ? (
                    <>
                      <Button className="mt-4" full size="lg" variant={everyoneIn ? "primary" : "secondary"} disabled={!everyoneIn} onClick={startNow}>
                        {L.startLeague}
                      </Button>
                      {!everyoneIn ? <p className="mt-2 text-xs text-faint">{ready < LEAGUE.minTeams ? L.revealNeedTwo : L.revealWaiting(waiting)}</p> : null}
                    </>
                  ) : null}
                </>
              ) : (
                <>
                  <p className="display text-4xl font-bold leading-none tabular-nums text-ink">
                    {ready}
                    <span className="text-faint">/{room.seats.length}</span>
                  </p>
                  <p className="kicker mt-1.5 text-faint">{L.ready}</p>
                  <p className="mt-3 text-sm text-sub">{room.seats.length < LEAGUE.minTeams ? L.autoStartNeedTwo : L.autoStartLine}</p>
                </>
              )}
            </Panel>
          ) : null}

          {/* Your team. */}
          <Panel strong className={cx("p-4 sm:p-5", (needsJoin || (!myTeamIn && !needsJoin)) && "border-orange")}>
            <div className="card-head">
              <h2 className="card-title">{L.myTeamTitle}</h2>
              {myTeamIn ? (
                <Badge tone="good">
                  <CheckIcon className="h-3.5 w-3.5" /> {L.ready}
                </Badge>
              ) : null}
            </div>
            {needsJoin ? (
              <>
                <p className="display text-2xl font-bold leading-tight text-ink">{L.joinTitle}</p>
                <p className="mt-1 text-sm text-sub">{L.joinLine}</p>
                <div className="mt-4">
                  <DuelNameField value={name} onChange={setName} />
                </div>
                {full ? (
                  <p className="mt-3 text-sm text-sub">{L.full}</p>
                ) : (
                  <Button
                    className="mt-4"
                    full
                    size="lg"
                    variant="primary"
                    onClick={() => {
                      handle.join(name);
                      onDraft(name);
                    }}
                  >
                    {L.joinDraft}
                  </Button>
                )}
              </>
            ) : myTeamIn ? (
              <MyTeam setup={setup} team={handle.myTeam!} sealed={!isHost && wired} />
            ) : (
              <>
                <SealedRoster count={setup.rules.mode === "quick" ? 3 : 6} label={L.draftMine} />
                {solo ? (
                  <div className="mt-4">
                    <DuelNameField value={name} onChange={setName} />
                  </div>
                ) : null}
                <Button className="mt-4" full size="lg" variant="primary" onClick={() => onDraft(solo ? name : handle.myName || name)}>
                  {draftInProgress ? L.draftResume : L.draftMine}
                </Button>
              </>
            )}
            {failed ? (
              <p className="mt-3 text-sm text-bad" role="alert">
                {failed}
              </p>
            ) : null}
            {solo && myTeamIn ? <SendEntry setup={setup} me={me} name={handle.myName} team={handle.myTeam!} /> : null}
          </Panel>

          <InviteCard invite={invite} />
          {!liveRooms && isHost ? <p className="text-xs text-faint">{L.liveOff}</p> : null}
          {status === "failed" && isHost ? <p className="text-xs text-faint">{L.liveFailed}</p> : null}
        </div>
      </div>

      <RulesStrip rules={setup.rules} className="mt-8" />
      <p className="mt-4 text-xs text-faint">{L.exhibition}</p>
    </div>
  );
}

function SeatTile({
  seat,
  me,
  host,
  picks,
  away,
  onRemove,
}: {
  seat: RoomSeat;
  me: boolean;
  host: boolean;
  /** Picks in a whole draft (the progress shows "3/6"). */
  picks: number;
  away: boolean;
  onRemove?: () => void;
}) {
  const { LEAGUE_UI: L } = useCopy();
  const ready = Boolean(seat.team || seat.ready);
  const state = ready ? L.ready : L.drafting;
  return (
    <div className={cx("flex min-h-[4.25rem] items-center gap-3 rounded-xl border px-3 py-2.5", me ? "border-orange" : "border-line", "bg-surface")}>
      <span
        className={cx("panel-strong card-texture display inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] text-sm font-bold uppercase", away ? "text-faint" : "text-ink")}
        aria-hidden
      >
        {initials(seat.name) || "?"}
      </span>
      <div className="min-w-0 flex-1">
        <p className="display truncate text-[15px] font-semibold text-ink">{seat.name || "?"}</p>
        <p className={cx("mt-0.5 flex items-center gap-1.5 text-xs", ready ? "text-good" : "text-faint")}>
          {ready ? <CheckIcon className="h-3.5 w-3.5" /> : null}
          {state}
          {!ready && !seat.bot && seat.picks ? <span className="tabular-nums">{`· ${seat.picks}/${picks}`}</span> : null}
          {away ? <span className="text-faint">· {L.away}</span> : null}
        </p>
      </div>
      <div className="flex shrink-0 flex-col items-end gap-1">
        {me ? <Badge tone="orange">{L.you}</Badge> : host ? <Badge tone="blue">{L.organizer}</Badge> : seat.bot ? <Badge>{L.bot}</Badge> : null}
      </div>
      {onRemove ? (
        <button
          type="button"
          onClick={onRemove}
          aria-label={L.removeSeat(seat.name)}
          className="-mr-1 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[7px] text-faint hover:bg-white/[0.04] hover:text-ink"
        >
          <CloseIcon className="h-4 w-4" />
        </button>
      ) : null}
    </div>
  );
}

/** Your own team: its cards (you see them) or sealed for the others' eyes. */
function MyTeam({ setup, team, sealed }: { setup: LeagueSetup; team: string; sealed: boolean }) {
  const { LEAGUE_UI: L } = useCopy();
  const view = useMemo(() => {
    const t = parseTeam(team, setup.rules.mode);
    return t && isKnownDuelTeam(t, setup.rules.mode) ? duelTeamView(t, setup.rules.mode) : null;
  }, [team, setup.rules.mode]);
  return (
    <div>
      {view ? <DuelRoster view={view} showOverall={setup.rules.showOverall} /> : null}
      <p className="mt-3 text-sm text-sub">{sealed ? L.teamIn : L.teamInLocal}</p>
    </div>
  );
}

export function CopyButtons({ url, shareText }: { url: string; shareText: string }) {
  const { LEAGUE_UI: L } = useCopy();
  const [done, setDone] = useState(false);
  const canShare = typeof navigator !== "undefined" && typeof navigator.share === "function";
  return (
    <div className="mt-3 flex flex-wrap gap-2">
      <Button
        size="sm"
        variant="secondary"
        aria-live="polite"
        onClick={async () => {
          sfx.click();
          setDone(await copyTextToClipboard(url));
        }}
      >
        {done ? (
          <>
            <CheckIcon className="h-4 w-4" /> {L.copied}
          </>
        ) : (
          L.copyLink
        )}
      </Button>
      {canShare ? (
        <Button size="sm" variant="ghost" onClick={() => void navigator.share({ text: shareText, url }).catch(() => undefined)}>
          {L.share}
        </Button>
      ) : null}
    </div>
  );
}

function InviteCard({ invite }: { invite: string }) {
  const { LEAGUE_UI: L } = useCopy();
  const url = useMemo(() => leagueUrl("j", invite), [invite]);
  return (
    <Panel className="p-4 sm:p-5">
      <h2 className="card-title">{L.inviteTitle}</h2>
      <p className="mt-1 text-sm text-sub">{L.inviteLine}</p>
      <p className="mt-3 truncate rounded-[7px] border border-line bg-surface px-3 py-2 font-mono text-xs text-sub">{url}</p>
      <CopyButtons url={url} shareText={L.joinTitle} />
    </Panel>
  );
}

/** A friend with no live room: the team as a link for the organizer. */
function SendEntry({ setup, me, name, team }: { setup: LeagueSetup; me: string; name: string; team: string }) {
  const { LEAGUE_UI: L } = useCopy();
  const url = useMemo(() => {
    const t = parseTeam(team, setup.rules.mode);
    return t ? leagueUrl("e", encodeEntry({ room: setup.room, id: me, name, team: t })) : "";
  }, [setup, me, name, team]);
  if (!url) return null;
  return (
    <div className="mt-5 border-t border-line pt-4">
      <h3 className="card-title">{L.sendEntryTitle}</h3>
      <p className="mt-1 text-sm text-sub">{L.sendEntryLine}</p>
      <CopyButtons url={url} shareText={L.sendEntryTitle} />
    </div>
  );
}

/** The organizer with no live room: paste a friend's team link. */
function AddEntry({ setup, onAdd }: { setup: LeagueSetup; onAdd: (id: string, name: string, team: string) => void }) {
  const { LEAGUE_UI: L } = useCopy();
  const [text, setText] = useState("");
  const [note, setNote] = useState<{ ok: boolean; text: string } | null>(null);
  const add = () => {
    const m = /[#&]e=([^#&\s]+)/.exec(text) ?? [null, text.trim()];
    const parsed = parseEntry(decodeURIComponent(m[1] ?? ""), setup.rules.mode);
    if (!parsed.ok || parsed.value.room !== setup.room || !isKnownDuelTeam(parsed.value.team, setup.rules.mode)) {
      setNote({ ok: false, text: L.entryBad });
      return;
    }
    onAdd(parsed.value.id, parsed.value.name, encodeTeam(parsed.value.team));
    setNote({ ok: true, text: L.entryAdded(parsed.value.name || "?") });
    setText("");
  };
  return (
    <div className="mt-5 border-t border-line pt-4">
      <label className="kicker mb-2 block text-faint" htmlFor="league-entry">
        {L.addEntryLabel}
      </label>
      <div className="flex gap-2">
        <input
          id="league-entry"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={L.addEntryPlaceholder}
          className="min-h-11 min-w-0 flex-1 rounded-[7px] border border-line-strong bg-surface px-3 text-sm text-ink placeholder:text-faint"
        />
        <Button variant="secondary" onClick={add} disabled={!text.trim()}>
          {L.addEntry}
        </Button>
      </div>
      {note ? (
        <p className={cx("mt-2 text-xs", note.ok ? "text-good" : "text-bad")} role="status">
          {note.text}
        </p>
      ) : null}
    </div>
  );
}
