"use client";

/**
 * v2.3 friends league: a league link that does not open, what happened and
 * what to do. And a league that is over (`LeagueEnded`): its organizer left,
 * or it started without you (Miguel, 18/12: the room closes on both).
 */

import { useCopy } from "@/content/copy";
import { AppLink } from "@/components/ui/AppLink";
import { Button, buttonClass } from "@/components/ui/Button";
import { AlertIcon } from "@/components/ui/icons";
import { Panel } from "@/components/ui/Panel";
import { clearLeagueHash } from "./leagueNav";

export function LeagueLinkError({ reason }: { reason: string }) {
  const { LEAGUE_UI: L, DUEL_MATCH_UI: D } = useCopy();
  const text = reason === "entry" ? L.entryHere : (L.errors[reason] ?? L.errors.malformed);
  return (
    <div className="mx-auto max-w-xl pb-8 rise-in">
      <Panel strong className="p-5 sm:p-8" role="alert">
        <span className="text-bad" aria-hidden>
          <AlertIcon className="h-6 w-6" />
        </span>
        <h1 className="display mt-4 text-2xl font-bold uppercase leading-tight tracking-[0.03em] text-ink sm:text-3xl">{L.errorTitle}</h1>
        <p className="mt-3 text-[15px] leading-relaxed text-ink">{text}</p>
        {reason !== "entry" ? <p className="mt-1 text-sm leading-relaxed text-sub">{L.errorWhat}</p> : null}
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Button variant="primary" size="lg" onClick={() => clearLeagueHash()}>
            {L.createTitle}
          </Button>
          <AppLink href="/" className={buttonClass("ghost", "lg")}>
            {D.backHome}
          </AppLink>
        </div>
      </Panel>
    </div>
  );
}

export type EndedKind = "host" | "you" | "tab" | "started";

export function LeagueEnded({ kind, name }: { kind: EndedKind; name: string }) {
  const { LEAGUE_UI: L, DUEL_MATCH_UI: D } = useCopy();
  const line = { host: L.endedHost, you: L.endedYou, tab: L.endedTab, started: L.startedLine }[kind];
  return (
    <div className="mx-auto max-w-xl pb-8 rise-in">
      <Panel strong className="p-5 sm:p-8" role="status">
        {name ? <p className="kicker truncate text-faint">{name}</p> : null}
        <h1 className="display mt-2 text-2xl font-bold uppercase leading-tight tracking-[0.03em] text-ink sm:text-3xl">
          {kind === "started" ? L.startedTitle : L.endedTitle}
        </h1>
        <p className="mt-3 text-[15px] leading-relaxed text-sub">{line}</p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Button variant="primary" size="lg" onClick={() => clearLeagueHash()}>
            {L.createTitle}
          </Button>
          <AppLink href="/" className={buttonClass("ghost", "lg")}>
            {D.backHome}
          </AppLink>
        </div>
      </Panel>
    </div>
  );
}
