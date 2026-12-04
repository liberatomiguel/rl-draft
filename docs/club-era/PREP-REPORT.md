# Club era — preparation and match decisions (rc.3, front B)

Branch `club-era/pyramid-prep`. Brief: `docs/club-era/SPEC-PYRAMID.md` §3. Decisions taken while
building are proposed below as R335–R349 (not written into `ROAD-TO-WORLDS-DECISIONS.md`: Miguel
approves them first). Front A owns §1–§2 (Cup, Series, money); nothing of it is implemented here.

## 1. What is done

- **Engine** `src/engine/career/clubPrep.ts` (pure, seeded by hashes, no RNG cursor): the focus and
  the coach's pick, the dossier, the table read and zone-line test, the big-game weight, the talk
  and the coach's pick, one side's `SeriesPrep`, the stakes, the coach's read between games.
- **Match hooks** (all exactly ×1 / +0 without `TournamentTeam.prep`, so every existing path is
  bit-identical): `match.ts` (prep edge in the briefing slot, the opening meters, `firstLoss`),
  `matchday.ts` (sharpen's off-style cut, `prepEdgeOf`, the plan against the dossier's reads, the
  study bonus in `styleValue`, calm / fire / weight on the meter), `traits.ts` (`bigGameScale`).
- **Store** `src/store/clubPrepFlow.ts`: scope, the training hooks, both sides' prep for the user's
  series, the faced list, the two actions, the screen views. `careerFlow.ts` / `careerTraining.ts`
  only gained lines marked `// club-prep`; `careerStore.ts` gained `setPrepFocus` / `setTeamTalk`.
- **Save**: `CareerSave.clubPrep?` (optional, additive). Persist keys, versions and
  `persistContract.test.ts` are untouched. Classic seasons never write it.
- **Balance**: `CAREER_CLUB_PREP` right after `CAREER_MATCHDAY` (`CAREER_CLUB` untouched).
- **Copy**: `clubPrep` group in `copy.career.en.ts` and `copy.career.pt.ts` (after `seriesDesk`);
  FR tier T3 (English fallback) in `src/content/fr/tiers.ts`.
- **Not done**: the screens (front C). The SeriesRoom still shows today's report in every season.

## 2. Decisions (proposed)

- **R335 Scope.** The user's official series in a club season with `FEATURES.clubEra` on and the
  matchday model: league and Challenger rounds, Challenger playoffs, Cup ties, London, the Finale,
  the Opens' main stage. Not the Regional Series, community cups, or any classic season.
- **R336 The focus.** A fifth option, `train` (a normal week, dev ×1), is the coach's fallback. The
  coach picks the right focus (study against one opponent, rest at a multi-opponent event) with
  chance = its planning quality, and never a bootcamp. The dev multiplier scales the session gain
  only (`moraleFactors`), not decline. Rest trains at the light load's wear and keeps the package.
- **R337 Timing.** The focus changes until the day before the match day, before the event starts.
  The bootcamp: London / the Finale only, booked on the event week's Monday, charged at booking
  (6,000 indexed, ledger "LAN bootcamp"), final for the week, +0.25 `splitsTogether`.
- **R338 The dossier drives the plan.** Both coaches plan their style against what their dossier
  shows (basic: the probable pair, best mean value; full: the natural style). A side that studied
  also counts the study bonus when it values the counter, so studying makes it play the counter.
- **R339 Weight on traits.** decisive (shift; overtime edge capped at max(base, traitCap)), lan,
  leader, iceCold × the weight scale; hotHeaded and slowStarter's game-1 penalty too, unless calm.
  slowStarter's game-3 lift is not scaled. Everything stays inside traitCap.
- **R340 Zone-line test.** A line (Finale slots, first place, Challenger playoff slots) is in play
  when a win and a loss leave it in different states (in / out / open), or in the last 3 rounds
  while the line is still reachable. Title (league only): a win clinches first, or the final
  round decides it.
- **R341 Weights.** London's Bo7 rounds are its playoffs (3), its other rounds 2. Cup by rounds
  left (final 3, QF/SF 2). Challenger playoffs 2, Finale Swiss 2 / playoffs 3, Opens 1.
- **R342 LAN mark.** London and the Finale stamp `lanEvent` on both sides of the user's series
  (the `lan` trait was dormant in production).
- **R343 The talk.** The player's talk holds for the event; unset, the coach picks per series
  (right with chance q, else calm). The AI gets its coach's talk (mood read neutral). Demand is 0
  in an even tie. Calm halves the first meter DROP (a rout / overtime loss). Locked once game 1 is
  played; a change before game 1 re-reads the opening meters.
- **R344 Caps.** The prep edge (study + demand + the bootcamp's LAN share) is within ±0.4
  (`edgeCap`) inside combinedCap; the meters within momentumMax; sharpen inside planCap.
- **R345 The AI prepares.** The opponent's focus is `coachFocusFor` at `aiQualityOf`; "they
  studied you" = that focus is study. Same rules both sides, no free user buff.
- **R346 Stakes.** Money is an input (front A wires the fees and Cup prizes); Club Points come from
  the final-rank bounds for partners in league rounds.
- **R347 The coach's read.** Timeout when their meter ≥ timeoutTrigger; style when they left their
  first style for one that beats ours (answer = `bestStyleAgainst`); sub when the worst starter
  rated ≤ 4.6 and a reserve is within 2 overall. At most two, advisory.
- **R348 Faced players.** Names of the user's opponents are kept per club season (last 2 seasons,
  240 names cap) at each event's end; nothing is recorded in a classic season.
- **R349 Tuning.** `studyBonus` 0.2 → 0.4 (the edge cap) and `fireMeter` 1 → 1.5, after the probe
  (§3). Every other spec value is as written.

## 3. Probe

`src/engine/career/clubPrep.probe.test.ts`: the user (base 86 + gap) against an AI side at 86,
career-like lineups (style, traits, playmaker), coach quality 0.6 both sides, 20,000 paired series
per arm (same seeds and lineups). `rc2` / `base` are win rates (base = club series where nobody
prepares: both "train", no talk, basic dossier); every other column is the shift vs base, in
points. User-only arms unless marked `sym:` (both sides). `base*` / `best*` = the user's coach at
quality 1 (a player who sets everything by hand); `best*` is study + fire.

| setting | gap | rc2 | base | study | sharpen | rest | bootcamp | calm | demand | fire | study+fire | rest+fire | boot+fire | base* | best* | sym |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| league Bo5 w1 | −6 | 1.7 | 1.7 | +0.1 | 0 | +0.1 | 0 | 0 | −0.3 | +0.3 | +0.5 | +0.6 | +0.3 | +0.3 | +0.9 | 0 |
| league Bo5 w1 | −3 | 14.8 | 14.7 | +0.9 | +0.2 | +0.9 | +0.1 | +0.1 | −1.2 | +2.5 | +3.5 | +3.6 | +2.6 | +0.9 | +4.7 | +0.5 |
| league Bo5 w1 | 0 | 50.1 | 50.0 | +1.3 | +0.3 | +1.1 | +0.1 | 0 | 0 | +3.7 | +4.7 | **+5.0** | +3.8 | +1.2 | **+6.4** | +0.2 |
| league Bo5 w1 | +3 | 85.0 | 85.1 | +0.5 | +0.1 | +0.6 | 0 | +0.1 | +1.2 | +1.6 | +2.2 | +2.4 | +1.6 | +0.6 | +3.3 | −0.3 |
| league Bo5 w1 | +6 | 98.3 | 98.4 | 0 | −0.1 | +0.1 | −0.1 | 0 | +0.1 | +0.4 | +0.4 | +0.4 | +0.3 | 0 | +0.6 | −0.2 |
| league Bo5 w2 | 0 | 50.1 | 50.1 | +1.1 | +0.2 | +1.0 | +0.1 | +0.1 | 0 | +3.4 | +4.7 | +4.8 | +3.6 | +1.2 | +6.2 | −0.1 |
| LAN Bo7 w3 | −3 | 14.3 | 14.4 | +0.4 | +0.1 | +0.6 | +2.4 | +0.2 | −1.2 | +1.2 | +1.7 | +1.9 | +4.0 | +0.6 | +2.4 | +0.2 |
| LAN Bo7 w3 | 0 | 50.0 | 50.1 | +0.4 | +0.4 | +0.7 | +3.6 | +0.4 | 0 | +2.2 | +2.7 | +3.3 | **+5.9** | +1.0 | +3.7 | 0 |
| LAN Bo7 w3 | +3 | 85.6 | 85.4 | +0.3 | +0.2 | +0.5 | +2.1 | +0.3 | +1.2 | +1.0 | +1.2 | +1.6 | +3.3 | +0.6 | +1.8 | −0.3 |

(`sharpen` = sharpening the answer to their true natural style; sharpening the dossier's first
guess measured the same. `study+demand` tracked `study` plus `demand`.)

Reading: the best user combination moves an even series +5.0 (rest + fire) to +6.4 (study + fire,
set by hand; +5.2 net of the hand-set plan alone), and +5.9 at a LAN with the bootcamp. A ±6
mismatch moves at most +0.9. Both sides preparing cancels out (sym within ±0.5), and the
rc.2 → base change (both sides on the basic dossier) is within ±0.2.

With the spec's values (`studyBonus` 0.2, `fireMeter` 1) the best even-series shift was +3.4
(study + fire by hand) and study alone +0.7: the bonus only applies while they stay on their
natural style and we play its counter, and the coach did not count it when picking the counter.
R338's `styleValue` change alone did not move it; R349 raised both values within the caps.

## 4. Known gaps

- Faced players start at the first club season (the 2026 classic season records none).
- Changing the focus late in the week only pays the dev cost on the days left (a small exploit).
- Form reads league and Challenger rounds only.
- The Cup weight assumes front A's `round` index (`{s}:club:cup:{r}:r{n}`, 5 rounds EU/NA, 4
  elsewhere) and `stakesFor` needs front A's fees / prizes as inputs.
- Sharpen is weak in the probe's pool (+0.2): off-style costs are small there.

## 5. Screen-facing API (front C)

- `clubPrepWeekOf(save)` → the HQ card: focus (player's or coach's), `options` with `allowed` and
  `devMult`, `bootcamp {cost, allowed, booked}`, dossier level, talk, weight, stakes, opponent.
  Null outside a prep week.
- `clubSeriesBriefOf(save)` → the pre-series screen: `dossier` (basic / full), weight, stakes,
  talk (`talkByCoach`), focus. Null = keep today's report.
- `coachReadOf(save)` → up to two suggestions after each game of the paused series; map
  `timeout` → `seriesTimeout()`, `style` → `seriesAdjust({ style })`, `sub` → `seriesSub(outId, inId)`.
- Actions: `setPrepFocus(focus | null, style?)`, `setTeamTalk(talk | null)`; a refusal sets
  `lastError` to a key of `clubPrep.errors`.
- Copy: `useCareerCopy().clubPrep` (focus, hints, dossier, weight, talk, stakes, coach's read,
  errors). Style and risk names come from `seriesDesk`.
- Lower level: `prepFocusOf`, `seriesPrepReadOf`, `tableReadOf`, `stakesFor`, `bigGameWeight`.

## 6. Commands

```
node ../../../node_modules/vitest/vitest.mjs run src/engine/career/clubPrep.test.ts src/store/clubPrepFlow.test.ts --testTimeout=30000
PREP_PROBE=1 PREP_N=20000 PREP_OUT=<file.json> node ../../../node_modules/vitest/vitest.mjs run src/engine/career/clubPrep.probe.test.ts --testTimeout=3600000
```

Full suite (`vitest run --testTimeout=30000`): 300 files pass; the one failure is
`src/config/balanceVersion.test.ts` (BALANCE_VERSION is the integrator's bump). tsc clean, eslint
clean on the touched files. The probe at 20,000 series per arm takes about 5 minutes.
