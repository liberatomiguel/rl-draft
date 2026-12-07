/** Frozen at the start of RLCS X. S9 Worlds was cancelled; Majors start in X.
 * Sources and historical scope: docs/CAREER-HONORS-SOURCES.md. Players who
 * actually played the championship are counted, including S3 stand-in Turbo. */
export const HISTORICAL_WORLDS = [
  { season: 1, org: "ibuypower", name: "iBUYPOWER Cosmic", players: [["kronovi", "Kronovi"], ["lachinio", "Lachinio"], ["0verzer0", "0ver Zer0"]] },
  { season: 2, org: "flipsid3-tactics", name: "FlipSid3 Tactics", players: [["kuxir97", "kuxir97"], ["markydooda", "Markydooda"], ["greazy", "gReazymeister"]] },
  { season: 3, org: "northern-gaming", name: "Northern Gaming", players: [["remkoe", "Remkoe"], ["deevo", "Deevo"], ["turbopolsa", "Turbopolsa"]] },
  { season: 4, org: "gale-force-esports", name: "Gale Force eSports", players: [["kaydop", "Kaydop"], ["violentpanda", "ViolentPanda"], ["turbopolsa", "Turbopolsa"]] },
  { season: 5, org: "dignitas", name: "Dignitas", players: [["kaydop", "Kaydop"], ["violentpanda", "ViolentPanda"], ["turbopolsa", "Turbopolsa"]] },
  { season: 6, org: "cloud9", name: "Cloud9", players: [["squishymuffinz", "SquishyMuffinz"], ["gimmick", "Gimmick"], ["torment", "Torment"]] },
  { season: 7, org: "team-vitality", name: "Team Vitality", players: [["kaydop", "Kaydop"], ["fairypeak", "Fairy Peak!"], ["scrubkilla", "Scrub Killa"]] },
  { season: 8, org: "nrg-esports", name: "NRG", players: [["garrettg", "GarrettG"], ["jstn", "jstn."], ["turbopolsa", "Turbopolsa"]] },
] as const;

/**
 * rc4 F6: the international titles Miguel listed on 07/12/2026 (docs/club-era/rc4/titulos-rlcs-por-org-ate-2026.md):
 * the 12 international Majors and the Worlds of 2021-22 to 2026. `seasonIndex` is the dataset season (0 = Season X,
 * 1 = 2021-22 ... 5 = 2026); a career shows an event only when its first season is later, so a 2027 start sees all 17
 * (plus the 8 Worlds above) and a Season X start sees none of them. An org carries the one name Miguel's attribution
 * table gives it (G2 Stride is G2 Esports, Gentle Mates Alpine is Gentle Mates, Gen.G Mobil1 Racing is Gen.G).
 *
 * `players` is set only where the dataset records that exact trio for that org and season AND it is the trio that won:
 * a Major's trio is the roster in data-sources/majors-raw.json (and a recorded lineup of the org), a Worlds' trio is
 * the dataset's Worlds field lineup (Liquipedia-audited, data-sources/liquipedia-worlds-audit.md). Absent = org only,
 * never invented: the three 2026 events (no roster source after the audit's 2026 caveat).
 */
export const HISTORICAL_INTERNATIONALS = [
  { seasonIndex: 1, tier: "major", event: "Fall Major · Stockholm", org: "team-bds", name: "Team BDS", players: [["m0nkeym00n", "M0nkey M00n"], ["extra", "Extra"], ["marcby8", "MaRc_By_8"]] },
  { seasonIndex: 1, tier: "major", event: "Winter Major · Los Angeles", org: "g2-esports", name: "G2 Esports", players: [["jknaps", "JKnaps"], ["chicago", "Chicago"], ["atomic", "Atomic"]] },
  { seasonIndex: 1, tier: "major", event: "Spring Major · London", org: "moist-esports", name: "Moist Esports", players: [["joyo", "Joyo"], ["rise", "rise."], ["vatira", "Vatira"]] },
  { seasonIndex: 1, tier: "worlds", event: "Worlds · Fort Worth", org: "team-bds", name: "Team BDS", players: [["m0nkeym00n", "M0nkey M00n"], ["extra", "Extra"], ["seikoo", "Seikoo"]] },
  { seasonIndex: 2, tier: "major", event: "Fall Major · Rotterdam", org: "gen-g-mobil1-racing", name: "Gen.G", players: [["apparentlyjack", "ApparentlyJack"], ["noly", "Noly"], ["chronic", "Chronic"]] },
  { seasonIndex: 2, tier: "major", event: "Winter Major · San Diego", org: "karmine-corp", name: "Karmine Corp", players: [["vatira", "Vatira"], ["itachi", "Itachi"], ["exotiik", "ExoTiiK"]] },
  { seasonIndex: 2, tier: "major", event: "Spring Major · Boston", org: "team-vitality", name: "Team Vitality", players: [["zen", "zen"], ["alpha54", "Alpha54"], ["radosin", "Radosin"]] },
  { seasonIndex: 2, tier: "worlds", event: "Worlds · Düsseldorf", org: "team-vitality", name: "Team Vitality", players: [["zen", "zen"], ["alpha54", "Alpha54"], ["radosin", "Radosin"]] },
  { seasonIndex: 3, tier: "major", event: "Major 1 · Copenhagen", org: "gentle-mates-alpine", name: "Gentle Mates", players: [["seikoo", "Seikoo"], ["itachi", "Itachi"], ["juicy", "juicy"]] },
  { seasonIndex: 3, tier: "major", event: "Major 2 · London", org: "g2-esports", name: "G2 Esports", players: [["beastmode", "BeastMode"], ["atomic", "Atomic"], ["daniel", "Daniel"]] },
  { seasonIndex: 3, tier: "worlds", event: "Worlds · Fort Worth", org: "team-bds", name: "Team BDS", players: [["m0nkeym00n", "M0nkey M00n"], ["exotiik", "ExoTiiK"], ["dralii", "dralii"]] },
  { seasonIndex: 4, tier: "major", event: "Major 1 · Birmingham", org: "karmine-corp", name: "Karmine Corp", players: [["vatira", "Vatira"], ["atow", "Atow."], ["dralii", "dralii"]] },
  { seasonIndex: 4, tier: "major", event: "Major 2 · Raleigh", org: "team-falcons", name: "Team Falcons", players: [["trk511", "trk511"], ["rw9", "Rw9"], ["kiileerrz", "Kiileerrz"]] },
  { seasonIndex: 4, tier: "worlds", event: "Worlds · Lyon-Décines", org: "nrg-esports", name: "NRG", players: [["beastmode", "BeastMode"], ["atomic", "Atomic"], ["daniel", "Daniel"]] },
  { seasonIndex: 5, tier: "major", event: "Major 1 · Boston", org: "gentle-mates-alpine", name: "Gentle Mates" },
  { seasonIndex: 5, tier: "major", event: "Major 2 · Paris", org: "karmine-corp", name: "Karmine Corp" },
  { seasonIndex: 5, tier: "worlds", event: "Worlds · Fort Worth", org: "team-falcons", name: "Team Falcons" },
] as const satisfies readonly {
  seasonIndex: number;
  tier: "major" | "worlds";
  event: string;
  org: string;
  name: string;
  players?: readonly (readonly [string, string])[];
}[];
