"use client";

/** Player Career: the offers on the table, on the Team tab and in the card that announces them on Home. */

import { useState } from "react";
import type { PlayerCopy } from "@/content/playerCopy";
import { counterChance } from "@/engine/player/offers";
import type { Offer, PlayerSave } from "@/engine/player/types";
import { ME } from "@/engine/player/types";
import { Badge, CountryChip } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { sfx } from "@/lib/sfx";
import { playerActions } from "@/store/playerStore";
import { Fig, TeamMark, goTab } from "./shared";

function OfferCard({ C, s, o }: { C: PlayerCopy; s: PlayerSave; o: Offer }) {
  const org = o.org ? s.scene.orgs[o.org] : undefined;
  const mates = o.kind === "org" && org ? org.ids.filter((id) => id !== ME).map((id) => s.scene.players[id]).filter(Boolean) : o.mates;
  const renewal = o.why === "renewal";
  const chance = o.countered || o.kind !== "org" ? 0 : counterChance(s, o);
  const now = s.team && !renewal;
  return (
    <article className="panel flex h-full flex-col p-4">
      <div className="flex items-start gap-3">
        <TeamMark id={o.org} name={o.name} size="md" />
        <div className="min-w-0 flex-1">
          <h3 className="display truncate text-lg font-semibold leading-tight text-ink">{o.name}</h3>
          <div className="mt-1 flex flex-wrap gap-1.5">
            <Badge>{C.TEAM[o.kind]}</Badge>
            <Badge tone={o.role === "starter" ? "good" : "orange"}>{C.TEAM[o.role]}</Badge>
          </div>
        </div>
        <Fig label={C.UI.strength} value={Math.round(o.strength)} className="text-right" />
      </div>
      <p className="mt-3 text-sm text-sub">{C.TEAM.offerWhy[o.why]}</p>
      <ul className="mt-3 divide-y divide-line border-y border-line">
        {mates.slice(0, 3).map((p) => (
          <li key={p.id} className="flex items-center gap-2.5 py-1.5 text-sm">
            {p.c ? <CountryChip code={p.c} /> : null}
            <span className="min-w-0 flex-1 truncate text-ink">{p.n}</span>
            <span className="display font-semibold tabular-nums text-ink">{Math.round(p.o)}</span>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2 text-sm">
        <span className="display text-lg font-bold tabular-nums text-ink">{o.wage > 0 ? C.TEAM.wage(o.wage) : C.TEAM.noContract}</span>
        {o.wage > 0 ? <span className="text-xs text-sub">{C.TEAM.seasons(o.seasons)}</span> : null}
      </div>
      <div className="mt-1 flex flex-wrap justify-between gap-x-3 text-xs text-faint">
        <span>
          {C.TEAM.style}: {C.STYLE[o.st].n.toLowerCase()}
        </span>
        {now ? <span>{C.TEAM.switchNote}</span> : null}
      </div>
      {o.countered ? <p className={`mt-2 text-xs ${o.countered === "won" ? "text-good" : "text-sub"}`}>{o.countered === "won" ? C.TEAM.counterWon : C.TEAM.counterLost}</p> : null}
      <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
        <Button
          onClick={() => {
            sfx.unlock();
            playerActions.accept(o.id);
          }}
          className="flex-1"
        >
          {renewal ? C.TEAM.renew : o.kind === "trio" ? C.TEAM.join : C.TEAM.accept}
        </Button>
        {chance > 0 ? (
          <Button variant="ghost" title={C.TEAM.counterOdds(Math.round(chance * 100))} onClick={() => (playerActions.counter(o.id) ? sfx.pick() : sfx.lose())}>
            {C.TEAM.counter}
          </Button>
        ) : null}
      </div>
      {chance > 0 ? <p className="mt-2 text-xs text-faint">{C.TEAM.counterOdds(Math.round(chance * 100))}</p> : null}
    </article>
  );
}

export function OfferList({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  if (!s.offers.length) return null;
  const left = Math.min(...s.offers.map((o) => o.w)) - s.clock.w;
  return (
    <section>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <h2 className="title-slab text-xl md:text-2xl">{C.TEAM.offers}</h2>
        <span className="text-xs text-sub">{C.TEAM.expires(left)}</span>
      </div>
      <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
        {s.offers.map((o) => (
          <OfferCard key={o.id} C={C} s={s} o={o} />
        ))}
      </div>
      <Button variant="ghost" className="mt-2" onClick={playerActions.decline}>
        {C.TEAM.decline}
      </Button>
    </section>
  );
}

/** Home: the first group of friends is chosen right there; later offers send him to the Team tab. */
export function OffersBanner({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const [open, setOpen] = useState(!s.team);
  if (open) return <OfferList C={C} s={s} />;
  return (
    <section className="panel-strong flex flex-wrap items-center gap-3 p-4">
      <div className="flex -space-x-2">
        {s.offers.slice(0, 3).map((o) => (
          <TeamMark key={o.id} id={o.org} name={o.name} size="sm" />
        ))}
      </div>
      <div className="min-w-0 flex-1">
        <div className="display text-base font-semibold text-ink">{C.HOME.offers(s.offers.length)}</div>
        <div className="text-xs text-sub">{C.TEAM.expires(Math.min(...s.offers.map((o) => o.w)) - s.clock.w)}</div>
      </div>
      <Button
        onClick={() => {
          setOpen(true);
          goTab("team");
        }}
      >
        {C.HOME.offersGo}
      </Button>
    </section>
  );
}
