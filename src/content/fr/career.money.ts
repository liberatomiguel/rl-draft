import type { CareerCopy, MoneyNoticeText } from "../copy.career.en";
import { noticeRows } from "../copy.career.en";
import type { DeepPartial } from "../i18n/fallback";
import { ordinalFr, plural } from "./helpers";

/**
 * French, T2, finances and the money notices (plus the sponsor flavour lines below).
 * Owns: finances, moneyNotice. Read GLOSSARY.md first.
 *
 * Terms: floor = le plancher; breach = un passage sous le plancher; deadline =
 * la date limite; instalment = une échéance; top-up = une rallonge; the books =
 * les comptes. "Emergency Backer" (rc.31 to rc.33) keeps its English name: it
 * only appears in legacy saves, from before French existed.
 */

type P = Record<string, string | number | undefined>;

/** "1 semaine", "3 semaines". */
const weeksFr = (n: string | number | undefined): string => `${n} ${plural(Number(n), "semaine", "semaines")}`;

/** "1 lundi", "3 lundis". */
const mondaysFr = (n: string | number | undefined): string => `${n} ${plural(Number(n), "lundi", "lundis")}`;

/** A money param arrives formatted ("$1,540"): true for a positive amount, formatted or raw (as English). */
const positive = (v: string | number | undefined): boolean =>
  typeof v === "number" ? v > 0 : typeof v === "string" && /[1-9]/.test(v) && !v.trim().startsWith("-");

/** How long the investor pays, when known. */
const partnerRunFr = (weeks?: string | number): string => (Number(weeks) > 0 ? ` pendant ${weeksFr(weeks)}` : "");

/** What the next Monday below the floor does (English: nextBreachEn). */
const nextBreachFr = (p: P): string => {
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

/** The projection to the deadline Monday (English: onPaceEn). */
const onPaceFr = (p: P): string =>
  Number(p.covered)
    ? `À ${p.net} par semaine, vous aurez ${p.projected} à la date limite, de quoi rembourser.`
    : `À ${p.net} par semaine, vous aurez ${p.projected} à la date limite : il manquera ${p.gap}.`;

/** The projected breach (English: breachWhenEn). */
const breachWhenFr = (p: P): string =>
  `le lundi de la semaine ${p.breachWeek}${Number(p.nextSeason) ? " de la saison prochaine" : ""}`;

/** What the bank does at the next breach, one clause for a notice row (English: noticeNextEn). */
const noticeNextFr = (p: P): string => {
  if (p.next === "restructure") return "";
  if (p.next === "insolvent") {
    if (Number(p.owing) && Number(p.topUpsLeft) === 0) return "La banque n'accordera plus de rallonge : la carrière prend fin";
    if (!Number(p.owing) && Number(p.loansLeft) === 0) return "La banque n'ouvrira plus de prêt d'urgence : la carrière prend fin";
    return "La carrière prend fin";
  }
  if (Number(p.owing)) {
    const left = Number(p.topUpsLeft);
    return `La banque accorde une rallonge et la date limite ne bouge pas${left > 0 ? ` (encore ${left === 1 ? "une fois" : `${left} fois`} au maximum)` : ""}`;
  }
  const term = Number(p.term) > 0 ? `, remboursable sous ${weeksFr(p.term)}` : "";
  return `La banque ouvre un prêt d'urgence${term}${Number(p.loansLeft) === 1 ? " : le dernier de cette carrière" : ""}`;
};

/** How to close the gap to the loan's deadline, in one line (English: noticeWaysEn). */
const noticeWaysFr = (p: P): string =>
  `Vendez un joueur (${p.salePct} % de l'indemnité va au prêt), décrochez des gains (${p.garnishPct} % de chacun) ou allégez la masse salariale`;

/** A contract goal: it runs for the whole deal, from the day it is signed (English: sponsorContractGoalEn). */
const sponsorContractGoalFr = (kind: string, count: number, place: number): string => {
  const n = (one: string, many: string) => plural(count, one, many);
  switch (kind) {
    case "enterEvents":
      return `Disputer ${count} ${n("tournoi", "tournois")} pendant le contrat`;
    case "regionalReach":
      return `Atteindre ${n("un régional", `${count} régionaux`)} pendant le contrat`;
    case "regionalFinish":
      if (place <= 1) return `Gagner ${n("un régional", `${count} régionaux`)} pendant le contrat`;
      return `Top ${place} dans ${n("un régional", `${count} régionaux`)} pendant le contrat`;
    case "majorQualify":
      return `Se qualifier pour ${n("un Major", `${count} Majors`)} pendant le contrat`;
    case "majorFinish":
      return place <= 1 ? "Gagner un Major pendant le contrat" : `Top ${place} dans un Major pendant le contrat`;
    default:
      return "";
  }
};

/** A sponsor goal in words: kind, count, place and split (English: sponsorGoalEn). */
const sponsorGoalFr = (kind: string, count: number, place: number, split: number): string => {
  if (!split) return sponsorContractGoalFr(kind, count, place);
  const regionals = `des 3 régionaux du Split ${split}`;
  switch (kind) {
    case "enterEvents":
      return `Disputer ${count} ${plural(count, "tournoi", "tournois")} au Split ${split}`;
    case "regionalReach":
      return count === 1 ? `Atteindre un régional du Split ${split}` : `Atteindre ${count} ${regionals}`;
    case "regionalFinish":
      if (place <= 1) return count === 1 ? `Gagner un régional du Split ${split}` : `Gagner ${count} ${regionals}`;
      return count === 1 ? `Un top ${place} en régional au Split ${split}` : `Top ${place} dans ${count} ${regionals}`;
    case "majorQualify":
      return `Se qualifier pour le Major du Split ${split}`;
    case "majorFinish":
      return place <= 1 ? `Gagner le Major du Split ${split}` : `Top ${place} au Major du Split ${split}`;
    default:
      return "";
  }
};

/** A deal's length in words. */
const lengthWordFr = (splits: number, capital: boolean): string =>
  splits === 1
    ? capital ? "Un split" : "1 split"
    : splits === 3
      ? capital ? "Une saison" : "1 saison"
      : splits === 6
        ? capital ? "Deux saisons" : "2 saisons"
        : `${splits} splits`;

export const FR_CAREER_MONEY: DeepPartial<CareerCopy> = {
  finances: {
    title: "Finances",
    balance: "Solde",
    net: "Net / semaine",
    projected: "Projection après lundi",
    weeklyStatement: "Bilan hebdomadaire",
    runway: (weeks: number) => `Autonomie : ${weeksFr(weeks)} à ce rythme`,
    chartColSeason: "Saison",
    chartSummary: (n: number, first: string, last: string, low: string, high: string) =>
      `Solde sur ${n} ${plural(n, "relevé", "relevés")} : de ${first} à ${last}, min ${low}, max ${high}.`,
    line: {
      sponsorBase: "Fixe sponsor",
      foundingPartner: "Partenaire fondateur",
      rescuePartner: "Investisseur",
      payroll: "Salaires de l'effectif",
      coach: "Coach",
      psychologist: "Psychologue du sport",
      staff: "Encadrement",
      upkeep: "Entretien des installations",
      bankPayment: "Échéance bancaire",
      sponsorFine: "Pénalité sponsor",
    },
    loans: "Prêts et dettes",
    bankTitle: "Prêt bancaire",
    bankHint: (weeks: number, pct: number) =>
      `Crédit calibré sur votre réputation : ${weeks} ${plural(weeks, "échéance hebdomadaire", "échéances hebdomadaires")}, ${pct} % d'intérêts.`,
    bankRequest: "Demander le prêt",
    bankAmount: "Capital",
    bankLockedRep: "La banque ouvre ses portes dès que la structure a un peu de réputation.",
    bankLeft: (n: number) => (n === 1 ? "dernière échéance" : `${n} ${plural(n, "échéance restante", "échéances restantes")}`),
    payRiskBacker: (floor: string) =>
      `Les comptes passent dans le rouge. Sous ${floor} un lundi, le prêt d'urgence prend le relais, avec une date limite.`,
    payRiskNext: (floor: string, p: Record<string, string | number>) =>
      `Les comptes passent dans le rouge. Finir un lundi sous ${floor}, c'est passer sous le plancher. ${nextBreachFr(p)}`,
    amountDown: "Baisser le montant",
    amountUp: "Augmenter le montant",
    income: "Entrées",
    expenses: "Sorties",
    ledger: "Mouvements",
    payday: "Jour de paie",
    ledgerKind: {
      prize: "Gains",
      sponsorBase: "Versement sponsor",
      sponsorBonus: "Prime sponsor",
      sponsorSigning: "Prime à la signature (sponsor)",
      salary: "Salaires des joueurs",
      coachSalary: "Salaire du coach",
      severance: "Indemnité de rupture",
      transferIn: "Indemnité de transfert reçue",
      transferOut: "Indemnité de transfert versée",
      signingBonus: "Prime à la signature",
      releaseFee: "Indemnité de libération",
      standInFee: "Remplaçant d'urgence",
      facility: "Amélioration des installations",
      upkeep: "Entretien des installations",
      buff: "Staff et boosts",
      loanGrant: "Prêt d'urgence",
      loanGarnish: "Remboursement du prêt d'urgence",
      loanPayment: "Remboursement de prêt",
      foundingPartner: "Partenaire fondateur",
      rescuePartner: "Investisseur",
      playerShare: "Part des gains des joueurs",
      fanbase: "Produits dérivés et streaming",
      payroll: "Salaires de l'effectif",
      bankLoan: "Prêt bancaire reçu",
      bankPayment: "Échéance bancaire",
      insert: "Événement annexe",
      sponsorMilestone: "Prime d'étape sponsor",
      sponsorFine: "Pénalité sponsor",
      boardGrant: "Budget de la direction",
      boardBonus: "Prime de la direction",
      ownerDividend: "Part des propriétaires",
      mediaDay: "Journée médias",
    },
    sponsors: "Sponsors",
    sponsorTier: (t: number) => `Niveau ${t}`,
    sponsorObjective: "Objectif",
    objective: {
      enterEvents: (n: number) => `Disputer au moins ${n} ${plural(n, "tournoi", "tournois")} ce split (officiels compris)`,
      regionalTop8: "Atteindre un top 8 en régional ce split",
      majorQualify: "Se qualifier pour le Major",
      majorTop4: "Atteindre le top 4 du Major",
    },
    onTrack: "En bonne voie",
    objectiveHit: "Atteint",
    objectiveMissed: "Manqué ce split",
    patience: (n: number, max: number) => `Confiance du sponsor : ${max - n} sur ${max}`,
    offerTitle: "Offres de sponsoring",
    deal: {
      profile: { steady: "Stable", balanced: "Équilibré", bold: "Audacieux" },
      word: { likely: "Probable", even: "Incertain", stretch: "Difficile" },
      rowGoal: "Objectif",
      rowWeekly: "Par semaine",
      rowUpfront: "D'entrée",
      rowBonus: "Prime par objectif",
      rowFine: "Pénalité si manqué",
      upfrontSigning: "à la signature",
      upfrontMilestone: "au 1er objectif",
      contractTotal: (s: string, n: number) => `${s} au total, ${n === 3 ? "1 saison" : `${n} splits`}`,
      upTo: (s: string) => `jusqu'à ${s}`,
      noFine: "Aucune",
      difficultyMeter: (word: string) => `Objectif jugé ${word.toLowerCase()}`,
      profileTag: { steady: "Le plus sûr", balanced: "Entre les deux", bold: "Le mieux payé" },
      boldLocked: "Les contrats Audacieux s'ouvrent à mesure que votre réputation grandit.",
      finesNone: "Aucune pénalité due",
      finesShort: (mondays: number) => `sur ${mondaysFr(mondays)}`,
      total: (sure: string, upTo: string) => `${sure} garantis, jusqu'à ${upTo}`,
      length: (splits: number, date: string) => `${lengthWordFr(splits, true)}, fin le ${date}`,
      goal: sponsorGoalFr,
      goalBy: (date: string) => `d'ici le ${date}`,
      laterGoals: "Puis un nouvel objectif à chaque split, de même difficulté",
      sign: "Signer",
      decideBy: (date: string) => `Choisissez d'ici le ${date} : ce jour-là, le calendrier s'arrête jusqu'à votre choix.`,
      decideBySafest: (date: string) => `Choisissez d'ici le ${date} : passé ce jour, le contrat le plus sûr est signé pour vous.`,
      compareHint:
        "Les trois valent à peu près autant en moyenne. Ils diffèrent par l'argent garanti, la durée et les objectifs.",
      levelScaled: (tier: number, pct: number) =>
        tier >= 4
          ? `Ces marques paient ${pct} % de leur tarif aujourd'hui. Le plein tarif exige un effectif qui vise les Worlds.`
          : tier === 3
            ? `Ces marques paient ${pct} % de leur tarif aujourd'hui. Le plein tarif exige un effectif au niveau Major.`
            : `Ces marques paient ${pct} % de leur tarif aujourd'hui. Le plein tarif exige un effectif du top 8 régional.`,
      handover: (first: number, second: number) =>
        `Votre partenaire fondateur se retire quand ce contrat commence : ${first} % de sa contribution pendant un split, puis ${second} % pendant le suivant.`,
      handoverLater: (season: string, first: number, second: number) =>
        `Votre partenaire fondateur verse sa contribution complète jusqu'à la fin de la saison ${season}, quoi que vous signiez. Ensuite il se retire : ${first} % de sa contribution pendant un split, puis ${second} % pendant le suivant.`,
      handoverNet: (delta: string, date: string) => `Variation nette par semaine à la passation (${date}) : ${delta}`,
      rowMost: "Au maximum",
      signedForYou: "Signé pour vous à la date limite",
      dealEnds: "Fin",
      endsOn: (date: string) => `Fin le ${date}`,
      thisGoal: "Objectif de ce split",
      progress: (done: number, target: number) => `${done} sur ${target}`,
      goalReached: "Atteint",
      goalMissed: "Manqué",
      record: (hits: number, misses: number) =>
        `Objectifs jusqu'ici : ${hits} ${plural(hits, "atteint", "atteints")}, ${misses} ${plural(misses, "manqué", "manqués")}`,
      finesOwed: (s: string, mondays: number) =>
        `Pénalités restantes : ${s} ${Number(mondays) === 1 ? "le lundi prochain" : `sur les ${mondays} prochains lundis`}`,
      otherIncome: "Autres revenus",
    },
    backer: "Prêt d'urgence",
    payDebt: "Rembourser le prêt",
    debtCleared: "Prêt remboursé : la date limite est levée.",
    backerWarning: "Ce contrat risque de faire passer les comptes sous le plancher : le prêt d'urgence de la banque prendrait le relais, avec une date limite.",
    endsCareerWarning: "Ce contrat risque de mettre fin à la carrière : le prochain passage sous le plancher sera le dernier.",
    outlook: {
      title: "Les comptes de la saison prochaine",
      payroll: "Masse salariale",
      payrollLine: (now: string, next: string) =>
        `${now} par semaine aujourd'hui → ${next} par semaine la saison prochaine (après la revue des contrats)`,
      leaving: (names: string) => `Départs au changement de saison, sans nouveau contrat : ${names}`,
      debt: "Dettes",
      debtEmergency: (s: string) => `Prêt d'urgence : ${s}`,
      debtBank: (s: string, n: number) =>
        `Prêt bancaire : ${s} (encore ${n} ${plural(n, "échéance", "échéances")} le lundi)`,
      deadline: (date: string, weeks: number) => `Le prêt d'urgence est à rembourser le ${date} : dans ${weeksFr(weeks)}.`,
      cash: "Jusqu'au premier régional",
      cashLine: (balance: string, week: number, mondays: number, net: string) =>
        `${balance} en caisse à la semaine ${week} : ${mondaysFr(mondays)} à ${net} par semaine, sans compter les gains.`,
      sponsorEnds: "Le contrat sponsor prend fin cette saison : la projection retire son fixe jusqu'à ce que vous en signiez un nouveau.",
      retirements: "Retraites",
      retireNow: (name: string) => `${name} prend sa retraite au changement de saison (sa dernière saison était annoncée).`,
      retireLikely: (name: string) => `${name} annoncera sans doute que la saison prochaine sera sa dernière.`,
      retirePossible: (name: string) => `${name} pourrait annoncer que la saison prochaine sera sa dernière.`,
    },
    backerIdleNone: (floor: string) =>
      `Pas de prêt d'urgence à ce niveau de difficulté : finir un lundi sous ${floor} met fin à la carrière.`,
    insolvencyWarning: "Les comptes s'effondrent : le prochain passage sous le plancher met fin à la carrière.",
    breachCount: (n: number, end: number | null) =>
      end === null
        ? `Passages sous le plancher : ${n}`
        : n + 1 >= end
          ? `Passages sous le plancher : ${n}, le prochain met fin à la carrière`
          : `Passages sous le plancher : ${n}, la carrière s'arrête au ${ordinalFr(end)}`,
    backerLock: "Tant qu'il est dû : pas d'indemnités de transfert, pas d'équipement, rien qui réduise l'autonomie.",
    loanNoLock: "Rien n'est bloqué pendant le remboursement : recrutements, indemnités et équipement restent ouverts.",
    loanDeadline: (date: string, weeks: number) =>
      weeks <= 0
        ? `À rembourser ce lundi (${date})`
        : weeks === 1
          ? `À rembourser lundi prochain, ${date}`
          : `À rembourser le ${date} : encore ${weeksFr(weeks)}`,
    loanCovered: (covered: boolean): string =>
      covered ? "À ce rythme, les comptes le couvriront le jour venu." : "À ce rythme, les comptes ne le couvriront pas le jour venu.",
    rescueUntil: (date: string, left: number) =>
      left === 1 ? `Dernier versement le ${date}.` : `${left} versements restants : le dernier le ${date}.`,
    foundingTitle: "Partenaire fondateur",
    foundingEnds: (through: string) => `Prend fin avec votre premier contrat de sponsoring, pas avant la fin de la saison ${through}.`,
    foundingTapering: (pct: number, last: boolean) =>
      last ? `Passation : ${pct} % de sa contribution ce split, le dernier.` : `Passation : ${pct} % de sa contribution ce split, moins au suivant, puis c'est fini.`,
    playerShareRule:
      "Les joueurs gardent une part des gains du top 4 en régionaux, en Majors et aux Worlds. La part de chaque joueur figure dans Effectif.",
    boosts: "Boosts et staff",
    psychologist: "Psychologue du sport",
    staff: {
      assistant: { title: "Coach adjoint", desc: "Les remplaçants gagnent 80 % de l'expérience que l'équipe tire de chaque série, au lieu de 60 %." },
      analyst: { title: "Analyste des adversaires", desc: "+0,75 de note d'équipe à chaque tour de playoffs." },
      physio: { title: "Préparateur physique", desc: "Réduit de 25 % le risque qu'un joueur manque un tournoi à cause de l'usure de l'entraînement." },
      brand: { title: "Responsable de marque", desc: "Les nouvelles offres de sponsors valent 15 % de plus. Rentable dès les sponsors mondiaux." },
    },
    bootcamp: "Bootcamp",
    lockedAtRep: (rep: number) => `Débloqué à ${rep} de réputation`,
    buy: "Acheter",
    gear: {
      peripherals: "Périphériques pro",
      monitors: "Écrans 240 Hz",
      pcs: "PC de tournoi",
      perfCenter: "Centre de performance",
    },
    sponsorPerks: "Avantages sponsor",
    bootcampUntil: (date: string) => `Actif jusqu'au ${date}`,
    desk: {
      staffUpkeep: "Staff et installations", week: "Chaque lundi", lasts: (w: number) => `Tient ${w} ${plural(w, "semaine", "semaines")} à ce rythme`, grows: "Les revenus couvrent les coûts", ahead: (balance: string, date: string) => `${balance} le ${date}, hors gains`, share: "Prochaine part de partenaire", reputation: (n: number) => `Réputation ${n}`, owned: "Acquis", dismiss: "Se séparer", run: "Lancer", aWeek: (s: string) => `${s} par semaine`, upkeep: (s: string) => `Entretien : ${s} par semaine`,
      campEffect: (n: string | number) => `+${n} de note d'équipe et un meilleur collectif ce split`, noSponsor: (rep: number) => `Les offres commencent à ${rep} de réputation`, sponsorBonus: "Prime d'objectif", sponsorFine: "Pénalité en cas d'échec", goalBy: "Date limite de l'objectif", paidFirstGoal: "Payé au premier objectif", left: "Reste", loans: "Prêts", upTo: (s: string) => `Jusqu'à ${s}`, borrow: (s: string) => `Emprunter ${s}`, repay: "Rembourser", repayAmount: (s: string) => `Rembourser ${s}`, repayAll: "Tout rembourser", instalment: "Prochaine échéance", instalmentsLeft: "Échéances restantes", balanceAfter: "Solde ensuite",
      emergencyOwed: (prize: number, sale: number) => `${prize} % des gains et ${sale} % des ventes de joueurs le remboursent tout seuls.`,
      emergencyHint: (floor: string, back: string, weeks: number | null) => `Si un lundi se termine sous ${floor}, la banque prête de quoi remonter le solde à ${back}.${weeks !== null ? ` Remboursez-le en ${weeks} ${plural(weeks, "semaine", "semaines")}, sinon la carrière s'arrête.` : ""}`,
      points: "Points", seriesWon: "Séries gagnées", seriesLost: "Séries perdues", unlocks: "Prochains déblocages", discount: (pct: number) => `${pct} % de remise sur les améliorations`, budget: "Budget de la direction", wages: "Salaires par semaine",
    },
  },

  moneyNotice: {
    received: "Somme reçue",
    repayTotal: "Total à rembourser",
    weeklyPayment: "Versement hebdomadaire",
    termWeeks: "Semaines",
    ok: "Compris",
    toFinances: "Ouvrir Finances",
    loanOpened: (p: Record<string, string | number>): MoneyNoticeText => ({
      title: "La banque est intervenue",
      lead: `Votre solde est passé sous le plancher (${p.floor}), la banque vous a donc prêté ${p.lent}.`,
      rows: noticeRows(
        ["Vous devez", `${p.owed}, avec ${p.repayPct} % d'intérêts`],
        p.dlDate !== undefined && ["Date limite", `${p.dlDate} (${weeksFr(p.dlWeeks)})`],
        p.dlDate !== undefined && ["À la date limite", "La banque encaisse. Si cela vous fait passer sous le plancher, la carrière prend fin"],
        ["Remboursement", `${p.garnishPct} % de chaque gain et ${p.salePct} % de chaque vente vont à la banque. Payez le reste depuis Finances`],
        positive(p.partnerWeekly) && [
          "Investisseur",
          `${p.partnerName} arrive avec ce prêt : ${p.partnerWeekly} par semaine pendant ${weeksFr(p.partnerWeeks)}, non remboursables`,
        ],
        noticeNextFr(p) !== "" && ["Si cela se reproduit", noticeNextFr(p)],
      ),
      foot: Number(p.lock) ? "Tant que le prêt court : ni indemnités de transfert ni équipement" : undefined,
    }),
    loanTopUp: (p: Record<string, string | number>): MoneyNoticeText => ({
      title: "La banque vous a accordé une rallonge",
      lead: `Votre solde est repassé sous le plancher, la banque vous a donc prêté ${p.lent} de plus.`,
      rows: noticeRows(
        ["Vous devez", `${p.owed} au total`],
        p.dlDate !== undefined && ["Date limite", `${p.dlDate}, elle ne bouge pas`],
        noticeNextFr(p) !== "" && ["Si cela se reproduit", noticeNextFr(p)],
      ),
    }),
    deadlineWarning: (p: Record<string, string | number>): MoneyNoticeText => ({
      title: Number(p.weeksLeft) === 1 ? "Une semaine pour rembourser la banque" : `${p.weeksLeft} semaines pour rembourser la banque`,
      lead: `Le prêt d'urgence est à rembourser le ${p.dlDate}. Vous devez ${p.owed} ; le solde est de ${p.balance}.`,
      rows: noticeRows(
        ["À ce rythme", onPaceFr(p)],
        !Number(p.covered) && ["Pour combler l'écart", noticeWaysFr(p)],
        !Number(p.covered) && ["À la date limite", "La banque encaisse. Si cela vous fait passer sous le plancher, la carrière prend fin"],
        ["Rembourser plus tôt", "« Tout payer », dans Finances, règle la dette n'importe quel jour, tant que le solde reste au-dessus du plancher après paiement"],
      ),
    }),
    deadlineSlipped: (p: Record<string, string | number>): MoneyNoticeText => ({
      title: "Le prêt n'est plus couvert",
      lead: `${Number(p.weeksLeft) === 1 ? "Plus qu'une semaine" : `Plus que ${p.weeksLeft} semaines`} avant la date limite (${p.dlDate}). À ce rythme, il vous manquera ${p.gap} sur les ${p.owed} dus.`,
      rows: noticeRows(["Pour combler l'écart", noticeWaysFr(p)]),
    }),
    deadlineCollected: (p: Record<string, string | number>): MoneyNoticeText => ({
      title: "Prêt soldé",
      lead: `La date limite est arrivée et les comptes pouvaient payer : la banque a prélevé ${p.collected}. Le solde est maintenant de ${p.balance}.`,
      rows: noticeRows([
        "Et ensuite",
        p.next === undefined ? "Un nouveau passage sous le plancher ouvre un nouveau prêt, avec une nouvelle date limite" : noticeNextFr(p),
      ]),
    }),
    careerEnded: (p: Record<string, string | number>): MoneyNoticeText => ({
      title: "La carrière s'arrête ici",
      lead:
        p.cause === "deadline"
          ? `La date limite du prêt d'urgence est tombée avec ${p.owed} dus et ${p.balance} en banque. Le payer vous aurait fait passer sous le plancher : la structure a fermé.`
          : !positive(p.owed) && Number(p.maxLoans) >= 0 && Number(p.loans) >= Number(p.maxLoans)
            ? `Votre solde est repassé sous le plancher et la banque a refusé d'ouvrir un autre prêt d'urgence après ${Number(p.loans) === 1 ? "celui qu'elle avait accordé" : `les ${p.loans} qu'elle avait accordés`}. La structure a fermé.`
            : `Votre solde est repassé sous le plancher et la banque a refusé de prêter davantage${Number(p.topUps) > 0 ? ` après ${p.topUps} ${plural(Number(p.topUps), "rallonge", "rallonges")}` : ""}. La structure a fermé.`,
      rows: noticeRows(["Ce qui reste", "Le bilan de saison, les archives et les trophées"]),
    }),
    loanTakenOver: (p: Record<string, string | number>): MoneyNoticeText => ({
      title: "La banque a repris votre dette",
      lead: `L'Emergency Backer n'existe plus. Les ${p.owed} que vous lui deviez sont désormais un prêt d'urgence auprès de la banque.`,
      rows: noticeRows(
        p.dlDate !== undefined && ["Date limite", `${p.dlDate} (${weeksFr(p.dlWeeks)})`],
        ["Remboursement", `${p.garnishPct} % de chaque gain et ${p.salePct} % de chaque vente vont à la banque. Payez le reste depuis Finances`],
      ),
    }),
    notNow: "Pas maintenant",
    takeLoan: (amount: string) => `Prendre ${amount}`,
    creditOffer: (p: Record<string, string | number>): MoneyNoticeText => ({
      title: "La banque propose un prêt",
      lead:
        Number(p.weeks) > 0
          ? `À ${p.burn} de dépenses par semaine, votre trésorerie tient encore environ ${weeksFr(p.weeks)}. Avant que vous n'atteigniez le plancher (${p.floor}), la banque vous propose un prêt.`
          : `Vous êtes dans le rouge (${p.balance}) et perdez ${p.burn} par semaine. Avant que vous n'atteigniez le plancher (${p.floor}), la banque vous propose un prêt.`,
      rows: noticeRows(
        ["Vous recevez", `${p.loanNet} maintenant`],
        ["Vous remboursez", `${p.loanTotal} au total, avec ${p.loanPct} % d'intérêts`],
        ["Durée", `${weeksFr(p.loanTerm)}, ${p.loanWeekly} à rembourser chaque lundi`],
        ["Sans ce prêt", `À ce rythme, vous passez sous le plancher ${breachWhenFr(p)}`],
      ),
      foot: `Le prêt d'urgence coûte plus cher : ${p.emergencyPct} %${Number(p.emergencyTerm) > 0 ? `, à rembourser sous ${weeksFr(p.emergencyTerm)}` : ""}`,
    }),
    spendRisk: (p: Record<string, string | number>): MoneyNoticeText => ({
      title: Number(p.mondays) === 1 ? "Sous le plancher lundi prochain" : "Vous voilà près du plancher",
      lead: positive(p.burn)
        ? `Une fois ${p.spent} dépensés, il reste ${p.balance}. À ${p.burn} de dépenses par semaine, vous passez sous le plancher (${p.floor}) ${breachWhenFr(p)}.`
        : `Une fois ${p.spent} dépensés, il reste ${p.balance} : même avec les revenus de la semaine, vous passez sous le plancher (${p.floor}) ${breachWhenFr(p)}.`,
      rows: noticeRows(
        noticeNextFr(p) !== "" && ["Ce lundi-là", noticeNextFr(p)],
        Number(p.offer) > 0 && [
          "L'offre de la banque",
          `${p.loanNet} maintenant, puis ${p.loanTotal} à rembourser : ${p.loanWeekly} chaque lundi pendant ${weeksFr(p.loanTerm)}`,
        ],
        ["Autres solutions", "Des gains avant ce lundi, une bonne offre pour un joueur ou une masse salariale allégée"],
      ),
    }),
  },
};

/** Sponsor brands' one-line flavour (src/data/career/sponsors.ts `flavorEn`), by brand id. */
export const SPONSOR_FLAVOR_FR: Partial<Record<string, string>> = {
  voltway: "Des périphériques pensés par la communauté, avec un éclair dans le logo.",
  nitrocore: "Le chewing-gum énergisant de ceux qui tapent trop vite.",
  apexfuel: "La boisson d'hydratation de tous les outsiders qui remontent le tableau.",
  "skyline-hw": "Des PC milieu de gamme, des rêves haut de gamme.",
  turbomate: "La boisson énergisante mondiale qui débarque quand vous commencez à gagner.",
  gridlock: "Des maillots en édition limitée, épuisés avant la grande finale.",
  ionbeam: "Un budget de sponsor principal. Des attentes de champion.",
  hyperlane: "Un géant de la tech qui ne signe que de futurs champions du monde.",
  pixelpress: "Une imprimerie qui sponsorise quiconque a un logo et un rêve.",
  "overclock-snacks": "Des snacks protéinés vendus dans tous les cybercafés de la ville.",
  "kickoff-mobile": "Un opérateur mobile qui veut son logo sur chaque overlay de stream.",
  "wallride-gear": "Des manettes réglées pour les joueurs qui vivent sur les murs.",
  ledgerline: "Une banque en ligne qui sponsorise comme elle prête : chiffres à l'appui.",
  aerowave: "Les casques portés sur toutes les grandes scènes cette saison.",
  "quantum-arc": "Un fabricant de puces qui s'offre le devant du maillot et le naming.",
  "solstice-air": "Une compagnie aérienne qui emmène ses partenaires à chaque Major en première classe.",
};
