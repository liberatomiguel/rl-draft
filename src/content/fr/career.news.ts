import type { CareerCopy } from "../copy.career.en";
import type { DeepPartial } from "../i18n/fallback";
import { hostFr, kitFr } from "./endless";
import { de, joinFr, plural, ordinalFr } from "./helpers";
import type { EraGoalId, RuleId, StoryId } from "@/config/sagas";
import { goalTarget } from "@/engine/sagas";
import { SAGA_FR } from "../saga/fr";

/**
 * French, T3, the newsroom (plus the news beats below).
 * Owns: news. Read GLOSSARY.md first.
 *
 * Headlines read like French esports press: short, active, present tense.
 * The wire ("THE WIRE") is "le Fil info". Region codes (EU, NA...) stay as
 * codes: "en NA", "la scène EU", and "l'EU" / "la NA" after a verb.
 */

type P = Record<string, string | number>;

const listFr = (p: P): string =>
  joinFr([p.p1, p.p2, p.p3].filter((x) => x !== undefined && x !== "").map(String));

/** A region code with its article, for "quitte l'EU pour la NA". */
const REGION_ART: Record<string, string> = {
  EU: "l'EU", NA: "la NA", SAM: "la SAM", MENA: "la MENA", OCE: "l'OCE", APAC: "l'APAC", SSA: "la SSA",
};
const regionArt = (r: string | number | undefined): string => REGION_ART[String(r)] ?? String(r ?? "");

/** Decimals the engine sends as "0.8" read with a French comma. */
const dec = (v: string | number | undefined): string => String(v ?? "").replace(".", ",");

const moves = (n: string | number | undefined): string => `${n} ${plural(Number(n), "mouvement", "mouvements")}`;
const ANSWER = "Répondez dans Mercato, onglet Mes offres.";

/** HISTORY (rc.32 to rc.33): what the next breach did under the Emergency Backer (English: legacyNextBreachEn). */
const legacyNextBreachFr = (
  next: string | number | undefined,
  partner?: string | number,
  partnerWeeks?: string | number,
): string =>
  next === "insolvent"
    ? "Le prochain passage sous le plancher met fin à la carrière."
    : next === "restructure"
      ? ""
      : Number(partner)
        ? `Si les comptes passent sous le plancher un lundi, l'Emergency Backer intervient, et un partenaire de sauvetage ajoute des revenus${Number(partnerWeeks) > 0 ? ` pendant ${partnerWeeks} ${plural(Number(partnerWeeks), "semaine", "semaines")}` : ""}.`
        : "Si les comptes passent sous le plancher un lundi, l'Emergency Backer intervient.";

/** Rocket Street's "A" / "A et B", and the verb that agrees with it. */
const sidesFr = (p: P): string => (p.t2 ? `${p.t1} et ${p.t2}` : `${p.t1}`);
const agree = (p: P, one: string, many: string): string => (p.t2 ? many : one);

export const FR_CAREER_NEWS: DeepPartial<CareerCopy> = {
  news: {
    title: "Messagerie",
    unread: (n: number) => `${n} non ${plural(n, "lu", "lus")}`,
    markAllRead: "Tout marquer comme lu",
    filter: { all: "Tout", mine: "Ma structure", region: "Ma région", world: "Monde", deals: "Offres" },
    wire: "FIL INFO",
    feed: {
      name: "Rédaction",
      lead: "À la une",
      archive: "Dans les archives",
      archiveNote: "La vraie histoire de la RLCS",
      subject: {
        result: "Résultat",
        transfer: "Transfert",
        beat: "La scène",
        org: "Votre structure",
        training: "Entraînement",
        milestone: "Étape",
        window: "Mercato",
        rep: "Réputation",
        flavor: "Autour de la scène",
      },
      action: {
        market: "Mercato",
        standings: "Classement",
        squad: "Effectif",
        finances: "Finances",
        training: "Entraînement",
        club: "Club",
        calendar: "Calendrier",
      },
      moved: (player: string, org: string) => `${player} → ${org}`,
      more: "Plus d'actus",
      results: "Résultats",
      won: "Victoire",
      lost: "Défaite",
      read: "Lire l'article",
      biggest: "Plus grosses indemnités",
    },
    brand: {
      wire: { name: "Le Fil info", kicker: "FIL INFO", credit: "" },
      fiftyFifty: { name: "50/50", kicker: "50/50", credit: "L'actu Rocket League, présentée par 50/50" },
    },
    digest: (n: number) => `Ailleurs dans la ligue : encore ${moves(n)}`,
    tpl: {
      transfer: (p: P) => `${p.player} signe chez ${p.to}`,
      transferFee: (p: P) => `${p.to} recrute ${p.player} chez ${p.from} (${p.fee})`,
      transferFa: (p: P) => `${p.player} rebondit chez ${p.to}`,
      userSigned: (p: P) => `Officiel : ${p.player} rejoint ${p.org}`,
      userSold: (p: P) => `${p.player} quitte ${p.org} pour ${p.to}`,
      userTraded: (p: P) => `${p.club} échange ${p.give} contre ${p.take} avec ${p.org}`,
      listingLapsed: (p: P) =>
        `Liste des transferts close : ${p.players} ${Number(p.n) === 1 ? "reste" : "restent"}`,
      listingNoBuyer: (p: P) => `Aucun preneur pour ${p.player} à ${p.ask}`,
      listingTooDear: (p: P) => `${p.player} : aucune offre à ${p.ask}`,
      listingOffer: (p: P) => `${p.org} offre ${p.fee} pour ${p.player}`,
      listingCounter: (p: P) => `Contre-offre ${de(p.org)} à ${p.fee} pour ${p.player}`,
      tradeLapsed: (p: P) => `Échange expiré : ${p.give} contre ${p.take}`,
      tradeRefusedFit: (p: P) => `${p.org} refuse ${p.give} contre ${p.take}`,
      tradeRefusedValue: (p: P) => `${p.org} refuse ${p.give} contre ${p.take}`,
      tradeAgreed: (p: P) => `${p.org} accepte ${p.give} contre ${p.take}`,
      tradeCountered: (p: P) => `${p.org} demande ${p.cash} de complément pour ${p.take}`,
      userReleased: (p: P) => `${p.org} libère ${p.player}`,
      result: (p: P) => `${p.org} remporte ${p.event}`,
      resultUser: (p: P) => `${p.org ?? "L'équipe"} à ${p.event} : ${p.placement}`,
      resultUserQualified: (p: P) => `${p.event} : qualification pour dimanche`,
      resultUserEliminated: (p: P) => `${p.event} : sortie en phase suisse`,
      qualifiedRegional: (p: P) => `Qualifications passées : cap sur ${p.event}`,
      missedRegional: (p: P) => `Sortie en qualifications : ${p.event} se joue sans vous`,
      qualifiedMajor: () => `Qualification pour le Major`,
      missedMajor: () => `Pas de Major ce split`,
      qualifiedWorlds: () => `Qualification pour les Worlds`,
      missedWorlds: () => `Hors course pour les Worlds cette saison`,
      stability: (p: P) =>
        `Le remaniement du roster coûte ${p.points} ${plural(Number(p.points), "Point de saison", "Points de saison")}`,
      contractExpiring: (p: P) => `${p.player} entame la dernière saison de son contrat`,
      contractReminder: (p: P) =>
        `Fin de contrat : ${p.players}, plus que ${p.weeks} ${plural(Number(p.weeks), "semaine", "semaines")}`,
      regionalSkipped: (p: P) => `${p.org} ne dispute pas ${p.event}`,
      eventMissedNoReserve: (p: P) => `${p.org} forfait pour ${p.event} : pas de remplaçant`,
      playerLeft: (p: P) => `${p.player} part libre`,
      retirementAnnounce: (p: P) => `${p.player} annonce sa dernière saison`,
      retired: (p: P) => `${p.player} prend sa retraite`,
      retiredToCoach: (p: P) => `${p.player} prend sa retraite et rejoint le vivier des coachs`,
      retiredLeaves: (p: P) => `${p.player} prend sa retraite et quitte la scène`,
      insertResolved: (p: P) => `Décision prise : ${p.insert}`,
      orgEnters: (p: P) => `${p.org} fait son entrée sur la scène ${p.region}`,
      orgLeaves: (p: P) => `${p.org} quitte la scène ${p.region}`,
      orgNewcomer: (p: P) => `${p.org} reprend la place ${de(p.old)} en ${p.region}`,
      stackSigned: (p: P) => `Le trio local ${p.stack} signe chez ${p.org}`,
      prospectScouted: (p: P) => `${p.org} recrute l'espoir ${p.player} pour son banc`,
      prodigyRises: (p: P) => `${p.player} (${p.region}) s'impose comme un prodige`,
      endlessProject: (p: P) => `${p.org} construit autour ${de(listFr(p))}`,
      sagaRule: (p: P) => SAGA_FR.rule[p.rule as RuleId].n({ id: String(p.rule), region: String(p.region), stat: String(p.stat) }),
      sagaSeason: (p: P) => SAGA_FR.news.season(SAGA_FR.rule[p.rule as RuleId].n({ id: String(p.rule), region: String(p.region), stat: String(p.stat) })),
      sagaGhost: (p: P) => SAGA_FR.news.ghost(String(p.org), Number(p.n)),
      sagaEra: (p: P) => SAGA_FR.news.era(Number(p.n), p.rule ? SAGA_FR.rule[p.rule as RuleId].n({ id: String(p.rule), region: String(p.region), stat: String(p.stat) }) : ""),
      sagaStoryKept: (p: P) => SAGA_FR.news.kept(SAGA_FR.story[p.story as StoryId].n),
      sagaStoryLost: (p: P) => SAGA_FR.news.lost(SAGA_FR.story[p.story as StoryId].n),
      sagaGoalMet: (p: P) => SAGA_FR.news.met(SAGA_FR.goal[p.goal as EraGoalId](goalTarget(p.goal as EraGoalId, "manager"))),
      endlessProjectGrows: (p: P) =>
        `${p.org} poursuit sa construction, saison ${p.season} du projet`,
      endlessGeneration: (p: P) =>
        `Une génération plus forte : ${p.n} ${plural(Number(p.n), "nouveau prodige", "nouveaux prodiges")}, ${p.player} (${p.region}) en tête`,
      endlessHosts: (p: P) =>
        `${p.season} : les Majors se jouent à ${hostFr(p.h1)}, ${hostFr(p.h2)} et ${hostFr(p.h3)}`,
      rookieClass: (p: P) => `Nouvelle promotion en ${p.region} : ${p.name} en tête d'affiche`,
      decline: (p: P) => `${p.player} (${p.n} OVR) amorce son déclin`,
      breakout: (p: P) => `${p.player} dépasse toutes les attentes`,
      trainingReport: (p: P) => `Bilan d'entraînement : effectif à ${dec(p.n)} OVR`,
      trainingPeriod: (p: P) =>
        `Bilan d'entraînement ${p.n} : effectif +${dec(p.avg)} en moyenne, ${p.player} +${dec(p.gain)}`,
      phaseRead: (p: P) =>
        `Après ${p.n} ${plural(Number(p.n), "jour", "jours")} d'entraînement, le staff cerne ${p.player} : ${({ growing: "encore en progression", peak: "à son pic", declining: "en déclin" } as Record<string, string>)[String(p.phase)] ?? "phase incertaine"}`,
      scrimWeek: (p: P) =>
        `Scrims de la semaine (${({ easy: "faciles", even: "équilibrés", hard: "difficiles" } as Record<string, string>)[String(p.level)] ?? String(p.level)}) : ${p.won}–${p.lost}`,
      windowOpen: () => `Ouverture du mercato`,
      windowClose: () => `Fermeture du mercato`,
      windowClosing: (p: P) => `Le mercato ferme dans ${p.n} ${plural(Number(p.n), "jour", "jours")}`,
      windowReport: (p: P) => `Bilan du mercato : ${moves(p.n)} dans les régions`,
      debtCleared: () => `Prêt d'urgence remboursé`,
      sponsorSigned: (p: P) => `${p.org} annonce un partenariat avec ${p.name}`,
      sponsorEnded: (p: P) => `${p.name} : le contrat de sponsoring arrive à son terme`,
      repUp: (p: P) => `La réputation ${de(p.org)} grimpe`,
      repDown: (p: P) => `La réputation ${de(p.org)} baisse`,
      starUp: (p: P) => `${p.org} passe à ${p.n} ${plural(Number(p.n), "étoile", "étoiles")}`,
      unlock: (p: P) => `Débloqué : ${p.name}`,
      registryRepair: (p: P) =>
        `Registre de la ligue mis à jour : ${p.n} ${plural(Number(p.n), "correction", "corrections")} de rosters et de pseudos`,
      unavailable: (p: P) => `${p.player} indisponible pour ${p.event}`,
      standIn: (p: P) => `Un remplaçant d'urgence pour ${p.event}`,
      bankLoan: (p: P) => `La structure contracte un prêt bancaire de ${p.amount}`,
      emergencyBid: (p: P) => `${p.org} dépose une offre d'urgence pour ${p.player}`,
      bankCleared: () => `La structure solde son prêt bancaire`,
      cashWarning: (p: P) =>
        `La trésorerie tient encore environ ${p.weeks} ${plural(Number(p.weeks), "semaine", "semaines")}`,
      backerIn: () => `L'Emergency Backer stabilise les comptes`,
      emergencyLoan: () => `La banque intervient avec un prêt d'urgence`,
      emergencyTopUp: () => `La banque accorde une rallonge au prêt d'urgence`,
      loanCollected: () => `La structure solde son prêt d'urgence à la date limite`,
      insolvency: () => `La structure ferme : les comptes sont passés sous le plancher`,
      seasonChampion: (p: P) => `${p.event} : le titre pour ${p.org}`,
      gearBought: (p: P) => `Amélioration des installations : ${p.name}`,
      bootcampRun: (p: P): string =>
        Number(p.tier) >= 2 ? "Fin du bootcamp structuré" : "Fin de la semaine de bootcamp",
      coachHired: (p: P) => `${p.org} fait appel à ${p.coach}`,
      scrimWin: (p: P) => `Huis clos : scrim gagné ${p.a}-${p.b} contre ${p.opponent}`,
      scrimLoss: (p: P) => `Huis clos : scrim perdu ${p.a}-${p.b} contre ${p.opponent}`,
      scrimSkipped: (p: P) =>
        `Scrim contre ${p.opponent} annulé : moins de trois joueurs dans l'effectif`,
      blockbusterBid: (p: P) => `${p.org} dépose une offre Blockbuster pour ${p.player}`,
      restructured: (p: P) =>
        p.player
          ? `Restructuration : ${p.player} vendu pour équilibrer les comptes`
          : `Restructuration : l'Emergency Backer intervient à nouveau`,
      listed: (p: P) => `${p.player} est sur le marché : la structure l'a mis en vente`,
      flavor1: () => `Carnet de la rédaction : la rigueur des rotations, nouveau mot d'ordre de la meta`,
      flavor2: () => `Serveurs de scrim saturés : toute la région enchaîne les heures`,
      flavor3: () => `Le micro d'un caster a capté un avis très franc à la pause`,
      flavor4: () => `Les plaintes sur le ping s'accumulent`,
      flavor5: () => `Un montage de la communauté cartonne cette semaine`,
      worldsCancelled: () => `Les Worlds annulés en raison de la pandémie`,
      orgRelocates: (p: P) => `${p.org} quitte ${regionArt(p.from)} pour ${regionArt(p.to)}`,
      rsCupPreview: (p: P) =>
        [
          `${p.event} : le tableau se joue ce samedi`,
          `Semaine Rocket Street : le LATAM Championship est de retour`,
          `Le championnat communautaire d'Amérique du Sud revient samedi`,
        ][Number(p.v ?? 0) % 3],
      rsCupRecap: (p: P) =>
        [
          `${p.champion} remporte le ${p.event}`,
          `${p.champion} s'adjuge le titre du ${p.event}`,
          `${p.event} : le titre pour ${p.champion}`,
        ][Number(p.v ?? 0) % 3],
      rsRegionalRecap: (p: P) =>
        [
          `${p.champion} remporte ${p.event}`,
          `${p.event} revient à ${p.champion}`,
          `${p.champion} bat ${p.runnerUp} et remporte ${p.event}`,
        ][Number(p.v ?? 0) % 3],
      rsBerths: (p: P) => {
        const sides = sidesFr(p);
        return [
          `${sides} ${agree(p, "emmène", "emmènent")} l'Amérique du Sud au ${p.event}`,
          `L'Amérique du Sud au ${p.event} : ${sides}`,
          `${sides} ${agree(p, "se qualifie", "se qualifient")} pour le ${p.event}`,
        ][Number(p.v ?? 0) % 3];
      },
      rsWindowWrap: (p: P) =>
        [
          `Fin du mercato en Amérique du Sud : ${moves(p.n)}`,
          `Mercato fermé en Amérique du Sud : ${p.player} chez ${p.to}, le transfert phare`,
          `${p.to} signe ${p.player} à la fermeture du mercato sud-américain`,
        ][Number(p.v ?? 0) % 3],
      clubMatchdayWon: (p: P) => `${p.event} : ${p.org} bat ${p.opp ?? "son adversaire"}`,
      clubMatchdayLost: (p: P) => `${p.event} : ${p.org} s'incline contre ${p.opp ?? "son adversaire"}`,
      clubRecap2026: () => "Worlds 2026 : Team Falcons est champion du monde",
      clubAnnounce: () => "Flash : la RLCS 2027 devient un championnat de clubs",
      clubInvited: (p: P) => `${p.org} est club partenaire pour ${p.season}`,
      clubNotInvited: (p: P) => `${p.org} n'est pas parmi les clubs partenaires pour ${p.season}`,
      clubGatePassed: (p: P) => `${p.event} : phase ouverte franchie (${p.wins}-${p.losses})`,
      clubGateFailed: (p: P) => `${p.event} : élimination en phase ouverte (${p.wins}-${p.losses})`,
      clubLeagueSeat: (p: P) => `${p.event} : ${p.org} obtient sa place`,
      clubChallengerSeat: (p: P) => `${p.event} : ${p.org} y jouera cette saison`,
      clubNoSeat: (p: P) => `Pas de place en ligue pour ${p.org} cette saison`,
      clubTableFinal: (p: P) => `${p.event} : ${p.org} termine ${ordinalFr(p.rank)} sur ${p.size}`,
      clubFinaleQualified: () => "Qualification pour la Club Finale",
      clubFinaleMissed: () => "La Club Finale se fera sans vous",
      clubPromoted: (p: P) => `${p.org} gagne la Challenger League : une place en ligue la saison prochaine`,
      clubLeaderboard: (p: P) => `Points de club : ${p.org} est ${ordinalFr(p.rank)} avec ${p.points}`,
      clubSeriesInvite: (p: P) => `${p.event} : une invitation pour ${p.org}`,
      clubCupDraw: (p: P) => (p.opp ? `${p.event} : ${p.org} tombe sur ${p.opp}` : `${p.event} : le tirage est connu`),
      clubCupUpset: (p: P) => `${p.event} : ${p.winner} élimine ${p.loser}`,
      clubCupWon: (p: P) => `${p.event} : le trophée est pour ${p.org}`,
      clubSeriesStopWon: (p: P) => `${p.event} : ${p.org} gagne l'étape`,
      clubSeriesFinals: (p: P) => `${p.event} : le titre est pour ${p.org}`,
      clubSeriesSeeded: (p: P) => `${p.event} : ${p.org} va directement en phase suisse`,
      clubSeriesFinalsField: (p: P) => `${p.event} : ${p.org} y sera`,
    },
    body: {
      userReleased: (p: P) =>
        `${p.org} a payé l'indemnité de rupture. ${p.player} rejoint les agents libres.`,
      resultUserQualified: (p: P) =>
        `Trois victoires en phase suisse à ${p.event} offrent à la structure sa place en régional. Les Points de saison se jouent dimanche.`,
      resultUserEliminated: (p: P) =>
        `Trois défaites ont mis fin au parcours de la structure à ${p.event}, dès la phase suisse. Les gains sont tout de même versés.`,
      qualifiedMajor: () =>
        `Au-dessus de la ligne quand le classement s'est figé. Le Major réunit un plateau interrégional, et les points y sont doublés.`,
      missedMajor: () =>
        `Sous la ligne quand le classement s'est figé. Le prochain split relance la course, et les points déjà acquis pour les Worlds comptent toujours.`,
      qualifiedWorlds: () =>
        `Une saison entière de points a fait la différence. Les Worlds réunissent le plus grand plateau du jeu.`,
      missedWorlds: () =>
        `Les points de la saison n'ont pas suffi. La structure regarde les Worlds depuis chez elle.`,
      stability: (p: P) =>
        `Un nouveau joueur en plein split a coûté ${p.points} ${plural(Number(p.points), "Point de saison", "Points de saison")}. Reconstruisez pendant l'intersaison.`,
      contractExpiring: () =>
        `Vous pouvez le prolonger jusqu'au Split 3.`,
      contractReminder: () =>
        `Prolongez avant le changement de saison, sinon départ libre.`,
      regionalSkipped: (p: P) =>
        `Avec seulement ${p.n} ${plural(Number(p.n), "joueur", "joueurs")} sur 3, l'effectif n'est pas inscrit à ${p.event} : ni points, ni gains.`,
      eventMissedNoReserve: (p: P) =>
        `Un titulaire est forfait et il n'y avait pas de remplaçant : l'effectif n'est pas inscrit à ${p.event}. Ni points, ni gains. Recrutez un remplaçant au prochain mercato.`,
      playerLeft: (p: P) =>
        `Faute de prolongation, ${p.player} est parti libre. Les prochaines négociations seront plus difficiles.`,
      orgLeaves: (p: P) =>
        `${p.org} n'aligne aucun roster cette saison. Sa place revient à un nouveau nom, et ses joueurs cherchent une nouvelle équipe.`,
      orgNewcomer: (p: P) =>
        `Après deux saisons en bas du classement ${p.region}, ${p.old} a vendu sa place. ${p.org} arrive avec les mêmes joueurs.`,
      prospectScouted: () =>
        `Il deviendra titulaire dès que sa note dépassera celle d'un titulaire.`,
      prodigyRises: (p: P) =>
        `Le potentiel ${de(p.player)} le place parmi les meilleurs du monde.`,
      endlessProject: (p: P) =>
        `${p.org} (${p.region}) recrute ${listFr(p)} pour la nouvelle saison${p.kit ? ` et s'offre ${kitFr(p.kit)}` : ""}. La note de l'équipe passe de ${dec(p.before)} à ${dec(p.after)}.`,
      sagaRule: (p: P) => SAGA_FR.rule[p.rule as RuleId].d({ id: String(p.rule), region: String(p.region), stat: String(p.stat) }),
      sagaSeason: (p: P) => SAGA_FR.rule[p.rule as RuleId].d({ id: String(p.rule), region: String(p.region), stat: String(p.stat) }),
      sagaGhost: () => SAGA_FR.news.ghostBody,
      sagaEra: (p: P) => SAGA_FR.news.eraBody(p.rule ? SAGA_FR.rule[p.rule as RuleId].d({ id: String(p.rule), region: String(p.region), stat: String(p.stat) }) : ""),
      sagaStoryKept: (p: P) => SAGA_FR.news.keptBody(Number(p.stars)),
      sagaStoryLost: () => SAGA_FR.news.lostBody,
      sagaGoalMet: (p: P) => SAGA_FR.news.keptBody(Number(p.stars)),
      endlessProjectGrows: (p: P) =>
        `${p.org} (${p.region}) garde son noyau${p.p1 ? `${p.kit ? "," : " et"} recrute ${p.p1}` : ""}${p.kit ? ` et s'offre ${kitFr(p.kit)}` : ""}. La note de l'équipe est de ${dec(p.after)}.`,
      endlessHosts: (p: P) =>
        `Des Majors à ${hostFr(p.h1)}, ${hostFr(p.h2)} et ${hostFr(p.h3)}, et les Worlds à ${hostFr(p.h4)}.`,
      windowOpen: () =>
        `Les transferts se concluent au fil des jours.`,
      windowClosing: () => `Les propositions en cours et les joueurs mis en vente expirent à la fermeture du mercato.`,
      sponsorSigned: (p: P) =>
        `${p.org} et ${p.name} ont signé un partenariat : un fixe chaque semaine, et une prime pour chaque objectif atteint. Les conditions sont dans Finances.`,
      registryRepair: () =>
        `Les joueurs inscrits par deux structures n'apparaissent plus que dans un seul roster, et les pseudos en double ont été renommés. Votre effectif, vos contrats et vos résultats ne changent pas.`,
      unavailable: () =>
        `Le remplaçant prend sa place, et le collectif se calcule avec lui.`,
      standIn: (p: P) =>
        `Un remplaçant d'urgence garde la structure en lice à ${p.event} : effectif complet, mais aucun collectif.`,
      emergencyBid: (p: P) =>
        `${p.org} fait une offre sous sa valeur alors que vos comptes sont dans le rouge. ${ANSWER}`,
      cashWarning: () =>
        `Les dépenses dépassent les revenus.`,
      emergencyLoan: () =>
        `Les gains et les ventes en remboursent une partie, et il a une date limite. Les conditions sont dans la messagerie.`,
      emergencyTopUp: () =>
        `La date limite ne bouge pas.`,
      incomingBid: (p: P) =>
        `${p.org} fait une offre pour ${p.player}. ${ANSWER}`,
      gearBought: () =>
        `L'efficacité de l'entraînement augmente.`,
      bootcampRun: () =>
        `Le collectif progresse et l'effectif sera plus affûté pour le prochain tournoi officiel.`,
      blockbusterBid: (p: P) =>
        `${p.org} fait une offre pour ${p.player}. ${ANSWER}`,
      restructured: (p: P) =>
        `La structure est repassée sous le plancher et l'Emergency Backer lui a forcé la main${p.player ? ` : ${p.player} part chez ${p.org}` : ""} (ancienne sauvegarde). ${legacyNextBreachFr(p.next)}`,
      listingOffer: (p: P) =>
        `${p.org} répond à votre mise en vente par une offre officielle pour ${p.player}. Acceptez avant la fermeture du mercato, ou gardez-le.`,
      listed: () =>
        `Une offre d'une équipe prête à le titulariser peut arriver en quelques jours de mercato.`,
      orgRelocates: (p: P) =>
        Number(p.withRoster)
          ? `${p.org} quitte ${regionArt(p.from)} et s'inscrit en ${p.to} pour la nouvelle saison, avec le même effectif.`
          : `${p.org} quitte ${regionArt(p.from)} pour ${regionArt(p.to)} et y repart avec un nouvel effectif. Les joueurs qui ne suivent pas deviennent agents libres.`,
      worldsCancelled: () =>
        `La ligue annule les Worlds de cette saison en raison de la pandémie. Le Split 3 et son Major sont maintenus, et la saison s'arrête après eux. Pas de titre mondial cette année.`,
      rsCupPreview: (p: P) =>
        [
          `Rocket Street lance son tableau ce samedi : des équipes sud-américaines, élimination directe, une seule journée. ${p.org} a reçu une invitation ; l'inscription se fait depuis le calendrier.`,
          `Le championnat communautaire de la région se joue samedi, du premier au dernier match en une journée. Une invitation attend ${p.org} dans le calendrier.`,
          `Un tableau, une journée : le ${p.event} se joue ce samedi. ${p.org} a reçu une invitation ; l'inscription se fait depuis le calendrier.`,
        ][Number(p.v ?? 0) % 3],
      rsCupRecap: (p: P) =>
        Number(p.won)
          ? `${p.champion} a battu ${p.runnerUp} en finale et ramène le trophée de la communauté.`
          : `${p.champion} a battu ${p.runnerUp} en finale du tableau Rocket Street.${p.org && p.org !== p.runnerUp ? ` Résultat ${de(p.org)} : ${p.placement}.` : ""}`,
      rsRegionalRecap: (p: P) =>
        [
          `${p.champion} a battu ${p.runnerUp} en grande finale ${de(p.event)}. Les Points de saison comptent pour le classement sud-américain.`,
          `Le Split ${p.split} a un nouveau vainqueur : ${p.champion} a battu ${p.runnerUp} en grande finale ${de(p.event)}.`,
          `${p.runnerUp} a atteint la grande finale ${de(p.event)}, mais c'est ${p.champion} qui repart avec le titre et la plus grosse part des points.`,
        ][Number(p.v ?? 0) % 3],
      rsBerths: (p: P) => {
        const sides = sidesFr(p);
        return [
          `Le plateau du ${p.event} est connu. ${sides} ${agree(p, "représente", "représentent")} l'Amérique du Sud.`,
          `Les places de l'Amérique du Sud au ${p.event} sont attribuées : ${sides}.`,
          `${sides} ${agree(p, "emmène", "emmènent")} la région au ${p.event}.`,
        ][Number(p.v ?? 0) % 3];
      },
      rsWindowWrap: (p: P) =>
        [
          `L'Amérique du Sud a enregistré ${moves(p.n)} avant la fermeture du mercato. Le gros coup : ${p.player} chez ${p.to}${Number(p.paid) ? ` pour ${p.fee}` : ", en agent libre"}.`,
          `Le mercato est fermé en Amérique du Sud. L'arrivée ${de(p.player)} chez ${p.to}${Number(p.paid) ? ` pour ${p.fee}` : " sans indemnité"} a été le transfert phare, sur ${moves(p.n)}.`,
          `Les rosters sont figés jusqu'au prochain mercato. ${p.to} a signé le plus gros coup de la région avec ${p.player}${Number(p.paid) ? ` (${p.fee})` : ""}, sur ${moves(p.n)}.`,
        ][Number(p.v ?? 0) % 3],
      clubRecap2026: () => "Fort Worth, du 15 au 20 septembre : Team Falcons a balayé Spacestation Gaming 4-0 en grande finale. En demi-finales, Spacestation a battu FUT 4-2 et Falcons a battu Karmine Corp 4-2.",
      clubAnnounce: () => "À partir de 2027, la RLCS se joue entre clubs. Vingt clubs partenaires sont invités. Les Kick-Off Opens en envoient quatre de plus à Londres en décembre, et les League Opens remplissent sept ligues régionales en janvier. Les classements des ligues décident de la Club Finale. Les points de saison disparaissent : les points de club classent les partenaires.",
      clubInvited: (p: P) => `${p.org} est invité à Londres${p.seed ? ` comme tête de série ${p.seed}` : ""} et a une place directe en ${p.event ?? "Club League"}. Les points de club gagnés dans l'année décident du classement des partenaires.`,
      clubNotInvited: (p: P) => (p.event && p.date ? `Le chemin passe par les Opens. Prochain rendez-vous pour ${p.org} : ${p.event}, à partir du ${p.date}. Une place en ligue ou en Challenger League s'obtient au League Open.` : "Le chemin passe par les Opens : le Kick-Off Open pour Londres si la région en a un, puis le League Open pour une place en ligue ou en Challenger League."),
      clubGatePassed: (p: P) => `La phase ouverte est terminée. ${p.org} sera en phase suisse ce samedi : ${p.event}.`,
      clubGateFailed: (p: P) => `Deux défaites en phase ouverte. ${p.org} n'atteint pas la phase suisse : ${p.event}.`,
      clubLeagueSeat: () => "Une série par semaine contre chaque équipe de la ligue. Le classement décide des places à la Club Finale, et finir dans la première moitié garde la place pour la saison suivante sans passer par le League Open.",
      clubChallengerSeat: () => "La Challenger League est la deuxième division propre au jeu : une série par semaine, puis des playoffs à quatre. Son champion obtient une place en ligue la saison suivante.",
      clubNoSeat: (p: P) => `Les Opens n'ont pas donné de place en ligue à ${p.org}. Des coupes non officielles remplissent les semaines jusqu'aux prochains Opens.`,
      clubTableFinal: (p: P) => `Le classement est définitif : ${p.org} termine ${ordinalFr(p.rank)} sur ${p.size}. Les gains sont versés aujourd'hui.`,
      clubFinaleQualified: () => "Le classement de la ligue a suffi. Seize clubs se retrouvent à la Club Finale.",
      clubFinaleMissed: () => "Le classement de la ligue n'a pas suffi. La structure regardera la Club Finale de chez elle.",
      clubLeaderboard: (p: P) => `Le classement des points de club verse ${p.prize} à la structure.`,
      clubSeriesInvite: (p: P) => `Les clubs partenaires sont invités à quelques étapes des Regional Series comme têtes de série : des gains et du rythme, sans points ni place. Vous avez jusqu'à vendredi pour répondre${p.date ? `, et l'étape se joue le ${p.date}` : ""}.`,
      clubCupDraw: (p: P) => (p.opp ? (Number(p.final) ? `La finale est un BO7${p.date ? ` le ${p.date}` : ""}. ${p.org} contre ${p.opp}, avec le trophée et les gains du champion en jeu.` : `Un duel, en BO5${p.date ? ` le ${p.date}` : ""} : ${p.org} contre ${p.opp}. Le vainqueur va au tirage du tour suivant et touche les gains du tour.`) : `Le plateau est fixé sans ${p.org}. Les clubs partenaires, les équipes de ligue de la saison passée et les premiers aux points des Regional Series ont pris les places.`),
      clubCupUpset: (p: P) => `${p.winner} n'a pas de place en ligue et élimine ${p.loser} en un seul duel.`,
      clubCupWon: (p: P) => `${p.org} soulève la Regional Cup après une finale en BO7. Elle compte comme un titre régional.`,
      clubSeriesStopWon: (p: P) => `Seize clubs, un dimanche : une phase suisse, puis les playoffs. ${p.org} touche les gains, et les points comptent pour les Finales des Series.`,
      clubSeriesFinals: (p: P) => `Les huit premiers aux points ont joué le titre sur un dimanche. ${p.org} l'emporte, avec une place en Challenger League la saison prochaine en l'absence de place en ligue.`,
      clubSeriesSeeded: (p: P) => `${ordinalFr(p.rank)} des clubs sans place à l'arrêté des Regional Series : ${p.org} évite la phase ouverte et commence en phase suisse.`,
      clubSeriesFinalsField: (p: P) => `${p.org} termine les étapes ${ordinalFr(p.rank)} aux points. Les Finales des Series, c'est huit clubs et un dimanche.`,
    },
  },
};

/** News beats (src/data/career/beats.ts `en` / `preemptedEn`), by beat id. */
export const BEATS_FR: Partial<Record<string, { title: string; body: string; preempted?: string }>> = {
  "sx-format": {
    title: "Une nouvelle ère : splits, régionaux, Majors",
    body: "Le circuit Rocket League ouvre une nouvelle saison : trois splits de compétition régionale, chacun conclu par un Major international. Les structures de sept régions se lancent, avec une place aux Worlds comme récompense suprême.",
  },
  "sx-bds-rise": {
    title: "Le roster de BDS fait tourner les têtes",
    body: "Des résultats de scrims fuitent, et les chiffres qui sortent du camp de Team BDS sont hallucinants. L'Europe tient peut-être sa nouvelle référence.",
  },
  "sx-na-guard": {
    title: "La vieille garde NA n'a pas dit son dernier mot",
    body: "NRG et Spacestation continuent de se rendre coup pour coup au sommet de l'Amérique du Nord. Chaque finale régionale a des airs de revanche.",
  },
  "sx-sam-hungry": {
    title: "L'Amérique du Sud veut sa place à la table des grands",
    body: "La région SAM continue de bousculer la hiérarchie à chaque apparition internationale. Le talent est là, et le monde commence à s'en apercevoir.",
  },
  "s1-faze-enters": {
    title: "FaZe Clan bâtit son projet autour de Firstkiller",
    body: "L'une des plus grandes marques de l'esport mise son projet nord-américain sur le potentiel de Firstkiller. La carte des forces en NA vient d'être redessinée.",
    preempted: "La reconstruction de FaZe Clan rate son premier choix : Firstkiller est déjà sous contrat ailleurs.",
  },
  "s1-kc-enters": {
    title: "Karmine Corp débarque avec la Blue Wall",
    body: "La structure française amène sur Rocket League sa communauté, célèbre pour son vacarme. Les salles d'Europe ne résonneront plus jamais de la même façon.",
  },
  "s1-lan-back": {
    title: "La clameur est de retour",
    body: "Les LAN internationales retrouvent des salles pleines. Les joueurs qui ont enchaîné les saisons en ligne entendent enfin le public.",
  },
  "s1-mena-rising": {
    title: "Attention à la MENA",
    body: "Les serveurs du Moyen-Orient produisent des monstres techniques à un rythme inquiétant. Les recruteurs réservent déjà leurs vols.",
  },
  "s2-moist-enters": {
    title: "Moist Esports mise sur un noyau franco-britannique",
    body: "La structure fondée par des créateurs de contenu parie sur un jeune noyau franco-britannique, avec Vatira en tête d'affiche. Plus personne ne rit du nom après le premier beau parcours en tableau.",
    preempted: "Moist Esports cherche une tête d'affiche, en vain : sa première cible n'était déjà plus sur le marché.",
  },
  "s2-geng-enters": {
    title: "Gen.G Mobil1 Racing prend place sur la grille",
    body: "Une marque mondiale, avec l'argent du sport automobile, débarque en NA. Le mercato de l'intersaison vient de devenir plus cher pour tout le monde.",
  },
  "s2-zen-whispers": {
    title: "Qui est ce gamin qui domine les parties classées EU ?",
    body: "Un adolescent n'en finit plus d'humilier des pros dans les parties classées de haut niveau. Il est trop jeune pour la ligue, pour l'instant. Toutes les grandes structures ont déjà noté son nom : zen.",
  },
  "s2-furia-north": {
    title: "FURIA met le cap au nord",
    body: "FURIA a transféré sa section Rocket League en Amérique du Nord pour la saison 2022-23, emmenant l'un des rosters les plus réputés d'Amérique du Sud sur une nouvelle scène régionale. Ce déménagement est devenu l'un des chapitres les plus suivis de l'expansion internationale de la structure.",
  },
  "s2-falcons-project": {
    title: "Team Falcons prépare quelque chose",
    body: "La structure saoudienne rassemble les meilleurs éléments de la MENA, et ses intentions sont claires. La première super-équipe de la région prend forme.",
  },
  "s3-vitality-zen": {
    title: "Vitality signe zen : l'attente est terminée",
    body: "Le prodige que tout le monde suivait en parties classées a enfin l'âge requis, et Vitality n'a pas hésité. Les débuts les plus attendus de l'histoire de la RLCS se préparent.",
    preempted: "La longue traque de zen par Vitality s'arrête à votre porte : le prodige porte déjà vos couleurs.",
  },
  "s3-vatira-kc": {
    title: "Karmine Corp s'offre Vatira",
    body: "La Blue Wall tient sa superstar. Le public le plus bruyant de France peut désormais acclamer le joueur le plus électrisant du pays.",
    preempted: "Karmine Corp rentre bredouille de sa chasse à la superstar : le joueur convoité est sous vos ordres.",
  },
  "s3-prodigy-era": {
    title: "Les ados prennent le pouvoir",
    body: "La moitié des noms les plus en vue de la scène n'ont même pas encore le permis. L'âge moyen des prétendants au titre ne cesse de baisser : ce jeu appartient aux gamins.",
  },
  "s3-ssa-apac": {
    title: "Le monde ne cesse de s'élargir",
    body: "L'Afrique subsaharienne et l'APAC continuent de réduire l'écart avec les régions historiques. Les parcours surprises ne sont plus des miracles : ce sont des avertissements.",
  },
  "s4-money-era": {
    title: "Les salaires explosent",
    body: "Les agents confirment ce que tout le monde soupçonnait : les plus gros contrats ont doublé en deux saisons. Garder un noyau champion n'a jamais coûté aussi cher.",
  },
  "s4-old-guard": {
    title: "Les derniers de la vieille garde",
    body: "Une poignée de noms de l'ère Season X jouent encore au sommet face à des joueurs de sept ans leurs cadets. Chaque série qu'ils remportent ressemble à une histoire qui refuse de s'achever.",
  },
  "s4-sam-worlds": {
    title: "La génération dorée de la SAM à son apogée",
    body: "Qualifier FURIA et la scène brésilienne d'outsiders serait presque une insulte. Plus personne ne veut les croiser dans son tableau.",
  },
  "s5-final-season": {
    title: "2026 : tout se joue",
    body: "Contrats, héritages, époques : cette saison va tout trancher. Les consultants ne s'accordent que sur une chose : personne n'est à l'abri.",
  },
  "s5-next-gen": {
    title: "La relève est déjà là",
    body: "Des jeunes qui ont grandi devant les finales des Worlds les disputent désormais. Le cycle tourne plus vite chaque année.",
  },
  "s5-legacy-talk": {
    title: "Place aux débats sur l'héritage",
    body: "À l'approche des Worlds, les débats s'ouvrent : meilleur roster, meilleure région, meilleure époque. Un seul trophée met fin à toutes les discussions.",
  },
};
