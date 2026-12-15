import type { CareerCopy } from "../copy.career.en";
import type { DeepPartial } from "../i18n/fallback";
import { de, joinFr, ordinalFr, plural, que } from "./helpers";

/**
 * French, T2, the board and its mandate.
 * Owns: board. Read GLOSSARY.md first.
 */

/** A board objective's chance, in words (keys: CAREER_BOARD.bands). Adjectives, so "jugé ..." reads right. */
const BOARD_BANDS_FR: Record<string, string> = { expected: "Probable", reach: "À portée", stretch: "Difficile", longShot: "Peu probable" };
const bandFr = (key: string): string => BOARD_BANDS_FR[key] ?? key;

/** A mandate goal's confidence swing, after the goal: " (+6 / −8 de confiance)". */
const swingFr = (hit: string | number | undefined, miss: string | number | undefined): string =>
  hit === undefined ? "" : ` (+${hit} / −${Math.abs(Number(miss))} de confiance)`;

/** An org's tier as "au statut d'élite" / "de prétendant" (tier-change mails). */
const TIER_DE_FR: Record<string, string> = { elite: "d'élite", contender: "de prétendant", mid: "de milieu de tableau", underdog: "d'outsider" };
const tierDe = (to: string | number | undefined): string => TIER_DE_FR[String(to)] ?? de(String(to ?? ""));

/** An org's tier as a noun phrase ("Vous reprenez un outsider"). */
const TIER_PHRASE_FR: Record<string, string> = {
  elite: "une structure d'élite",
  contender: "un prétendant",
  mid: "une structure de milieu de tableau",
  underdog: "un outsider",
};

// The owner's letter on a tier change, by the tier the org reaches: where it stands, then what changes.
const OWNER_UP_FR: Record<string, string> = {
  mid: "Nous ne sommes plus l'équipe que tout le monde compte battre. De meilleurs joueurs répondront désormais à nos appels, et la direction voudra nous voir à la lutte en régional à chaque split.",
  contender: "Dans le milieu, on nous compte désormais parmi les prétendants. Des joueurs qui nous disaient non il y a un an nous écoutent aujourd'hui, et la direction visera les Majors, plus seulement les régionaux.",
  elite: "Nous faisons désormais partie des structures que toute la scène prend pour référence. N'importe quel joueur prendra le temps de nous écouter, et la direction jugera la saison aux titres remportés.",
};
const OWNER_DOWN_FR: Record<string, string> = {
  contender: "Nous ne sommes plus tout en haut. Certains joueurs que nous visons attendront une meilleure offre, et la direction demandera des résultats en Major plutôt que des titres.",
  mid: "Nous sommes rentrés dans le rang. Les meilleurs agents libres iront voir ailleurs en premier, et la direction a revu ses exigences à la baisse.",
  underdog: "Nous redevenons l'équipe que personne ne craint. Le mercato sera plus compliqué, et la direction le sait : elle nous en demande moins cette fois.",
};

export const FR_CAREER_BOARD: DeepPartial<CareerCopy> = {
  board: {
    title: "Direction",
    ownersTitle: "Propriétaires",
    ownersConfidence: "Confiance des propriétaires",
    stature: { elite: "Élite", contender: "Prétendant", mid: "Milieu de tableau", underdog: "Outsider", owners: "Propriétaires" },
    statureNote: {
      elite: "De l'argent et des stars, peu de patience.",
      contender: "Un effectif solide, une direction exigeante.",
      mid: "De la marge pour progresser, une direction raisonnable.",
      underdog: "Moins d'argent, plus de temps.",
      owners: "Votre propre club : les propriétaires vous laissent du temps.",
    },
    packages: {
      title: "Le plan de saison",
      body: "Choisissez l'un des trois plans. Le budget est versé dès que vous acceptez.",
      ownersBody: "Choisissez l'un des trois plans. Les propriétaires versent le budget dès que vous acceptez.",
      name: { cautious: "Prudent", expected: "Réaliste", ambitious: "Ambitieux" },
      band: (key: string) => bandFr(key),
      budget: (amount: string) => `Budget ${amount}`,
      bonus: (amount: string) => `Prime de ${amount} si atteint`,
      swing: (hit: number, miss: number) => `Confiance +${hit} si atteint, −${Math.abs(miss)} si manqué`,
      accept: "Accepter",
      acceptPlan: (name: string) => `Accepter le plan ${name.toLowerCase()}`,
      recommended: "La proposition de la direction",
      ownersRecommended: "La proposition des propriétaires",
      budgetLabel: "Budget",
      bonusLabel: "Prime si atteint",
      hitLabel: "si atteint",
      missLabel: "si manqué",
      confidenceLabel: "Confiance",
      plan: (name: string) => `Plan ${name.toLowerCase()}`,
    },
    confidence: "Confiance de la direction",
    confidenceOf: (n: number) => `${n} / 100`,
    verdict: {
      title: "Le verdict de la direction",
      met: (goal: string) => `Objectif atteint : ${goal}.`,
      missed: (goal: string) => `Objectif manqué : ${goal}.`,
      confidence: (n: number) => `La direction termine la saison avec une confiance de ${n} / 100.`,
      tier: (up: boolean, tier: string) => (up ? `Statut : ${tier}, en hausse.` : `Statut : ${tier}, en baisse.`),
      open: "Voir la direction",
      confidenceLabel: "Confiance au bilan",
      tierUp: "Promotion",
      tierDown: "Relégation",
      tierNote: (up: boolean): string =>
        up
          ? "Le budget de base et le plafond salarial augmentent la saison prochaine, tout comme les attentes de la direction."
          : "Le budget de base et le plafond salarial baissent la saison prochaine, et la direction revoit ses attentes à la baisse.",
    },
    band: (n: number): string => (n >= 80 ? "Solide" : n >= 40 ? "Stable" : n >= 25 ? "Sous pression" : "Critique"),
    lines: (warn: number, ultimatum: number) => `Sous ${warn}, la direction vous avertit. Sous ${ultimatum}, après un avertissement, elle pose un ultimatum.`,
    log: "Ce qui a pesé",
    logEmpty: "Aucun changement cette saison pour l'instant.",
    warnLine: (n: number) => `Alerte ${n}`,
    ultimatumLine: (n: number) => `Ultimatum ${n}`,
    logWhen: (season: number, week: number) => `S${season} · sem. ${week}`,
    outOf: "/ 100",
    progressOf: (done: number, target: number) => `${done} sur ${target}`,
    bandStart: "Au départ",
    bandNowLabel: "Maintenant",
    bandSame: "Sans changement depuis le départ",
    planTerms: (bonus: string, hit: number, miss: number) => `Prime de ${bonus} si atteint. Confiance +${hit} si atteint, −${Math.abs(miss)} si manqué.`,
    alsoAsked: "Également demandé",
    alsoNote: "Ils pèsent aussi sur la confiance, mais moins.",
    managerTitle: "Le manager",
    contractLabel: "Contrat jusqu'à",
    contractValue: (season: number) => `Saison ${season}`,
    reputationLabel: "Réputation",
    clubsLabel: "Clubs dirigés",
    money: {
      title: "Les finances de la saison",
      allocation: "Budget de la direction",
      ownersAllocation: "Budget des propriétaires",
      notYet: "Versé quand vous choisissez le plan",
      notYetMandate: "Versé quand vous lisez le mandat",
      wages: "Salaires / semaine",
      ceiling: (amount: string) => `Plafond ${amount}`,
      over: "Plafond dépassé",
      projected: "Solde final prévu",
      projectedNote: (amount: string) => `${amount} avec la prime`,
      open: "Voir les finances",
    },
    glance: {
      title: "Direction",
      ownersTitle: "Propriétaires",
      progress: (done: number, target: number) => `Objectif : ${done} sur ${target}`,
      pending: "Choisissez le plan de saison",
      pendingMandate: "Lisez le mandat de la direction",
      ultimatum: "Ultimatum en cours",
      met: "Objectif atteint",
      missed: "Objectif manqué",
    },
    reasons: {
      managerPost: "Votre message aux fans",
      objectiveMet: "Objectif de la saison atteint",
      objectiveMissed: "Objectif de la saison manqué",
      objectiveOut: "Objectif de la saison hors de portée",
      onTrack: "Point d'étape : dans les temps",
      behind: "Point d'étape : en retard",
      secondaryMet: "Objectif secondaire atteint",
      secondaryMissed: "Objectif secondaire manqué",
      legacyMet: "Objectif Prestige atteint",
      titleMajor: "Titre en Major",
      titleWorlds: "Titre aux Worlds",
      debt: "Lourd endettement",
      ultimatumMet: "Ultimatum relevé",
      newSeason: "Nouvelle saison : la direction tempère son jugement",
      promoted: "Statut en hausse",
      mandateMoneyMet: "Objectif financier atteint",
      mandateMoneyMissed: "Objectif financier manqué",
      mandateSquadMet: "Objectif d'effectif atteint",
      mandateSquadMissed: "Objectif d'effectif manqué",
    },
    objectives: "Les objectifs de la saison",
    sporting: "Objectif de la saison",
    secondary: "Secondaire",
    legacy: "Prestige",
    legacyNote: "Aucune pénalité en cas d'échec.",
    secondaryLabel: (kind: string, value: string): string => {
      switch (kind) {
        case "balance":
          return "Terminer la saison avec un solde positif";
        case "wages":
          return `Garder la masse salariale sous ${value} par semaine`;
        case "youth":
          return `Avoir un titulaire de moins de ${value} ans en fin de saison`;
        case "homeCore":
          return `Atteindre un Major avec ${value} titulaires issus de la région`;
        default:
          return "";
      }
    },
    bandWord: (key: string) => bandFr(key),
    likely: (key: string) => `${bandFr(key)} en début de saison`,
    bandNow: (key: string) => `Actuellement : ${bandFr(key).toLowerCase()}`,
    budgetLine: (mult: number) => `Budget de la saison prochaine : ×${mult.toLocaleString("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
    contract: (season: number) => `Contrat jusqu'à la saison ${season}`,
    protectedUntil: (season: number) => `Protection liée au titre jusqu'à la saison ${season} : baisses divisées par deux, pas d'ultimatum.`,
    freeze: "Gel des recrutements : aucune signature pendant ce mercato.",
    ultimatum: {
      title: "Ultimatum",
      body: "La direction l'exige d'ici la fin de la saison. Faute de quoi, vous quitterez le club au bilan de saison.",
      progress: (done: number, target: number) => `${done} sur ${target}`,
      chance: (key: string) => `${bandFr(key)} au moment de l'ultimatum.`,
      met: "Relevé. La direction vous soutient de nouveau.",
    },
    dismissed: {
      title: "La direction se sépare de vous",
      body: (org: string) => `${org} met fin à votre contrat en fin de saison. Votre palmarès vous suit. Choisissez votre prochain poste pour continuer.`,
      offers: "Offres de poste",
      found: "Fonder un nouveau club",
      foundBody: (name: string) => `Lancez ${name} dans votre région d'origine avec trois agents libres et le budget de fondation.`,
      accept: "Accepter",
      accepted: (org: string) => `Vous rejoignez ${org} la saison prochaine.`,
      orgsLabel: "Les structures qui vous veulent",
      orLabel: "Ou repartez de zéro",
      rankLine: (rank: number) => `${ordinalFr(rank)} effectif de la région`,
    },
    approach: {
      title: "Une approche",
      body: (org: string) => `${org} vous veut comme manager la saison prochaine. Votre club actuel continuerait sans vous.`,
      accept: "Accepter le poste",
      decline: "Rester",
    },
    managerRep: "Réputation du manager",
    spells: "Carrière",
    spell: (org: string, from: number, to: string) => `${org} : de la saison ${from + 1} à ${to}`,
    now: "aujourd'hui",
    openBoard: "Voir la direction",
    boardFreezeError: "La direction a gelé les recrutements pour ce mercato.",
    wageBill: "Masse salariale / sem.",
    upgrade: {
      title: "La direction finance une amélioration",
      body: "La confiance est élevée : la direction finance une amélioration de votre choix, payée en totalité. Un poste du staff est payé pour une saison.",
      pick: "Financer",
      taken: (name: string) => `La direction finance : ${name}.`,
    },
    standing: {
      title: "Statut",
      tier: { elite: "Élite", contender: "Prétendant", mid: "Milieu de tableau", underdog: "Outsider" },
      phrase: { ...TIER_PHRASE_FR },
    },
    brief: {
      heading: "La note de la direction",
      takeover: (p: { org: string; tier: string; goal?: string }) =>
        `Vous reprenez ${p.org}, ${p.tier}. La direction bâtit cette première saison sur l'effectif dont vous héritez.`,
      met: (p: { org: string; tier: string; goal?: string }) =>
        `L'objectif de la saison dernière a été atteint${p.goal ? ` (${p.goal})` : ""}. La direction s'appuie dessus et attend ${que(p.org)} maintienne ce niveau.`,
      missed: (p: { org: string; tier: string; goal?: string }) =>
        `L'objectif de la saison dernière a été manqué${p.goal ? ` (${p.goal})` : ""}. La direction veut regagner ce terrain cette saison.`,
      title: (p: { org: string; tier: string; goal?: string }) =>
        `Un titre la saison dernière a placé la barre plus haut chez ${p.org}. La direction se projette désormais comme ${p.tier} qui gagne.`,
      promoted: (p: { org: string; tier: string; goal?: string }) =>
        `${p.org} a franchi un palier au bilan et se projette désormais comme ${p.tier}. Les attentes suivent.`,
      relegated: (p: { org: string; tier: string; goal?: string }) =>
        `${p.org} a reculé d'un palier au bilan et se projette désormais comme ${p.tier}. La direction revoit ses attentes pour reconstruire.`,
      ultimatumSurvived: (p: { org: string; tier: string; goal?: string }) =>
        `Vous avez relevé l'ultimatum de la direction la saison dernière. ${p.org} vous garde et demande des progrès réguliers.`,
      lastRank: (n: number) => `Saison dernière : ${ordinalFr(n)} de la région.`,
      bestFinish: (tier: string, place: number) =>
        `Meilleur résultat la saison dernière : ${place <= 1 ? "victoire" : `top ${place}`} ${tier === "worlds" ? "aux Worlds" : tier === "major" ? "lors d'un Major" : "lors d'un régional"}.`,
    },
    mandate: {
      title: "Le mandat de la direction",
      season: (season: string) => `${season} · fixé par la direction`,
      body: "La direction fixe trois objectifs pour la saison.",
      goalLabel: "Objectif",
      demandLabel: "Exigence",
      demand: { low: "Faible", medium: "Moyenne", high: "Élevée" },
      demandNote: {
        low: "La direction vous laisse le temps de construire.",
        medium: "La direction attend des progrès réguliers.",
        high: "La direction veut gagner, et vite.",
      },
      demandLine: (level: string) => `Exigence ${({ low: "faible", medium: "moyenne", high: "élevée" } as Record<string, string>)[level] ?? level}`,
      area: { classification: "Classement", money: "Finances", squad: "Effectif" },
      weighsMost: "Pèse le plus",
      gainLabel: "Si atteint",
      lossLabel: "Si manqué",
      confidenceUnit: "de confiance",
      budgetUnit: "sur le budget suivant",
      bonusUnit: "de prime",
      noChange: "Rien ne change",
      money: (kind: string, amount: string, week: number): string => {
        switch (kind) {
          case "cashFloor":
            return `Terminer la saison avec au moins ${amount} en caisse`;
          case "wagesUnder":
            return `Ramener la masse salariale à ${amount} par semaine d'ici la semaine ${week}`;
          case "netSpend":
            return `Limiter les dépenses nettes en transferts à ${amount}`;
          case "sales":
            return `Récolter ${amount} en ventes de joueurs`;
          default:
            return "";
        }
      },
      squad: (kind: string, value: number, names: string[]): string => {
        switch (kind) {
          case "signStarter":
            return `Recruter un titulaire noté ${value} ou plus`;
          case "renew":
            return `Prolonger le contrat ${names[0] ? de(names[0]) : "du titulaire"}`;
          case "ageUnder":
            return `Ramener l'âge moyen des titulaires à ${value} ans ou moins`;
          case "youthEvents":
            return `Aligner ${names[0] ?? "le jeune espoir"} comme titulaire sur ${value} ${plural(value, "tournoi officiel", "tournois officiels")}`;
          case "keepCore":
            return `Garder ${joinFr(names)} toute la saison`;
          default:
            return "";
        }
      },
      moneyNow: (kind: string, now: string): string =>
        kind === "cashFloor"
          ? `${now} en caisse actuellement`
          : kind === "wagesUnder"
            ? `${now} par semaine actuellement`
            : kind === "netSpend"
              ? `${now} dépensés en net à ce jour`
              : `${now} récoltés à ce jour`,
      squadNow: (kind: string, now: number, target: number): string => {
        switch (kind) {
          case "signStarter":
            return now > 0 ? `Meilleur nouveau titulaire : ${now}` : "Aucun nouveau titulaire pour l'instant";
          case "renew":
            return now > 0 ? "Contrat prolongé" : "Pas encore prolongé";
          case "ageUnder":
            return `Moyenne actuelle : ${now} ans`;
          case "youthEvents":
            return `${now} sur ${target} ${plural(target, "tournoi", "tournois")}`;
          case "keepCore":
            return `${now} sur ${target} toujours au club`;
          default:
            return "";
        }
      },
      because: (issue: string) => `Raison : ${issue.toLowerCase()}`,
      onTrack: "Dans les temps",
      behind: "En retard",
      issuesNow: "Ce qu'il faut régler",
      noIssues: "Rien d'urgent : la maison est en ordre.",
      issue: {
        dealsEnding: "Un contrat expire",
        wageBill: "Salaires au plafond",
        shortCash: "Trésorerie tendue",
        weakLink: "Un maillon faible",
        agingCore: "Un noyau vieillissant",
        lowChemistry: "Pas encore de collectif",
        noCoach: "Pas de coach principal",
        costlyBench: "Un banc coûteux",
        noReserve: "Pas de remplaçant",
        sponsorEnding: "Fin du contrat sponsor",
        prospectBenched: "Un espoir sur le banc",
        noSponsor: "Pas de sponsor",
        dealsSoon: "Fins de contrat à venir",
        wageRoom: "Peu de marge salariale",
      },
      issueLine: (kind: string, value: number, name?: string): string => {
        const more = value > 1 ? `, comme ${value - 1} ${plural(value - 1, "autre", "autres")}` : "";
        switch (kind) {
          case "dealsEnding":
            return `Le contrat ${name ? de(name) : "d'un titulaire"} expire cette saison${more}.`;
          case "wageBill":
            return `La masse salariale atteint ${value} % du plafond de la direction.`;
          case "shortCash":
            return `La trésorerie couvre ${value} ${plural(value, "semaine", "semaines")} de frais de fonctionnement.`;
          case "weakLink":
            return `${name ?? "Un titulaire"} a ${value} ${plural(value, "point", "points")} de moins que les deux autres titulaires.`;
          case "agingCore":
            return `Les titulaires ont ${value} ans de moyenne.`;
          case "lowChemistry":
            return `Le trio titulaire est à ${value} % de collectif.`;
          case "noCoach":
            return "Personne ne dirige l'entraînement de l'effectif.";
          case "costlyBench":
            return `${name ?? "Le remplaçant"} touche ${value} % du salaire d'un titulaire depuis le banc.`;
          case "noReserve":
            return "Personne sur le banc : un titulaire absent laisse une place vide.";
          case "sponsorEnding":
            return "Le contrat du sponsor s'achève cette saison.";
          case "prospectBenched":
            return `${name ?? "Un espoir"} (${value}) est hors du trio titulaire.`;
          case "noSponsor":
            return "Aucun sponsor sous contrat pour l'instant.";
          case "dealsSoon":
            return `Le contrat ${name ? de(name) : "d'un titulaire"} expire la saison prochaine${more}.`;
          case "wageRoom":
            return `La masse salariale atteint ${value} % du plafond.`;
          default:
            return "";
        }
      },
      lastTitle: "La saison dernière",
      demandUp: "L'exigence a augmenté avec le statut de la structure.",
      demandDown: "L'exigence a baissé avec le statut de la structure.",
      accept: "Lancer la saison",
      reread: "Lire le mandat",
      keptNote: "Le mandat reste consultable sur la page Direction et dans la messagerie.",
      pending: "Le mandat de la direction est sur votre bureau : lisez-le pour lancer la saison.",
      metOf: (n: number, total: number) => `${n} sur ${total} ${plural(n, "atteint", "atteints")}`,
      dossierTitle: "Ce que demandera la direction",
      dossierNote: "Fixé à la reprise, d'après l'état de la structure. Vous ne le choisirez pas.",
    },
    planPending: "Le plan de saison de la direction attend votre réponse. L'objectif de la saison sera celui du plan que vous accepterez.",
    planOpen: "Voir le plan de saison",
    signCapLock: (cap: number) => `Au-delà de l'attrait de la structure : elle recrute jusqu'à ${cap}`,
    approval: {
      boardApproval: (n: number) => `La direction ne financera pas cela tant que sa confiance restera sous ${n}.`,
      boardFlagship: (n: number) => `La direction ne finance le centre de performance qu'avec une confiance d'au moins ${n}.`,
      boardFrozen: "La direction a gelé les investissements pour ce mercato.",
      needs: (n: number) => `Nécessite l'aval de la direction : confiance ${n}`,
    },
    mail: {
      tpl: {
        boardPackage: () => "L'offre de la direction pour la saison",
        boardWelcome: (p: Record<string, string | number>) => `Bienvenue chez ${p.org}`,
        boardMandate: (p: Record<string, string | number>) => `Le mandat de la direction pour la saison ${p.season}`,
        boardMandateReport: (p: Record<string, string | number>) => `Rapport de la direction après le Split ${p.split}`,
        boardMandateVerdict: () => "Le verdict de la direction sur le mandat",
        boardCheckpoint: (p: Record<string, string | number>) => `Point de la direction après le Split ${p.split}`,
        boardWarning: () => "Un avertissement de la direction",
        boardNotice: () => "Dernier avertissement de la direction",
        ownerDividend: () => "Les propriétaires prennent leur part",
        boardUltimatum: () => "Ultimatum de la direction",
        boardUltimatumMet: () => "La direction vous soutient de nouveau",
        boardDismissed: (p: Record<string, string | number>) => `${p.org} se sépare de son manager`,
        boardHighConfidence: () => "La direction prolonge votre contrat",
        boardFreeze: () => "Gel des recrutements",
        boardVerdict: () => "Le verdict de la direction sur la saison",
        boardApproach: (p: Record<string, string | number>) => `${p.org} tente une approche`,
        boardNewJob: (p: Record<string, string | number>) => `Bienvenue chez ${p.org}`,
        boardUpgrade: () => "La direction financera une amélioration",
        boardTierUp: (p: Record<string, string | number>) => `${p.org} franchit un palier`,
        boardTierDown: (p: Record<string, string | number>) => `${p.org} recule d'un palier`,
        ownerTierUp: () => "Où nous en sommes",
        ownerTierDown: () => "Où nous en sommes",
        sponsorInherited: (p: Record<string, string | number>) => `${p.name} : le contrat dont vous héritez`,
        orgTierUp: (p: Record<string, string | number>) => `${p.org} passe au statut ${tierDe(p.to)}`,
        orgTierDown: (p: Record<string, string | number>) => `${p.org} redescend au statut ${tierDe(p.to)}`,
      },
      body: {
        boardPackage: () =>
          "Trois plans sont sur votre bureau : prudent, réaliste et ambitieux. Plus d'ambition apporte plus de budget et une prime plus élevée, mais coûte plus de confiance si l'objectif est manqué.",
        boardWelcome: (p: Record<string, string | number>) =>
          `${p.manager}, bienvenue chez ${p.org}.${Number(p.seasons) === 1 ? ` La structure découvre la RLCS : son premier roster date de ${p.since}.` : ""}${Number(p.seasons) > 1 ? ` La structure a disputé ${p.seasons} saisons de RLCS, la première en ${p.since}${Number(p.top) > 0 ? `, dont ${p.top} ${plural(p.top, "passée", "passées")} parmi les meilleures équipes de sa région` : ""}.` : ""} Vous reprenez ${TIER_PHRASE_FR[String(p.tier)] ?? "la structure"}. Le mandat de la direction pour la saison vous attend sur votre bureau.`,
        boardMandate: (p: Record<string, string | number>) =>
          `${p.demandWord}. Classement : ${p.cls}${swingFr(p.clsHit, p.clsMiss)}. Finances : ${p.money}${swingFr(p.moneyHit, p.moneyMiss)}. Effectif : ${p.squad}${swingFr(p.squadHit, p.squadMiss)}. Les niveaux de budget et les primes figurent sur la page Direction.`,
        boardMandateReport: (p: Record<string, string | number>) => {
          const delta = Number(p.delta);
          const move =
            delta > 0
              ? `gagne ${delta} ${plural(delta, "point", "points")} et passe à`
              : delta < 0
                ? `perd ${Math.abs(delta)} ${plural(delta, "point", "points")} et tombe à`
                : "reste à";
          return `Classement : ${p.cls}, ${p.clsDone} sur ${p.clsTarget} (${Number(p.clsOk) === 1 ? "atteint" : Number(p.clsOk) === 0 ? "hors de portée" : "en cours"}). Finances : ${p.money} (${Number(p.moneyOk) ? "dans les temps" : "en retard"}). Effectif : ${p.squad} (${Number(p.squadOk) ? "dans les temps" : "en retard"}). La confiance de la direction ${move} ${p.confidence}.`;
        },
        boardMandateVerdict: (p: Record<string, string | number>) =>
          `Objectif de classement ${Number(p.clsMet) ? "atteint" : "manqué"} : ${p.cls}. Objectif financier ${Number(p.moneyMet) ? "atteint" : "manqué"} : ${p.money}. Objectif d'effectif ${Number(p.squadMet) ? "atteint" : "manqué"} : ${p.squad}. La confiance de la direction termine la saison à ${p.confidence}.`,
        boardCheckpoint: (p: Record<string, string | number>) => {
          const delta = Math.abs(Number(p.delta));
          return `La direction a fait le point sur le split. La confiance ${Number(p.delta) >= 0 ? "gagne" : "perd"} ${delta} ${plural(delta, "point", "points")} et s'établit à ${p.confidence}.${p.band ? ` L'objectif de la saison est désormais jugé ${(BOARD_BANDS_FR[String(p.band)] ?? "").toLowerCase()}.` : ""}`;
        },
        boardWarning: (p: Record<string, string | number>) =>
          `La confiance de la direction est à ${p.confidence}. Si elle passe sous ${p.line}, la direction posera un ultimatum avec une mission concrète.`,
        ownerDividend: (p: Record<string, string | number>) =>
          `La saison se termine avec plus de trésorerie que ${p.org} n'en a besoin : les propriétaires laissent ${p.weeks} semaines de frais au club et prennent la moitié du reste, soit ${p.amount}.`,
        boardNotice: (p: Record<string, string | number>) =>
          `La confiance de la direction termine la saison à ${p.confidence}, sous ${p.line}. La saison prochaine ne repart pas de zéro : son objectif de classement devient un ultimatum, et s'il n'est pas rempli, votre contrat s'arrêtera au bilan.`,
        boardUltimatum: (p: Record<string, string | number>) =>
          `La direction vous fixe une mission pour le reste de la saison ; vous la trouverez sur la page Direction. Elle la juge ${(BOARD_BANDS_FR[String(p.band)] ?? "").toLowerCase()}. Si la mission n'est pas remplie d'ici le bilan de saison, votre contrat s'arrêtera là.`,
        boardUltimatumMet: (p: Record<string, string | number>) => `La mission est remplie. La confiance remonte à ${p.confidence}.`,
        boardDismissed: (p: Record<string, string | number>) =>
          `${p.org} ne continuera pas avec vous après cette saison. ${p.n} ${plural(p.n, "offre vous attend", "offres vous attendent")} au bilan de saison, dont la possibilité de fonder votre propre club.`,
        boardHighConfidence: (p: Record<string, string | number>) =>
          `La confiance est à ${p.confidence}. La direction augmente le budget de la saison prochaine et prolonge votre contrat jusqu'à la saison ${p.until}.`,
        boardFreeze: (p: Record<string, string | number>) =>
          `Avec une confiance à ${p.confidence}, la direction n'autorise aucune signature lors du premier mercato de la saison prochaine.`,
        boardVerdict: (p: Record<string, string | number>) =>
          `L'objectif de la saison a été ${Number(p.met) ? "atteint" : "manqué"}. La confiance de la direction termine la saison à ${p.confidence}.`,
        boardApproach: (p: Record<string, string | number>) =>
          `${p.org} (${p.region}) aimerait vous confier son équipe la saison prochaine. Répondez au bilan de saison.`,
        boardNewJob: (p: Record<string, string | number>) => `Vous reprenez ${p.org}. ${p.left} poursuit sa route dans la ligue sans vous.`,
        boardUpgrade: (p: Record<string, string | number>) =>
          `Avec une confiance à ${p.confidence}, la direction paiera une amélioration. Choisissez-la sur la page Direction.`,
        boardTierUp: (p: Record<string, string | number>) =>
          `La structure passe au statut ${tierDe(p.to)}. Le budget de base et le plafond salarial augmentent, tout comme les attentes de la direction.`,
        boardTierDown: (p: Record<string, string | number>) =>
          `La structure redescend au statut ${tierDe(p.to)}. Le budget de base et le plafond salarial baissent, et la direction revoit ses attentes à la baisse.`,
        ownerTierUp: (p: Record<string, string | number>) =>
          `${p.manager}, je sors tout juste du bilan de saison. ${OWNER_UP_FR[String(p.to)] ?? ""} Profitez-en aujourd'hui, demain on se remet au travail.`,
        ownerTierDown: (p: Record<string, string | number>) =>
          `${p.manager}, le bilan est terminé et je ne vais pas tourner autour du pot. ${OWNER_DOWN_FR[String(p.to)] ?? ""} Vous avez toujours mon soutien. Montrez-moi la saison prochaine de quoi cet effectif est capable.`,
        sponsorInherited: (p: Record<string, string | number>) =>
          `${p.org} a déjà un contrat en cours avec ${p.name}. Signé avant votre arrivée, il court jusqu'à la semaine ${p.endWeek} de la saison ${p.endSeason}. Il rapporte ${p.base} chaque lundi${p.bonus ? `, plus ${p.bonus} si son objectif est atteint` : ""}.${Number(p.fines) ? " Si l'objectif est manqué, la marque applique une pénalité." : ""} L'objectif figure sur la page Finances. À la fin du contrat, ${p.name} discutera d'un renouvellement avec vous.`,
        orgTierUp: (p: Record<string, string | number>) => `${p.org} franchit un palier sur la scène après sa saison.`,
        orgTierDown: (p: Record<string, string | number>) => `${p.org} recule d'un palier sur la scène après sa saison.`,
      },
    },
  },
};
