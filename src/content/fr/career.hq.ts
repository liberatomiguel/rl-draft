import type { CareerCopy } from "../copy.career.en";
import type { DeepPartial } from "../i18n/fallback";
import { de, ordinalFr, plural } from "./helpers";

/**
 * French, T2, HQ and matchday: hub, toolbox, sunday, inserts, ceremonies, follow, org sheet, goals, event, series desk, box score, standings, event stats.
 * Owns: hub, toolbox, sunday, inserts, ceremonies, follow, orgSheet, goals, event, gamePlan, seriesDesk, boxScore, standings, eventStats. Read GLOSSARY.md first.
 */

const sign = (n: number): string => (n > 0 ? "+" : "");

/** The investor's run, as the bank's line quotes it (English: partnerRunEn). */
const weeksFr = (n: string | number | undefined): string => `${n} ${plural(Number(n), "semaine", "semaines")}`;
const partnerRunFr = (weeks?: string | number): string => (Number(weeks) > 0 ? ` pendant ${weeksFr(weeks)}` : "");

/** What the next Monday below the floor does (English: nextBreachEn, same params; worded as career.money.ts). */
const nextBreachFr = (p: Record<string, string | number | undefined>): string => {
  if (p.next === "insolvent") {
    if (Number(p.owing) && Number(p.topUpsLeft) === 0)
      return "La banque n'accordera plus de rallonge : le prochain passage sous le plancher met fin à la carrière.";
    if (!Number(p.owing) && Number(p.loansLeft) === 0)
      return "La banque n'ouvrira plus de prêt d'urgence : le prochain passage sous le plancher met fin à la carrière.";
    return "Le prochain passage sous le plancher met fin à la carrière.";
  }
  if (p.next === "restructure") return "";
  if (Number(p.owing)) {
    const left = Number(p.topUpsLeft);
    return `Si vous repassez sous le plancher, la banque accorde une rallonge et la date limite ne bouge pas${left > 0 ? ` (encore ${left === 1 ? "une fois" : `${left} fois`} au maximum)` : ""}.`;
  }
  const term = Number(p.term) > 0 ? `, à rembourser sous ${weeksFr(p.term)}` : "";
  const last = Number(p.loansLeft) === 1 ? " : le dernier qu'elle ouvrira dans cette carrière" : "";
  return Number(p.nextPartner)
    ? `Si le solde passe sous le plancher un lundi, la banque ouvre un prêt d'urgence${term}${last}, et un investisseur ajoute un petit revenu${partnerRunFr(p.partnerRun)}.`
    : `Si le solde passe sous le plancher un lundi, la banque ouvre un prêt d'urgence${term}${last}.`;
};

export const FR_CAREER_HQ: DeepPartial<CareerCopy> = {
  hub: {
    tabTeam: "Votre équipe",
    tabMail: "Actus",
    title: "QG",
    continue: "Continuer",
    continueTo: (label: string) => `Avancer : ${label}`,
    advanceDay: "Avancer d'un jour",
    nowDecision: "Décision requise",
    week: (n: number) => `Semaine ${n}`,
    seasonGoal: "Objectif de la saison",
    form: "Forme",
    chemistry: "Collectif",
    pointsGap: (pts: number) => `${pts} pts sous la barre`,
    pointsSafe: "Au-dessus de la barre",
    pointsLevel: "À égalité avec la barre",
    pointsNone: "Aucun point pour l'instant",
    budget: "Solde",
    news: "L'actu",
    inboxTeaser: "Messagerie",
    emptyStateBody: "Votre premier tournoi est au calendrier",
    play: "Lecture",
    pause: "Pause",
    playHint: (label: string) => `En lecture, prochain arrêt : ${label}`,
    skipToNext: "Passer à la suite",
    transfersAll: "Toutes les régions",
    transfersEmpty: "Aucun mouvement pour l'instant : la liste se remplit pendant le mercato.",
    transfersFa: "Agent libre",
    today: "Aujourd'hui",
    dayOf: (d: number, total: number) => `Jour ${d} sur ${total}`,
    nextStop: (label: string, s: string) => `Prochaine étape : ${label}, ${s}`,
    inviteTitle: (name: string) => `Invitation : ${name}`,
    invitePass: "Décliner",
    squadShortTitle: "Recrutez un joueur",
    squadShortBody: (n: number, event: string) =>
      `Seulement ${n} ${plural(n, "place occupée", "places occupées")} sur 3 avant ${event}. Un agent libre peut signer aujourd'hui, mercato ouvert ou non.`,
    squadShortAbsentTitle: "Aucun remplaçant",
    absenceReasons: { fatigue: "fatigue liée à l'entraînement", illness: "maladie", fitness: "problèmes physiques", media: "journée médias" },
    squadShortAbsentBody: (player: string, event: string, reason?: string) =>
      `${player} est forfait pour ${event} (${reason ?? "problèmes physiques"}) et il n'y a pas de remplaçant. Recrutez-en un pendant un mercato ou renoncez à ce tournoi.`,
    squadShortAbsentSkip: "Renoncer au tournoi",
    squadShortAbsentSkipHint: (event: string) => `${event} : pas d'inscription, pas de points, pas de gains.`,
    squadShortMarket: "Aller au mercato",
    squadShortSquad: "Effectif",
    contractsExpiring: (n: number) => plural(n, `${n} contrat se termine cette saison`, `${n} contrats se terminent cette saison`),
    cashWarningCard: (weeks: number) => `La trésorerie tient environ ${weeks} ${plural(weeks, "semaine", "semaines")} au rythme actuel`,
    backerOpen: (owed: string) => `Prêt d'urgence : ${owed} à rembourser`,
    loanDue: (date: string, weeks: number) =>
      weeks <= 0
        ? `À rembourser ce lundi (${date}).`
        : weeks === 1
          ? `À rembourser lundi prochain, ${date}.`
          : `À rembourser le ${date} (${weeks} semaines).`,
    backerNextBreach: (p: Record<string, string | number>) => nextBreachFr(p),
    // Short like the English "Skip to X": the day card's main button truncates at 375px otherwise.
    skipTo: (label: string) => `Aller à ${label}`,
    skipStop: "Arrêter",
    skipping: (label: string) => `En route vers ${label} : l'actu du jour continue d'arriver`,
    plusDay: "+1 jour",
    squadTitle: "Effectif",
    squadCoach: "Coach",
    growthStalled: "Progression plafonnée",
    trainingTitle: "Entraînement",
    decisionCount: (i: number, n: number) => `${i} sur ${n}`,
    later: "Plus tard",
    alsoDue: "À traiter aussi",
    parked: "En attente",
    dueBy: (date: string) => `avant le ${date}`,
    dueToday: "dernier jour",
    lastDay: "Dernier jour pour répondre. Le calendrier s'arrête jusqu'à votre réponse.",
    standsUntil: (date: string) => `Valable jusqu'au ${date}`,
    decisionKind: {
      event: "Jour de match",
      seasonReview: "Bilan de saison",
      notice: "Avis",
      contractReview: "Revue des contrats",
      squadShort: "Effectif incomplet",
      insert: "Décision de la semaine",
      invite: "Invitation",
      training: "Plan d'entraînement",
      bid: (player: string) => `Offre pour ${player}`,
      trade: (player: string) => `Échange : ${player}`,
      sponsor: "Offres de sponsors",
      sunday: "Lancer le dimanche",
      follow: "Sans vous",
      board: "La direction",
      post: "Message aux fans",
    },
    noticeTitle: "Un avis vous attend",
    sponsorSeeOffers: "Voir les offres",
    squadShortSkip: "Renoncer à ce régional",
    squadShortSkipHint: (event: string) => `${event} : pas d'inscription, pas de points, pas de gains.`,
    cardStarter: "Titulaire",
    cardReserve: "Remplaçant",
    cardSignHint: "Recrutez un joueur",
    cardUntil: (season: string) => `Jusqu'en ${season}`,
    cardEndsIn: (weeks: number) => (weeks <= 0 ? "Part à l'intersaison" : weeks === 1 ? "Fin dans 1 semaine" : `Fin dans ${weeks} semaines`),
    cardFinalSeason: "Dernière saison",
    nextRegional: (ordinal: number, week: number) => `Prochain régional (R${ordinal}, semaine ${week})`,
    financeDebtBacker: (owed: string) => `Prêt d'urgence ${owed}`,
    openEvent: "Ouvrir le tournoi",
    prizeFact: (amount: string) => `Dotation de ${amount}`,
    openReview: "Ouvrir le bilan",
    signReserve: "Signer un remplaçant",
    hireCoach: "Engager un coach",
  },

  toolbox: {
    title: "Boîte à outils",
    open: "Progression complète dans Finances",
    active: "Actif",
    owned: "Acquis",
    next: "À acheter",
    none: "Rien à acheter pour l'instant : la réputation ouvre la boîte à outils.",
    after: (name: string) => `Après ${name}`,
    used: "Utilisé ce split",
    superseded: "Remplacé par le palier suivant",
    training: (pct: number) => `+${pct} % à l'entraînement`,
    buff: (n: number) => `+${n} ${plural(n, "niveau", "niveaux")} de bonus d'équipe`,
    rating: (n: string) => `+${n} à la note d'équipe`,
    chemistry: "un bonus de collectif",
    stats: "+5 Sang-froid, +5 Régularité",
    permanent: "Permanent",
    until: (date: string) => `Jusqu'au ${date}`,
    nextEvent: "Le prochain tournoi officiel",
    weekly: (amount: string) => `${amount} par semaine, jusqu'à résiliation`,
    upkeep: (amount: string) => `entretien ${amount} par semaine`,
    free: "Gratuit : avantage sponsor",
    discount: (pct: number) => `−${pct} % de remise sponsor`,
    buy: "Acheter",
    hire: "Engager",
    refusal: {
      locked: "Verrouillé : il faut plus de réputation, ou d'abord le palier précédent.",
      funds: "Pas assez d'argent au-dessus du plancher.",
      loanActive: "Impossible tant que le prêt d'urgence est ouvert.",
      loanRunway: "Impossible tant que le prêt d'urgence n'est pas remboursé : cela réduirait l'autonomie.",
      used: "Déjà utilisé ce split.",
      maxed: "La progression est complète.",
      blocked: "La carrière est terminée.",
      other: "Achat impossible pour le moment.",
    },
    unlockTitle: "Nouveau dans la boîte à outils",
    available: "Améliorations disponibles",
    newTag: "Nouveau",
    unlockKicker: "Débloqué",
    benefits: "Avantages",
    close: "Fermer",
  },

  standings: {
    title: "Classement",
    majorLine: "Barre du Major",
    worldsLine: "Barre des Worlds",
    ptsShort: "pts",
    regionLabel: "Région",
    worldsField: "Plateau des Worlds",
    openSeat: "Place libre",
    ownPlace: "Votre place",
    titlesTab: "Titres",
  },

  inserts: {
    kinds: { random: "Imprévu", sponsor: "Demande du sponsor", training: "Choix d'entraînement" },
    expires: "Décidez aujourd'hui : l'occasion passe avec la journée.",
    fx: {
      rep: (n: number) => `${sign(n)}${n} rép.`,
      chemistry: "+ collectif",
      training: (w: number) =>
        `${sign(w)}${w} ${plural(w, "semaine", "semaines")} d'entraînement`,
      none: "Aucun effet",
      money: "Argent",
      trainingWeeks: (w: number) => `${sign(w)}${w} sem.`,
    },
    items: {
      "ins-showmatch": {
        title: "Un streamer veut un showmatch",
        body: "Une invitation arrive pour un match amical en stream. Le cachet est convenu, mais l'effectif devrait sacrifier un après-midi d'entraînement.",
        a: "Le jouer",
        b: "Décliner",
      },
      "ins-5050-showmatch": {
        title: "Une invitation de 50/50",
        body: "50/50 organise un showmatch et aimerait voir votre structure à l'antenne. Un cachet à la clé et un nouveau public à conquérir ; le staff devra décaler un après-midi d'entraînement.",
        a: "Rejoindre le showmatch 50/50",
        b: "Garder le planning d'entraînement",
      },
      "ins-duds-showmatch": {
        title: "Duds Melow vous invite à un showmatch en stream",
        body: "Duds Melow organise un showmatch avec la communauté et a invité votre effectif. Les joueurs sont partants, et le cachet aide ; il faudrait écourter l'entraînement ce jour-là.",
        a: "Accepter l'invitation de Duds Melow",
        b: "Passer son tour",
      },
      "ins-charity-cup": {
        title: "Une coupe caritative",
        body: "Une coupe caritative locale veut votre structure sur l'affiche. Cela coûte un peu, mais rapporte de la sympathie.",
        a: "Y participer",
        b: "Décliner",
      },
      "ins-pc-dies": {
        title: "Un PC lâche en pleine semaine",
        body: "L'un des PC de tournoi a rendu l'âme. Remplacez-le maintenant, ou empruntez-en un de rechange et perdez du temps d'entraînement.",
        a: "Le remplacer",
        b: "Emprunter un PC",
      },
      "ins-fan-meetup": {
        title: "Les fans demandent une rencontre",
        body: "Les fans veulent une rencontre après l'entraînement. Un petit coût, un peu de réputation.",
        a: "L'organiser",
        b: "Pas cette semaine",
      },
      "ins-media-day": {
        title: "Demande de journée médias",
        body: "La presse veut une journée médias complète avec le roster. Bon pour l'image, une séance en moins.",
        a: "Journée médias complète",
        b: "Le strict minimum",
      },
      "ins-sponsor-content": {
        title: "Votre sponsor veut une journée de contenu",
        body: "Le sponsor demande une journée de contenu avec les joueurs. Ça rapporte, et c'est l'entraînement qui paie.",
        a: "Tourner les vidéos",
        b: "Décliner poliment",
      },
      "ins-sponsor-jersey": {
        title: "Séance photo pour le nouveau maillot",
        body: "Le sponsor veut dévoiler le nouveau maillot au prochain tournoi, avec une séance photo. De l'argent vite gagné et un peu de réputation.",
        a: "Faire la présentation",
        b: "Passer",
      },
      "ins-rest-request": {
        title: "Un titulaire demande une semaine plus légère",
        body: "L'effectif est fatigué. Des séances plus légères préservent le moral ; insister garde le rythme.",
        a: "Alléger la semaine",
        b: "Insister",
      },
      "ins-lan-bootcamp": {
        title: "Une salle LAN propose un bootcamp à petit prix",
        body: "Une salle LAN du coin propose à l'effectif un week-end sous le même toit, à prix forfaitaire.",
        a: "Réserver",
        b: "Décliner",
      },
      "ins-coach-clinic": {
        title: "Le coach propose un atelier",
        body: "Le coach veut organiser un atelier ciblé cette semaine : un petit coût, un vrai pas en avant.",
        a: "Lancer l'atelier",
        b: "Pas maintenant",
      },
    },
  },

  event: {
    placementLabel: "Place",
    rewardsTable: "Récompenses par place",
    communityLineup: (n: number) => `Votre composition ${n}v${n}`,
    communitySeat: (n: number) => `Joueur ${n}`,
    format: "Format",
    formatSwiss: "Swiss à 16 équipes → top 8 en double élimination",
    formatSingle: "Élimination directe à 8 équipes",
    formats: {
      stage: { swiss: "Phase suisse", groups4: "Phase de groupes", gsl8: "Phase de groupes", none: "Premiers tours" },
      stageShort: {
        swiss: "Swiss à 16 équipes",
        groups4: "4 groupes de 4",
        gsl8: "2 groupes de 8 en double élimination",
        none: "Double élimination à 16 équipes",
      },
      bracketShort: {
        double8: "top 8 en double élimination",
        single8: "top 8 en élimination directe",
        hybrid8: "tableau hybride du top 8",
        hybrid12: "tableau hybride du top 12",
        single12: "top 12 en élimination directe",
        double16: "les huit derniers le dimanche",
        double24: "les huit derniers le dimanche",
        round: "une série de ligue",
        single4: "top 4 en élimination directe",
      },
      bracketSub: {
        double8: "Top 8 en double élimination",
        single8: "Top 8 en élimination directe",
        hybrid8: "Tableau hybride du top 8",
        hybrid12: "Tableau hybride du top 12",
        single12: "Top 12 en élimination directe",
        double16: "Les huit derniers de la double élimination",
        double24: "Les huit derniers de la double élimination",
        round: "Une série de ligue",
        single4: "Top 4 en élimination directe",
      },
      stageRule: {
        swiss: "Trois victoires pour se qualifier, trois défaites pour sortir.",
        groups4: "Chacun affronte tout son groupe. Les égalités se règlent au classement.",
        gsl8: "Deux victoires pour se qualifier, deux défaites pour sortir. Quatre équipes passent dans chaque groupe.",
        none: "Tout le monde commence dans le tableau supérieur. Deux défaites et c'est fini.",
      },
      bracketRule: {
        double8: "Double élimination, avec une série pour la troisième place.",
        single8: "Une défaite et c'est fini. La grande finale se joue en une série.",
        hybrid8: "Une victoire dans le tableau supérieur mène en demi-finales, une défaite en quarts. Le tableau inférieur se joue en élimination directe.",
        hybrid12: "Les vainqueurs de groupe commencent dans le tableau supérieur. Les deuxièmes et troisièmes jouent le tableau inférieur, avec un tour à élimination directe de plus.",
        single12: "Les vainqueurs de groupe vont directement en quarts de finale. Les deuxièmes et troisièmes jouent le premier tour.",
        double16: "La grande finale se joue en une série.",
        double24: "Les têtes de série 1 à 8 commencent au deuxième tour. Deux défaites et c'est fini. La grande finale se joue en une série.",
        round: "Une série contre l'adversaire de la semaine. Le résultat compte au classement de la ligue.",
        single4: "Les quatre premiers du classement. Une défaite et c'est fini.",
      },
      hybridEntry: {
        swiss: "Les quatre premiers de la phase suisse commencent dans le tableau supérieur, les quatre autres dans le tableau inférieur.",
        groups4: "Les vainqueurs de groupe commencent dans le tableau supérieur, les deuxièmes dans le tableau inférieur.",
        gsl8: "Les équipes qualifiées à 2-0 commencent dans le tableau supérieur, celles qualifiées à 2-1 dans le tableau inférieur.",
        none: "",
      },
      stageComplete: { swiss: "Phase suisse terminée", groups4: "Phase de groupes terminée", gsl8: "Phase de groupes terminée", none: "Samedi terminé" },
      eliminatedIn: { swiss: "Élimination en phase suisse", groups4: "Élimination en phase de groupes", gsl8: "Élimination en phase de groupes", none: "Élimination le samedi" },
      stageExit: { swiss: "Sortie en phase suisse", groups4: "Sortie en phase de groupes", gsl8: "Sortie en phase de groupes", none: "Sortie au 1er tour du tableau inférieur" },
      simStage: { swiss: "Simuler la phase suisse", groups4: "Simuler les groupes", gsl8: "Simuler les groupes", none: "Simuler le samedi" },
      sundayField: (n: number): string => (n === 12 ? "Les douze qualifiés" : "Les huit qualifiés"),
      lastEight: "Les huit derniers",
      side: { upper: "Tableau supérieur", lower: "Tableau inférieur", bye: "Direct en quarts de finale", round1: "Premier tour" },
      group: (letter: string) => `Groupe ${letter}`,
      groupStandings: "Classement du groupe",
      openDouble: (teams: number) => `Double élimination à ${teams} équipes`,
      stageRuleDouble24: "Les têtes de série 1 à 8 attendent au deuxième tour, les seize autres jouent le premier. Deux défaites et c'est fini.",
      openingKnockout: "8 équipes, élimination directe. Une défaite et c'est fini, trois victoires donnent le titre.",
      eightTeams: (rule: string) => `8 équipes. ${rule}`,
      bracketRuleCup: "Un duel, une série. Le vainqueur passe au tour suivant, le perdant sort de la Cup.",
    },
    yourSeed: (n: number) => `Tête de série #${n}`,
    watch: "Suivre en direct",
    instant: "Résultat immédiat",
    decideFirst: "Une décision passe avant",
    toDecision: "Aller à la décision",
    simToEnd: "Simuler jusqu'au bout",
    skipSeries: "Passer la série",
    lineupLocked: "Composition verrouillée pour le tournoi",
    roundLabel: (n: number) => `Tour ${n}`,
    swissStage: "Phase suisse",
    playoffs: "Playoffs",
    semifinal: "Demi-finale",
    quarterfinal: "Quart de finale",
    upperBracket: "Tableau supérieur",
    lowerBracket: "Tableau inférieur",
    game: (n: number) => `Manche ${n}`,
    goal: "BUT",
    overtime: "PROLONGATION",
    goldenGoal: "BUT EN OR",
    gameClock: "Chrono",
    playByPlay: "Le fil du match",
    seriesTag: "Série",
    matchPoint: "Balle de match",
    deciding: "Manche décisive",
    upset: "EXPLOIT",
    seriesWin: (name: string) => `${name} remporte la série`,
    sweep: "Sweep parfait",
    reverseSweep: "REVERSE SWEEP",
    eliminated: "Hors course",
    advancing: "En route pour le tour suivant",
    champion: (name: string) => `${name} : CHAMPIONS`,
    earned: "Gains",
    unavailableNotice: (player: string) => `${player} ne peut pas jouer ce tournoi. Un remplaçant prend sa place.`,
    speed: "Vitesse",
    standings: "Classement",
    bracket: "Tableau",
    matchCenter: "Centre de match",
    throughRound: (n: number) => `Après le tour ${n}`,
    record: "V-D",
    gameDiff: "Diff.",
    advancedTag: "Qualif.",
    eliminatedTag: "Élim.",
    liveTag: "DIRECT",
    nextUp: "À suivre",
    digestPlacement: "Place",
    digestPrize: "Gains",
    digestPlayerShare: (s: string) => `Part des joueurs −${s}`,
    digestPoints: "Points de saison",
    digestRep: "Réputation",
    digestRepUnderdog: "Un parcours d'outsider : la scène le remarque",
    continueToHq: "Retour au QG",
    continueToReview: "Bilan de saison",
    fieldTitle: "Le plateau",
    avgOvr: "OVR moyen",
    formatQualifier: (teams: number, slots: number, wins: number, regional: string) =>
      `Swiss à ${teams} équipes, les ${slots} qui atteignent ${wins} victoires se qualifient pour ${regional}, dimanche`,
    formatTwoDay: (teams: number, playoffTeams: number) =>
      `Samedi : Swiss à ${teams} équipes, Dimanche : top ${playoffTeams} en double élimination`,
    championshipSunday: "Dimanche des finales",
    weekendTitle: "Le week-end",
    entryQualified: "Qualification obtenue",
    entryDirect: "Place directe",
    spots: "Places",
    qualifiedTag: "Q",
    qualifiedTagHint: "Via les qualifications du samedi",
    simSwiss: "Simuler la phase suisse",
    qualified: "Qualification",
    eliminatedTitle: "Élimination",
    qualifiedForSunday: "Qualification pour dimanche",
    eliminatedInSwiss: "Élimination en phase suisse",
    qualifiedFor: (regional: string) => `Direction ${regional}, dimanche`,
    regionalWithoutYou: (regional: string) => `${regional} se joue dimanche sans vous`,
    throughToSunday: "Direction le dimanche des finales",
    seedLocks: "Votre tête de série sera fixée à la fin du dernier tour de la phase suisse",
    sundayWithoutYou: "Les playoffs du dimanche se joueront sans vous",
    swissComplete: "Phase suisse terminée",
    playoffEight: "Les huit qualifiés",
    continueToSunday: "Passer au dimanche des finales",
    continueToSundayShort: "Passer à dimanche",
    sundayOpener: (opp: string, seed: number, oppSeed: number) =>
      `Tête de série #${seed} : premier match contre ${opp} (#${oppSeed})`,
    sundaySpectating: "Élimination en phase suisse : le titre se joue sans vous aujourd'hui",
    startNow: "Commencer",
    startPlayoffs: "Lancer les playoffs",
    swissRecord: "Bilan",
    onToSunday: "Cap sur dimanche",
    seeResults: "Voir les résultats",
    seeSwissResult: "Voir le résultat de la phase suisse",
    otherResults: "Autres résultats",
  },

  sunday: {
    today: "Aujourd'hui",
    tomorrow: "Demain",
    qualifiedLine: "Via les qualifications du samedi",
    seedLine: (seed: number, record: string) => `Tête de série #${seed}, phase suisse ${record}`,
    fieldLabel: "Le plateau du dimanche",
    briefingTitle: "Briefing du coach",
    briefingHint: "Briefing et bootcamp cumulés : +2 de note au maximum",
    championshipBriefing: { keep: "Préparation équilibrée", recover: "Être au top en grande finale", prepare: "Gagner les premiers tours" },
    effectChampionship: (q: number, s: number, o: number, f: number) =>
      `Quarts ${sign(q)}${q} ; demies ${sign(s)}${s} ; autres tours ${sign(o)}${o} ; grande finale ${sign(f)}${f}.`,
    briefing: {
      keep: "Continuité",
      recover: "Récupération",
      prepare: "Analyser la phase suisse",
    },
    effectContinuity: (n: number) => `+${n} de note d'équipe dans chaque série ; aucun risque en plus.`,
    effectTradeoff: (first: number, later: number) => `${sign(first)}${first} en phase suisse ; ${sign(later)}${later} en playoffs.`,
    start: "Lancer le dimanche",
    startHint: "Avance d'un jour. Ni entraînement ni paie le dimanche.",
    briefingChip: (label: string) => `Briefing, ${label}`,
    outTitle: "Le dimanche des finales sans vous",
    outLine: (record: string) => `Élimination en phase suisse (${record}). Les huit qualifiés jouent pour le titre.`,
    watch: "Suivre le dimanche",
    withoutYouTitle: (event: string) => `${event} sans vous`,
    whoQualified: "Issus des qualifications du samedi",
    resultsInTitle: (event: string) => `${event} : les résultats sont tombés`,
  },

  follow: {
    games: "Matchs",
    swissStandings: "Classement de la phase suisse",
    kicker: "Depuis les tribunes",
    field: "Le plateau",
    swissRound: (n: number) => `Phase suisse, tour ${n}`,
    results: "Résultats finaux",
    champion: "Champion",
    nextRound: "Tour suivant",
    pause: "Pause",
    play: "Lecture",
    skipToResults: "Passer aux résultats",
    backToHq: "Retour au QG",
    nothing: "Aucun tournoi à suivre",
    progress: (n: number, total: number) => `Tour ${n} sur ${total}`,
    teams: (n: number) => `${n} ${plural(n, "équipe", "équipes")}`,
  },

  ceremonies: {
    seasonReview: "Bilan de saison",
    seasonGrade: (g: string) => `Note de saison : ${g}`,
    grade: "Note",
    devRecap: "Progression de l'effectif",
    nextSeason: "Avant la prochaine saison",
    rank: "Dans la région",
    results: "Podiums",
    prize: "Gains",
    worldsChampion: (name: string) => `Champions du monde : ${name}`,
    finalWhistle: "Coup de sifflet final",
    finalWhistleBody: (season: string) => `La saison ${season} s'achève ici. Vous pouvez continuer dans l'ère sans fin.`,
    insolvencyTitle: "Insolvabilité",
    insolvencyBody: "Les comptes sont passés sous le plancher une fois de trop.",
    insolvencyBodyDeadline: "Le prêt d'urgence a atteint sa date limite et le solde ne permettait pas de le couvrir.",
    legacyTitle: "Héritage de la carrière",
    legacyGrade: { legend: "Légende", contender: "Prétendant", challenger: "Challenger", journeyman: "Artisan" },
    retire: "Se retirer",
    retireDesc: "La carrière est archivée : trophées et historique restent consultables.",
    infinite: "Ère sans fin",
    infiniteDesc: "L'histoire est désormais générée.",
    infiniteExplainer: "À partir de 2027, le monde est généré : de jeunes joueurs arrivent, les vétérans prennent leur retraite.",
    defendTitle: "Défendre le titre",
    seasonTab: "La saison",
    nextTab: "La saison prochaine",
    seasonResults: "Résultats",
    inRegion: (n: number, region: string) => `${ordinalFr(n)} en ${region}`,
    place: (n: number) => ordinalFr(n),
    startSeason: (season: string) => `Commencer ${season}`,
    growthSince: "Cette saison",
  },

  goals: {
    reward: (n: number) => `+${n} de réputation au bilan`,
    reachMajor: "Atteindre un Major",
    regionalTop4: "Un top 4 en régional",
    majorTop8: "Un top 8 en Major",
    majorTop4: "Un top 4 en Major",
    qualifyWorlds: "Se qualifier pour les Worlds",
    worldsTop4: "Un top 4 aux Worlds",
    winMajor: "Remporter un Major",
    winWorlds: "Remporter les Worlds",
    model: (kind: string, count: number, place: number): string => {
      switch (kind) {
        case "enterEvents":
          return `Disputer ${count} ${plural(count, "tournoi", "tournois")} sur un split`;
        case "regionalReach":
          return count === 1 ? "Atteindre un régional" : `Atteindre ${count} régionaux sur un même split`;
        case "regionalFinish":
          if (place <= 1) return count === 1 ? "Remporter un régional" : `Remporter ${count} régionaux sur un même split`;
          return count === 1 ? `Un top ${place} en régional` : `Top ${place} dans ${count} régionaux d'un même split`;
        case "majorQualify":
          return "Atteindre un Major";
        case "majorFinish":
          return place <= 1 ? "Remporter un Major" : `Un top ${place} en Major`;
        default:
          return "";
      }
    },
    repRisk: (n: number) => `Votre réputation l'exige (−${n} en cas d'échec)`,
    season: (kind: string, count: number, place: number): string => {
      switch (kind) {
        case "cupFinal":
          return count === 1 ? "Atteindre une finale de Community Cup" : `Atteindre ${count} finales de Community Cup`;
        case "cupWin":
          return count === 1 ? "Remporter une Community Cup" : `Remporter ${count} Community Cups`;
        case "regionalReach":
          return count === 1 ? "Jouer le dimanche d'un régional" : `Jouer le dimanche de ${count} régionaux`;
        case "regionalFinish":
          if (place <= 1) return count === 1 ? "Remporter un régional" : `Remporter ${count} régionaux`;
          return count === 1 ? `Un top ${place} en régional` : `Top ${place} dans ${count} régionaux`;
        case "majorQualify":
          return count === 1 ? "Se qualifier pour un Major" : count === 3 ? "Se qualifier pour les trois Majors" : `Se qualifier pour ${count} Majors`;
        case "majorFinish":
          if (place <= 1) return count === 1 ? "Remporter un Major" : `Remporter ${count} Majors`;
          return count === 1 ? `Un top ${place} en Major` : `Top ${place} dans ${count} Majors`;
        case "worldsQualify":
          return "Se qualifier pour les Worlds";
        case "worldsFinish":
          return place <= 1 ? "Remporter les Worlds" : `Un top ${place} aux Worlds`;
        default:
          return "";
      }
    },
    seasonTotal: (kind: string, count: number, place: number, total: number): string => {
      switch (kind) {
        case "regionalReach":
          return count === 1 ? "Jouer le dimanche d'un régional" : `Jouer le dimanche de ${count} des ${total} régionaux`;
        case "regionalFinish":
          if (place <= 1) return count === 1 ? "Remporter un régional" : `Remporter ${count} des ${total} régionaux`;
          return count === 1 ? `Un top ${place} en régional` : `Top ${place} dans ${count} des ${total} régionaux`;
        case "majorQualify":
          return count === 1
            ? "Se qualifier pour un Major"
            : count >= total
              ? `Se qualifier pour les ${total} Majors`
              : `Se qualifier pour ${count} des ${total} Majors`;
        case "majorFinish":
          if (place <= 1) return count === 1 ? "Remporter un Major" : `Remporter ${count} des ${total} Majors`;
          return count === 1 ? `Un top ${place} en Major` : `Top ${place} dans ${count} des ${total} Majors`;
        case "worldsQualify":
          return "Se qualifier pour les Worlds";
        case "worldsFinish":
          return place <= 1 ? "Remporter les Worlds" : `Un top ${place} aux Worlds`;
        case "cupFinal":
          return count === 1 ? "Atteindre une finale de Community Cup" : `Atteindre ${count} finales de Community Cup`;
        case "cupWin":
          return count === 1 ? "Remporter une Community Cup" : `Remporter ${count} Community Cups`;
        default:
          return "";
      }
    },
    role: { target: "Objectif", stretch: "Ambition" },
    deadline: {
      lastCup: "Dernière chance : l'ultime Community Cup",
      lastRegional: "Dernière chance : le dernier régional du Split 3",
      majorField: "Tranché quand le plateau du Major du Split 3 est connu",
      majorFinal: "Dernière chance : le Major du Split 3",
      worldsField: "Tranché quand le plateau des Worlds est connu",
      worldsFinal: "Dernière chance : les Worlds",
      leagueSeats: "Tranché quand les places en ligue sont attribuées",
      leagueEnd: "Dernière chance : la dernière journée de ligue",
      london: "Dernière chance : Londres",
      finaleField: "Tranché quand le plateau de la Club Finale est connu",
      finaleFinal: "Dernière chance : la Club Finale",
      pyrCup: "Dernière chance : la finale de la Regional Cup",
      pyrSeries: "Dernière chance : la dernière étape des Regional Series",
      pyrSeriesFinals: "Tranché quand le plateau des Finales des Series est connu",
      chalPlayoffs: "Dernière chance : les playoffs de la Challenger",
    },
    status: { done: "Accompli", open: "En jeu", out: "Hors de portée", met: "Atteint", missed: "Manqué" },
    left: (n: number, kind: string): string => {
      if (kind === "cupFinal" || kind === "cupWin") return plural(n, `${n} coupe restante`, `${n} coupes restantes`);
      if (kind === "majorQualify" || kind === "majorFinish") return plural(n, `${n} Major restant`, `${n} Majors restants`);
      if (kind === "worldsQualify" || kind === "worldsFinish") return "Worlds encore en jeu";
      return plural(n, `${n} régional restant`, `${n} régionaux restants`);
    },
    splitLeft: (n: number) => plural(n, `${n} split restant`, `${n} splits restants`),
    missCost: (n: number) => `En cas d'échec : −${n} rép.`,
    noCost: "Aucune réputation en jeu",
    why: {
      rank: (rank: number, teams: number) => `#${rank} sur ${teams} dans votre région`,
      stage: { founding: "Saison fondatrice", rising: "Structure en progression", established: "Structure établie" },
      money: { tight: "Budget serré : objectif allégé", flush: "Budget confortable : objectif relevé" },
      last: { met: "Dernier objectif atteint : relevé", missed: "Dernier objectif manqué : allégé" },
    },
    club: (kind: string, count: number, place: number, matchday = false): string => {
      if (matchday && kind === "regionalReach") return count === 1 ? "Jouer une journée de ligue" : `Jouer ${count} journées de ligue`;
      if (matchday && kind === "regionalFinish") return count === 1 ? "Gagner une journée de ligue" : `Gagner ${count} journées de ligue`;
      switch (kind) {
        case "cupFinal": return count === 1 ? "Atteindre une finale de Community Cup" : `Atteindre ${count} finales de Community Cup`;
        case "cupWin": return count === 1 ? "Remporter une Community Cup" : `Remporter ${count} Community Cups`;
        case "regionalReach": return "Avoir une place en ligue";
        case "regionalFinish": return place <= 1 ? "Remporter la ligue" : `Finir la ligue dans le top ${place}`;
        case "majorQualify": return count >= 2 ? "Atteindre Londres et finir la ligue dans le top 6" : "Atteindre Londres ou finir la ligue dans le top 6";
        case "majorFinish": return place <= 1 ? "Remporter Londres" : `Un top ${place} à Londres`;
        case "worldsQualify": return "Se qualifier pour la Club Finale";
        case "worldsFinish": return place <= 1 ? "Remporter la Club Finale" : `Un top ${place} à la Club Finale`;
        case "clubCup":
          if (place <= 1) return "Remporter la Regional Cup";
          if (place === 2) return "Atteindre la finale de la Regional Cup";
          if (place === 4) return "Atteindre les demi-finales de la Regional Cup";
          if (place === 8) return "Atteindre les quarts de finale de la Regional Cup";
          return `Atteindre les ${place} derniers de la Regional Cup`;
        case "clubSeries": return place > 1 ? "Atteindre les Finales des Regional Series" : count === 1 ? "Gagner une étape des Regional Series" : `Gagner ${count} étapes des Regional Series`;
        case "clubChal": return place <= 1 ? "Remporter la Challenger League ou obtenir une place en ligue" : `Un top ${place} en Challenger League ou une place en ligue`;
        default: return "";
      }
    },
    leftClub: (n: number, kind: string, matchday = false): string => {
      if (matchday) return plural(n, `${n} journée restante`, `${n} journées restantes`);
      if (kind === "cupFinal" || kind === "cupWin") return plural(n, `${n} coupe restante`, `${n} coupes restantes`);
      if (kind === "majorQualify") return plural(n, `${n} place encore libre`, `${n} places encore libres`);
      if (kind === "majorFinish") return "Londres reste à jouer";
      if (kind === "worldsQualify" || kind === "worldsFinish") return "Club Finale encore en jeu";
      if (kind === "clubCup") return "La Cup continue";
      if (kind === "clubSeries") return n > 1 ? `${n} étapes restantes` : "Regional Series encore en jeu";
      if (kind === "clubChal") return "Challenger League encore en jeu";
      return "Ligue encore en jeu";
    },
  },

  orgSheet: {
    roster: "Roster",
    coach: "Coach",
    noCoach: "Pas de coach",
    points: "Points de saison",
    viewTeam: "Voir l'équipe",
    prestige: (n: number) => `Prestige ${n}`,
    localHint:
      "Une équipe amateur de la scène régionale : elle dispute les Community Cups et les qualifications du samedi, et ses points régionaux comptent dans la course aux Majors et aux Worlds.",
  },

  gamePlan: {
    title: "Plan de jeu",
    axes: { game: "Style de jeu", plays: "Actions" },
    axisHelp: {
      game: "Le pressing a l'avantage sur l'équilibré, l'équilibré sur le contre, le contre sur le pressing.",
      plays: "Les démolitions ont l'avantage sur les passes, les passes sur les actions solo, les actions solo sur les démolitions.",
    },
    styles: { pressure: "Pressing", balanced: "Équilibré", counter: "Contre", demos: "Démolitions", passing: "Passes", solo: "Solo" },
    lines: {
      pressure: "Une ligne haute et des duels précoces. Le ballon reste dans leur camp.",
      balanced: "Un attaque, un soutient, un reste derrière.",
      counter: "L'équipe recule, récupère le ballon et part dans l'espace.",
      demos: "Le deuxième homme démolit un défenseur pour ouvrir le but.",
      passing: "Centres et remises jusqu'à trouver un tireur libre.",
      solo: "Le porteur du ballon provoque : dribbles, flicks, aériennes.",
    },
    beats: "Avantage sur",
    losesTo: "Désavantage contre",
    proficiency: "Maîtrise",
    proficiencyHelp: "Le niveau des trois titulaires dans ce style. L'entraînement et les matchs le font monter ; un style que personne ne travaille s'oublie peu à peu.",
    levels: ["En apprentissage", "Solide", "À l'aise", "Maîtrisé"],
    paceTo: (level: string, weeks: number) => `${level} dans environ ${weeks} ${plural(weeks, "semaine", "semaines")}`,
    paceDown: "En baisse : aucune séance cette semaine",
    train: "Entraînement",
    adapt: (name: string) => `${name} peut l'adapter à l'adversaire`,
    adaptCaptain: "Le capitaine peut l'adapter à l'adversaire",
    adaptHelp: "Dans les séries que vous passez et entre les manches. Désactivé, l'équipe joue toujours ce plan.",
    locked: "Le plan pourra changer à la fin de cette série.",
    board: (game: string, plays: string) => `L'équipe sur le terrain : ${game}, ${plays}`,
  },

  seriesDesk: {
    planTitle: "Votre plan",
    phoneViews: { plan: "Plan", field: "Sur le terrain", rival: "Adversaire" },
    risk: "Risque",
    risks: { safe: "Prudent", standard: "Normal", aggressive: "À fond" },
    shutDown: "Neutraliser",
    free: "Personne",
    markNote: (name: string) => `Prive ${name} de ses actions décisives, mais mobilise une partie de votre défense.`,
    coachPick: "Coach",
    captainPick: "Capitaine",
    board: {
      riskHelp: "Comparez l'amplitude autour du centre. Les pointillés délimitent la plage du réglage Normal.",
      edge: "Avantage par manche",
      edgeWords: { big: "Gros avantage", small: "Léger avantage", even: "Neutre", cost: "Léger coût", bigCost: "Gros coût" },
      swing: "Amplitude",
    },
    plan: {
      own: "Notre plan",
      or: "ou",
      theirs: "Leur jeu",
      reset: "Revenir à notre plan",
      unknown: "Pas encore connu",
      edgeHelp: "Ce que chaque style vaut par manche face au leur : le duel de styles, la maîtrise de vos trois joueurs et ce que l'étude de la semaine a trouvé.",
    },
    play: "Jouer la série",
    skip: "Passer au résultat",
    pause: "Pause",
    resume: "Reprendre",
    speed: "Vitesse",
    skipGame: "Passer la manche",
    skipGameShort: "Partie",
    skipSeriesShort: "Série",
    skipSeries: "Passer la série",
    gameOf: (n: number, bo: number) => `Manche ${n}, BO${bo}`,
    series: (a: number, b: number) => `Série ${a}-${b}`,
    timeout: "Temps mort",
    timeoutCalled: "Temps mort demandé",
    timeoutUsed: "Temps mort utilisé",
    seriesWon: "Série gagnée",
    seriesLost: "Série perdue",
    continue: "Continuer",
    noGoalsYet: "Aucun but pour l'instant.",
    final: "Terminé",
    goalLine: (scorer: string, a: number, b: number) => `But ${de(scorer)}, ${a}-${b}`,
    clock: "Chrono",
    strip: { shots: "Tirs", saves: "Arrêts", assists: "Passes déc.", demos: "Démos", score: "Points" },
    games: (list: string) => (list.includes(" ") ? `les manches ${list}` : `la manche ${list}`),
    and: "et",
    lineEdge: (games: string, won: number) => `Votre plan a pris le dessus sur le leur dans ${games}, et vous en avez gagné ${won}.`,
    lineEdgeLost: (games: string) =>
      `Votre plan a pris le dessus sur le leur dans ${games}, mais ${games.startsWith("la ") ? "cette manche a tourné" : "ces manches ont tourné"} en leur faveur.`,
    lineEdgeAll: (won: number, n: number) => `Votre plan a pris le dessus sur le leur à chaque manche. Vous en avez gagné ${won} sur ${n}.`,
    lineSwitch: (games: string, to: string) => `Votre plan a pris le dessus sur le leur dans ${games}, puis ils sont passés à : ${to}.`,
    lineAgainst: (games: string) => `Leur plan a pris le dessus sur le vôtre dans ${games}.`,
    lineNeutral: "Aucun des deux plans n'a pris le dessus.",
    lineTimeout: (game: number) => `Le temps mort avant la manche ${game} a cassé leur dynamique.`,
    lineTimeoutEmpty: (game: number) => `Le temps mort avant la manche ${game} n'avait aucune dynamique à casser.`,
  },

  eventStats: {
    title: "Vos joueurs",
    event: "Ce tournoi",
    last: "Dernière série",
    empty: "Les stats apparaissent après votre première série.",
  },

  boxScore: {
    title: "Feuille de match",
    series: "Série",
    game: (n: number) => `M${n}`,
    gameLabel: (n: number) => `Manche ${n}`,
    player: "Joueur",
    goals: "B",
    assists: "PD",
    saves: "Arr",
    shots: "T",
    score: "Pts",
    rating: "Note",
    games: "MJ",
    mvp: "MVP",
    moments: "Moments clés",
    legend: "B buts, PD passes décisives, Arr arrêts, T tirs, Pts score, Note sur 10",
    seasonTitle: "Stats de la saison",
    gamesPlayed: (n: number) => plural(n, `${n} manche`, `${n} manches`),
    seasonEmpty: "Aucune série jouée cette saison.",
    perGame: "Par manche",
    formerPlayer: "Ancien joueur",
    cols: { games: "Manches", goals: "Buts", assists: "Passes décisives", saves: "Arrêts", shots: "Tirs", score: "Score", rating: "Note" },
  },
};
