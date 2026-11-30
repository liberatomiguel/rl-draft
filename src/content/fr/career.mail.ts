import type { CareerCopy } from "../copy.career.en";
import type { DeepPartial } from "../i18n/fallback";
import { de, plural } from "./helpers";

/**
 * French, T2, the inbox and the org mode.
 * Owns: mail, orgmode. Read GLOSSARY.md first.
 */

type Params = Record<string, string | number | undefined>;

const semaines = (n: string | number | undefined): string => `${n} ${plural(n ?? 0, "semaine", "semaines")}`;

/** A money param arrives formatted ("$1,540"): true for a positive amount, formatted or raw (as English `positive`). */
const positive = (v: string | number | undefined): boolean =>
  typeof v === "number" ? v > 0 : typeof v === "string" && /[1-9]/.test(v) && !v.trim().startsWith("-");

const partnerRunFr = (weeks?: string | number): string => (Number(weeks) > 0 ? ` pendant ${semaines(weeks)}` : "");

/** What the next Monday below the floor does (English `nextBreachEn`). */
const nextBreachFr = (p: Params): string => {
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
  const term = Number(p.term) > 0 ? `, à rembourser sous ${semaines(p.term)}` : "";
  const last = Number(p.loansLeft) === 1 ? " : le dernier qu'elle ouvrira dans cette carrière" : "";
  return Number(p.nextPartner)
    ? `Si le solde passe sous le plancher un lundi, la banque ouvre un prêt d'urgence${term}${last}, et un investisseur apporte un petit revenu${partnerRunFr(p.partnerRun)}.`
    : `Si le solde passe sous le plancher un lundi, la banque ouvre un prêt d'urgence${term}${last}.`;
};

/** An emergency-loan Monday as the bank's mails quote it (this season, next, or N seasons on). */
const mondayWhenFr = (week: string | number | undefined, ahead: string | number | undefined): string => {
  const a = Number(ahead) || 0;
  return a <= 0
    ? `le lundi de la semaine ${week}`
    : a === 1
      ? `le lundi de la semaine ${week} de la saison prochaine`
      : `le lundi de la semaine ${week}, dans ${a} saisons`;
};

/** What closes the gap to the deadline. */
const gapWaysFr = (p: Params): string =>
  `Pour combler l'écart : vendez un joueur (${p.salePct} % de l'indemnité va au prêt), décrochez des gains (${p.garnishPct} % de chaque gain va au prêt) ou allégez la masse salariale.`;

/** The projection the bank's deadline mails quote. */
const onPaceFr = (p: Params): string =>
  Number(p.covered)
    ? `Au rythme de ${p.net} par semaine, vous aurez ${p.projected} à la date limite, de quoi rembourser.`
    : `Au rythme de ${p.net} par semaine, vous aurez ${p.projected} à la date limite : il manquera ${p.gap}.`;

/** The projected breach, as the warnings quote it (week of this or next season). */
const breachWhenFr = (p: Params): string =>
  `le lundi de la semaine ${p.breachWeek}${Number(p.nextSeason) ? " de la saison prochaine" : ""}`;

/** A handover step's Monday, without its article ("jusqu'au lundi de..."). */
const stepWhenFr = (week: string | number | undefined, nextSeason: string | number | undefined): string =>
  `lundi de la semaine ${week}${Number(nextSeason) ? " de la saison prochaine" : ""}`;

/** A contract goal: it runs for the whole deal, from the day it is signed. */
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

/** A sponsor goal in words: its kind, count, place and split. */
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

/** A goal's difficulty word. */
const SPONSOR_WORD_FR: Record<string, string> = { likely: "Probable", even: "Incertain", stretch: "Difficile" };

/** A goal carried in mail params (goalKind, goalCount, goalPlace, goalSplit). */
const goalOfParamsFr = (p: Params): string =>
  sponsorGoalFr(String(p.goalKind), Number(p.goalCount), Number(p.goalPlace), Number(p.goalSplit));

/** Where a bid is answered. */
const ANSWER = "Répondez dans Mercato, onglet Mes offres, avant la fermeture du mercato.";

/** The facility and department names, shared by every path that names them. */
const NAMES = {
  peripherals: "Centre d'entraînement, niveau 1",
  monitors: "Centre d'entraînement, niveau 2",
  pcs: "Centre d'entraînement, niveau 3",
  perfCenter: "Centre de performance",
  bootcamp1: "Bootcamp de tournoi",
  bootcamp2: "Bootcamp de tournoi",
  psychologist: "Psychologie du sport",
  assistant: "Développement des joueurs",
  analyst: "Cellule d'analyse",
  physio: "Santé et préparation physique",
  brand: "Pôle commercial",
};

export const FR_CAREER_MAIL: DeepPartial<CareerCopy> = {
  mail: {
    greeting: "Bonjour,",
    signoff: "Cordialement,",
    title: "Messagerie",
    unread: (n: number) => `${n} ${plural(n, "non lu", "non lus")}`,
    unreadLabel: "Non lus",
    needsReply: "Réponse attendue",
    back: "Messagerie",
    markAllRead: "Tout marquer comme lu",
    empty: "Aucun message",
    emptyHint: "Offres, propositions de sponsoring et avis de contrat arrivent ici",
    open: "Ouvrir",
    from: {
      bank: "Northline Bank",
      accountant: "Comptable de la structure",
      board: "La direction",
      owner: "Le propriétaire",
      agent: "Agents de joueurs",
      sponsor: "Relations sponsors",
      backer: "Emergency Backer",
      league: "Opérations de la ligue",
      staff: "Opérations sportives",
    },
    kinds: {
      offer: "Transfert",
      sponsor: "Sponsoring",
      contract: "Contrats",
      finance: "Finances",
      unlock: "Déblocages",
      club: "Club",
    },
    tpl: {
      incomingBid: (p: Params) => `Offre pour ${p.player}`,
      listingNoBuyer: (p: Params) => `Aucun preneur pour ${p.player}`,
      listingTooDear: (p: Params) => `${p.player} : le prix n'a attiré aucune offre`,
      listingOffer: (p: Params) => `${p.org} s'aligne sur votre prix pour ${p.player}`,
      listingCounter: (p: Params) => `Contre-offre ${de(p.org ?? "")} pour ${p.player}`,
      tradeRefusedFit: (p: Params) => `${p.org} refuse l'échange pour ${p.take}`,
      tradeRefusedValue: (p: Params) => `${p.org} juge l'échange pour ${p.take} trop léger`,
      tradeAgreed: (p: Params) => `${p.org} accepte d'échanger ${p.take}`,
      tradeCountered: (p: Params) => `${p.org} demande un complément pour ${p.take}`,
      blockbusterBid: (p: Params) => `Offre Blockbuster : ${p.org} veut ${p.player}`,
      sponsorOffers: () => "Des offres de sponsoring vous attendent",
      objectiveHit: (p: Params) => `${p.name} : objectif atteint`,
      objectiveMissed: (p: Params) => `${p.name} : objectif manqué`,
      contractExpiring: (p: Params) => `${p.player} : dernière saison de contrat`,
      contractReminder: (p: Params) =>
        `Contrats : ${p.weeks} ${plural(p.weeks ?? 0, "semaine restante", "semaines restantes")} pour ${p.players}`,
      bankLoan: (p: Params) => `Prêt bancaire accordé : ${p.amount}`,
      creditOffer: (p: Params) => `La banque propose un prêt de ${p.loanNet}`,
      emergencyBid: (p: Params) => `Offre d'urgence pour ${p.player}`,
      bankCleared: () => "Prêt bancaire remboursé",
      cashWarning: (p: Params) => `Trésorerie : environ ${semaines(p.weeks)} de marge`,
      qualifiedRegional: (p: Params) => `Qualifications franchies : direction ${p.event}`,
      missedRegional: (p: Params) => `Sortie en qualifications : ${p.event} se jouera sans vous`,
      backerIn: () => "Financement d'urgence mis en place",
      emergencyLoan: () => "Prêt d'urgence de la banque",
      emergencyTopUp: () => "La banque vous accorde une rallonge",
      loanDeadline: (p: Params) =>
        Number(p.weeksLeft) === 1 ? "Prêt d'urgence : à rembourser lundi prochain" : `Prêt d'urgence : date limite dans ${semaines(p.weeksLeft)}`,
      loanCollected: () => "Prêt d'urgence soldé à la date limite",
      loanSlipped: () => "Le prêt d'urgence n'est plus couvert",
      loanTakenOver: () => "La banque reprend le prêt de l'Emergency Backer",
      unlock: (p: Params) => `Nouveau pour la structure : ${p.name}`,
      windowReport: (p: Params) => `Bilan du mercato : ${p.n} ${plural(p.n ?? 0, "mouvement", "mouvements")}`,
      unavailable: (p: Params) => `${p.player} forfait pour ${p.event}`,
      noReserve: () => "Aucun remplaçant dans l'effectif",
      debtCleared: () => "Prêt d'urgence remboursé",
      retiredToCoach: (p: Params) => `${p.player} prend sa retraite et passe coach`,
      retiredLeaves: (p: Params) => `${p.player} prend sa retraite sportive`,
      coachRetireAnnounce: (p: Params) => `${p.coach} annonce sa dernière saison`,
      coachRetired: (p: Params) => `${p.coach} met fin à sa carrière de coach`,
      foundingPartner: () => "Un partenaire fondateur soutient la structure",
      foundingPartnerEnds: () => "Le partenaire fondateur se retire",
      cashNotice: (p: Params) => `Trésorerie : environ ${semaines(p.weeks)} de marge`,
      restructured: () => "L'Emergency Backer a réorganisé la structure",
      sponsorLapsed: () => "Les offres de sponsoring ont expiré",
      sponsorAutoSigned: (p: Params) => `${p.name} : le contrat le plus sûr, signé pour vous`,
      sponsorGoalHit: (p: Params) => `${p.name} : objectif atteint`,
      sponsorGoalMissed: (p: Params) => `${p.name} : objectif manqué`,
      sponsorGoalSet: (p: Params) => `${p.name} : l'objectif du Split ${p.goalSplit}`,
      sponsorEnded: (p: Params) => `${p.name} : contrat terminé`,
      foundingHandover: () => "Le partenaire fondateur passe le relais",
      sponsorBootcamp: (p: Params) => `${p.name} : votre bootcamp est réservé`,
      coachContractExpiring: (p: Params) => `${p.coach} : dernière saison de contrat`,
      coachRenewed: (p: Params) => `${p.coach} prolonge`,
      coachLeft: (p: Params) => `${p.coach} part à la fin de son contrat`,
    },
    body: {
      incomingBid: (p: Params) => `${p.org} offre ${p.fee} pour ${p.player}. ${ANSWER}`,
      listingNoBuyer: (p: Params) =>
        `Aucune structure de sa région n'a répondu à votre mise en vente ${de(p.player ?? "")} à ${p.ask}. Retirez-le de la vente, ou remettez-le en vente au prochain mercato.`,
      listingTooDear: (p: Params) =>
        `Le marché a boudé ${p.player} à ${p.ask}. Baissez le prix dans Mercato, onglet Mes offres, ou retirez-le de la vente.`,
      listingOffer: (p: Params) => `${p.org} paiera ${p.fee} pour ${p.player}, le prix que vous demandiez. ${ANSWER}`,
      listingCounter: (p: Params) => `${p.org} offre ${p.fee} pour ${p.player}, sous votre prix de ${p.ask}. ${ANSWER}`,
      tradeRefusedFit: (p: Params) =>
        `${p.org} refuse d'échanger ${p.take} contre ${p.give} : cela affaiblirait trop sa composition. Le dossier est clos.`,
      tradeRefusedValue: (p: Params) =>
        `Pour ${p.org}, ${p.take} vaut bien plus que ${p.give}, et la somme proposée ne comble pas l'écart. Le dossier est clos.`,
      tradeAgreed: (p: Params) => `${p.org} accepte de céder ${p.take} contre ${p.give}, plus ${p.cash} de votre part. ${ANSWER}`,
      tradeCountered: (p: Params) => `${p.org} cédera ${p.take} contre ${p.give} si vous ajoutez ${p.cash}. ${ANSWER}`,
      blockbusterBid: (p: Params) =>
        `${p.org} offre ${p.fee} pour ${p.player}, ${p.mult === undefined ? "bien au-dessus de" : `${Math.round((Number(p.mult) - 1) * 100)} % au-dessus de`} sa valeur marchande. Si vous refusez ou laissez l'offre expirer, il reste, et ses exigences à la prochaine prolongation ${p.pct === undefined ? "peuvent grimper" : `grimpent de ${p.pct} %`}.`,
      foundingPartner: (p: Params) =>
        `Un partenaire local verse ${p.base} par split, chaque lundi, pour vos participations aux tournois. Il reste jusqu'à votre premier contrat de sponsoring, et au moins jusqu'au bout de la saison ${p.through}.`,
      foundingPartnerEnds: () =>
        "L'engagement du partenaire fondateur est arrivé à son terme. Les revenus viennent désormais des sponsors et des gains.",
      cashNotice: (p: Params) =>
        `Au rythme de ${p.burn} par semaine, votre trésorerie tient encore environ ${semaines(p.weeks)}, et les comptes passent sous le plancher (${p.floor}) ${breachWhenFr(p)}. ${nextBreachFr(p)} Solutions : ${Number(p.backer) ? "accepter une offre pour un joueur, décrocher des gains ou maîtriser le coût des prochaines prolongations" : "accepter une offre pour un joueur, décrocher des gains, maîtriser le coût des prochaines prolongations ou prendre un prêt bancaire"}.`,
      restructured: () => "L'Emergency Backer a réorganisé la structure (ancienne sauvegarde).",
      sponsorOffers: () =>
        "Des marques se disputent la structure. Étudiez les offres dans Finances : le fixe est garanti et la prime dépend de l'objectif.",
      objectiveHit: (p: Params) => `Objectif du sponsor atteint. La prime de ${p.bonus} arrive avec la prochaine paie.`,
      objectiveMissed: (p: Params) =>
        `Objectif du sponsor manqué. Les échecs répétés dégradent la prochaine offre. Échecs à ce jour : ${p.misses}.`,
      sponsorDecision: (p: Params) =>
        `Des marques proposent à la structure un contrat ${Number(p.n) === 2 ? "Stable ou Équilibré" : "Stable, Équilibré ou Audacieux"} (niveau ${p.tier}). Plus le contrat est audacieux, plus il paie, avec des objectifs plus durs et des pénalités plus lourdes. Signez-en un d'ici le dimanche de la semaine ${p.byWeek}${Number(p.auto) ? " ; passé ce délai, le plus sûr est signé pour vous" : " ; ce jour-là, le calendrier s'arrête jusqu'à votre choix"}.${Number(p.demoted) ? " Trois objectifs manqués sur le dernier contrat Stable : ces offres arrivent un niveau plus bas." : ""}`,
      sponsorLapsed: () =>
        "Aucun contrat n'a été signé avant la date limite : les marques sont passées à autre chose. De nouvelles offres arriveront au prochain split.",
      sponsorAutoSigned: (p: Params) =>
        `Aucun contrat choisi avant la date limite : la structure a signé le plus sûr, ${p.name}. Ses conditions sont dans Finances.`,
      sponsorGoalHit: (p: Params) =>
        `${goalOfParamsFr(p)} : c'est fait. La prime de ${p.bonus} arrive aujourd'hui${positive(p.milestone) ? `, avec la prime d'étape de ${p.milestone}` : ""}.`,
      sponsorGoalMissed: (p: Params) =>
        `${goalOfParamsFr(p)} : ${p.done} sur ${p.target}. ${
          positive(p.fine)
            ? Number(p.mondays) <= 1
              ? `La pénalité est de ${p.fine}, réglée en une fois (${p.perMonday}) lundi prochain.`
              : `La pénalité est de ${p.fine}, réglée à raison de ${p.perMonday} chacun des ${p.mondays} prochains lundis.`
            : Number(p.steady)
              ? `Pas de pénalité sur un contrat Stable. Après ${p.patience} ${plural(p.patience ?? 0, "échec", "échecs")}, les offres suivantes se dégradent (${p.misses} à ce jour).`
              : "Pas de pénalité."
        }`,
      sponsorGoalSet: (p: Params) =>
        `Nouvel objectif : ${goalOfParamsFr(p)} (${SPONSOR_WORD_FR[String(p.word)] ?? p.word}). Il rapporte ${p.bonus}${positive(p.fine) ? ` ; un échec coûte jusqu'à ${p.fine}` : ""}.`,
      sponsorEnded: (p: Params) =>
        `Le contrat est terminé : ${p.hits} ${plural(p.hits ?? 0, "objectif atteint", "objectifs atteints")} sur ${p.goals}. De nouvelles offres sont sur votre bureau.${Number(p.demoted) ? " Après trois échecs sur un contrat Stable, elles arrivent un niveau plus bas." : ""}`,
      foundingHandover: (p: Params) =>
        `Le partenaire se retire peu à peu : ${p.first} % de sa contribution jusqu'au ${stepWhenFr(p.stepWeek, p.stepNextSeason)}, ${p.second} % jusqu'au ${stepWhenFr(p.endWeek, p.endNextSeason)}, puis c'est fini.`,
      contractExpiring: (p: Params) =>
        `${p.player} entame la dernière saison de son contrat. Vous pouvez le prolonger jusqu'au Split 3 inclus ; au-delà, il partira libre.`,
      contractReminder: (p: Params) =>
        `${p.players} : fin de contrat après cette saison, il reste ${semaines(p.weeks)}. Faute de prolongation dans Effectif, départ libre en fin de saison.`,
      bankLoan: (p: Params) =>
        `La banque a versé ${p.amount}. Des échéances de ${p.weekly} sont prélevées chaque lundi jusqu'au remboursement de ${p.total}.`,
      creditOffer: (p: Params) =>
        `${Number(p.weeks) > 0 ? `Au rythme de ${p.burn} par semaine, votre trésorerie tient encore environ ${semaines(p.weeks)}` : `Le solde est de ${p.balance}, pour ${p.burn} de dépenses par semaine`}, et les comptes passent sous le plancher (${p.floor}) ${breachWhenFr(p)}. La banque vous propose ${p.loanNet} tout de suite, remboursés à ${p.loanWeekly} par semaine pendant ${semaines(p.loanTerm)} (${p.loanTotal} au total, ${p.loanPct} % d'intérêts). Le prêt d'urgence coûte ${p.emergencyPct} %${Number(p.emergencyTerm) > 0 ? `, à rembourser sous ${semaines(p.emergencyTerm)}` : ""}. Vous pouvez choisir un autre montant dans Finances.`,
      emergencyBid: (p: Params) =>
        `${p.org} offre ${p.fee} pour ${p.player}, soit ${p.pct} % de sa valeur marchande, alors que vos comptes sont dans le rouge (${p.balance}). L'offre reste ouverte ${p.days} ${plural(p.days ?? 0, "jour", "jours")} ou jusqu'à la fermeture du mercato, et si vous l'acceptez, la vente est immédiate. Détails dans Mercato, onglet Mes offres.`,
      bankCleared: () => "Dernière échéance réglée. La banque prêtera de nouveau si besoin.",
      cashWarning: (p: Params) =>
        p.breachWeek === undefined
          ? `Au rythme de ${p.net} par semaine, votre trésorerie tient encore environ ${semaines(p.weeks)}. Réduisez les salaires, décrochez des gains ou prenez un prêt bancaire avant que les comptes ne passent sous le plancher.`
          : `Au rythme de ${p.burn} par semaine, votre trésorerie tient encore environ ${semaines(p.weeks)}, et les comptes passent sous le plancher (${p.floor}) ${breachWhenFr(p)}. ${nextBreachFr(p)} Solutions : ${Number(p.backer) ? "accepter une offre pour un joueur, décrocher des gains ou alléger la masse salariale aux prolongations" : "accepter une offre pour un joueur, décrocher des gains, alléger la masse salariale aux prolongations ou prendre un prêt bancaire"}.`,
      qualifiedRegional: (p: Params) =>
        `La structure a terminé la phase suisse du samedi parmi les huit qualifiés. ${p.event} se joue dimanche.`,
      missedRegional: (p: Params) =>
        `Trois défaites dans la phase suisse du samedi : la structure est éliminée ${de(p.event ?? "")}, qui se joue dimanche. Une nouvelle semaine d'entraînement commence lundi.`,
      backerIn: () => "Financement d'urgence mis en place (ancienne sauvegarde).",
      emergencyLoan: (p: Params) =>
        `Le solde est passé sous le plancher (${p.floor}), la banque a donc prêté ${p.lent}. Vous devez ${p.owed} avec les intérêts${p.dlWeek !== undefined ? `, à rembourser ${mondayWhenFr(p.dlWeek, p.dlAhead)}` : ""}. ${p.garnishPct} % de chaque gain et ${p.salePct} % de chaque vente vont automatiquement au remboursement.${positive(p.partnerWeekly) ? ` L'investisseur ${p.partnerName} apporte ${p.partnerWeekly} par semaine pendant ${semaines(p.partnerWeeks)}.` : ""}${Number(p.lock) ? " Indemnités de transfert, équipement et nouveaux engagements sont gelés tant que le prêt court." : ""} ${nextBreachFr(p)} Toutes les conditions dans Finances.`,
      emergencyTopUp: (p: Params) =>
        `Le solde est repassé sous le plancher, la banque vous a donc accordé une rallonge de ${p.lent}. Vous devez désormais ${p.owed}${p.dlWeek !== undefined ? `, et la date limite ne change pas : ${mondayWhenFr(p.dlWeek, p.dlAhead)}` : ""}. ${nextBreachFr(p)}`,
      loanDeadline: (p: Params) =>
        `${Number(p.weeksLeft) === 1 ? "Plus qu'une semaine" : `Plus que ${semaines(p.weeksLeft)}`} avant la date limite du prêt d'urgence, ${mondayWhenFr(p.dlWeek, p.dlAhead)}. Vous devez ${p.owed} et le solde est de ${p.balance}. ${p.projected === undefined ? (Number(p.covered) ? "Le solde suffit." : "Le solde ne suffit pas.") : onPaceFr(p)}${Number(p.covered) ? "" : ` ${gapWaysFr(p)}`}`,
      loanCollected: (p: Params) =>
        `Le prêt d'urgence a atteint sa date limite et la banque a prélevé ${p.collected}. Le solde est de ${p.balance}. ${p.next === undefined ? "Repasser sous le plancher ouvrira un nouveau prêt." : nextBreachFr(p)}`,
      loanSlipped: (p: Params) =>
        `À ${Number(p.weeksLeft) === 1 ? "une semaine" : semaines(p.weeksLeft)} de la date limite, ${mondayWhenFr(p.dlWeek, p.dlAhead)}, les comptes ne couvrent plus les ${p.owed} dus : au rythme de ${p.net} par semaine, le solde serait de ${p.projected} ce lundi-là : il manquerait ${p.gap}. ${gapWaysFr(p)}`,
      loanTakenOver: () => "La banque a repris le prêt de l'Emergency Backer (ancienne sauvegarde).",
      unlock: (p: Params) => `${p.name} est désormais disponible.`,
      windowReport: (p: Params) =>
        `${p.n} ${plural(p.n ?? 0, "mouvement", "mouvements")} dans toutes les régions. Transferts phares : ${p.p1} (${p.f1})${p.p2 ? ` · ${p.p2} (${p.f2})` : ""}${p.p3 ? ` · ${p.p3} (${p.f3})` : ""}.`,
      unavailable: (p: Params) =>
        `${p.player} ne peut pas disputer ${p.event}. Le remplaçant prend sa place, et le collectif se calcule avec lui.`,
      unavailableNoReserve: (p: Params) =>
        `${p.player} est forfait pour ${p.event} et il n'y a aucun remplaçant. Les remplaçants ne signent que pendant un mercato : sans mercato ouvert d'ici le tournoi, l'équipe déclare forfait.`,
      noReserve: () =>
        "Un titulaire peut être déclaré forfait pour un tournoi officiel. Un remplaçant prend alors sa place ; sans remplaçant, l'équipe déclare forfait. Les remplaçants ne signent que pendant un mercato.",
      debtCleared: (p: Params = {}) =>
        `Le prêt d'urgence est remboursé et sa date limite disparaît. ${p.next === undefined ? "La banque prêtera de nouveau si besoin." : nextBreachFr(p)}`,
      retiredToCoach: (p: Params) =>
        `${p.player} prend sa retraite et se reconvertit en coach. Il rejoint le vivier des coachs disponibles.`,
      retiredLeaves: (p: Params) => `${p.player} prend sa retraite. Sa place est libre.`,
      coachRetireAnnounce: (p: Params) =>
        `${p.coach} prendra sa retraite à la fin de la saison. Recrutez un successeur avant le premier tournoi de la saison prochaine.`,
      coachRetired: (p: Params) =>
        `${p.coach} prend sa retraite. Le banc est vide : recrutez un coach sur le mercato avant le premier tournoi.`,
      sponsorBootcamp: (p: Params) =>
        `Le sponsor finance le bootcamp de ce split. Le bootcamp a déjà commencé et son avantage dure jusqu'à la fin du split. ${
          Number(p.left) > 0 ? `Il en reste ${p.left} cette saison.` : `C'était le quota de la saison (${p.perSeason}).`
        }`,
      coachContractExpiring: (p: Params) =>
        `Le contrat ${de(p.coach ?? "")} se termine cette saison. Il demande ${p.wage} par semaine (contre ${p.old} aujourd'hui). Prolongez-le dans Mercato, onglet Coachs, sinon il partira au changement de saison, sans indemnité de rupture.`,
      coachRenewed: (p: Params) =>
        Number(p.raised)
          ? `${p.coach} a signé pour ${p.seasons} ${plural(p.seasons ?? 0, "saison", "saisons")} de plus à ${p.wage} par semaine, contre ${p.old} auparavant.`
          : `${p.coach} a signé pour ${p.seasons} ${plural(p.seasons ?? 0, "saison", "saisons")} de plus à ${p.wage} par semaine.`,
      coachLeft: (p: Params) =>
        `Le contrat ${de(p.coach ?? "")} s'est terminé sans prolongation. Aucune indemnité de rupture n'est due. L'effectif s'entraîne sans coach jusqu'à ce que vous en recrutiez un.`,
    },
  },

  orgmode: {
    standing: "Statut",
    budget: {
      when: (season: string, mondays: number) =>
        mondays > 1 ? `${season} · ${mondays} lundis restants` : mondays === 1 ? `${season} · un dernier lundi` : `${season} · plus aucun lundi à venir`,
      wagesTitle: "Masse salariale",
      wagesUnit: "par semaine, effectif et coach",
      ceiling: (amount: string) => `Plafond de la direction : ${amount} par semaine`,
      room: (amount: string) => `${amount} par semaine de marge`,
      over: (amount: string) => `${amount} par semaine au-dessus du plafond`,
      noCeiling: "Les propriétaires n'ont fixé aucun plafond.",
      sponsorNone: "Pas encore de contrat de sponsoring. De nouvelles offres arriveront ici à l'ouverture du prochain split.",
    },
    ops: {
      title: "Opérations",
      running: "Frais de fonctionnement",
      perWeek: (amount: string) => `${amount} / semaine`,
      dept: { facilities: "Installations", staff: "Pôles", camps: "Bootcamp" },
      deptNote: {
        facilities: "La direction valide chaque nouveau niveau.",
        staff: "Payés chaque lundi. Ouvrez ou fermez chacun d'eux.",
        camps: "Un par split.",
      },
      needs: (need: number, now: number) => `Confiance de la direction requise : ${need} (actuelle : ${now}).`,
      signs: "La direction le valide",
      frozen: "La direction a gelé les investissements pour ce mercato.",
      cantAfford: "Pas assez d'argent au-dessus du plancher.",
      upkeep: (amount: string) => `Entretien : ${amount} par semaine`,
      buy: "Améliorer",
      hire: "Ouvrir",
      release: "Fermer",
      run: "Lancer le bootcamp",
      saves: (split: string) => `Le fermer fait économiser ${split} par split`,
      releaseTitle: (name: string) => `Fermer : ${name}`,
      releaseBody: (split: string, week: string) =>
        `La rémunération du pôle s'arrête dès le lundi suivant : la structure économise ${split} par split (${week} par semaine). Vous pourrez le rouvrir plus tard, au tarif du moment.`,
      releaseConfirm: "Le fermer",
      keep: "Garder",
      campUsed: "Utilisé ce split",
      campActive: (date: string) => `En cours jusqu'au ${date}`,
      campReady: "Disponible",
      allOwned: "Toutes les installations sont au maximum",
      next: "Prochaine amélioration",
      open: "Voir les opérations",
      staffNone: "Aucun pôle en place",
      addsUpkeep: (amount: string) => `+${amount} d'entretien par semaine`,
      weekly: "par semaine",
    },
    club: {
      promotes: (pct: number, cap: number) =>
        `Une promotion augmente de ${pct} % la base du budget et le plafond salarial, relève les attentes de la direction et permet à la structure de recruter des joueurs notés jusqu'à ${cap}.`,
      top: (pct: number) =>
        `Au palier le plus haut, la direction attend des titres. Une relégation réduit de ${pct} % la base du budget et le plafond salarial.`,
      opsTitle: "Opérations",
    },
    words: {
      common: { rep: "Statut", reputation: "Statut" },
      goals: {
        reward: (n: number): string => (n > 0 ? "Fait progresser le statut de la structure au bilan" : "Le statut n'est pas en jeu"),
        missCost: (n: number): string => (n > 0 ? "En cas d'échec, le statut de la structure en pâtit" : "Le statut n'est pas en jeu"),
        noCost: "Le statut n'est pas en jeu",
        repRisk: (n: number): string =>
          n > 0 ? "Le statut de la structure l'exige, et en pâtit en cas d'échec" : "Le statut de la structure l'exige",
      },
      inserts: {
        fx: {
          rep: (n: number): string => (n > 0 ? "Statut en hausse" : n < 0 ? "Statut en baisse" : "Statut stable"),
          repLabel: "Statut",
        },
      },
      event: { digestRep: "Statut" },
      club: {
        unlockables: { ...NAMES },
      },
      ladder: {
        rung: { ...NAMES },
        hint: {
          peripherals: "Progression plus rapide à l'entraînement",
          monitors: "Progression plus rapide à l'entraînement",
          pcs: "Entraînement et bonus d'équipe",
          perfCenter: "Le meilleur entraînement et bonus d'équipe",
          bootcamp1: "Collectif et avantage de note",
          bootcamp2: "Collectif et avantage de note",
          psychologist: "+5 Sang-froid, +5 Régularité",
          assistant: "Les remplaçants apprennent plus des tournois",
          analyst: "Avantage de note en playoffs",
          physio: "Moins de risque d'usure avant les tournois",
          brand: "Offres de sponsoring revalorisées",
        },
      },
      toolbox: {
        refusal: { maxed: "Toutes les installations sont au maximum.", locked: "Indisponible dans cette structure." },
      },
      market: {
        lockedHint: "Les joueurs au-dessus de ce niveau ne rejoindront pas la structure avec son statut actuel.",
        errors: {
          bankLimit: "C'est plus que ce que la banque prête au vu du statut de la structure.",
          repGate: "Au-delà de l'attrait de la structure : un joueur de ce niveau ne la rejoindra pas.",
        },
      },
      finances: {
        bankHint: (weeks: number, pct: number) =>
          `Crédit calibré sur le statut de la structure : ${weeks} ${plural(weeks, "échéance hebdomadaire", "échéances hebdomadaires")}, ${pct} % d'intérêts.`,
        bankHintEnd: (weeks: number, pct: number) =>
          `Crédit calibré sur le statut de la structure : ${weeks} ${plural(weeks, "échéance hebdomadaire", "échéances hebdomadaires")}, ${pct} % d'intérêts. Plus aucun prêt d'urgence possible : passer sous le plancher met fin à la carrière.`,
        bankLockedRep: "La banque prêtera quand le statut de la structure aura un peu progressé.",
        deal: { boldLocked: "Les contrats Audacieux s'ouvrent avec un statut plus élevé." },
        gear: {
          peripherals: NAMES.peripherals,
          monitors: NAMES.monitors,
          pcs: NAMES.pcs,
          perfCenter: NAMES.perfCenter,
        },
        gearDesc: {
          peripherals: "Les salles d'entraînement et l'installation de scrims de la structure. +5 % d'entraînement.",
          monitors: "Une deuxième salle d'entraînement et un programme de scrims à plein temps. +5 % d'entraînement.",
          pcs: "Le centre d'entraînement au complet, avec ses propres serveurs. +10 % d'entraînement et un avantage d'équipe.",
          perfCenter: "Salle d'analyse, salle de sport et salle vidéo sous un même toit. +15 % d'entraînement, le meilleur avantage d'équipe.",
        },
        psychologist: NAMES.psychologist,
        staff: {
          assistant: {
            title: NAMES.assistant,
            desc: "Encadre les remplaçants : un remplaçant gagne 80 % de l'expérience que l'équipe tire de chaque série, au lieu de 60 %.",
          },
          analyst: {
            title: NAMES.analyst,
            desc: "Étudie chaque adversaire de playoffs : +0,75 de note d'équipe à chaque tour de playoffs.",
          },
          physio: {
            title: NAMES.physio,
            desc: "Gère la charge d'entraînement : réduit d'un quart le risque qu'un joueur manque un tournoi par usure.",
          },
          brand: {
            title: NAMES.brand,
            desc: "Vend la structure aux marques : les nouvelles offres de sponsoring valent 15 % de plus.",
          },
        },
        bootcampT1: NAMES.bootcamp1,
        bootcampT2: NAMES.bootcamp2,
        line: { psychologist: NAMES.psychologist, staff: "Pôles" },
      },
      news: {
        feed: { subject: { rep: "Statut" } },
        tpl: {
          gearBought: (p: Params) => `${p.name} : l'amélioration est terminée`,
          bootcampRun: () => "Bootcamp de tournoi terminé",
        },
        body: {
          gearBought: (p: Params) => `${p.name} ouvre ses portes. Les joueurs s'y entraînent dès cette semaine.`,
        },
      },
      mail: {
        body: {
          unlock: (p: Params) =>
            `Le statut de la structure ouvre un nouveau niveau de sponsoring : ${p.name}. Les offres de ce niveau arrivent dans Finances.`,
        },
      },
      tour: {
        hub: {
          progress: {
            title: "Opérations",
            body: "La structure démarre avec les installations et les pôles de son palier. Améliorez une installation ou ouvrez un pôle quand l'argent et la direction le permettent.",
          },
        },
        finances: {
          progress: {
            title: "Gérer la structure",
            body: "Installations et pôles font progresser l'effectif et élèvent son niveau de jeu. La direction valide chaque amélioration d'installation.",
          },
        },
      },
    },
    org: {
      name: {
        trainingCentre: "Centre d'entraînement",
        performanceCentre: "Centre de performance",
        deptDevelopment: "Développement des joueurs",
        deptAnalysis: "Cellule d'analyse",
        deptPsychology: "Psychologie du sport",
        deptHealth: "Santé et préparation physique",
        deptCommercial: "Pôle commercial",
        eventCamp: "Bootcamp de tournoi",
      },
      about: {
        trainingCentre: "Là où l'effectif s'entraîne chaque jour : salles, installation de scrims et serveurs.",
        performanceCentre: "Analystes, salle de sport et salle vidéo sous un même toit. Le projet phare de la direction.",
        deptDevelopment: "Des coachs qui travaillent avec les remplaçants entre les tournois.",
        deptAnalysis: "Des analystes qui décortiquent chaque adversaire de playoffs.",
        deptPsychology: "Un psychologue qui accompagne les joueurs avant les matchs décisifs.",
        deptHealth: "Un staff qui gère la charge d'entraînement et la santé des joueurs.",
        deptCommercial: "Des commerciaux qui vendent la structure aux marques.",
        eventCamp: "L'effectif réuni sous un même toit avant une série de tournois.",
      },
      deptEffect: {
        deptDevelopment: (pct: number) => `Un remplaçant gagne ${pct} % de l'expérience que l'équipe tire de chaque série`,
        deptAnalysis: (rating: number) => `+${rating} de note d'équipe à chaque tour de playoffs`,
        deptPsychology: (clutch: number, consistency: number) => `+${clutch} Sang-froid et +${consistency} Régularité`,
        deptHealth: (pct: number) => `Risque de voir un joueur manquer un tournoi par usure réduit de ${pct} %`,
        deptCommercial: (pct: number) => `Les nouvelles offres de sponsoring valent ${pct} % de plus`,
      },
      levelEffect: (training: number, buff: number, rating: number) =>
        [
          training > 0 ? `+${training} % d'entraînement` : "",
          buff > 0 ? `+${buff} ${plural(buff, "niveau", "niveaux")} de bonus d'équipe` : "",
          rating > 0 ? `+${rating} de note d'équipe` : "",
        ]
          .filter(Boolean)
          .join(", "),
      level: (n: number, max: number) => `Niveau ${n} sur ${max}`,
      levelName: (name: string, n: number) => `${name}, niveau ${n}`,
      notBuilt: "À construire",
      standard: "En place à votre arrivée",
      aboveStandard: "Construit sous votre gestion",
      upgradeTo: (n: number) => `Passer au niveau ${n}`,
      nextLine: (n: number, effect: string) => `Le niveau ${n} ajoute ${effect}`,
      complete: "Au maximum",
      staffed: "En activité",
      vacant: "Personne en poste",
      staffIt: "Ouvrir le pôle",
      closeIt: "Fermer le pôle",
      perWeek: (amount: string) => `${amount} par semaine`,
      campFree: "Offert par le sponsor",
      boardSigns: (need: number) => `La direction valide à partir d'une confiance de ${need}`,
    },
    sense: {
      drift: {
        rising: "La scène place la structure au-dessus de son palier. Une saison qui atteint l'objectif de la direction lui fera franchir un palier au bilan.",
        steady: "La structure tient son rang sur la scène.",
        slipping: "La structure glisse sous son palier. Une autre saison faible la fera reculer d'un palier au bilan.",
      },
      pull: (cap: number) => `Les joueurs notés jusqu'à ${cap} accepteront de venir`,
      expects: {
        elite: "La direction juge la saison sur les Majors et les Worlds.",
        contender: "La direction attend des résultats en Major et un vrai parcours aux Worlds.",
        mid: "La direction attend que la structure se batte en régional, et qu'elle aille en Major quand l'occasion se présente.",
        underdog: "La direction attend que la structure grandisse en régional.",
      },
      patience: {
        demanding: "Un objectif manqué coûte cher en confiance de la direction.",
        measured: "La direction met un objectif manqué en balance avec l'ensemble de la saison.",
        forgiving: "La direction laisse du temps au projet.",
      },
    },
    money: {
      title: "L'argent de la saison",
      cash: "Trésorerie actuelle",
      commitments: "Reste à payer",
      payroll: "Salaires de l'effectif",
      coach: "Coach",
      retainers: "Pôles",
      upkeep: "Entretien des installations",
      loan: "Remboursements de prêt",
      incomeToCome: "Revenus",
      sponsor: "Sponsor",
      fanbase: "Fans",
      projectedEnd: "En fin de saison",
      projectedNote: "À ce rythme, hors gains et ventes de joueurs",
      keepBack: {
        cashFloor: () => "Conservé en banque par le mandat de la direction",
        transferCap: () => "Hors d'atteinte avec la limite de transferts de la direction",
        none: () => "Le plan de la direction ne fixe aucune limite sur la trésorerie",
      },
      freeToSpend: "Disponible",
      short: "En deçà du mandat",
      readMandate: "Lire le mandat",
      bonusIfMet: (amount: string) => `+${amount} si l'objectif est atteint`,
      budgetLabel: "Le budget de la direction",
      pool: "Trésorerie et revenus à venir",
      kept: "Réservé par le mandat",
      budgetPaid: "Le budget de la direction, versé en trésorerie",
      budgetProposed: "Le budget de la direction, versé à la lecture du mandat",
      gap: {
        pending: (budget: string) => `La direction verse ses ${budget} en trésorerie quand vous lisez le mandat.`,
        carried: (budget: string, opening: string) =>
          `La trésorerie contient les ${budget} de la direction et les ${opening} que la structure avait déjà.`,
        carriedAndSpent: (budget: string, opening: string, net: string) =>
          `La trésorerie contient les ${budget} de la direction et les ${opening} que la structure avait déjà, moins ${net} dépensés depuis.`,
        carriedAndEarned: (budget: string, opening: string, net: string) =>
          `La trésorerie contient les ${budget} de la direction et les ${opening} que la structure avait déjà, plus ${net} encaissés depuis.`,
        spent: (budget: string, _opening: string, net: string) =>
          `La trésorerie correspond aux ${budget} de la direction, moins ${net} dépensés depuis.`,
        earned: (budget: string, _opening: string, net: string) =>
          `La trésorerie correspond aux ${budget} de la direction, plus ${net} encaissés depuis.`,
        same: (budget: string) => `La trésorerie correspond aux ${budget} de la direction, intacts pour l'instant.`,
        unknown: () =>
          "La direction a versé son budget en trésorerie au début de la saison. Depuis, la trésorerie a évolué avec les revenus et les dépenses de la saison.",
      },
    },
  },
};
