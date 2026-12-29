"use client";

/**
 * The public RLCS database screens (v2.0, WEB-01): /rlcs and the season, team
 * and player pages under it. Client Components only so the labels follow the
 * EN/PT toggle (`useCopy`); every record arrives as props from the Server
 * Component route, which reads `@/lib/database` at build time, so the dataset
 * itself never enters a client bundle and the HTML is complete without JS.
 */

import { useEffect } from "react";
import { PhoneTabs, usePhoneView } from "@/components/ui/PhoneTabs";
import { AppLink } from "@/components/ui/AppLink";
import { buttonClass } from "@/components/ui/Button";
import { orgLogoSrc } from "@/lib/assets";
import { useCopy, useUiLocale } from "@/content/copy";
import { PAGE_ROUTES, REGION_PAGES, isPageLive, localePath, type PageSlug } from "@/content/pageRoutes";
import type { DbLineup, DbPlayer, DbPlayerFacts, DbPlayerLatest, DbPlayerStory, DbSeasonField, DbTeam, DbTeamFacts, DbTeamNow, DbTeamStory } from "@/lib/database";

const linkCls = "text-blue-bright underline-offset-4 transition-colors hover:text-cyan hover:underline";

/** The regional content page of a dataset region, when it has one. */
function regionSlug(region: string): PageSlug | null {
  const found = (Object.keys(REGION_PAGES) as PageSlug[]).find((slug) => REGION_PAGES[slug] === region);
  return found && PAGE_ROUTES[found] ? found : null;
}

function RegionName({ region }: { region: string }) {
  const { SETUP } = useCopy();
  const locale = useUiLocale();
  const slug = regionSlug(region);
  const name = SETUP.regionNames[region] ?? region;
  const label = name === region ? region : `${region} · ${name}`;
  return slug ? (
    <AppLink href={localePath(slug, locale)} className={linkCls}>
      {label}
    </AppLink>
  ) : (
    <>{label}</>
  );
}

function Shell({
  title,
  intro,
  backHref,
  backLabel,
  children,
}: {
  title: string;
  intro: string;
  backHref: string;
  backLabel: string;
  children: React.ReactNode;
}) {
  const { DATABASE_UI: D } = useCopy();
  const locale = useUiLocale();
  return (
    <article className="mx-auto max-w-4xl">
      <AppLink
        href={backHref}
        className="display inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-sub transition-colors hover:text-ink"
      >
        <span aria-hidden>←</span> {backLabel}
      </AppLink>
      <header className="mt-6">
        <p className="kicker mb-2">{D.kicker}</p>
        <h1 className="display text-3xl font-bold uppercase leading-tight tracking-wide text-ink md:text-4xl">{title}</h1>
        <p className="mt-4 text-base leading-relaxed text-sub">{intro}</p>
      </header>
      <div className="mt-10 space-y-10">{children}</div>
      <div className="mt-10 space-y-3 text-sm leading-relaxed text-sub">
        <p>
          {D.ratingsNote}{" "}
          {/* Underlined: a link inside a sentence must not rely on colour alone. */}
          <AppLink href={localePath("ratings", locale)} className={`${linkCls} underline`}>
            {D.ratingsLink}
          </AppLink>
        </p>
        {/* v2.2.10: the takeover CTAs open the app (/career/new, not indexed);
            this sentence links the indexable career landing from every
            database page, with the anchor the home uses (#172). */}
        {isPageLive("manager") ? (
          <p>
            {D.careerNote}{" "}
            <AppLink href={localePath("manager", locale)} className={`${linkCls} underline`}>
              {D.careerLink}
            </AppLink>
          </p>
        ) : null}
      </div>
      <p className="mt-10 text-center">
        {/* To the home page: the game's main menu (Miguel, 11/11). */}
        <AppLink
          href="/"
          className="display inline-flex items-center justify-center rounded-xl bg-gradient-to-b from-orange-bright to-orange px-8 py-3 text-sm font-bold uppercase tracking-[0.14em] text-[#1a0d02] shadow-[0_0_28px_rgba(249,115,22,0.3)] transition-all hover:brightness-110"
        >
          {D.cta}
        </AppLink>
      </p>
    </article>
  );
}

/**
 * v2.1.2 (#313): the way from a roster page into Road to Worlds. On a team the
 * pick opens on that organization; on the RLCS 2027 page, on the pick itself.
 * Only for organizations the takeover offers (`lib/takeoverOrgs`).
 */
function TakeoverBlock({ title, body, cta, href, orgId }: { title: string; body: string; cta: string; href: string; orgId?: string }) {
  const logo = orgId ? orgLogoSrc(orgId, 48) : null;
  return (
    <aside className="panel flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:p-5">
      <div className="flex min-w-0 flex-1 items-start gap-4">
        {logo ? (
          // eslint-disable-next-line @next/next/no-img-element -- hashed WebP from the asset manifest (orgLogoSrc)
          <img src={logo} alt="" width={48} height={48} loading="lazy" decoding="async" className="h-12 w-12 shrink-0 object-contain" />
        ) : null}
        <div className="min-w-0">
          <h2 className="display text-base font-semibold uppercase tracking-[0.05em] text-ink">{title}</h2>
          <p className="mt-1 text-sm leading-snug text-sub">{body}</p>
        </div>
      </div>
      <AppLink href={href} className={`${buttonClass("primary", "md")} shrink-0`}>
        {cta}
      </AppLink>
    </aside>
  );
}

/**
 * v2.2.13 (#323): three figures with their quiet labels under them (DESIGN.md:
 * numbers are set as numbers); on a phone `.stat-trio` makes them three rows.
 */
function Figures({ items }: { items: { label: string; value: string }[] }) {
  return (
    <div className="stat-trio grid grid-cols-3 gap-4 border-y border-line py-4">
      {items.map((f) => (
        <div key={f.label} className="border-line sm:flex sm:flex-col">
          <p className="text-xs text-sub sm:order-2 sm:mt-1.5">{f.label}</p>
          <p className="display text-2xl font-bold leading-none tabular-nums text-ink sm:order-1">{f.value}</p>
        </div>
      ))}
    </div>
  );
}

/** v2.2.13 (#323): a list of people as rows in one board (DESIGN.md: rows are for history). */
function PeopleRows({ rows }: { rows: { id: string; name: string; note?: string; value: string }[] }) {
  return (
    <ul className="mt-3 divide-y divide-line rounded-2xl border border-line">
      {rows.map((r) => (
        <li key={r.id} className="flex items-center justify-between gap-4 px-4 py-2.5">
          <div className="min-w-0">
            <AppLink href={`/rlcs/players/${r.id}`} className={`${linkCls} display text-[15px] font-semibold`}>
              {r.name}
            </AppLink>
            {r.note ? <p className="text-xs text-faint">{r.note}</p> : null}
          </div>
          <span className="shrink-0 text-sm text-sub tabular-nums">{r.value}</span>
        </li>
      ))}
    </ul>
  );
}

function SectionHeading({ children, id }: { children: React.ReactNode; id?: string }) {
  return (
    <h2 id={id} className="display scroll-mt-24 text-lg font-bold uppercase tracking-wide text-orange-bright">
      {children}
    </h2>
  );
}

/** One roster: team, season, the three players with their overalls, the staff. */
function RosterCard({ lineup, show }: { lineup: DbLineup; show: "team" | "season" }) {
  const { DATABASE_UI: D } = useCopy();
  return (
    <li className="rounded-2xl border border-line bg-white/[0.02] p-4">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
        <h3 className="display text-base font-bold uppercase tracking-wide text-ink">
          {show === "team" ? (
            <AppLink href={`/rlcs/teams/${lineup.team.id}`} className="hover:underline">
              {lineup.name}
            </AppLink>
          ) : (
            <AppLink href={`/rlcs/${lineup.season.slug}`} className="hover:underline">
              {lineup.season.label}
            </AppLink>
          )}
        </h3>
        <p className="text-xs text-sub">
          {show === "season" && lineup.name !== lineup.team.name ? `${lineup.name} · ` : ""}
          {show === "season" ? `${lineup.region} · ` : ""}
          {D.colAverage}: <span className="display text-sm font-bold text-ink">{lineup.average}</span>
        </p>
      </div>
      <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-1 text-sm sm:grid-cols-3">
        {lineup.players.map((p) => (
          <li key={p.id} className="flex items-baseline justify-between gap-2">
            <AppLink href={`/rlcs/players/${p.id}`} className={linkCls}>
              {p.nickname}
            </AppLink>
            <span className="display font-bold text-ink">{p.overall}</span>
          </li>
        ))}
      </ul>
      {lineup.coach || lineup.sub || lineup.regionOnly ? (
        <p className="mt-3 text-xs leading-relaxed text-sub">
          {[
            lineup.coach ? `${D.coach}: ${lineup.coach}` : null,
            lineup.sub ? `${D.sub}: ${lineup.sub}` : null,
            lineup.regionOnly ? D.regionOnly : null,
          ]
            .filter(Boolean)
            .join(" · ")}
        </p>
      ) : null}
    </li>
  );
}

// ───────────────────────────── Hub ─────────────────────────────

/** A phone reads one region at a time; a link to a region (`#SAM`) opens it. */
function useRegionView(groups: { region: string }[]) {
  const phone = usePhoneView(groups.map((g) => g.region), "region");
  const { setView } = phone;
  const known = groups.map((g) => g.region).join();
  useEffect(() => {
    const region = window.location.hash.slice(1);
    if (region && known.split(",").includes(region)) setView(region);
  }, [known, setView]);
  return phone;
}

function RegionTabs({ groups, phone, label }: { groups: { region: string }[]; phone: ReturnType<typeof useRegionView>; label: string }) {
  if (groups.length < 2) return null;
  return <PhoneTabs label={label} value={phone.view} onChange={phone.setView} keepScroll className="!mb-0" items={groups.map((g) => ({ value: g.region, label: g.region }))} />;
}

export function DatabaseHubView({
  totals,
  seasons,
  regions,
}: {
  totals: { lineups: number; teams: number; players: number; seasons: number };
  seasons: { slug: string; label: string; rosters: number }[];
  regions: { id: string; rosters: number; teams: number }[];
}) {
  const { DATABASE_UI: D, NAV_UI } = useCopy();
  return (
    <Shell
      title={D.hubTitle}
      intro={D.hubIntro(totals.lineups, totals.teams, totals.players, totals.seasons)}
      backHref="/"
      backLabel={NAV_UI.backToMenu}
    >
      <section>
        <SectionHeading>{D.seasons}</SectionHeading>
        <ul className="mt-3 grid grid-cols-2 gap-2 text-sm max-sm:gap-1.5 md:grid-cols-3">
          {seasons.map((s) => (
            <li key={s.slug} className="flex items-baseline justify-between gap-2 rounded-xl border border-line px-3 py-2 max-sm:flex-col max-sm:gap-0 max-sm:py-1.5">
              <AppLink href={`/rlcs/${s.slug}`} className={linkCls}>
                {s.label}
              </AppLink>
              <span className="text-xs text-sub">{D.rosterCount(s.rosters)}</span>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <SectionHeading>{D.regions}</SectionHeading>
        <ul className="mt-3 grid grid-cols-1 gap-2 text-sm max-sm:gap-1 sm:grid-cols-2">
          {regions.map((r) => (
            <li key={r.id} className="flex items-baseline justify-between gap-2 rounded-xl border border-line px-3 py-2">
              <span>
                <RegionName region={r.id} />
              </span>
              <AppLink href={`/rlcs/teams#${r.id}`} className="text-xs text-sub hover:text-ink hover:underline">
                {D.teamCount(r.teams)} · {D.rosterCount(r.rosters)}
              </AppLink>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <SectionHeading>
          {D.teams} · {D.players}
        </SectionHeading>
        <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
          <li>
            <AppLink href="/rlcs/teams" className={linkCls}>
              {D.allTeams} ({totals.teams})
            </AppLink>
          </li>
          <li>
            <AppLink href="/rlcs/players" className={linkCls}>
              {D.allPlayers} ({totals.players})
            </AppLink>
          </li>
        </ul>
      </section>
    </Shell>
  );
}

// ───────────────────────────── Season ─────────────────────────────

export function SeasonView({
  label,
  rosters,
  groups,
  previous,
  next,
  takeover,
}: {
  label: string;
  rosters: number;
  groups: { region: string; lineups: DbLineup[] }[];
  previous: { slug: string; label: string } | null;
  next: { slug: string; label: string } | null;
  /** v2.1.2 (#313): the takeover season's page leads into Road to Worlds. */
  takeover?: { href: string; orgs: number };
}) {
  const { DATABASE_UI: D } = useCopy();
  const phone = useRegionView(groups);
  return (
    <Shell
      title={D.seasonTitle(label)}
      intro={D.seasonIntro(label, rosters, groups.length)}
      backHref="/rlcs"
      backLabel={D.backToDatabase}
    >
      {takeover ? (
        <TakeoverBlock
          title={D.seasonTakeoverTitle}
          body={D.seasonTakeoverBody(takeover.orgs)}
          cta={D.seasonTakeoverCta}
          href={takeover.href}
        />
      ) : null}
      <RegionTabs groups={groups} phone={phone} label={D.regions} />
      {groups.map((g) => (
        <section key={g.region} className={phone.only(g.region)}>
          <SectionHeading id={g.region}>
            <RegionName region={g.region} />
          </SectionHeading>
          <ul className="mt-3 space-y-3">
            {g.lineups.map((l) => (
              <RosterCard key={l.id} lineup={l} show="team" />
            ))}
          </ul>
        </section>
      ))}
      {previous || next ? (
        <nav aria-label={D.seasons} className="flex flex-wrap justify-between gap-4 border-t border-line pt-6 text-sm font-semibold">
          {previous ? (
            <AppLink href={`/rlcs/${previous.slug}`} className={linkCls}>
              ← {previous.label}
            </AppLink>
          ) : (
            <span />
          )}
          {next ? (
            <AppLink href={`/rlcs/${next.slug}`} className={linkCls}>
              {next.label} →
            </AppLink>
          ) : null}
        </nav>
      ) : null}
    </Shell>
  );
}

// ───────────────────────────── Team ─────────────────────────────

/** `current` (v2.0.33): the newest season's label when the team plays it. */
export function TeamView({
  team,
  current,
  now,
  takeoverHref,
  facts,
  story,
}: {
  team: DbTeam;
  current?: string;
  /** v2.2.16: the newest season's roster by name, said in the title and first in the intro. */
  now?: DbTeamNow;
  takeoverHref?: string;
  /** v2.2.13 (#323): the team's figures and its longest-serving players. */
  facts?: DbTeamFacts;
  /** v2.4.10 (#454): origins, roster changes and the region's other teams. */
  story?: DbTeamStory;
}) {
  const { DATABASE_UI: D, SETUP } = useCopy();
  const first = team.lineups[0].season.label;
  const last = team.lineups[team.lineups.length - 1].season.label;
  return (
    <Shell
      title={D.teamTitle(team.name, current, now?.players)}
      intro={D.teamIntro(team.name, SETUP.regionNames[team.region] ?? team.region, team.lineups.length, first, last, now)}
      backHref="/rlcs/teams"
      backLabel={D.allTeams}
    >
      {takeoverHref ? (
        <TakeoverBlock
          title={D.takeoverTitle(team.name)}
          body={D.takeoverBody(team.name)}
          cta={D.takeoverCta(team.name)}
          href={takeoverHref}
          orgId={team.id}
        />
      ) : null}
      {facts ? (
        <div>
          <Figures
            items={[
              { label: D.figRosters, value: String(facts.rosters) },
              { label: D.players, value: String(facts.players) },
              { label: D.figBest, value: String(facts.strongest.average) },
            ]}
          />
          <p className="mt-3 text-sm text-sub">
            {D.strongest}{" "}
            <AppLink href={`/rlcs/${facts.strongest.season.slug}`} className={`${linkCls} underline`}>
              {facts.strongest.season.label}
            </AppLink>
          </p>
        </div>
      ) : null}
      {story ? (
        <section>
          <SectionHeading>{D.originsTitle(story.season)}</SectionHeading>
          <PeopleRows
            rows={story.origins.map((o) => ({
              id: o.id,
              name: o.nickname,
              note: o.from ? D.originFrom(o.from.team, o.from.season) : D.originSince(o.since, team.name),
              value: String(o.overall),
            }))}
          />
        </section>
      ) : null}
      {story && story.moves.length > 0 ? (
        <section>
          <SectionHeading>{D.movesTitle(team.name)}</SectionHeading>
          <dl className="mt-3 space-y-3 text-sm leading-relaxed">
            {story.moves.map((m) => (
              <div key={m.season.slug}>
                <dt className="display font-semibold text-ink">{m.season.label}</dt>
                <dd className="text-sub">{D.move(m.before, m.joined, m.left)}</dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}
      {facts && facts.core.length > 0 ? (
        <section>
          <SectionHeading>{D.coreTitle}</SectionHeading>
          <PeopleRows
            rows={facts.core.map((c) => ({
              id: c.id,
              name: c.nickname,
              note: D.coreSpan(c.first, c.last),
              value: D.rosterCount(c.rosters),
            }))}
          />
        </section>
      ) : null}
      <section>
        <SectionHeading>
          <RegionName region={team.region} />
        </SectionHeading>
        <ul className="mt-3 space-y-3">
          {[...team.lineups].reverse().map((l) => (
            <RosterCard key={l.id} lineup={l} show="season" />
          ))}
        </ul>
      </section>
      {story && story.rivals.length > 0 ? (
        <section>
          <SectionHeading>{D.rivalsTitle(story.region, story.season)}</SectionHeading>
          <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-1.5 text-sm md:grid-cols-4">
            {story.rivals.map((r) => (
              <li key={r.id}>
                <AppLink href={`/rlcs/teams/${r.id}`} className={linkCls}>
                  {r.name}
                </AppLink>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </Shell>
  );
}

// ───────────────────────────── Player ─────────────────────────────

export function PlayerView({
  player,
  facts,
  latest,
  story,
}: {
  player: DbPlayer;
  /** v2.2.13 (#323): the player's figures and most frequent teammates. */
  facts?: DbPlayerFacts;
  /** v2.2.16: the most recent roster, said in the title (when current) and first in the intro. */
  latest?: DbPlayerLatest;
  /** v2.4.10 (#454): the career in sentences, and who is rated close by. */
  story?: DbPlayerStory;
}) {
  const { DATABASE_UI: D, SETUP } = useCopy();
  const peak = player.entries.reduce((best, e) => (e.overall > best.overall ? e : best), player.entries[0]);
  return (
    <Shell
      title={D.playerTitle(player.nickname, latest?.current ? latest : undefined)}
      intro={D.playerIntro(
        player.nickname,
        SETUP.regionNames[player.region] ?? player.region,
        new Set(player.entries.map((e) => e.season.slug)).size,
        peak.overall,
        peak.team.name,
        peak.season.label,
        latest,
      )}
      backHref="/rlcs/players"
      backLabel={D.allPlayers}
    >
      {facts ? (
        <Figures
          items={[
            { label: D.figPeak, value: String(facts.peak) },
            { label: D.figSeasons, value: String(facts.seasons) },
            { label: D.teams, value: String(facts.teams) },
          ]}
        />
      ) : null}
      {story ? (
        <section>
          <SectionHeading>{D.storyTitle(player.nickname)}</SectionHeading>
          <p className="mt-3 text-sm leading-relaxed text-sub">{D.story(player.nickname, story)}</p>
        </section>
      ) : null}
      <section>
        <SectionHeading>
          <RegionName region={player.region} /> · {player.country}
        </SectionHeading>
        <div className="mt-3 overflow-x-auto rounded-2xl border border-line">
          <table className="w-full text-left text-sm">
            <thead className="text-xs uppercase tracking-wider text-sub">
              <tr>
                <th scope="col" className="px-4 py-2 font-semibold">{D.colSeason}</th>
                <th scope="col" className="px-4 py-2 font-semibold">{D.colTeam}</th>
                <th scope="col" className="px-4 py-2 text-right font-semibold">{D.colOverall}</th>
              </tr>
            </thead>
            <tbody>
              {[...player.entries].reverse().map((e) => (
                <tr key={`${e.season.slug}-${e.team.id}`} className="border-t border-line">
                  <td className="px-4 py-2">
                    <AppLink href={`/rlcs/${e.season.slug}`} className={linkCls}>
                      {e.season.label}
                    </AppLink>
                  </td>
                  <td className="px-4 py-2">
                    <AppLink href={`/rlcs/teams/${e.team.id}`} className={linkCls}>
                      {e.team.name}
                    </AppLink>
                    {/* v2.2.13 (#323): the rest of that roster, linked. */}
                    {e.teammates.length > 0 ? (
                      <span className="mt-0.5 block text-xs text-sub">
                        {D.withTeammates}{" "}
                        {e.teammates.map((t, i) => (
                          <span key={t.id}>
                            {i > 0 ? ", " : null}
                            <AppLink href={`/rlcs/players/${t.id}`} className={linkCls}>
                              {t.nickname}
                            </AppLink>
                          </span>
                        ))}
                      </span>
                    ) : null}
                  </td>
                  <td className="display px-4 py-2 text-right font-bold text-ink">{e.overall}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
      {facts && facts.frequent.length > 0 ? (
        <section>
          <SectionHeading>{D.frequentTitle}</SectionHeading>
          <PeopleRows
            rows={facts.frequent.map((m) => ({ id: m.id, name: m.nickname, value: D.together(m.together) }))}
          />
        </section>
      ) : null}
      {story && story.close.length > 0 ? (
        <section>
          <SectionHeading>{D.closeTitle(story.rank.region, story.rank.season)}</SectionHeading>
          <PeopleRows rows={story.close.map((c) => ({ id: c.id, name: c.nickname, note: c.team, value: String(c.overall) }))} />
        </section>
      ) : null}
    </Shell>
  );
}

// ───────────────────────────── Indexes ─────────────────────────────

export function TeamsIndexView({
  total,
  groups,
  current,
}: {
  total: number;
  groups: { region: string; teams: { id: string; name: string; rosters: number }[] }[];
  /** v2.4.10: the newest season's rosters open the page ("rlcs teams" searches want this year's field). */
  current: DbSeasonField;
}) {
  const { DATABASE_UI: D } = useCopy();
  const phone = useRegionView(groups);
  return (
    <Shell title={D.teamsIndexTitle(current.label)} intro={D.teamsIndexIntro(current.label, current.teams, total)} backHref="/rlcs" backLabel={D.backToDatabase}>
      <RegionTabs groups={groups} phone={phone} label={D.regions} />
      {current.groups.map((g) => (
        <section key={g.region} className={phone.only(g.region)}>
          <SectionHeading id={g.region}>
            <RegionName region={g.region} />
          </SectionHeading>
          <ul className="mt-3 grid gap-x-8 text-sm sm:grid-cols-2">
            {g.teams.map((t) => (
              <li key={t.id} className="border-b border-line py-2.5">
                <AppLink href={`/rlcs/teams/${t.id}`} className={`${linkCls} display text-[15px] font-semibold`}>
                  {t.name}
                </AppLink>
                <span className="mt-0.5 block text-sub">{t.players.join(", ")}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <p className="text-sm font-semibold text-sub">
        <AppLink href={`/rlcs/${current.slug}`} className={`${linkCls} underline`}>
          {D.teamsIndexCurrentLink(current.label, current.teams)}
        </AppLink>
      </p>
      <h2 className="display text-xl font-bold uppercase tracking-wide text-ink">{D.teamsIndexAll}</h2>
      {groups.map((g) => (
        <section key={g.region} className={phone.only(g.region)}>
          <h3 className="display text-lg font-bold uppercase tracking-wide text-orange-bright">
            <RegionName region={g.region} /> <span className="text-sm text-sub">({g.teams.length})</span>
          </h3>
          <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-1.5 text-sm md:grid-cols-3">
            {g.teams.map((t) => (
              <li key={t.id} className="flex items-baseline justify-between gap-2">
                <AppLink href={`/rlcs/teams/${t.id}`} className={linkCls}>
                  {t.name}
                </AppLink>
                <span className="text-xs text-sub">{t.rosters}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </Shell>
  );
}

export function PlayersIndexView({
  total,
  groups,
}: {
  total: number;
  groups: { region: string; players: { id: string; nickname: string; peak: number }[] }[];
}) {
  const { DATABASE_UI: D } = useCopy();
  const phone = useRegionView(groups);
  return (
    <Shell title={D.playersIndexTitle} intro={D.playersIndexIntro(total)} backHref="/rlcs" backLabel={D.backToDatabase}>
      <RegionTabs groups={groups} phone={phone} label={D.regions} />
      {groups.map((g) => (
        <section key={g.region} className={phone.only(g.region)}>
          <SectionHeading id={g.region}>
            <RegionName region={g.region} /> <span className="text-sm text-sub">({g.players.length})</span>
          </SectionHeading>
          <ul className="mt-3 grid grid-cols-2 gap-x-6 gap-y-1.5 text-sm sm:grid-cols-3 md:grid-cols-4">
            {g.players.map((p) => (
              <li key={p.id} className="flex items-baseline justify-between gap-2">
                <AppLink href={`/rlcs/players/${p.id}`} className={linkCls}>
                  {p.nickname}
                </AppLink>
                <span className="display text-xs font-bold text-ink">{p.peak}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </Shell>
  );
}
