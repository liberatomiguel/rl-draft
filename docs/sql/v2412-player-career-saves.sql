-- =============================================================================
-- v2.4.12 — careers by id, not by slot: rows 0 to 7 of public.career_saves
--
-- Run once in the Supabase SQL Editor (production project), BEFORE the release
-- that carries v2.4.12. Safe to run again.
--
-- The table had one row per account and MANAGER slot (0..2). Since v2.4.12 a row
-- is only a place in the account: the manager's careers use rows 0 to 3, the
-- player career's rows 4 to 7, same table, functions and policies. Builds already
-- in production only look at rows 0..2.
--
-- Until it runs, the game keeps working: a fourth manager career and every player
-- career stay local (the write is refused by the check, and the careers screen
-- says it could not reach the account).
--
-- Rollback: delete from public.career_saves where slot > 2;  then put the check
-- back to (slot between 0 and 2). Those rows are careers: only with the players'
-- copies still on their devices.
-- =============================================================================

alter table public.career_saves drop constraint if exists career_saves_slot_check;
alter table public.career_saves add constraint career_saves_slot_check check (slot between 0 and 7);

-- Check: should read CHECK (((slot >= 0) AND (slot <= 7)))
--   select pg_get_constraintdef(oid) from pg_constraint where conname = 'career_saves_slot_check';
