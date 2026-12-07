# rc4 F6 — Age, retirement, coaches, chasing history

Branch `club-era/rc4-f6-ages` (worktree `rc4-f6`). Base: `club-era/rc4` = staging v2.3.0-rc.3.

## What Miguel will see

- A 2027 takeover (and any world built at the last era) no longer has players over 29. Every player plays
  his last season at 29 at the latest; from 26 the odds of the season being his last go up (8 %, 20 %, 45 %,
  then certain at 29, halved for stars inside the window). The user's squad still gets the announcement one
  season ahead; a player already past 29 in a save in progress announces at once and plays one farewell
  season (as R48 already did for a legacy player).
- Retiring real ex-pros still become coaches at the same share (`retireCoachConvertRate` 0.6); they now arrive
  at 27–30 (they stop playing at 29 at the latest). Every coach is out by 35.
- The chasing-history table of a career that starts in 2027 shows all 25 international titles (12 Majors and
  13 Worlds) in orgs mode; a Season X start still shows the eight early Worlds only. Players mode credits the
  winning trio where the dataset records it. The hint above the table reads "Real titles won before this
  career began, plus the results of this career" when the career starts after Season X.

## Root causes (with file and line)

1. **Players over 29.** `retirementTableOf` (`src/engine/career/era.ts:55`) returns `CAREER_ERA.longCareers`
   for a world built at the last era, and that table (`src/config/balance.ts:1304`, R180 and E3) ended at 32
   (5 % at 26 ... 100 % at 32). `retirementChanceFor` (`development.ts:599`) is the one rule for the world
   (`agePassAndIntake`, `worldSim.ts:2138`) and the user's squad (`squadRollover`, `signsForFinalSeason`,
   `careerFlow.ts:3628` outlook), so every path read the long table: AI starters, reserves, free agents, and the
   user's players. A founded world (era 0) and the eras 1–5 read `CAREER_AGE` (24–29) and had nobody over 29
   in the probe, so the only path was the table of the last era. No path skips the roll: the anchor protection
   (`worldSim.ts:2125`, a real player with a dataset card in the new season does not retire) only covers the
   dataset seasons, where ages are inside the window. The 2027 takeover is the main case (below: 48 active
   players over 29 by the 9th season, among them stars at 91–93 such as Joyo at 91 and yanxnz at 93).
2. **Coaches.** They did retire: age window 28–35, certain at 35, from the first rollover (R230), and the
   probe shows no coach over 35 in 10 seasons in either start. What did not fit was the ex-pro's entry age
   (26–31 at first sight, `exProAge`): a player who now stops at 29 at the latest cannot become a coach at 31.

## What changed

| File | Change |
|---|---|
| `src/config/balance.ts` | `CAREER_ERA.longCareers`: window 26–29 (`retireMaxAge` 32 → 29, `retirementByAge` 26: 8 %, 27: 20 %, 28: 45 %, 29: 100 %). `CAREER_WORLD_LIFE.coaches.exProAge` [26, 31] → [27, 30]. Comments marked `rc4 F6`. |
| `src/data/career/historicalHonors.ts` | `HISTORICAL_INTERNATIONALS`: the 17 titles (12 Majors and the 5 Worlds 2022–2026) with `seasonIndex`, org ref, name, trio when verified. The S7 Worlds org reads "Team Vitality" (one name per org, Miguel's attribution table). |
| `src/engine/career/honors.ts` | `honorsTableOf` adds the international titles whose season is earlier than the career's first season (`startSeasonOf`). |
| `src/components/career/CareerHonorsTable.tsx` | The hint line reads the new key when the career starts after Season X. |
| `src/content/copy.career.en.ts` / `copy.career.pt.ts` | Group `rc4Ages` (`honorsHintSince`). |
| `src/engine/career/era.e3.test.ts` | The long-window test now pins 26–29 (it pinned 32). |
| `src/engine/career/ages.rc4.test.ts`, `honors.rc4.test.ts` | New tests (below). |
| `src/store/careerAges.probe.test.ts` | New probe (`AGES=1`). |

Not touched: `development.ts` (F4's rating-continuity fix has a clear way in), `worldSim.ts`, `worldLife.ts`, `careerFlow.ts`.
The decline curves already start in the mid-twenties (R180: a real player's decline never starts before 24–27;
the generic curve from 22), so the retirement table was the only lever.

## Probe, before and after (NA, Normal, autopilot bot, seed 9100, 10 seasons)

Before = the commit's parent. Season end, before the rollover; "over 29" = active players (org starters, reserves,
free agents, the user's squad) older than 29; 88+/90+ = all regions together (NA / EU / SAM / MENA in the full table
in the probe output).

**2027 takeover (S6 start = RLCS 2027).**

| Season end | S7 | S8 | S9 | S10 | S11 | S12 | S13 | S14 | S15 |
|---|---|---|---|---|---|---|---|---|---|
| Oldest rostered, before | 28 | 29 | 30 | 29 | 30 | 31 | 31 | 32 | 31 |
| Oldest rostered, after | 28 | 29 | 28 | 29 | 29 | 29 | 29 | 29 | 29 |
| Over 29, before | 1 | 0 | 3 | 7 | 17 | 24 | 37 | 48 | 40 |
| Over 29, after | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| Mean age, before | 20.1 | 20.6 | 21.3 | 21.7 | 21.9 | 22.2 | 22.4 | 22.7 | 23.0 |
| Mean age, after | 20.1 | 20.6 | 21.2 | 21.7 | 21.7 | 21.9 | 22.1 | 22.3 | 22.4 |
| 88+ (all regions), before | 66 | 75 | 90 | 101 | 109 | 118 | 113 | 115 | 113 |
| 88+, after | 66 | 75 | 90 | 101 | 106 | 111 | 107 | 108 | 107 |
| 90+, before | 52 | 56 | 67 | 78 | 79 | 82 | 80 | 81 | 77 |
| 90+, after | 52 | 56 | 67 | 77 | 78 | 79 | 78 | 77 | 74 |
| Top-4 orgs' rating (mean of 7 regions x 4), before | 90.6 | 91.7 | 92.4 | 92.8 | 93.6 | 93.3 | 93.7 | 93.7 | 94.0 |
| Top-4 orgs' rating, after | 90.6 | 91.7 | 92.4 | 92.8 | 93.4 | 93.3 | 93.3 | 93.1 | 93.5 |
| Coach max age (before / after) | 32 / 32 | 33 / 33 | 34 / 34 | 34 / 33 | 34 / 34 | 33 / 32 | 34 / 32 | 34 / 33 | 33 / 33 |
| Coaches replaced (before / after) | 0 / 0 | 5 / 4 | 5 / 7 | 6 / 8 | 12 / 14 | 12 / 12 | 15 / 15 | 19 / 13 | 17 / 17 |

**Founded club (era 0; S0 = Season X).** Before and after both have 0 players over 29 in every season (oldest 26–29); the
founded world is unchanged by the fix (the small differences in the other columns come from the ex-pro coach
age, which moves a few seeded coach exits and so the later draws). 88+ at S9: 55 → 58, 90+: 35 → 37, top-4 rating 92.1 → 92.1.

World renewal: 88+ players per region still grow from the start of 2027 (NA 16 → 24–26, EU 20 → 24–31, SAM 12 → 15–19)
and 90+ stay at 74–79 across the regions from S11 to S15; the loss against before is 3 to 7 players at 88+ and 1 to 4 at
90+ in the late seasons (they were 30–32-year-olds), and 0.0–0.6 points at the top-4 orgs' rating (mean of 28 orgs).

(Tables: `AGES=1 AGES_SEASONS=10 AGES_START=takeover,founded` on `src/store/careerAges.probe.test.ts`.)

## Chasing history

The 17 titles added (dataset season index, 1 = 2021-22 ... 5 = 2026). Orgs mode credits the org in all of them.
Players mode credits the trio where marked "yes":

| Season | Event | Org (attribution) | Players |
|---|---|---|---|
| 2021-22 | Fall Major, Stockholm | Team BDS | yes: M0nkey M00n, Extra, MaRc_By_8 (`majors-raw.json` roster = the dataset lineup `team-bds-2122-marcby8`) |
| 2021-22 | Winter Major, Los Angeles | G2 Esports | yes: JKnaps, Chicago, Atomic (`g2-esports-2122`) |
| 2021-22 | Spring Major, London | Moist Esports | yes: Joyo, rise., Vatira |
| 2021-22 | Worlds, Fort Worth | Team BDS | yes: M0nkey M00n, Extra, Seikoo (the Worlds field lineup `team-bds-2122`, Liquipedia-audited) |
| 2022-23 | Fall Major, Rotterdam | Gen.G | yes: ApparentlyJack, Noly, Chronic |
| 2022-23 | Winter Major, San Diego | Karmine Corp | yes: Vatira, Itachi, ExoTiiK |
| 2022-23 | Spring Major, Boston | Team Vitality | yes: zen, Alpha54, Radosin |
| 2022-23 | Worlds, Duesseldorf | Team Vitality | yes: zen, Alpha54, Radosin (the Worlds field lineup) |
| 2024 | Major 1, Copenhagen | Gentle Mates | yes: Seikoo, Itachi, juicy |
| 2024 | Major 2, London | G2 Esports (G2 Stride) | yes: BeastMode, Atomic, Daniel (sub ostyn not credited) |
| 2024 | Worlds, Fort Worth | Team BDS | yes: M0nkey M00n, ExoTiiK, dralii |
| 2025 | Major 1, Birmingham | Karmine Corp | yes: Vatira, Atow., dralii |
| 2025 | Major 2, Raleigh | Team Falcons | yes: trk511, Rw9, Kiileerrz |
| 2025 | Worlds, Lyon-Decines | NRG | yes: BeastMode, Atomic, Daniel |
| 2026 | Major 1, Boston | Gentle Mates | **org only** |
| 2026 | Major 2, Paris | Karmine Corp | **org only** |
| 2026 | Worlds, Fort Worth | Team Falcons | **org only** |

Org-only cases and why: the repo's `majors-raw.json` stops at Raleigh 2025 (no rosters for Boston and Paris
2026), and the Liquipedia audit marks the 2026 Worlds field provisional ("revisit 2026 after the event"), so no
source in the repo tells the winning trio of the three 2026 events. The dataset's 2026 lineups of those orgs
(Gentle Mates nass/archie/Oski, Karmine juicy/Atow./Vatira, Falcons dralii/Kiileerrz/Rw9) exist but are not
verified as the winners, so they are not credited. Where players are credited, the test requires the trio to be a
lineup the dataset records for that org and season (`honors.rc4.test.ts`). Org refs all exist in `orgs.json`
(all 15 champions: no missing org). Name unification: G2 Stride and G2 Esports are one row (`g2-esports`),
Gentle Mates Alpine reads "Gentle Mates", Gen.G Mobil1 Racing reads "Gen.G", Renault Vitality reads "Team Vitality".

Counts of a 2027 start, orgs mode (test): BDS 3, Vitality 3, Karmine 3, NRG 2, Falcons 2, G2 2, Gentle Mates 2,
and Gen.G, Moist, Cloud9, Dignitas, FlipSid3, Gale Force, iBUYPOWER, Northern Gaming at 1 (15 orgs, 12 Majors, 13 Worlds).
A Season X start: the eight early Worlds, no Majors, as before.

## Decisions (R427–R436)

RESULTS_PLACEHOLDER
