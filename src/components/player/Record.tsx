"use client";

/** Player Career: what the career adds up to. Used by the legacy view and by the last page. */

import { PC_LEGACY } from "@/config/playerCareer";
import type { PlayerCopy } from "@/content/playerCopy";
import { seasonLabel } from "@/engine/player/calendar";
import { legacyOf, legacyTier } from "@/engine/player/legacy";
import { orgNamed, titlesBy } from "@/engine/player/profileView";
import type { EventKind, PlayerSave, RecordId, Title } from "@/engine/player/types";
import { Badge } from "@/components/ui/Badge";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { formatMoney } from "@/lib/format";
import { Cup } from "./profile/art";
import { Fig, PlayerCard, TeamMark, eventName, num, placeText, recordText } from "./shared";

export function LegacyBoard({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const P = C.PLAYER;
  const v = Math.round(legacyOf(s));
  const t = legacyTier(v);
  return (
    <section className="panel p-4 sm:p-5">
      <h2 className="card-title">{P.legacy}</h2>
      <div className="mt-3 flex items-end justify-between gap-4">
        <span className="display text-3xl font-bold leading-none text-ink">{P.tiers[t.tier] ?? P.tiers[PC_LEGACY.tiers.length - 1]}</span>
        <span className="display text-xl font-bold tabular-nums leading-none text-ink">{num(C, v)}</span>
      </div>
      {t.next === null ? null : (
        <>
          <ProgressBar value={(v - t.from) / (t.next - t.from)} tone="gold" className="mt-3" label={P.legacy} />
          <p className="mt-2 text-[13px] text-sub">{P.toTier(t.next - v, P.tiers[t.tier + 1])}</p>
        </>
      )}
    </section>
  );
}

/** The teams of a list of titles, each once, with how many when more than one. */
function byTeam(s: PlayerSave, list: readonly Title[]): { team: string; org: string | null; n: number }[] {
  const n = new Map<string, number>();
  for (const t of list) n.set(t.team, (n.get(t.team) ?? 0) + 1);
  return [...n].map(([team, k]) => ({ team, org: orgNamed(s, team), n: k }));
}

/** Titles by event, the big ones first, with the crests he won them for. */
export function TitlesBoard({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const by = titlesBy(s.titles);
  return (
    <section className="panel p-4 sm:p-5">
      <h2 className="card-title">{C.PLAYER.titles}</h2>
      {by.length ? (
        <ul className="mt-2 divide-y divide-line">
          {by.map(({ k, list }) => (
            <li key={k} className="flex items-center gap-3 py-2.5">
              <Cup k={k} className="-my-1 size-14 shrink-0" />
              <span className="min-w-0 flex-1">
                <span className="block text-[15px] font-semibold leading-tight text-ink">{eventName(C, k)}</span>
                <span className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1">
                  {byTeam(s, list).map((x) => (
                    <span key={x.team} title={x.team} className="flex items-center gap-1 text-[13px] tabular-nums text-sub">
                      <TeamMark id={x.org} name={x.team} size="sm" className="!size-5" />
                      {x.n > 1 ? x.n : null}
                    </span>
                  ))}
                </span>
              </span>
              <span className="display text-3xl font-bold tabular-nums leading-none text-ink">{list.length}</span>
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-2 text-[15px] text-sub">{C.PLAYER.noTitles}</p>
      )}
    </section>
  );
}

export function NumbersBoard({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const c = s.career;
  const S = C.PLAYER.stats;
  const won = c.games ? Math.round((c.gamesWon / c.games) * 100) : 0;
  return (
    <section className="panel p-4 sm:p-5">
      <h2 className="card-title">{C.PLAYER.record}</h2>
      <div className="mt-3 flex items-end justify-between gap-4">
        <Fig size="lg" label={S.games} value={num(C, c.games)} />
        <Fig size="lg" label={S.winRate} value={`${won}%`} className="text-right" />
      </div>
      <ProgressBar value={won / 100} tone="good" className="mt-3 !h-1.5" label={S.winRate} />
      <dl className="mt-4 grid grid-cols-3 gap-x-4 gap-y-4 border-t border-line pt-4">
        <Fig size="md" label={S.goals} value={num(C, c.goals)} />
        <Fig size="md" label={S.assists} value={num(C, c.assists)} />
        <Fig size="md" label={S.saves} value={num(C, c.saves)} />
        <Fig size="md" label={S.rating} value={c.games ? num(C, c.ratingSum / c.games, 1) : "0"} />
        <Fig size="md" label={S.mvps} value={num(C, c.mvps)} />
        <Fig size="md" label={S.earned} value={formatMoney(c.earned, { compact: true })} />
      </dl>
    </section>
  );
}

export function RecordsBoard({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const ids = (["rank", "rating", "goals", "saves", "streak", "prize"] as RecordId[]).filter((id) => s.records[id]);
  if (!ids.length) return null;
  return (
    <section className="panel p-4 sm:p-5">
      <h2 className="card-title">{C.PLAYER.records}</h2>
      <ul className="mt-2 divide-y divide-line">
        {ids.map((id) => {
          const r = s.records[id]!;
          return (
            <li key={id} className="flex items-center justify-between gap-3 py-2">
              <span className="min-w-0">
                <span className="block text-[15px] leading-tight text-ink">{C.PLAYER.recordName[id]}</span>
                <span className="block text-[13px] text-sub">{seasonLabel(r.s)}</span>
              </span>
              <span className="display shrink-0 text-xl font-bold tabular-nums leading-none text-ink">{recordText(C, id, r.v)}</span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function HistoryBoard({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  const T = C.PLAYER.cols;
  return (
    <section className="panel p-4 sm:p-5">
      <h2 className="card-title">{C.PLAYER.history}</h2>
      {s.history.length ? (
        <div className="mt-2 overflow-x-auto">
          <table className="w-full min-w-[30rem] text-[15px]">
            <thead>
              <tr className="text-left text-[13px] text-sub">
                <th className="py-1.5 pr-3 font-normal">{T.season}</th>
                <th className="py-1.5 pr-3 font-normal">{T.team}</th>
                <th className="py-1.5 pr-3 text-right font-normal">{T.ovr}</th>
                <th className="py-1.5 pr-3 text-right font-normal">{T.rating}</th>
                <th className="py-1.5 font-normal">{T.best}</th>
              </tr>
            </thead>
            <tbody>
              {s.history.map((h) => (
                <tr key={h.s} className="border-t border-line">
                  <td className="whitespace-nowrap py-2 pr-3 font-semibold text-ink">{seasonLabel(h.s)}</td>
                  <td className="py-2 pr-3">
                    <span className="flex items-center gap-2 text-sub">
                      {h.team ? <TeamMark id={h.org} name={h.team} size="xs" /> : null}
                      <span className="max-w-40 truncate">{h.team || C.UI.noTeam}</span>
                    </span>
                  </td>
                  <td className="py-2 pr-3 text-right font-bold tabular-nums text-ink">{Math.floor(h.ovr)}</td>
                  <td className="py-2 pr-3 text-right tabular-nums text-sub">{h.rating ? num(C, h.rating, 1) : ""}</td>
                  <td className="py-2 text-sub">
                    {h.best ? `${placeText(C, h.best.kind, h.best.place)}, ${eventName(C, h.best.kind)}` : C.UI.none}
                    {h.awards.map((a) => (
                      <span key={a} className="ml-2 inline-block">
                        <Badge tone="gold">{C.AWARD[a]}</Badge>
                      </span>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p className="mt-2 text-[15px] text-sub">{C.PLAYER.noHistory}</p>
      )}
    </section>
  );
}

/** The cards of the career: one for each big moment. */
export function CardsBoard({ C, s }: { C: PlayerCopy; s: PlayerSave }) {
  return (
    <section>
      <h2 className="section-title">{C.PLAYER.cards}</h2>
      {s.cards.length ? (
        <ul className="mt-3 grid gap-4 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
          {s.cards.map((c, i) => (
            <li key={i}>
              <PlayerCard C={C} me={s.me} attrs={c.attrs} ovr={c.ovr} team={c.team} org={c.org} kicker={C.CARD[c.k]} foot={`${seasonLabel(c.s)}, ${C.UI.age(c.age)}`} />
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-2 text-[15px] text-sub">{C.PLAYER.noCards}</p>
      )}
    </section>
  );
}
