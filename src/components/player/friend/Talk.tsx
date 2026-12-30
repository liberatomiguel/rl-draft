"use client";

/** Player Career: the chats with his friend: the one that opens the career (PC91), and the one after their game, where he shows him around (PC95). His car small, the chat large. */

import { useState } from "react";
import type { PlayerCopy } from "@/content/playerCopy";
import { friendOf, talkOf } from "@/engine/player/early";
import { canPlayFriend } from "@/engine/player/flow";
import { mmrOfLevel } from "@/engine/player/ranked";
import type { PlayerSave } from "@/engine/player/types";
import { RankBadge } from "@/components/ui/RankBadge";
import { sfx } from "@/lib/sfx";
import { playerActions } from "@/store/playerStore";
import { colorOf, go, rankFull, rankOf } from "../shared";
import { TalkBox, type Said } from "./TalkBox";

interface Turn {
  id: string;
  ask: readonly string[];
  list: readonly { t: string; back: string }[];
}
interface Script {
  turns: readonly Turn[];
  last: string;
  /** What ends it, with what he answered; the first is the one to press. */
  ends: readonly { t: string; on: (said: Record<string, number>) => void }[];
}

function useScript(C: PlayerCopy, s: PlayerSave): (said: Record<string, number>) => Script {
  if (talkOf(s) === "after") {
    const T = C.TALK.after;
    const g = s.done?.games?.[0];
    return (said) => ({
      turns: [
        { id: "first", ask: [...(g ? [T.open(g.score[0], g.score[1])] : []), T.first.ask], list: T.first.list },
        ...(said.first === 1 ? [] : [{ id: "week", ...T.week }]),
        { id: "watch", ask: [T.watch.ask], list: T.watch.list },
      ],
      last: T.last,
      ends: [{ t: T.go, on: (x) => (sfx.click(), go("home"), playerActions.endLesson(x.watch === 1 ? "full" : "quick", x.first === 1)) }],
    });
  }
  const T = C.TALK.hello;
  return () => ({
    turns: [
      { id: "first", ask: [T.open(s.me.name), T.first.ask], list: T.first.list },
      { id: "aim", ask: [T.aim.ask], list: T.aim.list },
    ],
    last: T.last,
    ends: [
      ...(canPlayFriend(s)
        ? [
            {
              t: T.go,
              on: (x: Record<string, number>) => {
                sfx.start();
                go("home");
                playerActions.sit("friend", {});
                playerActions.endTalk(x.aim ?? 0);
              },
            },
          ]
        : []),
      { t: T.skip, on: (x) => (sfx.click(), go("home"), playerActions.endTalk(x.aim ?? 0)) },
    ],
  });
}

export function Talk({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const f = s.friend!;
  const p = friendOf(s);
  const [said, setSaid] = useState<Record<string, number>>({});
  const script = useScript(C, s)(said);
  const log: Said[] = [];
  let turn: Turn | null = null;
  for (const x of script.turns) {
    log.push(...x.ask.map((t) => ({ t })));
    if (said[x.id] === undefined) {
      turn = x;
      break;
    }
    log.push({ t: x.list[said[x.id]].t, mine: true }, { t: x.list[said[x.id]].back });
  }
  if (!turn) log.push({ t: script.last });
  const r = p ? rankOf("2v2", mmrOfLevel("2v2", p.o)) : null;
  return (
    <section className="mx-auto grid max-w-5xl content-center px-3 py-3 sm:min-h-[84svh] sm:px-4 sm:py-6">
      <TalkBox
        c={colorOf(s)}
        as="h1"
        name={f.name}
        label={C.TALK.label(f.name)}
        typing={C.TALK.typing(f.name)}
        you={C.TALK.you}
        sub={
          r ? (
            <>
              <RankBadge rank={r.badge} variant="menu" size="sm" className="!size-7 shrink-0" />
              {rankFull(C, r)}
            </>
          ) : null
        }
        log={log}
        picks={turn?.list.map((x, i) => ({ t: x.t, on: () => (sfx.pick(), setSaid({ ...said, [turn.id]: i })) }))}
        ends={script.ends.map((x) => ({ t: x.t, on: () => x.on(said) }))}
        className="max-sm:h-[calc(100svh-10.5rem)] max-sm:min-h-[30rem] sm:h-[min(42rem,82svh)]"
      />
    </section>
  );
}
