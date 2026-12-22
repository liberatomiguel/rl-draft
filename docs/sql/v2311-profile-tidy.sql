-- v2.3.11: small repairs on public.profiles from the 21/12 review
-- (DESIGN-DECISIONS #399). Run in the Supabase SQL editor (production project).
-- Idempotent. No player's row is changed.
--
--   1. A new account's first write (INSERT) could carry any pre-season `xp` and
--      `mmr`, the frozen archive the `leaderboard` view publishes as
--      `preseason_xp` / `preseason_mmr`. Updates were already refused; the first
--      write was not. A new account now starts with the column defaults (0, 1000).
--   2. The row-level policies call auth.uid() once per query, not once per row
--      (Supabase performance advisor, auth_rls_initplan). Same rule as before.
--   3. Two indexes no query has ever used are dropped: every profile write was
--      paying to keep them (Supabase performance advisor, unused_index).
--
-- Rollback: re-create the function without the two lines marked #399, and
--   create index profiles_best_hard_idx on public.profiles (best_hard desc);
--   create index profiles_best_worldwide_idx on public.profiles (best_worldwide desc);

begin;

create or replace function public.protect_preseason_columns()
returns trigger
language plpgsql
set search_path to ''
as $function$
begin
  if auth.uid() is not null or current_user in ('anon', 'authenticated') then
    if tg_op = 'INSERT' then
      -- On an upsert of a row that exists, the UPDATE branch below still runs
      -- after this one and puts the stored values back.
      new.xp := 0;      -- #399
      new.mmr := 1000;  -- #399
      new.preseason_position := null;
      new.preseason_positions := null;
    else
      new.xp := old.xp;
      new.mmr := old.mmr;
      new.preseason_position := old.preseason_position;
      new.preseason_positions := old.preseason_positions;
    end if;
  end if;
  return new;
end
$function$;

alter policy "a user reads only their own profile" on public.profiles
  using ((select auth.uid()) = id);
alter policy "a user updates only their own profile" on public.profiles
  using ((select auth.uid()) = id) with check ((select auth.uid()) = id);
alter policy "a user upserts only their own profile" on public.profiles
  with check ((select auth.uid()) = id);

drop index if exists public.profiles_best_hard_idx;
drop index if exists public.profiles_best_worldwide_idx;

commit;

-- Check after running:
--   select policyname, qual, with_check from pg_policies where tablename = 'profiles';
--   select indexname, indexdef from pg_indexes where schemaname = 'public' and tablename = 'profiles';
