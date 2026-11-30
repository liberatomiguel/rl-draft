# French (fr): the plan, for approval

> 30/11/2026. Plan only: no code changed, nothing committed. Miguel decides
> go / no-go and the open points in §7. Nothing is translated until then.

## 1. The case, and one caveat

- France is the #1 country in Google clicks (510 of 2,522, 22–28/11), but the
  French search in English: a translation buys retention, not SEO.
- New career players 14–22/11: a French browser reached the first event 56 %
  (English 74 %) and came back another day 30 % (English 47 %, Portuguese 55 %).
  Players asked for French.
- **Caveat** (sibling investigation, careers created 29–30/11 on 2.1.1, first
  event in the same session): French browsers did *not* do worse. Gentle Mates
  takeovers finished 37 % in French against 28 % in English, other takeovers
  62 % against 55 %. The first-event gap may be gone on 2.1; the
  "came back another day" gap is the stronger argument. Tiers 0 to 2 are worth
  doing either way (they are what a French player meets in session one). Before
  tier 3, re-pull the day-return split on 2.1 cohorts.

## 2. Size (measured)

Words inside string and template literals, comments and code excluded
(TypeScript AST count, not `wc`). The brief's 44k counted code too.

| Tier | What | Words |
|---|---|---|
| T0 | Infrastructure, no translation | 0 |
| T1 | Draft game: everything in `copy.en.ts` except the four below | ~5.0k |
| T2 | Career, first session to the first event: wizard, takeover, launch, tour, hub (HQ), squad, market, training, board (mandate), orgmode, event, seriesDesk, boxScore, standings, goals, calendar, club, player, ladder, race, moments, common, nav, owner letters | ~9.1k |
| T3 | Career, the rest: mail, finances + money notices, news + `beats.ts`, fan feed, locker, media, sponsors, inserts, sunday, ceremonies, share, cloud, toolbox; plus challenges and COSMETICS | ~15.3k |
| T4 | Leave in English for now: CHANGELOG_PAGE 1.7k, PRIVACY 0.5k, HOME_SEO 0.5k (home only, after mount), the Pro career 2.3k (flag off everywhere) | ~5.0k |

T1 + T2 = ~14k words, T3 = ~15k. Mail is the one fuzzy split: its welcome
and board mails belong in T2.

## 3. Infrastructure (T0)

### 3.1 Two language types, not one

The site has two different "languages":

- **`UiLocale = "en" | "pt" | "fr"`** (already exists in `src/lib/locale.ts`):
  the player's chosen language for the UI.
- **`PageLocale = "en" | "pt"`** (new): the language of a URL, a content page,
  metadata, sitemap, hreflang and share links. No `/fr` pages exist (out of
  scope), so this stays two-valued. `pageLocaleOf(ui)` maps `fr → en`.
  Amended (DESIGN-DECISIONS #318): one French URL, the career landing
  `/fr/mode-carriere-rocket-league` (`FR_ROUTES`), so `PageLocale` gains `fr`
  and `localePath(slug, "fr")` returns it for that page only.

The 21 hand-written `"en" | "pt"` unions go to one of the two:

- UiLocale: `settingsStore`, `locale.ts` (`HTML_LANG.fr = "fr"`), `copy.ts`,
  `careerCopy.ts`, `analytics.ts`, `newsText.ts`, `NewsFeed`, `FanFeedView`
  (compact counts in `fr-FR`), `FinancesScreen` + `SponsorOfferCard` (sponsor
  flavour), `RunShareSheet` (date in `fr-FR`), settings page, `AppShell`.
- PageLocale: `pageRoutes.localePath`, `contentMeta`, `ContentPage`,
  `LocaleContent`, `SyncLocale`, `careerShareSrc`, the share links in
  `CareerShareButton` / `InviteSheet` / `RunShareSheet` (a French player
  shares the English landing).
- Dev benches (`devPreview`, `careerPreviewDev`, `SharePreviewDev`) gain `fr`,
  so the run and career share images can be checked in French.

### 3.2 A French dictionary that falls back to English key by key

- `src/content/i18n/fallback.ts`: a `DeepPartial<T>` type (objects partial
  all the way down; strings, functions and arrays are whole leaves) and
  `withFallback(EN, FR)`, which merges FR over EN once, at load.
- `copy.fr.ts: DeepPartial<Copy>`, `copy.career.fr.ts: DeepPartial<CareerCopy>`
  (+ feed / locker / media / challenges FR files). TypeScript's excess-property
  check already refuses a key EN does not have; a test covers spreads and
  `Record<string, …>` groups.
- If an EN function changes signature, the FR one stops compiling: delete it
  (it falls back) or fix it. Same cost as PT today, but optional.
- `beats.ts` and `sponsors.ts` keep EN and PT inline. French goes in
  `beats.fr.ts` / `sponsors.fr.ts`, keyed by id, loaded with the career FR
  chunk; `newsText` and the sponsor flavour read `fr ?? en`.
- PT stays required, exactly as today.

### 3.3 French loads only for French players

Today EN and PT are static imports. In the 30/11 build the shared chunk that
holds the core copy is 70.6 KB gzip and the career chunk with both career
dictionaries 141 KB gzip. A static FR import would add roughly another PT:
about 30–35 KB gzip to **every page for every player**, and 60–70 KB to the
career chunk. So:

- `copy.fr` and `copy.career.fr` are `import()`ed on demand: at module start
  when the saved language is `fr`, and when the player picks French.
- `useCopy` / `useCareerCopy` subscribe to a small "dictionaries loaded"
  counter and return `DICT[lang] ?? EN`. `getCopy` / `getCareerCopy` switch
  when the chunk lands.
- No hydration risk: there is no French static HTML. The first render is the
  URL's language (EN), as it already is for a PT player on a non-/pt page; the
  French arrives one chunk fetch after mount instead of at mount.
- Later, separately: the same loader could make PT lazy for everyone else
  (−35 KB gzip per page for non-PT players). Not part of this plan; /pt pages
  need PT synchronously for hydration, so it is its own change.

### 3.4 Saved language, detection, persist contract

- `settings.lang` gains the value `"fr"`. Key and version are unchanged
  (additive value, no migrate), plus a DESIGN-DECISIONS entry. The contract
  test gets "a saved `fr` survives hydration".
- `initialLang()`: the first browser language starting with `fr` (fr-FR,
  fr-CA, fr-BE, fr-CH) gives `fr`, as `pt` does today. Only the initial value:
  a saved choice still wins.
- **Existing French players with a saved `en`**: the store writes the whole
  state on any change, so anyone who touched a setting has `en` saved and
  detection will not reach them. Proposal: a one-time line for a French
  browser on `en` ("Rocket Draft est disponible en français · Passer en
  français"), remembered in a new additive settings field.
- Analytics: `currentLocale()` collapses everything that is not `pt` to `en`
  today. It must send `fr`, or the result cannot be measured.

### 3.5 The toggle

- Desktop header: the segmented control gets a third segment, `EN · FR · PT`
  (check the md breakpoint, where the nav is tightest).
- Phone header: today one 44 px button flips between two. With three, either
  it opens a three-row menu (portal, per the fixed-position pitfall) or it
  cycles. See decision 3.
- Settings: "English / Français / Português".
- Behind a flag, `FEATURES.frenchLocale` (on in dev and staging first): off
  hides the option and the detection; a saved `fr` still works.

### 3.6 The rollback guard ships first

Old code does `DICT[lang]` with no fallback in `useCopy` and `useCareerCopy`.
A player with `fr` saved who meets a build without French gets `undefined` and
a broken page. So the guard (`?? EN` in both hooks, unknown values read as
`en`) goes to production in a release **before** French, so a later rollback
can never land on a build that crashes for French players. It is a few lines.

## 4. Translation (T1 to T3)

**Order:** T1 (draft), T2 (career first session), gate, then T3 in screen
groups. Translate whole screen groups, never scattered keys, so a screen is
never half French.

**Who:** a Claude session per tier on its own worktree with the glossary, then
a second, read-only pass by a different session that reads only the French
and flags literal or unnatural phrasing. Then a French player on staging (see
decision 7): nobody on the team reads French natively, and French players spot
machine French at once.

**Style:** broadcast desk, the PT tone. No em dash (DESIGN.md). Accented
capitals stay accented (the uppercase titles render É correctly; Barlow
Condensed's latin subset covers French, including œ).

**Typography:** translators type normal spaces; `withFallback` applies a
French pass to the French leaves only: a no-break space before `:` and a
narrow no-break space before `; ! ?` and inside « ». Times, ratios and URLs
are untouched (the rule needs a space before the sign).

**Grammar helpers** in the FR files (the PT file already has its own): `de` →
`d'` before a vowel-initial name (d'Oxygen), `que` → `qu'`, `joinFr` with
"et", ordinals 1er / 1re / 2e, French plural (0 and 1 are singular). No article
before an org name ("Vitality gagne", not "les Vitality gagnent").

**Glossary (draft, decision 5):**

| EN | FR | Note |
|---|---|---|
| Worlds, Major, Split, RLCS, Swiss | unchanged | as the brief says |
| scrim, roster, coach, draft, run, pick, sponsor, playoffs, BO5/BO7, kickoff, OVR | unchanged | |
| org | structure | the French esports word |
| takeover | reprise (reprendre une structure) | |
| market / transfer window | mercato | football and esports idiom |
| free agent | agent libre | |
| squad | effectif | |
| HQ | QG | |
| board / mandate | la direction / le mandat | |
| matchday | jour de match | |
| overtime | prolongation | |
| upset | exploit | |
| chemistry | collectif | EA FC's French term; "alchimie" is the other option |
| locker room / morale | vestiaire / moral | |
| fan feed | le fil des fans | |
| Swiss stage | phase suisse | |
| goals, assists, saves, shots, demos | buts, passes décisives, arrêts, tirs, démos | |

**Numbers and money** stay in the English format, as in PT today
(`lib/format.ts` uses one en-US formatter for the session). Only the compact
counts and the share date use `fr-FR`.

**Layout:** French runs about as long as Portuguese, so screens that hold PT
mostly hold FR. Still check at phone width: the first-session screens, the
uppercase titles and buttons, and the run and career share images (text on a
fixed canvas).

## 5. Tests

- `i18n.fr.test.ts`, failing tests: FR has no key EN lacks (core, career,
  feed, locker, media, challenges, beats, sponsors); every FR leaf is the same
  kind as EN (string, function, array); no em dash in any French string; the
  merged dictionary has every EN key.
- Report, not a failure: one line of coverage per tier ("T1 100 %, T2 100 %,
  T3 41 %"). With `FR_REPORT=1`, the full list of **missing** keys and
  **stale** keys (the EN text changed since the French was written: a
  committed `fr-baseline.json` holds a hash of each EN leaf at translation
  time, refreshed by a script after each batch). Stale French stays in use,
  since most EN edits are polish; the report says where to look.
- The locker and media EN/PT parity tests gain an "FR is a subset" check.
  EN/PT parity elsewhere is already enforced by the `Copy` / `CareerCopy`
  types.
- `initialLang` (fr variants, flag off), `HTML_LANG.fr`, analytics `fr`, the
  persist contract (`fr` survives, unknown reads as `en`), the lazy loader (EN
  until the chunk lands, then French).

## 6. Release sequence and measurement

1. **Guard** (§3.6) in the next routine production release.
2. **Staging:** T0 + T1 + T2 with the flag on. Gate: Miguel and a French player
   play the draft and a career to the first event in French, on a phone.
3. **Production:** flag on, detection on, the one-time line for French players
   saved in English.
4. **T3** in screen-group batches, each through staging.
5. **Upkeep:** new features ship EN + PT as today; French falls back. A
   catch-up pass every week or two, driven by the report (T1/T2 keys first).

Measure on `locale = fr` against the French-browser baseline above: first
event in the same session and came back another day, 2 to 3 weeks after
step 3.

Rough effort: T0 one session; T1 one; T2 two; T3 three; review passes on
top. Upkeep: a short session per catch-up.

## 7. Decisions for Miguel

1. **Go**, and how far: T0 to T2 now and T3 after the 2.1 day-return re-check
   (recommended), or everything at once.
2. **Address the player as `vous` or `tu`.** Recommended `vous`: the broadcast,
   FM-like register, and safe. `tu` is warmer and common in gaming
   communities. Worth asking the French players who asked.
3. **Phone toggle:** a three-row menu (recommended) or a cycle EN → FR → PT
   (less code, but a PT player passes through French).
4. **The one-time "available in French" line** for French browsers saved in
   English: yes (recommended) or no.
5. **Glossary:** "structure" for org, "mercato" for market, "collectif" for
   chemistry, "effectif" for squad, "QG" for HQ.
6. **Lazy French** (recommended) or a static import (simpler, +30–35 KB gzip
   per page for everyone).
7. **A French reviewer:** can one of the players who asked for French review
   T1 and T2 on staging?
8. **Leave in English:** changelog, privacy, home SEO text, the Pro career
   (recommended).

## 8. Out of scope, and rules to add on approval

- Not in this plan: `/fr/...` content pages (the `/pt` mirror, `pages.pt.json`,
  hreflang), German, localised number formats, making PT lazy.
- AGENTS.md on approval: "Strings go in EN and PT as before. French is
  optional: it falls back to EN key by key. Catch up in screen groups with the
  FR report. Never put French in the EN or PT files." Plus `UiLocale` vs
  `PageLocale`, and the DESIGN-DECISIONS entry for the new `lang` value.
