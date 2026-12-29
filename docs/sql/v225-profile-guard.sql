-- v2.2.5: server-side guard on leaderboard writes (DESIGN-DECISIONS #372, #373,
-- #375, #378).
--
-- Why: on 12-13/12 one operator (one IP, HeadlessChrome) drove four accounts
-- with a bot that played a run every 6-12 s for hours and quit every losing
-- tournament for free (790 Legacy titles in a row). The boards trusted every
-- number the client sent. This adds what the server can check on its own:
--
--   * a private moderation row per player (clients can neither read nor write it);
--   * a check on every client write to `profiles`: bot user agents, numbers that
--     cannot be true together, season totals the game cannot pay, and run /
--     rating / Worlds / XP pace over an hour and a day;
--   * a write that fails a check FLAGS the player: nothing is deleted and the
--     player keeps playing. Hard evidence (a bot user agent, numbers that cannot
--     be true, a 50+ Legacy title streak, rating or XP without runs, a huge jump in
--     one write, 1.5M XP in a day, a season total above what the game pays,
--     extreme pace) hides the player from the public `leaderboard` view at once;
--     any other flag only puts them on the review list (still shown) until
--     Miguel decides;
--   * a banned player's writes are ignored (the row stays as it was);
--   * a progress reset done here sticks (#372): the reset row carries
--     `durable.resetAt`, and a write stamped before it is ignored, so a device
--     that still holds the old progress cannot push it back.
--
-- Limits were calibrated on 13/12 against the real data: the fastest legit
-- bursts are ~150-300 runs/hour over 25 runs (Jorge 150, Mystic 300), the
-- busiest legit day ~650-900 runs (Arc 657), and the most rating one run can
-- give is 80 x 1.15 x 1.25 = 115.
--
-- Run in the Supabase SQL editor (production project). Idempotent: re-running
-- the whole file updates an earlier version in place. The 14/12 update added the
-- XP checks and fixed the flags: `reasons || 'label'` read the label as an
-- array, so a write that should have been flagged was rejected instead
-- ("malformed array literal"), and nothing was ever flagged.
-- Later on 14/12 (2.2.6): the day checks of #375 (future_days, impossible_days).
-- They were NOT live on 16/12 (production still ran the first 14/12 version);
-- re-checked that day against every profile: none would trip.
--
-- 16/12 security review (#378). Holes a script writing straight to the REST API
-- could use without tripping anything, all closed here:
--   1. "Import" writes skipped every pace check. A write that added more than
--      20 runs plus one per 4 s was taken for a sync of history, so a script
--      could send +300 runs, +37,000 rating and +2.4M XP every few seconds,
--      forever. Now one such write per six hours skips the hourly counters; any
--      other is counted as play, and every same-season write counts in the day.
--   2. Changing `season_id` (1 -> 2 -> 1) made each write a "new season": no
--      jump check at all. A season now only moves forward (a write that takes
--      it back is ignored), one at a time, and the jump check covers a season
--      change too.
--   3. A new account's first write (INSERT) could carry 1,499 runs, 180k rating
--      and 12M XP. Season totals are now checked on every write against what
--      the game can pay (calibrated on 1,645 Season 1 profiles, none above).
--   4. A region's titles were never checked: one write could put 999,999 on the
--      SAM board. A region's titles can never pass the season's titles.
--   5. Rating and XP slack was per write: +999 rating or +49,999 XP with no run,
--      every second. Rating per day is now watched (review at 10k, hidden at 25k),
--      and the season total caps both.
--   6. Profile columns had no size limit: a name, a badge list or the durable
--      blob of any size reached every visitor of the boards (or the database).
--   7. Any display name could be taken: "Admin", "Rocket Draft", invisible or
--      right-to-left control characters. Names are cleaned and a few are kept.
-- 29/12 (#455): Worlds pace no longer hides a player, only lists them (Parzival,
-- hidden for days with nothing else against them), and every new reason keeps
-- the numbers of the write that brought it (flag_detail.later).
-- What it cannot stop: the game runs in the browser, so a patient script that
-- stays under every limit still climbs, at the pace of a top player. The
-- review list (pace flags) is how that is caught; the lasting fix is a server
-- that replays each run (see the 16/12 security report).

begin;

-- A private copy of rows before moderation changes them (resets, deletions).
create table if not exists public.moderation_backups (
  id bigserial primary key,
  user_id uuid not null,
  taken_at timestamptz not null default now(),
  reason text not null,
  auth_user jsonb,
  profile jsonb,
  career_saves jsonb,
  grants jsonb
);
alter table public.moderation_backups enable row level security;
revoke all on public.moderation_backups from anon, authenticated;

create table if not exists public.profile_moderation (
  user_id uuid primary key references auth.users (id) on delete cascade,
  trusted boolean not null default false,   -- reviewed and cleared: pace checks skipped
  banned_at timestamptz,                    -- writes ignored, hidden from the boards
  flagged_at timestamptz,                   -- hidden from the boards until reviewed
  flag_reasons text[] not null default '{}',
  flag_detail jsonb,                        -- the numbers at the first flag
  note text,                                -- free text for the reviewer
  last_write_at timestamptz,
  last_user_agent text,
  hour_start timestamptz,
  hour_runs integer not null default 0,
  hour_rating integer not null default 0,
  day_start timestamptz,
  day_runs integer not null default 0,
  day_worlds integer not null default 0
);
-- 14/12 update: season XP is watched too (the first version only watched runs,
-- rating and Worlds, so a direct write could still inflate the XP board).
alter table public.profile_moderation add column if not exists hour_xp bigint not null default 0;
alter table public.profile_moderation add column if not exists day_xp bigint not null default 0;
-- 16/12 update: the last write that was let through as an import (one per six
-- hours), rating over the day, and which client sent the last write (the
-- x-client-info and referer headers, for the reviewer; not a check: both can be
-- copied).
alter table public.profile_moderation add column if not exists last_import_at timestamptz;
alter table public.profile_moderation add column if not exists day_rating integer not null default 0;
alter table public.profile_moderation add column if not exists last_client text;

alter table public.profile_moderation enable row level security;
-- No policy on purpose: only the service role, the SQL editor and the
-- security-definer trigger below can touch this table.
revoke all on public.profile_moderation from anon, authenticated;

create or replace function public.guard_profile_write()
returns trigger
language plpgsql
security definer
set search_path to ''
as $function$
declare
  m public.profile_moderation%rowtype;
  had_row boolean;
  headers text := nullif(current_setting('request.headers', true), '');
  ua text := '';
  client text := '';
  same_season boolean;
  old_reset text;
  d_runs integer := 0;
  d_rating integer := 0;
  d_worlds integer := 0;
  d_xp bigint := 0;
  elapsed_s numeric;
  import_shape boolean := false;
  streak integer;
  reasons text[] := '{}';
  fresh text[];   -- #455: the reasons this player did not have yet
  detail jsonb;
  -- #375 (days): tomorrow in UTC, and the days since login/missions (12/11) and
  -- the Daily (15/06) began.
  d1 text := to_char((now() at time zone 'utc')::date + 1, 'YYYY-MM-DD');
  days_login integer := (now() at time zone 'utc')::date - date '2026-11-12';
  days_daily integer := (now() at time zone 'utc')::date - date '2026-06-15';
  -- #378: days since Season 1 opened (12/11). In a later season the calendar
  -- caps below count from the same day, so they only get looser.
  days_season integer := greatest(1, (now() at time zone 'utc')::date - date '2026-11-12');
  od jsonb;
  future boolean := false;
begin
  -- Only writes from the game (a player's JWT) are checked; the dashboard,
  -- the SQL editor and the service role are not.
  if not (auth.uid() is not null or current_user in ('anon', 'authenticated')) then
    return new;
  end if;

  if tg_op = 'UPDATE' then
    -- A progress reset done by moderation (#372) sticks: a write from a device
    -- that has not taken the reset yet (no stamp, or an older one) is ignored.
    old_reset := old.durable ->> 'resetAt';
    if old_reset is not null and coalesce(new.durable ->> 'resetAt', '') < old_reset then
      return old;
    end if;
    -- #378: a season only moves forward. A write that takes the row back to an
    -- earlier season (a tab of an older build, or a trick: every season change
    -- skips the pace checks) is ignored, like a stale write.
    if coalesce(new.season_id, 0) < coalesce(old.season_id, 0) then
      return old;
    end if;
  end if;

  -- An upsert fires the INSERT trigger first even when the row exists. The
  -- UPDATE trigger that follows does the real check.
  if tg_op = 'INSERT' and exists (select 1 from public.profiles p where p.id = new.id) then
    return new;
  end if;

  select * into m from public.profile_moderation where user_id = new.id for update;
  had_row := found;
  if not had_row then
    m.user_id := new.id;
    m.trusted := false;
    m.flag_reasons := '{}';
    m.hour_runs := 0; m.hour_rating := 0; m.day_runs := 0; m.day_worlds := 0;
    m.hour_xp := 0; m.day_xp := 0; m.day_rating := 0;
  end if;

  -- Banned: keep the row exactly as it is.
  if m.banned_at is not null then
    if tg_op = 'UPDATE' then return old; end if;
    return null;
  end if;

  begin
    ua := lower(coalesce(headers::json ->> 'user-agent', ''));
    client := left(coalesce(headers::json ->> 'x-client-info', ''), 60) || ' | '
              || left(coalesce(headers::json ->> 'referer', headers::json ->> 'origin', ''), 120);
  exception when others then
    ua := '';
    client := '';
  end;

  -- How much this write adds to the current season.
  same_season := tg_op = 'UPDATE' and old.season_id is not distinct from new.season_id;
  if same_season then
    d_runs := greatest(0, coalesce(new.season_runs, 0) - coalesce(old.season_runs, 0));
    d_rating := greatest(0, coalesce(new.season_mmr, 0) - coalesce(old.season_mmr, 0));
    d_worlds := greatest(0, coalesce(new.season_worlds, 0) - coalesce(old.season_worlds, 0));
    d_xp := greatest(0, coalesce(new.season_xp, 0)::bigint - coalesce(old.season_xp, 0)::bigint);
  else
    d_runs := greatest(0, coalesce(new.season_runs, 0));
    d_rating := greatest(0, coalesce(new.season_mmr, 0) - 400);
    d_worlds := greatest(0, coalesce(new.season_worlds, 0));
    d_xp := greatest(0, coalesce(new.season_xp, 0)::bigint);
  end if;

  -- 1. Numbers that cannot be true together (any account, trusted or not).
  -- A region's titles are each part of the season's titles. The merge takes
  -- each region's MAX across devices, so their SUM can pass the total
  -- legitimately, but no single region can (#378).
  if coalesce(new.season_titles, 0) > coalesce(new.season_runs, 0)
     or coalesce(new.season_legacy_titles, 0) > coalesce(new.season_titles, 0)
     or coalesce(new.season_mmr, 0) > coalesce(new.season_peak_mmr, 0)
     or coalesce(new.season_peak_mmr, 0) > 400 + 120 * coalesce(new.season_runs, 0)
     or greatest(coalesce(new.season_titles_sam, 0), coalesce(new.season_titles_na, 0),
                 coalesce(new.season_titles_eu, 0), coalesce(new.season_titles_oce, 0),
                 coalesce(new.season_titles_mena, 0)) > coalesce(new.season_titles, 0)
     or (tg_op = 'UPDATE' and coalesce(new.season_id, 0) > coalesce(old.season_id, 0) + 1) then
    reasons := array_append(reasons, 'impossible_numbers');
  end if;
  -- Slack of 1000: the one-time v2.0.5 re-pricing of the rating history can still
  -- lift a returning player's rating with no new run.
  if same_season and d_rating > 120 * d_runs + 1000 then
    reasons := array_append(reasons, 'rating_without_runs');
  end if;
  -- One run pays at most ~6,000 XP; career XP comes without runs (10,000 per
  -- career write at most, ~20,000 for a whole season), hence the slack.
  if same_season and d_xp > 8000::bigint * d_runs + 50000 then
    reasons := array_append(reasons, 'xp_without_runs');
  end if;
  begin
    streak := coalesce((new.durable -> 'legacyStreak' ->> 'best')::integer, 0);
  exception when others then
    streak := 0;
  end;
  if streak > 50 then
    reasons := array_append(reasons, 'legacy_streak');
  end if;

  if not m.trusted then
    -- 2. Automation and scripts (the game always sends a browser user agent).
    if ua like '%headlesschrome%' or ua like '%puppeteer%' or ua like '%playwright%'
       or ua like '%selenium%' or ua like '%phantomjs%' or ua like '%webdriver%'
       or ua like 'curl/%' or ua like 'wget/%' or ua like 'python%' or ua like 'node%'
       or ua like 'undici%' or ua like 'axios/%' or ua like 'go-http-client%'
       or ua like 'okhttp/%' or ua like 'postmanruntime/%' or ua like 'insomnia/%' then
      reasons := array_append(reasons, 'bot_user_agent');
    end if;

    -- 3. Pace. The first write of an account or of a season brings history in
    -- one write: it is not counted, only checked for a jump (more than 1,500
    -- runs in a first write, more than 300 in a season change).
    elapsed_s := extract(epoch from now() - coalesce(m.last_write_at, now() - interval '1 day'));
    if tg_op = 'INSERT' or not same_season then
      if (tg_op = 'INSERT' and d_runs > 1500) or (tg_op = 'UPDATE' and d_runs > 300) then
        reasons := array_append(reasons, 'big_jump');
      end if;
    else
      if m.hour_start is null or now() - m.hour_start >= interval '1 hour' then
        m.hour_start := now(); m.hour_runs := 0; m.hour_rating := 0; m.hour_xp := 0;
      end if;
      if m.day_start is null or now() - m.day_start >= interval '24 hours' then
        m.day_start := now(); m.day_runs := 0; m.day_worlds := 0; m.day_xp := 0; m.day_rating := 0;
      end if;
      -- A merge from another device or the first sync after a while brings many
      -- runs at once: more than 20 plus one per 4 s since the last write. That is
      -- history, so it stays out of the hour, but only once in six hours (#378:
      -- before, every such write skipped every count). It still counts in the
      -- day, and more than 300 runs in one write is a jump.
      import_shape := d_runs > 20 + elapsed_s / 4;
      if import_shape and d_runs > 300 then
        reasons := array_append(reasons, 'big_jump');
      end if;
      if import_shape and (m.last_import_at is null or now() - m.last_import_at >= interval '6 hours') then
        m.last_import_at := now();
      else
        m.hour_runs := m.hour_runs + d_runs;
        m.hour_rating := m.hour_rating + d_rating;
        m.hour_xp := coalesce(m.hour_xp, 0) + d_xp;
      end if;
      m.day_runs := m.day_runs + d_runs;
      m.day_worlds := m.day_worlds + d_worlds;
      m.day_xp := coalesce(m.day_xp, 0) + d_xp;
      m.day_rating := coalesce(m.day_rating, 0) + d_rating;
      -- Review only (the player stays on the boards):
      if m.hour_runs > 300 then reasons := array_append(reasons, 'runs_per_hour'); end if;
      if m.day_runs > 1500 then reasons := array_append(reasons, 'runs_per_day'); end if;
      -- 6,000: a strong player gains ~27 a run at ~140 runs/hour (Yard, 14/12),
      -- and rating_without_runs already caps it at 120 a run.
      if m.hour_rating > 6000 then reasons := array_append(reasons, 'rating_per_hour'); end if;
      -- #378: Arc, the top of the board, gained ~2,500 a day over 11-16/12.
      if m.day_rating > 10000 then reasons := array_append(reasons, 'rating_per_day'); end if;
      if m.day_worlds > 15 then reasons := array_append(reasons, 'worlds_per_day'); end if;
      -- #455: until 29/12 more than 40 Worlds in a day or 10 in one write hid the
      -- player (extreme_pace). A career skips its days, so a long day can pass 40,
      -- and the client writes only after 4.5 s without a change or once a failed
      -- sync goes through, so one honest write can carry many. Review only; the
      -- season total (impossible_worlds) still hides.
      if m.day_worlds > 40 then reasons := array_append(reasons, 'worlds_per_day_high'); end if;
      if d_worlds > 10 then reasons := array_append(reasons, 'worlds_jump'); end if;
      -- Busiest legit hour ~185k XP, busiest day ~500k (13/12); the bot did 3.1M in 21 h.
      if m.hour_xp > 400000 then reasons := array_append(reasons, 'xp_per_hour'); end if;
      -- Hidden:
      if m.day_xp > 1500000 then reasons := array_append(reasons, 'xp_per_day'); end if;
      -- #378: three times the review limits (2.5 times for rating): no one plays
      -- like that.
      if m.hour_runs > 900 or m.day_runs > 4000 or m.day_rating > 25000
         or coalesce(m.hour_xp, 0) > 1200000 then
        reasons := array_append(reasons, 'extreme_pace');
      end if;
    end if;

    -- 4. Days (#375). Since 2.2.6 the game day comes from the host, so a day after
    -- tomorrow (UTC) means a device clock moved forward with the host's clock
    -- blocked, or an old tab with a wrong clock: review only. Only days NEW in this
    -- write count, so old history never flags again. Counts above what the
    -- calendar allows cannot happen at all: hidden. Calibrated 14/12: no profile
    -- tripped either (largest login streak 33 for a limit of 34, Daily days 37 of
    -- 183, missions 87 of 120); re-checked 16/12 (35 of 36, 38 of 186, 92 of 126).
    od := case when tg_op = 'UPDATE' and jsonb_typeof(old.durable) = 'object' then old.durable else '{}'::jsonb end;
    begin
      if jsonb_typeof(new.durable) = 'object' then
        if (new.durable -> 'login' ->> 'lastDay') > d1
           and (new.durable -> 'login' ->> 'lastDay') is distinct from (od -> 'login' ->> 'lastDay') then
          future := true;
        end if;
        if (new.durable -> 'missions' -> 'daily' ->> 'key') > d1
           and (new.durable -> 'missions' -> 'daily' ->> 'key') is distinct from (od -> 'missions' -> 'daily' ->> 'key') then
          future := true;
        end if;
        if jsonb_typeof(new.durable -> 'dailyResults') = 'object' and exists (
             select 1 from jsonb_object_keys(new.durable -> 'dailyResults') k
             where k > d1 and not coalesce((od -> 'dailyResults') ? k, false)) then
          future := true;
        end if;
        if jsonb_typeof(new.durable -> 'quiz' -> 'results') = 'object' and exists (
             select 1 from jsonb_object_keys(new.durable -> 'quiz' -> 'results') k
             where k > d1 and not coalesce((od -> 'quiz' -> 'results') ? k, false)) then
          future := true;
        end if;
        -- Login and missions began 12/11 (2.0.0), the Daily 15/06; one day of slack
        -- for time zones. Three daily and three weekly missions at most.
        if coalesce((new.durable -> 'login' ->> 'best')::integer, 0) > days_login + 2
           or coalesce((new.durable -> 'login' ->> 'total')::integer, 0) > days_login + 2
           or (jsonb_typeof(new.durable -> 'dailyResults') = 'object'
               and (select count(*) from jsonb_object_keys(new.durable -> 'dailyResults')) > days_daily + 2)
           or coalesce((new.durable -> 'missions' ->> 'completedTotal')::integer, 0)
              > 3 * (days_login + 2) + 3 * (days_login / 7 + 2) then
          reasons := array_append(reasons, 'impossible_days');
        end if;
      end if;
    exception when others then
      null; -- a malformed field is not evidence; the other checks still ran
    end;
    if future then reasons := array_append(reasons, 'future_days'); end if;

    -- 5. Season totals against what the game pays (#378). Checked on every write,
    -- however the numbers got there (a first write, a season change, many small
    -- writes). Calibrated 16/12 on the 1,645 Season 1 profiles: no one is above
    -- any of them. The best rating per run is under 10 over the season (max
    -- 10 x runs + 206), the most Worlds about 2 a day (72 by day 34), the most
    -- runs ~255 a day (Arc, 8,668), the best title rate 0.65 (Yard).
    -- Hidden:
    if coalesce(new.season_peak_mmr, 0) - 400 > 20 * coalesce(new.season_runs, 0) + 3000 then
      reasons := array_append(reasons, 'implausible_rating');
    end if;
    if coalesce(new.season_runs, 0) > 600 * days_season + 1500 then
      reasons := array_append(reasons, 'impossible_runs');
    end if;
    if coalesce(new.season_worlds, 0) > 4 * days_season + 40 then
      reasons := array_append(reasons, 'impossible_worlds');
    end if;
    -- Review only:
    if coalesce(new.season_peak_mmr, 0) - 400 > 8 * coalesce(new.season_runs, 0) + 1500 then
      reasons := array_append(reasons, 'high_rating_rate');
    end if;
    if coalesce(new.season_titles, 0) > 0.8 * coalesce(new.season_runs, 0) + 25 then
      reasons := array_append(reasons, 'high_title_rate');
    end if;
  end if;

  if array_length(reasons, 1) > 0 then
    -- #455: the numbers of the write that brought each new reason, not only of the
    -- first one: the first flag at the top level, the later ones in `later`. A
    -- reason is recorded once, so the list is as short as the list of reasons.
    fresh := array(select r from unnest(reasons) r where r <> all (coalesce(m.flag_reasons, '{}')));
    if m.flagged_at is null or array_length(fresh, 1) > 0 then
      detail := jsonb_build_object(
        'at', now(), 'username', new.username, 'season_runs', new.season_runs, 'season_mmr', new.season_mmr,
        'season_xp', new.season_xp, 'season_titles', new.season_titles,
        'season_worlds', new.season_worlds, 'd_runs', d_runs, 'd_rating', d_rating,
        'd_worlds', d_worlds, 'day_worlds', m.day_worlds,
        'hour_runs', m.hour_runs, 'day_runs', m.day_runs, 'legacy_streak', streak,
        'd_xp', d_xp, 'hour_xp', m.hour_xp, 'day_xp', m.day_xp, 'day_rating', m.day_rating,
        'reasons', to_jsonb(reasons), 'last_write_at', m.last_write_at,
        'user_agent', left(ua, 300), 'client', client);
      if m.flagged_at is null then
        m.flagged_at := now();
        m.flag_detail := detail;
      else
        m.flag_detail := coalesce(m.flag_detail, '{}'::jsonb) || jsonb_build_object(
          'later', coalesce(m.flag_detail -> 'later', '[]'::jsonb) || jsonb_build_array(detail || jsonb_build_object('reasons', to_jsonb(fresh))));
      end if;
    end if;
    m.flag_reasons := (select array_agg(distinct r order by r) from unnest(m.flag_reasons || reasons) r);
  end if;

  m.last_write_at := now();
  m.last_user_agent := left(ua, 300);
  m.last_client := client;

  insert into public.profile_moderation as pm (
    user_id, trusted, banned_at, flagged_at, flag_reasons, flag_detail, note,
    last_write_at, last_user_agent, hour_start, hour_runs, hour_rating,
    day_start, day_runs, day_worlds, hour_xp, day_xp, last_import_at, day_rating, last_client)
  values (
    m.user_id, m.trusted, m.banned_at, m.flagged_at, m.flag_reasons, m.flag_detail, m.note,
    m.last_write_at, m.last_user_agent, m.hour_start, m.hour_runs, m.hour_rating,
    m.day_start, m.day_runs, m.day_worlds, m.hour_xp, m.day_xp, m.last_import_at,
    coalesce(m.day_rating, 0), m.last_client)
  on conflict (user_id) do update set
    flagged_at = excluded.flagged_at,
    flag_reasons = excluded.flag_reasons,
    flag_detail = excluded.flag_detail,
    last_write_at = excluded.last_write_at,
    last_user_agent = excluded.last_user_agent,
    hour_start = excluded.hour_start,
    hour_runs = excluded.hour_runs,
    hour_rating = excluded.hour_rating,
    day_start = excluded.day_start,
    day_runs = excluded.day_runs,
    day_worlds = excluded.day_worlds,
    hour_xp = excluded.hour_xp,
    day_xp = excluded.day_xp,
    last_import_at = excluded.last_import_at,
    day_rating = excluded.day_rating,
    last_client = excluded.last_client;

  return new;
end
$function$;

revoke all on function public.guard_profile_write() from public, anon, authenticated;

-- "zz_" so it fires after protect_preseason_columns and reject_stale_client_write
-- (BEFORE triggers run in name order) and sees the row they settled on.
drop trigger if exists zz_guard_profile_write on public.profiles;
create trigger zz_guard_profile_write
  before insert or update on public.profiles
  for each row execute function public.guard_profile_write();

-- #378: the display name. Only game writes are checked, and only when the name
-- changes, so every name already stored stays as it is. A name is cleaned of
-- control, zero-width and right-to-left override characters and of extra
-- spaces, and may not be empty, longer than 32 (the game cuts a new name at 24;
-- an account's first name is its email prefix) or one of a few kept names
-- (Admin, Moderator, Staff, Support, System, Official, Rocket Draft...).
--   * renaming in the game (a PATCH) to a refused name fails with a message;
--   * the profile sync (a POST upsert) carrying a refused name keeps the stored
--     one, so the sync itself never fails on a name;
--   * a new account whose email prefix is refused starts as "player-xxxxxx".
create or replace function public.guard_profile_identity()
returns trigger
language plpgsql
security definer
set search_path to ''
as $function$
declare
  clean text;
  norm text;
  refused boolean;
begin
  if not (auth.uid() is not null or current_user in ('anon', 'authenticated')) then
    return new;
  end if;
  if tg_op = 'UPDATE' and new.username is not distinct from old.username then
    return new;
  end if;
  -- An upsert fires the INSERT trigger first even when the row exists, and what
  -- it returns becomes EXCLUDED for the update: leave it to the UPDATE trigger.
  if tg_op = 'INSERT' and exists (select 1 from public.profiles p where p.id = new.id) then
    return new;
  end if;

  clean := regexp_replace(coalesce(new.username, ''),
    '[\u0001-\u001f\u007f-\u009f\u00ad\u061c\u115f\u1160\u180e\u200b-\u200f\u202a-\u202e\u2060-\u206f\u3164\ufe00-\ufe0f\ufeff\uffa0]', '', 'g');
  clean := btrim(regexp_replace(clean, '\s+', ' ', 'g'));
  if tg_op = 'INSERT' and char_length(clean) > 32 then
    clean := btrim(left(clean, 32));
  end if;
  norm := regexp_replace(lower(clean), '[^a-z0-9]', '', 'g');
  refused := char_length(clean) < 1 or char_length(clean) > 32
    or norm ~ '^(rocketdraft.*|admin|admins|administrator|moderator|moderators|moderation|mod|mods|staff|support|system|official|developer|owner)$';

  if refused then
    if tg_op = 'INSERT' then
      new.username := 'player-' || substr(md5(new.id::text), 1, 6);
    elsif coalesce(current_setting('request.method', true), '') = 'PATCH' then
      raise exception 'This name is not available.' using errcode = '23514';
    else
      new.username := old.username;
    end if;
  else
    new.username := clean;
  end if;
  return new;
end
$function$;

revoke all on function public.guard_profile_identity() from public, anon, authenticated;

-- "zy_": after the other two client checks, before the leaderboard guard.
drop trigger if exists zy_guard_profile_identity on public.profiles;
create trigger zy_guard_profile_identity
  before insert or update on public.profiles
  for each row execute function public.guard_profile_identity();

-- #378: sizes. Every board row carries the name and the equipped cosmetics to
-- every visitor, and the durable blob sits in the database: none of them had a
-- limit. 16/12: the largest blob is 81 kB (limit 1 MB), the longest cosmetic id
-- 33 characters (limit 64), the most badges 3 (the game equips 3; limit 6).
alter table public.profiles drop constraint if exists profiles_durable_size;
alter table public.profiles add constraint profiles_durable_size
  check (octet_length(durable::text) <= 1000000) not valid;
alter table public.profiles validate constraint profiles_durable_size;

alter table public.profiles drop constraint if exists profiles_cosmetics_size;
alter table public.profiles add constraint profiles_cosmetics_size check (
  coalesce(char_length(equipped_title), 0) <= 64
  and coalesce(char_length(equipped_frame), 0) <= 64
  and coalesce(char_length(equipped_banner), 0) <= 64
  and coalesce(cardinality(equipped_badges), 0) <= 6
  and coalesce(char_length(array_to_string(equipped_badges, ',')), 0) <= 400
) not valid;
alter table public.profiles validate constraint profiles_cosmetics_size;

-- #378: least privilege. The game reads a profile only with the player's own
-- token, and the public boards read the `leaderboard` view (which runs as its
-- owner), so the anonymous role needs nothing on the table itself. No client
-- deletes a profile row (deleting the account cascades).
revoke select, insert, update, delete, truncate, references, trigger on public.profiles from anon;
revoke delete, truncate, references, trigger on public.profiles from authenticated;

-- The public boards hide flagged and banned players. Same columns as before.
create or replace view public.leaderboard with (security_invoker = false) as
 SELECT username,
    xp,
    mmr,
    best_easy,
    best_normal,
    best_hard,
    best_legacy,
    best_worldwide,
    best_sam,
    championships,
    titles_easy,
    titles_normal,
    titles_hard,
    titles_legacy,
    daily_streak,
    challenges_cleared,
    season_id,
    season_xp,
    season_mmr,
    season_peak_mmr,
    season_titles,
    season_runs,
    season_legacy_titles,
    season_titles_sam,
    season_titles_na,
    season_titles_eu,
    season_titles_oce,
    season_titles_mena,
    season_worlds,
    lifetime_xp,
    xp AS preseason_xp,
    mmr AS preseason_mmr,
    preseason_position,
    challenge_stars,
    quiz_solved,
    login_streak,
    equipped_title,
    equipped_frame,
    equipped_banner,
    equipped_badges,
    COALESCE(( SELECT array_agg(g.grant_id ORDER BY g.grant_id) AS array_agg
           FROM profile_grants g
          WHERE g.user_id = p.id), '{}'::text[]) AS grants
   FROM profiles p
  WHERE NOT EXISTS (
    SELECT 1 FROM public.profile_moderation pm
     WHERE pm.user_id = p.id
       AND (pm.banned_at IS NOT NULL
         OR (NOT pm.trusted AND pm.flag_reasons && ARRAY[
               'bot_user_agent', 'impossible_numbers', 'rating_without_runs',
               'legacy_streak', 'big_jump', 'xp_without_runs', 'xp_per_day', 'impossible_days',
               'implausible_rating', 'impossible_runs', 'impossible_worlds', 'extreme_pace']::text[]))
  );

commit;

-- ---------------------------------------------------------------------------
-- Review (run by hand; none of this runs with the migration).
--
-- Hidden at once (hard evidence): bot_user_agent, impossible_numbers,
-- rating_without_runs, legacy_streak, big_jump, xp_without_runs, xp_per_day,
-- impossible_days, implausible_rating, impossible_runs, impossible_worlds,
-- extreme_pace. Listed only (still on the boards): runs_per_hour, runs_per_day,
-- rating_per_hour, rating_per_day, worlds_per_day, worlds_per_day_high, worlds_jump,
-- xp_per_hour, future_days,
-- high_rating_rate, high_title_rate.
--
-- Who is flagged, newest first:
--   select p.username, m.flagged_at, m.flag_reasons, m.flag_detail, m.last_user_agent, m.last_client
--   from public.profile_moderation m join public.profiles p on p.id = m.user_id
--   where m.flagged_at is not null and m.banned_at is null
--   order by m.flagged_at desc;
--
-- Clear a false positive (shows on the boards again, pace checks skipped from now on):
--   update public.profile_moderation
--   set flagged_at = null, flag_reasons = '{}', flag_detail = null, trusted = true,
--       note = 'cleared <date>: <why>'
--   where user_id = '<uuid>';
--
-- Ban (writes ignored, hidden from the boards; sign-in still works):
--   insert into public.profile_moderation (user_id, banned_at, note)
--   values ('<uuid>', now(), '<why>')
--   on conflict (user_id) do update set banned_at = now(), note = excluded.note;
-- Also block sign-in:  update auth.users set banned_until = 'infinity' where id = '<uuid>';
-- Delete the account instead (profile, career saves and grants cascade):
--   delete from auth.users where id = '<uuid>';
