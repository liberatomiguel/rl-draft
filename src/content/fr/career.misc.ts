import type { CareerCopy } from "../copy.career.en";
import type { DeepPartial } from "../i18n/fallback";
import { HOSTS_FR, kitFr } from "./endless";
import { plural } from "./helpers";

/**
 * French, T3, achievements, share, cloud saves, endless.
 * Owns: achievements, share, cloud, endless. Read GLOSSARY.md first.
 */


export const FR_CAREER_MISC: DeepPartial<CareerCopy> = {
  achievements: {
    title: "Succès de carrière",
    hint: "Conservés d'une sauvegarde à l'autre et à chaque nouvelle saison. Chacun rapporte de l'XP de saison une seule fois",
    foundedOnly: "Se débloquent avec un club que vous fondez. Les saisons dans une structure établie ne comptent pas",
    unlocked: "Succès débloqué",
    lockedLabel: "Verrouillé",
    unlockedOn: (date: string) => `Débloqué le ${date}`,
    xp: (n: number) => `+${n} XP de saison`,
    progress: (done: number, total: number) => `${done} sur ${total}`,
    showAll: (n: number) => `Afficher les ${n}`,
    showLess: "Afficher moins",
    tier: { common: "Commun", rare: "Rare", epic: "Épique", legend: "Légende" } as Record<string, string>,
  },

  share: {
    button: "Partager la carrière",
    buttonTitle: "Partager le titre",
    sheetTitle: "Partagez votre carrière",
    kicker: "Road to Worlds",
    manager: (name: string) => `Manager ${name}`,
    meta: (region: string, season: string) => `${region} · ${season}`,
    headlineWorlds: (n: number) => (n > 1 ? `${n}× champions du monde` : "Champions du monde"),
    headlineMajors: (n: number) => (n > 1 ? `${n}× champions de Major` : "Champions de Major"),
    headlineRegionals: (n: number) => (n > 1 ? `${n} titres régionaux` : "Champions régionaux"),
    headlineTitles: (n: number) => (n > 1 ? `${n} titres` : "Premier trophée"),
    headlineSeason: (n: number) => `Saison ${n}`,
    shelfWorlds: "Worlds",
    shelfMajors: "Majors",
    shelfRegionals: "Régionaux",
    shelfOther: "Autres titres",
    figSeries: "Séries",
    figPrize: "Gains",
    textWorlds: (org: string, n: number) =>
      `${org} ${n > 1 ? `a remporté les Worlds ${n} fois` : "a remporté les Worlds"} dans Road to Worlds, le mode carrière RLCS de Rocket Draft. Fondez votre propre structure en partant de zéro :`,
    textTitles: (org: string, n: number) =>
      `${org} : ${n} ${plural(n, "titre", "titres")} à ce jour dans Road to Worlds, le mode carrière RLCS de Rocket Draft. Dirigez votre propre structure :`,
    textNone: (org: string) =>
      `Je dirige ${org} dans Road to Worlds, le mode carrière RLCS de Rocket Draft. Fondez votre structure et retrouvez-moi aux Worlds :`,
    hint: "Le lien ouvre Road to Worlds. Votre sauvegarde reste sur cet appareil.",
  },

  cloud: {
    synced: (when: string) => `Sauvegardée sur votre compte · ${when}`,
    pending: "En attente de sauvegarde sur votre compte",
    syncing: "Sauvegarde sur votre compte…",
    conflict: "Deux copies de cette carrière",
    choose: "Choisir",
    newer: "La copie sur votre compte vient d'une version plus récente du jeu. Rechargez la page pour mettre le jeu à jour",
    error: "Impossible de joindre votre compte. Nouvelle tentative en cours",
    tryNow: "Réessayer",
    restoring: "Restauration depuis votre compte…",
    exportSave: "Exporter la sauvegarde",
    importSave: "Importer un fichier de sauvegarde",
    importErrors: {
      unreadable: "Impossible de lire ce fichier.",
      "not-a-save": "Ce fichier n'est pas une sauvegarde de carrière Rocket Draft.",
      newer: "Cette sauvegarde vient d'une version plus récente du jeu. Rechargez la page pour mettre le jeu à jour, puis importez-la à nouveau.",
      damaged: "Ce fichier est incomplet ou endommagé.",
      invalid: "Le jeu n'a pas pu charger cette sauvegarde.",
      "slot-taken": "Cet emplacement contient déjà une carrière.",
    },
    deleteAlso: "La copie sur votre compte est aussi supprimée",
    helpActive: "Les carrières sont aussi sauvegardées sur votre compte. Exportez un fichier pour garder votre propre copie de secours",
    helpLocal: "Les carrières sont sauvegardées dans ce navigateur. Exportez un fichier pour en transférer une sur un autre appareil ou garder une copie de secours",
    helpSignIn: "Connectez-vous pour garder une copie sur votre compte",
    notice: {
      titleDiverged: "Cette carrière a été jouée sur deux appareils",
      titleDifferent: "Sur votre compte, cet emplacement contient une autre carrière",
      titleDeleted: "Cette carrière a été supprimée de votre compte",
      bodyDiverged: "Les deux copies ne peuvent pas être fusionnées. Choisissez celle à garder ; l'autre est remplacée.",
      bodyDifferent: "Choisissez la carrière à garder dans cet emplacement ; l'autre est remplacée.",
      bodyDeleted: "Elle a été supprimée sur un autre appareil. Gardez-la ici et elle reviendra sur votre compte, ou supprimez-la ici aussi.",
      thisDevice: "Cet appareil",
      account: "Votre compte",
      mostRecent: "Plus récente",
      keepDevice: "Garder la carrière de cet appareil",
      useAccount: "Utiliser la carrière de votre compte",
      keepHere: "La garder ici",
      deleteHere: "La supprimer ici aussi",
      exportFirst: "Exporter d'abord la carrière de cet appareil",
      decideLater: "Décider plus tard",
      seasonWeek: (season: string, week: string) => `${season} · ${week}`,
    },
    toast: {
      updated: (org: string) => `${org} : carrière mise à jour depuis votre compte`,
      restored: (org: string) => `${org} : carrière restaurée depuis votre compte`,
    },
  },

  endless: {
    hosts: HOSTS_FR as readonly string[],
    legendsNote: "Les rosters historiques de la RLCS, avec leur vraie note à leur pic. Gains et réputation, sans Points de saison.",
    projectKit: (season: number, kit: string) => `Projet, saison ${season} : ${kitFr(kit)}.`,
  },
};
