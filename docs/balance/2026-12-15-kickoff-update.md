# RLCS 2027: post-Kick-Off review, 15 December 2026

Miguel authorized all proposed changes and publication to main. The event ran
9–13 December 2026 in London. These remain Rocket Draft's curated overalls;
BLAST's match rating is evidence, not a conversion formula. Prior performance,
opponents and role remain relevant after one LAN.

## Base ratings

| Team | Player | Before | After |
| --- | --- | ---: | ---: |
| Twisted Minds | Ghaazi | 84 | 90 |
| Twisted Minds | Nwpo | 92 | 94 |
| Twisted Minds | trk511 | 91 | 92 |
| Gentle Mates | Vatira | 94 | 96 |
| Vitality | Oski | 90 | 92 |
| Ninjas in Pyjamas | prozy | 82 | 86 |
| Heretics | AtomiK | 85 | 88 |
| Heretics | ajg | 83 | 86 |
| M80 | Motta | 86 | 88 |
| Gen.G | Tawk | 89 | 90 |
| Gen.G | Chronic | 87 | 88 |
| Shopify Rebellion | Daniel | 93 | 92 |
| Shopify Rebellion | Atomic | 93 | 92 |

Twisted's runner-up run and Ghaazi's 44-game sample correct the largest
pre-season underestimate. Vatira led the event rating (7.72), Nwpo was fourth
(7.42), Motta seventh (7.31), Oski eighth (7.25), and Ghaazi tenth (7.24),
with a ten-game minimum. prozy's early series and Heretics' wins over SSG,
M80 and NRG support the other larger increases. The Gen.G and Shopify changes
are deliberately one point; Firstkiller stays at 94 after finishing fifth
in the event rating. Remaining base cards, earlier seasons and coaches keep
their values. No org buff was inferred from one tournament.

Primary evidence:

- [BLAST event results and statistics](https://rocketleague.blast.tv/tournaments/rlcs-club-championship-kick-off-2027/series?view=stats).
- [Oski's series](https://rocketleague.blast.tv/player/60b763b9/oski/tournaments), [prozy's series](https://rocketleague.blast.tv/player/18203fc4/prozy/tournaments).
- Heretics against [SSG](https://rocketleague.blast.tv/tournaments/rlcs-club-championship-kick-off-2027/series/6d416096/spacestation-team-heretics), [M80](https://rocketleague.blast.tv/tournaments/rlcs-club-championship-kick-off-2027/series/6ecbc5ff/team-heretics-m80) and [NRG](https://rocketleague.blast.tv/tournaments/rlcs-club-championship-kick-off-2027/series/5ffb385e/nrg-team-heretics).
- [Official competing clubs](https://www.rocketleague.com/news/2026-rlcs-club-kick-off-primer-on-site-guide?lang=en) confirms Team Vision and PCS Stride. `not-2027` and `pcs-stride-2027` keep their existing ids. Vision's 2025 archive is untouched by the season-scoped override.
- Team Vision's current [BLAST team page](https://rocketleague.blast.tv/team/48655fe3/vision) supplies its new cream/orange crest at `public/orgs/not.png`. It differs from the archived 2025 logo, which stays at `public/orgs/team-vision.png`.

Public discussion was corroboration, not a statistical consensus: the
[post-event thread](https://www.reddit.com/r/RocketLeagueEsports/comments/1yk6jf8/rlcs_club_championship_kickoff_lan_day_5_postday/)
and [lower semifinal thread](https://www.reddit.com/r/RocketLeagueEsports/comments/1yk27eb/rlcs_club_championship_kickoff_lan_lower_bracket/)
highlighted Gentle Mates, Twisted and Ghaazi, with positive surprises from
Heretics/NiP and disappointment around SSG/Shopify.

## Vatira: Kick-Off 2027 MVP

- ID: `sp-vatira-kickoff-2027-mvp`; base: `vatira-gentle-mates-alpine-2027`.
- Epic, 98 OVR, +4 offense and consistency. His scoring and unbeaten team run
  distinguish it from the defense/clutch Paris MVP edition. It stays below
  his 99 OVR Legendary edition and two points above his updated base card.
- `tournament_mvp` names the actual award without calling the Kick-Off a Major.
  The label is supplied in EN, PT and FR and the type joins the existing career
  potential list. No new rarity, draw rule, event window or save migration.
- [MVP and unbeaten campaign](https://sarpbc.org/news/gentle-mates-win-the-club-kick-off-in-london-4-1-over-twisted-minds).

### Photo provenance and framing

The [esports.gg event report](https://esports.gg/news/rocket-league/rlcs-2027-kick-off-results/)
identifies the photograph under “Upper final” as Vatira during the RLCS 2027
Kick-Off and credits **Rocket League Esports**. [Direct photograph](https://media.esports.gg/uploads/2026/12/rocket-league-2027-kickoff-gentle-mates-07.webp).

The photograph shows Vatira in the pink Gentle Mates jersey, celebrating with
raised arms. His actual face, pose, kit and event background are preserved;
no generated facial content or compositing. In v2.2.13, the 900×600 source is
cropped before encoding: left 243, top 9, width 374, height 536. This portrait
crop is about 12% closer than the card's original full-height crop, keeping
his face centered in the upper third. The full-colour 374×536 PNG (about 417
KiB) preserves more native face pixels than the initial 512×341 landscape
source. Its explicit 512 KiB source budget prevents future palette
quantization, which visibly bands the face and jersey. Production retains the 256/512 variant
paths (without enlargement) and encodes this photo at WebP quality 92. The
existing card renderer and all other photos keep their framing and settings.

## Release checks

The old career fingerprint is reproduced exactly with the pre-review dataset
(`6a457025`); the approved ratings produce `5344433d`. The reference is updated,
while the assertions for the old calendar and save shape remain. Atomic's sale
test now reads his base dynamically and still requires his developed 84 OVR to
survive the transfer. The Daily refresh reuses every still-valid win-and-bonus
path and searches only replacements. Every past seed is retained. The existing
29 January 2027 seed failed the win-and-bonus audit even after 2,000 sampled
policies and a two-million-node fixed-seed search; only that future date is
reseeded. All other calendar seeds stay unchanged.
The endless-flag-off career digests were also reproduced with the pre-review
dataset before updating the later-season references; their first seasons stay
unchanged. The landing's lightweight takeover list is refreshed from the engine
so its order and stature agree with the new rosters without loading the dataset
on the shared path. Vision's logo audit now records the verified import.

Rebuild the source data and image manifest, validate the dataset, run the full
test suite, typecheck, lint and production export, inspect the actual card at
phone and desktop widths, and compare every existing generated id with the
pre-change snapshot before committing. The release is v2.2.11 / balance 72.
