# French: glossary and style (read before every FR batch)

Approved by Miguel on 30/11/2026 (docs/FRENCH-PLAN.md §4 and §7). English is
the source of truth; French falls back to it key by key, so translate whole
groups and never half a screen.

## Voice

- **Vous**, everywhere: the broadcast desk / Football Manager register. Never
  "tu", never a forced meme. The tone is the English one: a clean esports
  desk, short, factual, warm when something big happens.
- **One exception, the Player Career (PC147):** friends talk like friends. The chats,
  the first call, the friend's letters and the social feed use "tu", lower case and
  spoken French ("t'as", "faut que"). Everything else there keeps "vous".
- Say what happened or what the button does. Buttons are verbs ("Lancer la
  saison", "Recruter"), short.
- Address the manager without gendered agreement where possible ("Bienvenue",
  "Vous avez signé", not "Vous êtes prêt").
- Keep length close to the English (a button or chip at most ~20 % longer). If
  a French phrase runs long, find a shorter word, do not cut meaning.

## Typography

- **No em dash** (DESIGN.md), and no en dash used as a dash. Use a comma, a
  colon, a full stop or brackets.
- Spaces before `: ; ! ? %` and inside `« »` are part of French. **Type a
  normal space** ("Prochain match : Vitality", "Prêt ?", "50 %",
  « Bien joué ») and the loader turns it into the right no-break space. Never
  type U+00A0 / U+202F by hand.
- Apostrophe: the straight `'` (as the English and Portuguese files). Use
  double quotes or a template literal for strings that contain it.
- Quotes: « » with a space inside.
- Accented capitals stay accented: "État", "À venir", "Équipe". Write in
  sentence case like the English; uppercase titles come from CSS.
- Ordinals: 1er / 1re, 2e, 3e (no superscript): `ordinalFr(n)` /
  `ordinalFr(n, true)` in `./helpers`.
- Numbers come in already formatted (the game keeps one number format for
  every language). Leave them as they are.

## Grammar helpers (`src/content/fr/helpers.ts`)

- `de(name)`: "de Vitality", "d'Oxygen" (elision before a vowel).
- `que(name)`: "que Vitality", "qu'Oxygen".
- `plural(n, one, many)`: French singular for 0 and 1 ("0 victoire").
- `joinFr(list)`: "A, B et C".
- `ordinalFr(n, feminine?)`.
- **No article before an org or team name**: "Vitality remporte le Major",
  not "les Vitality". Player names likewise.
- When an org or event name follows a preposition, check the sentence reads
  as French with a vowel-initial name too (use `de()` / `que()`).

## Terms that stay in English

Worlds, Major, Split, RLCS, Swiss (as a format name), scrim, roster, coach,
draft, run, pick, pool, bootcamp, Gauntlet, sponsor, playoffs, BO3 / BO5 / BO7, kickoff, OVR, MVP, boost,
aerial, flip reset, overtime as a stat column if the English shows it as a
label. Org, player, event and brand names never change.

## Glossary

| English | French |
|---|---|
| org / organization | structure |
| take over (an org) / takeover | reprendre (une structure) / reprise |
| found / founded club | fonder / club fondé |
| market, transfer window | mercato |
| free agent | agent libre |
| squad | effectif |
| roster | roster |
| HQ | QG |
| board / mandate | la direction / le mandat |
| owner | propriétaire |
| matchday | jour de match |
| series | série |
| overtime | prolongation |
| upset | exploit |
| sweep | sweep (3-0 sec in prose) |
| chemistry | collectif |
| locker room / morale / mood | vestiaire / moral / humeur |
| fan feed / fans | le fil des fans / fans |
| media day | journée médias |
| Swiss stage | phase suisse |
| bracket | tableau |
| seed | tête de série |
| group stage | phase de groupes |
| regional(s) | régional / les régionaux |
| qualifier | qualifications |
| goals, assists, saves, shots, demos | buts, passes décisives, arrêts, tirs, démos |
| offense / defense / mechanics / consistency / experience / clutch | attaque / défense / technique / régularité / expérience / sang-froid |
| rating / overall | note / OVR |
| training | entraînement |
| contract, salary, budget, payroll | contrat, salaire, budget, masse salariale |
| buyout / transfer fee | clause de rachat / indemnité de transfert |
| prize money | gains / dotation |
| season, week, day | saison, semaine, jour |
| inbox / mail | messagerie / message |
| newsroom / news | la rédaction / l'actu |
| headline | à la une |
| achievement | succès |
| challenge | défi |
| difficulty: Easy / Normal / Hard | Facile / Normal / Difficile |
| rarity: Common, Silver, Gold, Rare, Epic, Mythic, Legendary | Commune, Argent, Or, Rare, Épique, Mythique, Légendaire |
| run (a draft run) | run |
| save (a career save file) | sauvegarde |
| Advance / Skip to | Avancer / Passer à |

## Terms fixed during the T2 batch (use the same words everywhere)

| English | French |
|---|---|
| org tiers: elite / contender / mid / underdog | Élite / Prétendant / Milieu de tableau / Outsider |
| standing (tier) / move up, down a tier | statut / franchir un palier, reculer d'un palier |
| promoted / relegated (badges) | Promotion / Relégation |
| board plans: cautious / expected / ambitious | Prudent / Réaliste / Ambitieux |
| bonus (money) | prime |
| legacy objective | Prestige |
| chance bands: expected / reach / stretch / long shot | Probable / À portée / Difficile / Peu probable |
| season review | bilan de saison |
| short "Season 3 · Week 5" | S3 · sem. 5 |
| Blockbuster (bid type) | Blockbuster (unchanged) |
| Season Points | Points de saison |
| a game inside a series | manche (manche décisive) |
| scrim (gender) | masculin: un scrim |
| severance / signing bonus / renewal premiums | indemnité de rupture / prime à la signature / majorations |
| cash in a trade | complément |
| coaches | coachs |
| tiny date | 24 oct. |
| genders | la run, le draft, le roster, le pick, l'XP (féminin: XP gagnée) |
| reroll | relance / Relancer |
| Season Rating | Note de saison |
| lineup (a historical roster) | line-up |
| upper / lower bracket | Tableau supérieur / Tableau inférieur |
| Game n (in a series) | Manche n |
| chemistry tiers (after "collectif") | Faible, Correct, Solide, Excellent, Parfait |
| rarity blue / national | Bleu / Sélection |
| clutch (short stat code) | SF |
| rank names (Bronze, Silver, Gold...) | as the game shows them (English, from balance.ts): "le rang Silver" |
| draft (gender) | féminin: la draft, une draft (la run, le roster, le pick) |
| Daily Challenge / Daily Quiz | Défi du jour / Quiz du jour |
| Classic / Quick draft | draft classique / draft rapide |
| locker (cosmetics) | Casier |
| money: floor / breach / deadline / instalment / top-up | plancher / passage sous le plancher / date limite / échéance / rallonge |
| the books / runway / voluntary loan | les comptes / autonomie / prêt à la demande |
| deal profiles Steady / Balanced / Bold | Stable / Équilibré / Audacieux |
| sponsor goal Likely / Even / Stretch | Probable / Incertain / Difficile |
| Emergency Backer | Emergency Backer (a name, unchanged) |
| numbers a copy function formats itself | toLocaleString("fr-FR") (1 500), as PT uses pt-BR |
| the field (of teams) | le plateau |
| Championship Sunday | Dimanche des finales |
| Worlds (article) | les Worlds ("Remporter les Worlds") |
| box score: G1 / GP | M1 / MJ |
| series styles | Pressing / Possession / Contre / Individuel / Collectif |
| emergency loan | prêt d'urgence |
| stays English | Road to Worlds, Community Cup, REVERSE SWEEP |
| event (a competition) | tournoi (never "événement" for a tournament) |
| save "Resume" / takeover "Reprendre" | Continuer / Reprendre |
| dates | sam. 24 oct. · 24 oct. · dans 3 jours · 3 j · oct. 2026 |
| the bank's top-up | "la banque accorde une rallonge" (+ "(encore une fois au maximum)") |
| deadline vs instalment | date limite (never échéance) / échéance (an instalment only) |
| sponsor money | prime, prime à la signature, prime d'étape (milestone), pénalité (fine), indemnité de rupture |
| decimals written in text | French comma: +0,75, ×1,10 (toLocaleString("fr-FR") when computed) |
| Community Cup | Community Cup (unchanged, also in calendar chips) |
| renew a contract | prolonger / prolongation (never "renouveler") |
| time controls | Avancer : … / Aller à … (the day card's skip-to) / Passer à la suite (the » skip ahead) |
| at his peak | À son pic |
| split (generic) | split, lower case (Split 1 as a name) |
| top 4 in two regionals | Top 4 dans 2 régionaux |

## How a batch works

- French lives in `src/content/fr/`: one fragment per screen group, typed
  `DeepPartial<Copy>` (draft game) or `DeepPartial<CareerCopy>` (career), and
  composed in `src/content/copy.fr.ts` / `copy.career.fr.ts`. A fragment owns
  whole top-level groups: translate every key of a group it holds.
- Keep key names, function parameters and return types exactly as English.
  Inside a function, restructure the sentence freely; keep every value the
  English interpolates.
- Translate from English. Portuguese may help with the shape of a Romance
  sentence, but it can be stale: English wins.
- Check: `node ../../../node_modules/vitest/vitest.mjs run src/content/i18n.fr.test.ts`
  and the typecheck.
