# Rocket Draft: design direction

Read this before changing any screen. Deviations go in
`docs/DESIGN-DECISIONS.md`.

## The idea

A night-blue floor in the RLCS colours (deep blue, blue, orange, paper white),
and one thing per screen that carries the personality: the club's own colour and
mark in the career, the draft cards and the mode's picture everywhere else. The
rest of the screen stays out of its way. EA FC and
Football Manager set the bar for structure; RLCS broadcast for the titles.

Every screen answers one question. Lead with the answer, cut what the player
would not miss, and keep the way to the detail one tap away.

The draft run, results, league, duel, challenges, collection, album, profile and
quiz keep their v2.3.15 layout, tags and caps (DESIGN-DECISIONS #422). The rules
below on words, badges and separators are for the career, the Home and new screens.

## Colour

Tokens live at `:root` in `src/app/globals.css`.

| Token | Use |
|---|---|
| `--bg` | the floor |
| `--surface` (`.panel`) | a board on the floor |
| `--surface-strong`, `bg-white/[0.04]` | something raised on a board |
| `--surface-picked` (`bg-picked`, `.picked`) | what the player has selected, or the player's own row |
| `--ink`, `--sub`, `--faint` | text: primary, secondary, tertiary |
| `--orange` | the one filled action of a view (`Button variant="primary"`) |
| `--good`, `--bad`, amber | a value that is good, bad, or needs attention |
| `--club`, `--club-ink` | the career: the club's colour and the ink that reads on it |

- The surfaces are blue, not grey. Progress and the picked option are blue too;
  orange is kept for the action and for Classic Draft.
- Colour is meaning, and it is flat: no gradient, glow or metal frame on a board, a
  bar, a band or a notice. The metal card frames belong to the draft, the
  collection and the player's own card on his home (PC65); any other card in the
  career is flat and its colour is the club's.
- Links are ink with a chevron or an underline.
- `ClubField` (career) is the one large area of colour, once per screen, on the
  thing the screen is about. Its buttons are `.club-button`, so a screen with a
  field has no orange button beside it.
- An event's day: HQ's lead stops being the club's field and becomes the stage
  (`EventStage`): blue, the club against its opponent or against the crests of the
  field, and an orange button.
- A logo on a club's colour is a flat shape, unless it is drawn in two tones or
  more (`mark: "drawn"`, listed in `src/generated/org-ink.json` by
  `scripts/build-org-colors.mjs`): then it keeps its colours.
- Card frames (`card-common/rare/epic/legendary`) keep their own colours.

## Type

- Industry (`display`): titles in caps, the site's bar, buttons, and figures. Barlow:
  everything else.
- Caps only for titles: `.page-title`, `.section-title`, `.card-title`, a name on a
  card, an event's title, a button. In the career, tabs, labels, tags and table heads
  are in sentence case.
- Text sizes: 13 px at least for anything that is read, 15 px for body, one large
  figure per board. An overall is 24 px at most in the career.
- `.kicker` is the small label of a value ("Chemistry", "Prize"). It never sits
  above a title.

## Layout

- One container: `mx-auto max-w-6xl px-3 sm:px-4`, `py-4 sm:py-6`. No narrower
  column inside it, no `max-w` on text.
- 16 px between boards, 24–40 px between groups. A board pads 16 px (phone) or
  20 px.
- A board and the objects on it have a 1px hairline (`border-line`), never thicker.
  Never a box inside a box inside a box.
- Boards on one screen differ in shape: one lead, a wide board, a list, a small
  figure. Never a stack of equal cards.
- The main content and the main action sit above the fold at 1440 × 900.
- On a phone a screen people use is 1 to 2 screens tall. Longer: a strip of views (`PhoneTabs`),
  the page's job first, never two strips. Reading pages fold to headings (`PhoneSection`).
  A list opens with its first rows and "Show more"; nothing is said twice (title, tab, top bar).
- Reserve the space of anything that appears (loading, hover, selection). The
  weight of a label never changes when it is picked.

## Parts (use these, do not make another)

| Part | For |
|---|---|
| `PageTitle` / `CareerPageTitle` | the page's title; on its paper slab; on the site, siblings are the navigation ("PROFILE ACHIEVEMENTS") |
| `CareerTopBar` / `CareerTabBar` | the career's rail on the left, in groups, with the club, the date, the balance and the clock; on a phone four pages and "More" at the bottom |
| `MoreSheet` | what a phone's bar opens under "More", in the site and both careers: tiles three to a row, the way out in the foot; five items at most in a bar |
| `ClockHero` | HQ's main card: the calendar, and every decision answered inside it |
| `SquadPlayerCard` | a player of the club: his name on a band in its colour |
| `PlayerCardTile`, `PlayerSlab`, `DealRow` | the market and offers: the overall on a slab in his club's colour, over its logo |
| `HomeModes` / `HomeTiles` | the Home: two lead modes of the same weight, then one tile with a picture per mode |
| `SectionTitle` | a section inside a long page |
| `BoardHead` | a board's title; with `href` the whole head opens its screen |
| `Tabs` + `useUrlState` | views and filters, kept in the URL |
| `PhoneTabs` + `usePhoneView` | the views of a long page, on a phone only |
| `Hint` | a secondary explanation: "?" beside what it explains |
| `.row-link` + `ChevronRightIcon` | a row that opens something: the whole row, chevron always visible |
| `ProgressBar` | a proportion |
| `Badge` | an exception to notice. Never the default state, never plain facts |
| `Button` | `primary` once per view; `secondary`; `ghost`; `danger` |
| `ViewerControls` / `ViewerChoice` | the match viewer's controls (`main` rows always show on a phone), and the same choices before a match |
| `Modal` | one at a time, never from another modal |

## Words

- Cut any text the player can act without. A helpful secondary explanation goes in
  a `Hint`. A field has one label.
- Plain and literal. No slogans, no "X, not Y", no instructions for obvious
  controls. A button names its action: "Sign player", "Open event".
- Each fact once per screen. The career's rail already shows the date and the
  balance.
- Never join facts with "·" or "|". Give each its own cell, or space them with
  `gap`.
- One term per thing, everywhere: HQ, squad, reserve, coach, balance, reputation,
  season goal, board confidence, chemistry, overall.

## Never

An eyebrow over a title. A coloured left border. A row of stat
tiles. A badge on every row. A gradient or a glow on UI. Two filled buttons. An
icon as decoration. A sublabel under every option. A count or a timestamp nobody
acts on.

But clean is not bare: a screen keeps its strong visual (player cards, crests, a
grid of players, a bar, a chart, a bracket). Take away words and boxes first,
pictures last.
