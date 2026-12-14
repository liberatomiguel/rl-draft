import type { Copy } from "../copy.en";
import type { DeepPartial } from "../i18n/fallback";
import { de, plural } from "./helpers";

/**
 * French, T3, challenges (CHALLENGES_UI with its catalog).
 * Owns: CHALLENGES_UI. Read GLOSSARY.md first.
 *
 * "The line" (the boss team) reads "le line-up adverse". Format names: Showdown
 * is "Face-à-face" (Duel is another mode), Gauntlet stays in English (as French
 * esports writes it, and as PT does), Draft Lab is "Labo de draft". The RNG
 * seed is "scénario figé" (never "tête de série", which is a bracket seed).
 */

/** Chemistry star tiers arrive as the English key ("Good"); lower case after "collectif", as CHEM_TIERS reads in core.shell. */
const CHEM_FR: Record<string, string> = {
  Poor: "faible",
  Okay: "correct",
  Good: "solide",
  Great: "excellent",
  Perfect: "parfait",
};
const chem = (tier: string): string => CHEM_FR[tier] ?? tier.toLowerCase();

/** The country twist arrives as an ISO code ("FR", "BR"): show the French country name ("France", "Brésil"). */
const countryFr = (code: string): string => {
  try {
    return new Intl.DisplayNames(["fr"], { type: "region" }).of(code) ?? code;
  } catch {
    return code;
  }
};

/** The challenge catalog (CHALLENGE_TEXT_EN), keyed by the same ids. */
const CHALLENGE_TEXT_FR: Record<string, { title: string; brief: string }> = {
  "ch-first-final": {
    title: "La première finale",
    brief: "Là où tout a commencé. iBUYPOWER a dominé la toute première finale de la RLCS. Draftez mieux et réécrivez l'histoire.",
  },
  "ch-european-dawn": {
    title: "L'aube européenne",
    brief: "Emmené par kuxir97, FlipSid3 a donné le ton dès la saison 1. Battez l'équipe qui a appris à l'Europe à gagner.",
  },
  "ch-new-world-order": {
    title: "Le Nouveau Monde",
    brief: "À ses débuts, avec GarrettG, NRG a fait de l'Amérique du Nord une région qui compte. Faites tomber la première grande puissance de la région.",
  },
  "ch-down-under": {
    title: "Aux antipodes",
    brief: "L'Océanie n'est jamais sous les projecteurs. Montez un roster 100 % OCE et faites chuter la dynastie NRG sur la grande scène.",
  },
  "ch-old-guard": {
    title: "La vieille garde",
    brief: "Aucune superstar derrière qui se cacher. Aucun joueur au-delà de 86 OVR. Gagnez à la dure, avec la lecture du jeu et le collectif.",
  },
  "ch-south-american-steel": {
    title: "L'acier sud-américain",
    brief: "Aucun import. Montez un roster 100 % sud-américain et prouvez la valeur de la région sur la scène mondiale face à FURIA.",
  },
  "ch-old-school": {
    title: "À l'ancienne",
    brief: "Promotion 2018 uniquement. Draftez parmi les joueurs de la saison 5 et faites tomber une superéquipe moderne avec la vieille garde.",
  },
  "ch-vive-la-france": {
    title: "Vive la France",
    brief: "Les Bleus sont réunis. Chaque joueur de votre roster doit être français. Ensuite, allez battre les Américains.",
  },
  "ch-samba-style": {
    title: "Style samba",
    brief: "Joga bonito. Un roster 100 % brésilien, comme le public le réclame. Maintenant, battez FURIA à son propre jeu.",
  },
  "ch-no-stars": {
    title: "Sans vedette",
    brief: "Aucun joueur au-delà de 88 OVR. Aucune superstar derrière qui se cacher : le collectif et la lecture du jeu, c'est tout ce que vous avez.",
  },
  "ch-raw-talent": {
    title: "Talent brut",
    brief: "Aucune carte spéciale : le talent de base, rien d'autre. Oubliez les coups d'éclat et prenez le dessus sur Moist.",
  },
  "ch-carry-the-rookie": {
    title: "Porter le rookie",
    brief: "C4 est imposé dans votre roster avec 72 OVR. Construisez une équipe championne autour de la recrue et raflez tout.",
  },
  "ch-emerald-wall": {
    title: "Le mur d'émeraude",
    brief: "Avec SquishyMuffinz, Cloud9 faisait de l'impossible une routine. Fissurez le mur vert et écrivez votre propre fin.",
  },
  "ch-blue-blood": {
    title: "Sang bleu",
    brief: "La royauté française contre la royauté française. Alignez un roster 100 % français et détrônez Karmine Corp.",
  },
  "ch-desert-storm": {
    title: "Tempête du désert",
    brief: "Falcons a rebattu les cartes. Aucune contrainte, aucune excuse. Draftez simplement mieux que les rois du désert.",
  },
  "ch-break-the-wall": {
    title: "Briser le mur",
    brief: "Avec M0nkey M00n, BDS a tout raflé en 2021-22. Une dynastie à son apogée. Draftez mieux qu'un mur qui n'a jamais cédé.",
  },
  "ch-topple-the-titans": {
    title: "Renverser les titans",
    brief: "Vitality, cuvée 2022-23. Beaucoup y voient la plus grande équipe de l'histoire. Battez le meilleur roster jamais assemblé.",
  },
  "ch-south-american-miracle": {
    title: "Le miracle sud-américain",
    brief: "Le rêve de tout un continent : un roster 100 % SAM qui fait tomber un champion des Worlds. Faites-en une réalité.",
  },
  "ch-the-goat-hunt": {
    title: "La chasse au GOAT",
    brief: "Aucune carte spéciale, aucune marge d'erreur. Dignitas, emmené par Kaydop, au sommet de sa forme : du talent pur, rien d'autre.",
  },
  "ch-perfect-storm": {
    title: "La tempête parfaite",
    brief: "L'examen final. Aucun joueur au-delà de 90, aucune relance, et la meilleure équipe de l'histoire en face.",
  },
  "ch-gauntlet-rookie-road": {
    title: "La route du rookie",
    brief: "Trois séries, aucun répit. Battez coup sur coup deux line-ups des débuts, puis G2 version 2018 en BO7. Une défaite et la route s'arrête.",
  },
  "ch-gauntlet-na-dynasty": {
    title: "Dynastie nord-américaine",
    brief: "Survivez au line-up 2018 de NRG et à la campagne 2019 de Cloud9, puis affrontez les champions de 2020, NRG. Chaque série compte.",
  },
  "ch-gauntlet-eu-crown": {
    title: "La couronne européenne",
    brief: "Dignitas, champion 2018, puis Vitality, sacré en 2020, et enfin BDS 2023 pour la couronne. Trois rois d'affilée.",
  },
  "ch-gauntlet-world-tour": {
    title: "Tour du monde",
    brief: "NRG 2025, Falcons 2024 et Karmine Corp 2025, puis Vitality, champion du monde 2025. La plus longue route du jeu.",
  },
  "ch-pure-talent": {
    title: "Talent pur",
    brief: "Ni carte spéciale ni raccourci. Draftez mieux que le line-up 2018 de Team Envy avec des cartes de base uniquement et prouvez que le talent a toujours été de votre côté.",
  },
  "ch-homegrown": {
    title: "Produit local",
    brief: "Une région, une identité. Draftez trois titulaires issus de la même région et faites tomber le trio 2019 de NRG.",
  },
  "ch-time-capsule": {
    title: "Capsule temporelle",
    brief: "Choisissez une époque et restez-y. Alignez trois titulaires d'une même saison RLCS face à Gale Force, champion du monde 2017.",
  },
  "ch-desert-rising": {
    title: "L'essor du désert",
    brief: "Draftez uniquement des joueurs MENA et défiez Falcons. Créez des liens avant de courir après les notes individuelles.",
  },
  "ch-pacific-breakthrough": {
    title: "La percée du Pacifique",
    brief: "L'APAC entre en scène. Montez un roster régional et faites votre percée face à une puissance nord-américaine des débuts.",
  },
  "ch-african-frontier": {
    title: "Frontière africaine",
    brief: "Une nouvelle route vers la lumière : draftez une équipe 100 % SSA et affrontez les finalistes de la saison 1.",
  },
  "ch-oceania-after-dark": {
    title: "L'Océanie après minuit",
    brief: "Un roster OCE, un adversaire moderne et aucune carte spéciale. Chaque lien doit compter.",
  },
  "ch-global-alliance": {
    title: "Alliance mondiale",
    brief: "Formez un trio international. Trois nationalités différentes : c'est l'objectif bonus face à G2.",
  },
  "ch-club-reunion": {
    title: "Retrouvailles",
    brief: "Réunissez des joueurs passés par la même structure, même à des années d'écart. Puis faites tomber Cloud9.",
  },
  "ch-zen-and-the-art": {
    title: "L'art du Zen",
    brief: "Zen fait déjà partie des trois titulaires. Trouvez-lui des partenaires pour affronter Karmine Corp.",
  },
  "ch-kuxirs-last-stand": {
    title: "Le dernier combat de Kuxir",
    brief: "Construisez autour du vétéran kuxir97 et de sa carte 2020. La vieille garde a encore une série à gagner.",
  },
  "ch-squishys-supporting-cast": {
    title: "Les lieutenants de Squishy",
    brief: "SquishyMuffinz est titulaire dans votre roster. Assemblez le reste de l'équipe pour un face-à-face avec Moist.",
  },
  "ch-gauntlet-desert-crossing": {
    title: "La traversée du désert",
    brief: "Traversez trois époques de compétition avec un seul roster. Gagnez deux BO5 avant d'affronter Falcons dans le BO7 final.",
  },
  "ch-gauntlet-final-bosses": {
    title: "Boss de fin",
    brief: "Quatre prétendants au titre, une seule draft. Battez Cloud9, Dignitas et BDS, puis affrontez Vitality. Chaque série se joue en BO7.",
  },
  "ch-lab-first-link": {
    title: "Le premier lien",
    brief: "Un casse-tête de draft, sans match : atteignez un collectif solide. Choisissez entre les stars et les liens sur six offres fixes.",
  },
  "ch-lab-passport": {
    title: "Contrôle des passeports",
    brief: "Trois titulaires, trois nationalités. Complétez le roster sans jouer de match ; les étoiles bonus exigent de la puissance et du collectif.",
  },
  "ch-lab-time-machine": {
    title: "Voyage dans le temps",
    brief: "Réunissez trois titulaires d'une même saison RLCS dans une suite d'offres de toutes les époques. Gardez les bonnes offres pour le banc.",
  },
  "ch-lab-club-architect": {
    title: "L'architecte du club",
    brief: "Reliez une même structure à travers les époques. Trois titulaires doivent en avoir porté les couleurs ; aucun match à jouer.",
  },
  "ch-lab-balancing-act": {
    title: "Numéro d'équilibriste",
    brief: "Terminez avec un OVR d'équipe entre 96 et 97 et un collectif excellent. La carte la plus forte n'est pas toujours le bon pick.",
  },
  "ch-lab-perfect-link": {
    title: "Le lien parfait",
    brief: "Atteignez un collectif parfait dans un casse-tête de draft sans match. Combinez les offres fixes pour forger une forte identité régionale.",
  },
  "ch-lab-masterclass": {
    title: "Masterclass de draft",
    brief: "Un casse-tête de draft pour experts, aux offres ouvertes : atteignez un OVR d'équipe de 92. Les dernières étoiles exigent un collectif parfait et des cartes de base uniquement.",
  },
};

export const FR_CORE_CHALLENGES: DeepPartial<Copy> = {
  CHALLENGES_UI: {
    difficultyByTier: { common: "Accessible", rare: "Intermédiaire", epic: "Difficile", legend: "Très difficile" } as Record<string, string>,
    unlockTitle: "Pour débloquer",
    unlockAny: "Validez l'un de ces objectifs",
    unlockOr: "ou",
    unlockProgress: (n: number, total: number) => `${Math.min(n, total)}/${total}`,
    unlockMilestone: {
      clears: (n: number) => `Réussissez ${n} ${plural(n, "défi", "défis")}`,
      stars: (n: number) => `Obtenez ${n} ${plural(n, "étoile", "étoiles")} en défis`,
      perfects: (n: number) => `Obtenez trois étoiles sur ${n} ${plural(n, "défi", "défis")}`,
      quiz: (n: number) => `Résolvez ${n} Quiz du jour`,
      career: {
        "car-first-regional": "Remportez un régional dans Road to Worlds",
        "car-first-major": "Remportez un Major dans Road to Worlds",
        "car-first-worlds": "Remportez les Worlds dans Road to Worlds",
        "car-major-qualified": "Qualifiez-vous pour un Major dans Road to Worlds",
      },
    },
    unlockHint: "Requiert le rang et le défi précédent. Les objectifs de carrière offrent une autre voie.",
    catalog: CHALLENGE_TEXT_FR,
    formatLabel: "Format",
    formats: { all: "Tous les formats", boss: "Face-à-face", gauntlet: "Gauntlet", draft: "Labo de draft" } as Record<string, string>,
    fixedSeedHint: "Scénario figé : les mêmes picks donnent le même résultat.",
    scriptedHint: "Offres fixes · aucune relance payante",
    draftOnlyHint: "Composez le roster qui remplit les objectifs. Aucun match n'est joué.",
    checkDraft: "Vérifier la draft",
    draftFailed: "L'objectif principal n'est pas rempli. Essayez d'autres picks.",
    teamOverall: (n: number) => `OVR d'équipe : ${n}`,
    chemistryValue: (n: number) => `Collectif : ${n} %`,
    starGauntlet1: "Remportez chaque étape et la série finale",
    draftStar: {
      noSpecials: "N'alignez aucune carte spéciale",
      minOverall: (n: number) => `Atteignez un OVR d'équipe d'au moins ${n}`,
      maxOverall: (n: number) => `Terminez avec un OVR d'équipe de ${n} ou moins`,
      chemistry: (tier: string) => `Atteignez un collectif ${chem(tier)} ou mieux`,
      maxRerolls: (n: number) => `Utilisez au plus ${n} ${plural(n, "relance payante", "relances payantes")}`,
      sameRegion: "Trois titulaires de la même région",
      sameSeason: "Trois titulaires de la même saison RLCS",
      sameOrg: "Trois titulaires de la même structure, toutes époques confondues",
      differentCountries: (n: number) => `Des titulaires de ${n} pays différents`,
      sweep: (n: number) => `Perdez au plus ${n} ${plural(n, "manche", "manches")}`,
      underdog: "Un OVR d'équipe inférieur à celui de l'adversaire",
      goals: (n: number) => `Marquez ${n} ${plural(n, "but", "buts")}`,
      concede: (n: number) => `Encaissez au plus ${n} ${plural(n, "but", "buts")}`,
      noLosses: "Remportez toutes les séries",
    },
    title: "Défis",
    subtitle: "Des casse-têtes de draft au scénario figé. Chaque étoile ne rapporte qu'une fois.",
    modeLockedTitle: "Les défis sont verrouillés",
    modeLockedBody: "Atteignez le rang Bronze (200 XP) pour débloquer les défis.",
    progress: (done: number, total: number) => `${done} / ${total} ${plural(done, "réussi", "réussis")}`,
    filterAll: "Tous",
    filterPlayable: "Jouables",
    tier: { common: "Commun", rare: "Rare", epic: "Épique", legend: "Légende" } as Record<string, string>,
    status: { locked: "Verrouillé", available: "Disponible", cleared: "Réussi" },
    newTag: "NOUVEAU",
    unlocksAt: (rank: string) => `Disponible au rang ${rank}`,
    clearPrereq: (title: string) => `Réussissez d'abord « ${title} »`,
    rewardXp: (xp: number) => `+${xp} XP`,
    briefTargetKicker: "Le line-up à battre",
    briefTwistKicker: "La contrainte",
    noTwist: "Aucune contrainte",
    twist: {
      maxOverall: (n: number) => `Aucun joueur au-delà de ${n} OVR`,
      region: (r: string) => `Roster ${r} uniquement`,
      // `s` is the season's short label from the data ("S5 '18", "'21-22", "X '20-21"), `c` an ISO country code.
      season: (s: string) => `Saison imposée : ${s}`,
      country: (c: string) => `Nationalité imposée : ${countryFr(c)}`,
      noSpecials: "Aucune carte spéciale",
      fixed: (name: string) => `Construisez autour ${de(name)}`,
    },
    start: "Lancer le défi",
    replay: "Rejouer pour les étoiles",
    vs: "vs",
    yourTeam: "Votre équipe",
    theBoss: "Le line-up adverse",
    starsKicker: "Trois étoiles",
    starsHint: "L'étoile 1 récompense la victoire. Les étoiles 2 et 3 ajoutent une condition. Les relances gratuites ne comptent pas.",
    starsCount: (n: number, total: number) => `${n}/${total} étoiles`,
    starsTotal: (n: number) => `${n} ${plural(n, "étoile", "étoiles")}`,
    star1: "Remportez la série",
    star: {
      minOverall: (n: number) => `Gagnez avec un OVR d'équipe d'au moins ${n}`,
      differentCountries: (n: number) => `Gagnez avec des titulaires de ${n} pays différents`,
      sameOrg: "Gagnez avec trois titulaires de la même structure, toutes époques confondues",
      noSpecials: "Gagnez sans aligner de carte spéciale",
      sweep: (n: number) =>
        n === 0
          ? "Remportez la série du boss 4-0"
          : `Remportez la série du boss en perdant au plus ${n} ${plural(n, "manche", "manches")}`,
      maxOverall: (n: number) => `Gagnez avec un OVR d'équipe de ${n} ou moins`,
      chemistry: (tier: string) => `Gagnez avec un collectif ${chem(tier)} ou mieux`,
      underdog: "Gagnez avec un OVR d'équipe inférieur à celui de l'adversaire",
      maxRerolls: (n: number) =>
        n === 0 ? "Gagnez sans relancer" : `Gagnez en utilisant au plus ${n} ${plural(n, "relance", "relances")}`,
      goals: (n: number) => `Marquez ${n} ${plural(n, "but", "buts")} ou plus sur toute la tentative`,
      concede: (n: number) => `Encaissez ${n} ${plural(n, "but", "buts")} ou moins sur toute la tentative`,
      noLosses: "Remportez toutes les séries",
      sameRegion: "Gagnez avec trois titulaires de la même région",
      sameSeason: "Gagnez avec trois titulaires de la même saison RLCS",
    },
    starXp: (xp: number) => `+${xp} XP chacune`,
    cosmeticReward: "Récompense trois étoiles",
    cosmeticRewardHint: "Obtenez les trois étoiles pour la débloquer. Exclusive à ce défi.",
    newStar: "Nouvelle étoile",
    newStars: (n: number) => `${n} ${plural(n, "nouvelle étoile", "nouvelles étoiles")}`,
    noNewStars: "Aucune nouvelle étoile cette fois",
    gauntletKicker: "Gauntlet",
    gauntletHint: (n: number) => `${n} ${plural(n, "série", "séries")} avant le boss. Une défaite met fin à la run.`,
    stage: (n: number) => `Étape ${n}`,
    bossStage: "Boss",
    stageUpcoming: "À suivre",
    starTrack: "Progression des étoiles",
    starRewardTitle: "Étoiles obtenues",
    starRewardContinue: "Continuer",
    starTrackProgress: (n: number, next: number) => `${n} / ${next} étoiles`,
    starTrackReward: (name: string) => `Prochaine récompense : ${name}`,
    toMatch: "Affronter le line-up",
    bestOf: (n: number) => `BO${n}`,
    playSeries: "Jouer la série",
    skip: "Passer",
    clearedTitle: "Défi réussi",
    clearedSub: "Casse-tête résolu, récompense empochée.",
    failedTitle: "Pas cette fois",
    failedSub: "Le line-up adverse a tenu bon. Refaites votre draft et réessayez.",
    seriesScore: (a: number, b: number) => `${a}–${b}`,
    retry: "Réessayer",
    backToChallenges: "Retour aux défis",
    board: {
      live: "EN DIRECT",
      series: "Série",
      goal: "BUT",
      goldenGoal: "BUT EN OR",
      overtime: "PROLONGATION",
      endOfRegulation: "Fin du temps réglementaire",
      deciding: "Manche décisive",
      gameClock: "Chrono",
      playByPlay: "Le fil du match",
    },
  },
};
