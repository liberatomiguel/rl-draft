"use client";

/**
 * v2.3.5 friends league: the room's chat (Miguel, 18/12: "um chat de texto, somente para a sala em que se está
 * jogando"). One button on the room's every screen (lobby, draft, the show), on the right edge; it opens a board
 * (a sheet on a phone) with the room's lines, the quick chat and a line to type. Closed, it counts what is new
 * and shows the newest line beside the button for a moment.
 *
 * Live rooms only (the relay carries the lines; nothing is stored but the screens and the room's memory). A
 * friend without a seat reads and cannot talk. Muting is this screen's own choice.
 */

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { LEAGUE } from "@/config/balance";
import { useCopy } from "@/content/copy";
import { QUICK_CHAT, type ChatLine } from "@/engine/league/leagueChat";
import { cx } from "@/lib/util";
import { useMounted } from "@/store/useMounted";
import { buttonClass } from "@/components/ui/Button";
import { ChatIcon, CloseIcon } from "@/components/ui/icons";
import type { RoomHandle } from "./useLeagueRoom";

export function LeagueChat({ handle }: { handle: RoomHandle }) {
  const { LEAGUE_UI: L } = useCopy();
  const C = L.chat;
  const { chat, canChat, say, muted, toggleMute, me, room, status } = handle;
  const mounted = useMounted();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");
  // The newest line the player has seen (the unread count is what came after it while closed).
  const [seenAt, setSeenAt] = useState(0);
  // The line whose peek has run its time.
  const [peekDone, setPeekDone] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  // Names stay known after a seat leaves (its lines keep their name): merged as the seats change.
  const seatsKey = (room?.seats ?? []).map((x) => `${x.id}:${x.name}`).join("|");
  const [names, setNames] = useState<{ key: string; map: ReadonlyMap<string, string> }>({ key: "", map: new Map() });
  if (names.key !== seatsKey) {
    const map = new Map(names.map);
    (room?.seats ?? []).forEach((x, i) => {
      if (x.name || !map.has(x.id)) map.set(x.id, x.name || `#${i + 1}`);
    });
    setNames({ key: seatsKey, map });
  }
  const nameOf = (id: string) => (id === me ? C.you : (names.map.get(id) ?? "?"));

  const shown = useMemo(() => chat.filter((l) => !muted.has(l.from)), [chat, muted]);
  const last = shown[shown.length - 1] as ChatLine | undefined;
  const unread = open ? 0 : shown.filter((l) => l.at > seenAt && l.from !== me).length;
  // Closed: the newest line from someone else peeks beside the button for a moment.
  const peek = !open && last && last.from !== me && last.at > seenAt && last.at !== peekDone ? last : null;
  const peekAt = peek?.at ?? null;
  useEffect(() => {
    if (peekAt === null) return;
    const t = window.setTimeout(() => setPeekDone(peekAt), LEAGUE.chat.peekMs);
    return () => window.clearTimeout(t);
  }, [peekAt]);

  // Open: the list sits at its end.
  const lastAt = last?.at ?? 0;
  useEffect(() => {
    const el = listRef.current;
    if (open && el) el.scrollTop = el.scrollHeight;
  }, [open, lastAt]);

  const lastAtRef = useRef(0);
  useEffect(() => {
    lastAtRef.current = lastAt;
  });

  const openChat = () => {
    setOpen(true);
    setSeenAt(lastAt);
  };
  const closeChat = () => {
    setOpen(false);
    setSeenAt(lastAt);
  };

  useEffect(() => {
    if (!open) return;
    if (window.matchMedia("(min-width: 640px)").matches) inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      setSeenAt(lastAtRef.current);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // v2.3.7: past a burst of lines the chat asks for a moment (`chatWaitMs`); the line stays typed.
  // `slow` counts the refused lines; the note shows until `slowSeen` catches up a moment later.
  const [slow, setSlow] = useState(0);
  const [slowSeen, setSlowSeen] = useState(0);
  useEffect(() => {
    if (slow === 0) return;
    const t = window.setTimeout(() => setSlowSeen(slow), 2500);
    return () => window.clearTimeout(t);
  }, [slow]);
  const sayOrWait = (line: Parameters<typeof say>[0]): boolean => {
    const ok = say(line);
    if (!ok && ("q" in line || line.text.trim())) setSlow((n) => n + 1);
    return ok;
  };

  // No live room and nothing said: no chat at all.
  if (!mounted || (status !== "live" && chat.length === 0)) return null;
  const send = (e: React.FormEvent) => {
    e.preventDefault();
    if (sayOrWait({ text: draft })) setDraft("");
  };
  const mutedIds = [...muted].filter((id) => names.map.has(id));

  return createPortal(
    <>
      {!open ? (
        <div className="fixed right-3 bottom-[calc(8.5rem+env(safe-area-inset-bottom))] z-50 flex items-end gap-2 sm:right-6 sm:bottom-6">
          {peek ? (
            <button
              type="button"
              onClick={openChat}
              className="panel-strong max-w-[min(16rem,calc(100vw-6rem))] rounded-[12px] border border-line-strong px-3 py-2 text-left text-sm"
            >
              <span className="display block truncate text-[13px] font-bold text-sub">{nameOf(peek.from)}</span>
              <span className="line-clamp-2 text-ink">{peek.q ? C.quick[peek.q] : peek.text}</span>
            </button>
          ) : null}
          <button
            type="button"
            onClick={openChat}
            aria-label={unread ? `${C.open} (${C.unread(unread)})` : C.open}
            className="panel-strong relative inline-flex h-12 w-12 items-center justify-center rounded-[12px] border border-line-strong text-ink hover:border-blue/60"
          >
            <ChatIcon className="h-5 w-5" />
            {unread ? (
              <span className="display absolute -top-1.5 -right-1.5 min-w-5 rounded-[3px] bg-blue-bright px-1 text-center text-[11px] font-bold leading-5 tabular-nums text-bg">
                {unread > 9 ? "9+" : unread}
              </span>
            ) : null}
          </button>
        </div>
      ) : (
        <section
          aria-label={C.title}
          className="panel-strong fixed inset-x-0 bottom-0 z-50 flex h-[70dvh] flex-col rounded-t-[12px] border border-line-strong pb-[env(safe-area-inset-bottom)] sm:inset-x-auto sm:right-6 sm:bottom-6 sm:h-[30rem] sm:w-[22rem] sm:rounded-[12px] sm:pb-0"
        >
          <header className="flex items-center justify-between gap-3 border-b border-line px-4 py-2.5">
            <h2 className="card-title">{C.title}</h2>
            <button type="button" onClick={closeChat} aria-label={C.close} className={buttonClass("ghost", "sm")}>
              <CloseIcon className="h-4 w-4" />
            </button>
          </header>

          {mutedIds.length ? (
            <p className="flex flex-wrap items-center gap-2 border-b border-line px-4 py-2 text-xs text-faint">
              <span className="kicker">{C.mutedLabel}</span>
              {mutedIds.map((id) => (
                <button key={id} type="button" onClick={() => toggleMute(id)} aria-label={C.unmute(nameOf(id))} className="inline-flex min-h-11 items-center gap-1 text-sub hover:text-ink sm:min-h-0">
                  {nameOf(id)} <CloseIcon className="h-3.5 w-3.5" />
                </button>
              ))}
            </p>
          ) : null}

          <ol ref={listRef} className="min-h-0 flex-1 overflow-y-auto px-4 py-3" aria-live="polite">
            {shown.length === 0 ? <li className="text-sm text-faint">{C.empty}</li> : null}
            {shown.map((l, i) => {
              const head = i === 0 || shown[i - 1].from !== l.from;
              return (
                <li key={`${l.from}@${l.at}`} className={cx(head && i > 0 && "mt-3")}>
                  {head ? (
                    l.from === me ? (
                      <span className="display block text-[13px] font-bold text-faint">{C.you}</span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => toggleMute(l.from)}
                        aria-label={C.mute(nameOf(l.from))}
                        title={C.mute(nameOf(l.from))}
                        className="display block max-w-full truncate text-left text-[13px] font-bold text-sub hover:text-ink"
                      >
                        {nameOf(l.from)}
                      </button>
                    )
                  ) : null}
                  <p className={cx("break-words text-sm leading-snug", l.q ? "text-blue-bright" : "text-ink")}>{l.q ? C.quick[l.q] : l.text}</p>
                </li>
              );
            })}
          </ol>

          {canChat ? (
            <div className="border-t border-line">
              {/* Every phrase on screen, wrapped (Miguel, 19/12: a sideways strip hid half of them). */}
              <div className="flex flex-wrap gap-1.5 px-4 pt-2.5 pb-1" role="group" aria-label={C.quickLabel}>
                {QUICK_CHAT.map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sayOrWait({ q })}
                    className="min-h-8 rounded-full border border-line-strong bg-white/[0.03] px-3 text-xs font-medium whitespace-nowrap text-ink transition-colors hover:border-blue/60 hover:bg-blue/10 focus-visible:border-blue/60"
                  >
                    {C.quick[q]}
                  </button>
                ))}
              </div>
              {slow > slowSeen ? (
                <p className="px-4 pt-1 text-xs text-orange-bright" role="status">
                  {C.slowDown}
                </p>
              ) : null}
              <form onSubmit={send} className="flex gap-2 px-4 pt-1.5 pb-3">
                <input
                  ref={inputRef}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  maxLength={LEAGUE.chat.maxLength}
                  placeholder={C.placeholder}
                  aria-label={C.placeholder}
                  enterKeyHint="send"
                  autoComplete="off"
                  className="min-h-11 min-w-0 flex-1 rounded-[7px] border border-line-strong bg-bg px-3 text-sm text-ink placeholder:text-faint focus:border-blue/60 focus:outline-none sm:min-h-10"
                />
                <button type="submit" disabled={!draft.trim()} className={buttonClass("secondary", "sm")}>
                  {C.send}
                </button>
              </form>
            </div>
          ) : (
            <p className="border-t border-line px-4 py-3 text-sm text-sub">{C.spectator}</p>
          )}
        </section>
      )}
    </>,
    document.body,
  );
}
