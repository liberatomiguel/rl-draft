import type { Copy } from "../copy.en";
import type { DeepPartial } from "../i18n/fallback";

/**
 * French, T3, long-form: the home page text, privacy, changelog.
 * Owns: HOME_SEO, PRIVACY, CHANGELOG_PAGE. Read GLOSSARY.md first.
 *
 * Changelog: release names and version numbers stay as English has them; the
 * two full dates take French month names. The 0.1.0 to 0.3.0 range drops the
 * spaces around its en dash (the French files never carry a spaced one).
 * Feature names follow the game: draft classique / rapide, Défi du jour, Quiz
 * du jour, Défis, Note de saison, collectif (tiers Excellent / Parfait),
 * « Draft garnie », carte Créateur, TEC for mechanics, the title « Premier
 * chapitre », les Worlds. The achievement « Reunion » keeps its English name,
 * as the French game shows it (the achievement catalogue is not translated).
 */
export const FR_CORE_PAGES: DeepPartial<Copy> = {
  HOME_SEO: {
    heading: "Un jeu de draft RLCS et un mode carrière Rocket League, gratuits",
    intro:
      "Rocket Draft est un jeu gratuit, créé par un fan à partir de l'histoire de l'esport Rocket League, avec trois façons de jouer. Dans la draft RLCS, vous composez une équipe parmi les vrais line-ups de la RLCS, de 2016 à aujourd'hui, et disputez un tableau façon RLCS jusqu'au titre. Dans Road to Worlds, le mode carrière, vous dirigez un club saison après saison. Dans la carrière de joueur, vous êtes un joueur qui grimpe du classé jusqu'aux Worlds.",
    /** A phone's button that opens the text below. */
    more: "À propos du jeu",
    careerLink: "Jouez à Road to Worlds, le mode carrière Rocket League gratuit",
    playerLink: "Comment fonctionne la carrière de joueur Rocket League",
    sections: [
      {
        id: "how-it-works",
        title: "Comment fonctionne la draft RLCS",
        body: "Chaque tour vous propose un vrai line-up historique de la RLCS. Prenez-y une seule carte (un joueur, le coach, le remplaçant ou la structure), tour après tour, jusqu'à compléter votre roster : trois joueurs, un coach, un remplaçant et une structure. Misez sur un même pays, une même structure ou un line-up commun et votre collectif grimpe : une équipe cohérente peut alors créer l'exploit face à un assemblage de stars mieux noté. Ensuite, un tournoi se joue automatiquement : une phase suisse puis des playoffs en double élimination, exactement comme dans la vraie RLCS.",
      },
      {
        id: "modes",
        title: "Trois façons de drafter",
        body: "La draft classique, c'est l'expérience complète : six postes, une phase suisse puis une double élimination. La draft rapide ne compte que des joueurs et se joue sur un tableau court, pour une session express. Le Défi du jour, c'est une draft fixe par jour, identique pour tout le monde, avec une série à défendre. Quatre difficultés règlent la force du plateau, et une victoire en Difficile débloque Legacy, un parcours du combattant face aux rosters champions de l'histoire, OVR masqués.",
      },
      {
        id: "special-cards",
        title: "Des cartes spéciales tirées de l'histoire de la RLCS",
        body: "En plus des cartes de base des rosters, des dizaines de cartes spéciales sont liées à des moments de l'histoire de la RLCS, comme des parcours de MVP aux Worlds et en Major. Draftez-en une, terminez la run, victoire ou défaite, et elle rejoint votre collection. Une seule carte spéciale peut faire basculer une série.",
      },
      {
        id: "regions",
        title: "Bases de données régionales : NA, EU, SAM, MENA et OCE",
        body: "La draft régionale limite le pool à une seule scène, dans toute sa profondeur : ses équipes internationales ainsi que les rosters régionaux qui n'ont jamais atteint les Worlds. L'Amérique du Nord, l'Europe, l'Amérique du Sud, la région MENA et l'Océanie sont disponibles, chacune avec ses héros locaux et ses outsiders cultes, documentés à la main, que vous ne verrez pas dans la draft mondiale. L'APAC et l'Afrique subsaharienne suivront à mesure que leurs bases de données s'étofferont.",
      },
      {
        id: "ratings",
        title: "Des notes de joueurs transparentes, revues à la main",
        body: "Chaque OVR est revu à la main, pas extrait d'une seule ligne de stats. Les performances individuelles, les résultats et le contexte historique nourrissent la note, et les cartes spéciales peuvent être mieux notées que leur version de base. La méthode est publique.",
      },
      {
        id: "career",
        title: "Road to Worlds : un mode carrière Rocket League",
        body: "Road to Worlds est un mode carrière et un jeu de management Rocket League. Reprenez une vraie structure de la RLCS ou fondez votre propre club, recrutez et faites progresser de vrais joueurs de la RLCS, gérez les salaires, les sponsors et les transferts, et jouez le calendrier RLCS saison après saison (tournois régionaux, Majors et Worlds) dans un monde simulé autour de vous.",
      },
      // v2.4 (#452): shown only by a build that ships the Player Career.
      {
        id: "player",
        title: "Carrière de joueur : la vie d'un pro, du classé aux Worlds",
        body: "La carrière de joueur est un simulateur de carrière Rocket League autour d'un seul joueur. Débutez à 13 ans, inconnu et au rang Diamant, grimpez en classé en 1v1, 2v2 et 3v3, apprenez des mécaniques, formez un trio et signez dans un club. Disputez ensuite les RLCS saison après saison, avec des matchs à regarder en 3D, jusqu'à la retraite.",
      },
    ],
    links: {
      heading: "Explorer Rocket Draft",
      howToPlay: "Comprendre le fonctionnement de la draft RLCS",
      ratings: "Lire la méthode de notation des joueurs",
      specialCards: "Parcourir les cartes spéciales RLCS",
      strategy: "Lire le guide stratégique de Rocket Draft",
      sam: "Jouer la draft Rocket League SAM",
      faq: "FAQ de Rocket Draft",
      about: "À propos du projet",
      play: "Jouer au jeu de draft RLCS",
      simulator: "Simulateur d'esport Rocket League",
      fantasy: "Draft fantasy RLCS",
      manager: "Road to Worlds, le mode carrière et jeu de management Rocket League",
      careerGuide: "Guide du mode carrière Rocket League",
      playerCareer: "Carrière de joueur, le simulateur de carrière Rocket League",
      playerGuide: "Guide de la carrière de joueur (en anglais)",
      database: "Rosters, équipes et notes des joueurs de la RLCS",
    },
  },

  PRIVACY: {
    kicker: "Informations légales",
    title: "Politique de confidentialité",
    sections: [
      {
        title: "L'essentiel",
        body: [
          "Rocket Draft est un jeu gratuit créé par un fan. Vous pouvez jouer sans compte. Nous ne vendons ni ne partageons vos données personnelles, et nous n'affichons aucune publicité.",
          "Votre progression est enregistrée sur votre propre appareil. Pour comprendre comment le jeu est utilisé, nous collectons des statistiques d'usage liées à un identifiant aléatoire de votre appareil, sans cookies et sans savoir qui vous êtes. Si vous choisissez de vous connecter, votre compte garde une copie de votre progression.",
          "Dernière mise à jour : 22 décembre 2026.",
        ],
      },
      {
        title: "Ce qui est enregistré sur votre appareil",
        body: [
          "Votre XP, votre rang, votre collection, vos succès, l'historique de vos runs, les résultats des défis, vos paramètres et vos carrières Road to Worlds sont enregistrés dans le stockage local de votre navigateur.",
          "Pour les statistiques d'usage décrites plus bas, un identifiant aléatoire et quelques compteurs y sont aussi conservés (par exemple, si ce navigateur a déjà terminé sa première run), pour qu'une visite ne soit pas comptée deux fois.",
          "Effacer les données de votre navigateur, ou jouer dans un autre navigateur ou en navigation privée, remet tout à zéro. Le site ne dépose aucun cookie.",
        ],
      },
      {
        title: "Statistiques d'usage",
        body: [
          "Nous mesurons l'utilisation du jeu avec PostHog, sur ses serveurs situés dans l'Union européenne : les pages consultées, les événements de jeu (une run lancée ou terminée, un tournoi joué en carrière, la difficulté et la langue choisies), la fluidité des pages, le type d'appareil et de navigateur, la taille de l'écran et votre localisation approximative (pays et ville).",
          "Cette localisation est déduite de votre adresse IP, que PostHog supprime ensuite : elle n'est pas conservée. Les événements sont liés uniquement à l'identifiant aléatoire de votre appareil, jamais à votre nom ni à votre adresse e-mail, même lorsque votre session est ouverte.",
          "Il n'y a ni suivi publicitaire, ni enregistrement de session, ni cookie. Si votre navigateur émet le signal « Ne pas suivre » (Do Not Track), aucun événement de statistiques n'est transmis.",
          "Les statistiques de recherche (la fréquence d'apparition du site dans les résultats) proviennent de Google Search Console, qui ne fournit que des données agrégées et anonymes.",
        ],
      },
      {
        title: "Comptes et connexion (facultatifs)",
        body: [
          "Vous pouvez jouer indéfiniment sans compte. Si vous choisissez de vous connecter, vous pouvez utiliser votre adresse e-mail (nous envoyons un code à usage unique, sans mot de passe à retenir) ou votre compte Google ou Discord.",
          "Si vous passez par Google ou Discord, ce service confirme votre identité et transmet votre adresse e-mail, ainsi que des informations de profil de base comme votre nom et votre photo, à notre fournisseur de connexion (Supabase). Le jeu n'utilise que votre adresse e-mail, pour la connexion, et le pseudo que vous choisissez.",
          "Votre adresse e-mail n'est jamais affichée publiquement ni vendue. Les classements publics n'affichent que votre pseudo et vos scores.",
        ],
      },
      {
        title: "Ce que votre compte conserve",
        body: [
          "Lorsque votre session est ouverte, votre progression (les données listées plus haut) est sauvegardée dans notre base de données (Supabase), pour être synchronisée entre vos appareils et compter dans les classements.",
          "Vos carrières, de manager comme de joueur, sont aussi copiées sur votre compte. Vous continuez à jouer à partir de la copie de votre appareil ; celle du compte vous permet de reprendre sur un autre appareil ou de récupérer une carrière.",
          "Vous pouvez changer de pseudo, vous déconnecter ou supprimer définitivement votre compte à tout moment depuis votre Profil. La suppression efface immédiatement de notre base de données votre adresse e-mail, votre progression et les copies de vos carrières.",
        ],
      },
      {
        title: "Liens d'invitation",
        body: [
          "Lorsque votre session est ouverte, les liens que vous partagez depuis le jeu contiennent un code court lié à votre compte, pour que le jeu compte les amis qui commencent à jouer grâce à eux.",
          "Lorsque l'un de ces liens est ouvert dans un navigateur où l'on n'a jamais joué à Rocket Draft, et qu'une première run ou un premier tournoi en carrière y est terminé, ce navigateur envoie ce code une seule fois, avec un identifiant aléatoire créé par le jeu pour ce navigateur, afin que chaque navigateur ne soit compté qu'une fois. Aucun nom, aucune adresse e-mail ni aucune adresse IP n'est conservé avec ce code. Le titulaire du compte lié au code voit seulement combien d'amis ont rejoint le jeu, jamais lesquels.",
        ],
      },
      {
        title: "Hébergement",
        body: [
          "Le site est hébergé par Cloudflare. Comme tout hébergeur, Cloudflare traite votre adresse IP pour vous transmettre les pages et protéger le site contre les abus. Nous ne l'utilisons pas pour vous identifier. Lorsque vous demandez un code de connexion par e-mail, Cloudflare Turnstile vérifie que la demande vient d'une personne.",
        ],
      },
      {
        title: "Liens externes",
        body: [
          "Le site renvoie vers des services externes (Discord, X, une page de soutien et nos partenaires). Ces services ont leurs propres politiques de confidentialité, qui s'appliquent dès que vous quittez ce site.",
        ],
      },
      {
        title: "Aucune affiliation",
        body: [
          "Rocket Draft est un projet de fan, non officiel et non commercial. Il n'est affilié ni à Psyonix, ni à Epic Games, ni à aucune structure esport. Rocket League est une marque déposée de ses propriétaires respectifs.",
        ],
      },
    ],
    contactBefore: "Des questions ? Contactez",
    contactBetween: "sur",
  },

  CHANGELOG_PAGE: {
    kicker: "Notes de version",
    title: "Nouveautés",
    latest: "Dernière",
    releases: [
      {
        version: "2.2.0",
        name: "",
        date: "9 décembre 2026",
        current: true,
        notes: [
          "Road to Worlds propose une vue de match en 3D. Suivez le match complet, les temps forts et les ralentis, ou passez au résultat. Changez de vue dans Entraînement.",
          "Le RLCS Club Championship arrive dans Road to Worlds à partir de 2027, avec le Kick-Off et les coupes, séries, Opens et ligues régionales.",
          "Préparez la série grâce au dossier adverse, aux styles de jeu, à une comparaison plus claire du risque, au marquage et à la causerie lorsqu'elle est disponible.",
          "Les commandes Jouer et Avancer parcourent le calendrier jour après jour pour suivre l'actualité entre les événements.",
          "Nouvelles cartes Specialist et Breakout, portraits mis à jour et carte communautaire de Duds Melow liée à FURIA 2026.",
          "Suivez le RLCS Club Kick-Off avec Duds Melow ou Rocket Street du 9 au 13 décembre. Le logo 50/50 sur l'accueil ouvre le site partenaire.",
        ],
      },
      {
        version: "2.2.7",
        name: "",
        date: "30 novembre 2026",
        current: false,
        notes: ["Les titres cosmétiques s'affichent en Industry Demi, avec des lettres plus espacées et plus de place à l'intérieur de leur cadre dans les classements."],
      },
      {
        version: "2.2.6",
        name: "",
        date: "30 novembre 2026",
        current: false,
        notes: [
          "Les titres cosmétiques s'affichent en Industry Medium, avec des lettres plus rapprochées et plus d'espace entre le texte et la bordure.",
          "Sur mobile, les titres occupent leur propre ligne sous l'en-tête des profils ouverts depuis les classements.",
        ],
      },
      {
        version: "2.2.5",
        name: "",
        date: "30 novembre 2026",
        current: false,
        notes: [
          "Les titres cosmétiques s'affichent désormais en Industry Demi sur les profils et dans les classements.",
          "Les titres longs passent à la ligne dans le casier et dans les profils ouverts depuis les classements.",
          "Les interrupteurs gardent leur forme sur mobile, y compris celui qui affiche les notes globales pendant la draft.",
        ],
      },
      {
        version: "2.1.0",
        name: "Front Office",
        date: "28 novembre 2026",
        current: false,
        notes: [
          "Reprenez une vraie structure dans Road to Worlds : commencez dans la RLCS 2027 avec son roster sous contrat, son coach, son budget et une direction qui fixe un mandat pour chaque saison. Fonder votre propre club reste à portée de main.",
          "Le jour de match, repensé : un espace dédié à chaque série que vous dirigez (le plan, le match en direct présenté comme une retransmission, le résultat), des styles de jeu et des traits de joueurs qui se répondent, et des décisions en plein match.",
          "Un monde vivant : rosters, coachs et structures bougent entre les saisons, des coachs prennent leur retraite, les structures établies ont leur propre catalogue, et les saisons suivantes amènent de nouveaux projets.",
          "Le vestiaire : les joueurs ont une humeur qui évolue avec les résultats, la forme et la charge d'entraînement, formulent des demandes et arrivent dans la série avec cette humeur.",
          "Des journées médias, la publication du manager après un grand moment, et un fil des fans pour le club que vous fondez.",
          "Les Majors et les Worlds prennent le format de leur vraie saison RLCS : phases de groupes, phases suisses et tableaux à 12 ou 16 équipes.",
          "Duel : draftez équipe contre équipe sur les mêmes tirages et jouez un BO7.",
          "Chaque écran redessiné pour un look plus net et plus premium, sur ordinateur comme sur téléphone. Le QG s'ouvre sur la journée en cours et le programme de la semaine, avec un bandeau des titres à la une et une rédaction plus fournie.",
          "Des images de partage pour vos drafts et votre carrière, et des classements plus justes en draft régionale.",
        ],
      },
      {
        version: "2.0.0",
        name: "Season 1",
        date: "12 novembre 2026",
        current: false,
        notes: [
          "Road to Worlds (bêta) : un mode carrière complet. Fondez votre structure, recrutez et faites progresser des joueurs, engagez un coach et un staff, gérez le budget et les sponsors, et jouez le calendrier RLCS des qualifications ouvertes jusqu'aux Worlds. Trois emplacements de sauvegarde.",
          "La Saison 1 commence : l'XP et le rang repartent de zéro pour tout le monde, sur une échelle de rangs plus longue, et une nouvelle Note de saison (qui démarre à 400) évolue après chaque run. Votre collection, votre historique et vos stats sont conservés ; les cartes spéciales se débloquent à nouveau au fil de votre progression.",
          "Récompenses de pré-saison : un badge et un titre exclusifs pour votre meilleur rang de pré-saison, « Premier chapitre » pour tous ceux qui ont joué, et des badges et des titres pour le top 50 des classements finaux Note, Titres et Titres Legacy. Connectez-vous avec votre compte de pré-saison pour recevoir ceux des classements.",
          "Drafts régionales dans cinq régions : NA, EU, SAM, MENA et OCE, chacune avec son propre pool de rosters historiques.",
          "Défis 2.0 : 45 défis avec jusqu'à trois étoiles chacun (135 au total), des objectifs bonus et des récompenses aux paliers d'étoiles.",
          "Quiz du jour : devinez le joueur RLCS grâce à des indices progressifs, cinq essais par jour.",
          "Missions et série de connexions : trois objectifs quotidiens et trois hebdomadaires, plus des récompenses quand vous revenez.",
          "Cosmétiques de profil : titres, badges et bannières animées à équiper, affichés sur votre profil et sur chaque ligne des classements.",
          "Nouveaux classements : Note de saison, Titres, Titres Legacy, un classement des titres pour chaque région et les Titres mondiaux de Road to Worlds. Chaque classement porte sur la saison en cours.",
          "Succès revus : 114 au total, avec de nouveaux succès rares, légendaires et secrets, et une série complète pour Road to Worlds. Quinze succès que presque tout le monde avait déjà ont été retirés.",
          "Base de données et collection agrandies : plus d'équipes et de joueurs, de nouvelles cartes spéciales avec photos, des cartes de sélections nationales et un album des sélections.",
          "Tournois de partenaires de la communauté dans Road to Worlds : coupes et actus de Rocket Street, 50/50 et Duds.",
          "Une visite guidée pour votre première draft et votre première carrière, affichée une seule fois.",
          "Connectez-vous depuis n'importe quel écran sans quitter votre run.",
          "Une page pour chaque équipe et chaque joueur de la base de données RLCS, des chargements plus rapides et une mise en page mobile retravaillée.",
        ],
      },
      {
        version: "1.4.2",
        name: "",
        date: "2026",
        current: false,
        notes: [
          "Legacy SAM est plus exigeant au sommet : le mur historique régional s'est durci, et même un roster SAM d'élite doit aller chercher le titre.",
        ],
      },
      {
        version: "1.4.1",
        name: "",
        date: "2026",
        current: false,
        notes: [
          "Le succès « Reunion » peut maintenant être obtenu : alignez trois joueurs de la même structure (il demandait auparavant le même line-up, ce que la draft ne propose jamais).",
          "Petites corrections : un nom d'équipe et la description d'une carte spéciale.",
        ],
      },
      {
        version: "1.4.0",
        name: "World Stage",
        date: "2026",
        current: false,
        notes: [
          "Les comptes arrivent : connectez-vous avec un code à 6 chiffres reçu par e-mail pour sauvegarder votre progression dans le cloud et grimper dans les classements mondiaux (titres, meilleur OVR et une nouvelle note de niveau).",
          "Nouveau mode Défis : des casse-têtes de draft qui se débloquent avec le rang et ont leurs propres contraintes (région, époque, nationalité, plafonds d'OVR, etc.). Chacun se joue en BO7, avec une vraie récompense à la clé.",
          "Extension Majors internationaux : deux douzaines d'équipes supplémentaires, issues de tournois RLCS du monde entier, rejoignent le pool mondial, ainsi que de nouvelles équipes sud-américaines pour le mode SAM.",
          "Nouvelles cartes spéciales : des cartes de créateurs de contenu, l'easter egg Wings E-Sports et de nouvelles rares (« NRG beater » pour Royales, « OG Brazil Goat » pour Freedom).",
          "Les cartes spéciales les plus rares apparaissent désormais à des taux justes, fixés par rareté. Une légendaire isolée n'apparaît plus trop souvent.",
          "Récap de la run : ouvrez n'importe quelle run passée depuis votre historique pour revoir exactement son déroulement.",
          "La Collection affiche le catalogue officiel par défaut ; les cartes secrètes de créateurs et de la communauté apparaissent une fois débloquées.",
          "Legacy est un peu plus exigeant tout en haut (mondial et SAM), mais reste gagnable avec une draft d'élite.",
          "Écran d'accueil plus rapide et plus fluide sur mobile, sans saut de mise en page au chargement.",
        ],
      },
      {
        version: "1.3.5",
        name: "Proving Grounds",
        date: "2026",
        current: false,
        notes: [
          "Difficulté Legacy réajustée. Le mur historique : seule une draft d'élite soulève le trophée (~97 en mondial, SAM près de son plafond réaliste), les toutes meilleures drafts ont désormais une vraie chance, et les équipes plus faibles restent tout autant mises à l'épreuve.",
          "Le collectif récompense l'histoire commune : d'anciens coéquipiers, ou des joueurs passés par la même structure, se lient même avec des cartes d'équipes différentes (et la même nationalité compte toujours).",
          "Le remplaçant compte davantage : un bon remplaçant apporte une vraie profondeur à l'effectif, et les remplaçants peuvent désormais apparaître en cartes spéciales.",
          "La carte Créateur augmente l'OVR de toute votre équipe, en plus de son bonus d'attribut.",
          "L'écran des résultats affiche le détail de l'OVR d'équipe dans tous les modes, et « Qui a mis fin à votre run » révèle l'OVR boosté de l'équipe ainsi que les cartes spéciales qu'elle a utilisées.",
          "Image de partage peaufinée : les cartes spéciales affichent leur holo et leur bordure de rareté, et chaque carte porte le logo de sa structure.",
          "Une ascension de fin de jeu plus longue : l'échelle d'XP s'étire jusqu'à Supersonic Legend, tandis que la Collection se débloque toujours tôt, dès Bronze.",
        ],
      },
      {
        version: "1.3.0",
        name: "Season Rewards",
        date: "2026",
        current: false,
        notes: [
          "Progression des récompenses de saison : votre rang débloque maintenant du contenu (raretés de cartes spéciales, la Collection et plus de chances de cartes spéciales) à mesure que vous montez de Bronze à Supersonic Legend.",
          "Nouveau système de collectif : construisez votre équipe autour de la nationalité et de la structure. Trois joueurs du même pays atteignent Excellent ; ajoutez une structure commune pour Parfait.",
          "Mode Legacy rééquilibré : le parcours du combattant historique reste brutal, mais le titre est enfin gagnable avec une draft excellente et cohérente.",
          "Une seule saison par structure dans un plateau : vous n'affrontez plus plusieurs saisons de la même structure dans un même tableau.",
          "Simulation retravaillée : victoires et défaites réparties en colonnes, tout le tour de playoffs révélé d'un coup, et les cartes spéciales affichent toujours leur illustration.",
          "Un tutoriel au premier lancement, une carte pour partager votre run sur les réseaux sociaux, et le détail de l'OVR d'équipe désormais sur l'écran des résultats.",
          "Révision communautaire des OVR (69 notes mises à jour), nouvelles équipes SAM et cartes spéciales, et un nouveau succès légendaire.",
        ],
      },
      {
        version: "1.2.2",
        name: "",
        date: "2026",
        notes: [
          "Les cartes de structure sont plus lisibles. Au lieu de points et de signes « + » obscurs, elles disent les choses clairement : « +2 Technique » pour un bonus, ou « Aucun bonus » quand il n'y en a pas. Les cartes de coach font de même.",
          "Retouches des rosters : ajout de coachs manquants (Team Liquid, mousesports, Evil Geniuses, Canberra Havoc) et correction de quelques noms.",
        ],
      },
      {
        version: "1.2.1",
        name: "",
        date: "2026",
        current: false,
        notes: [
          "Aujourd'hui, le Défi du jour est spécial, « Draft garnie » : deux cartes spéciales sont garanties dans votre draft, face à un plateau plus relevé. Faites parler vos stars.",
          "Les cartes spéciales affichent maintenant leur bonus en un coup d'œil : une petite étiquette comme « +5 TEC » directement sur la carte. Dans les runs à OVR masqués, elle laisse deviner la stat avec « +?? TEC ».",
          "Des succès plus colorés : le mur des trophées varie les teintes au lieu d'une seule par palier. Les succès Légende gardent leur look prismatique caractéristique.",
          "Des cartes plus lisibles sur téléphone : après l'agrandissement des logos, les cartes de la draft et de la présentation de l'équipe ne coupent plus aucune info sur mobile.",
          "Le collectif Parfait est plus facile à atteindre : un roster qui mise tout sur un pays, une structure ou un line-up commun est désormais récompensé au palier le plus haut.",
          "La carte Créateur affiche enfin son halo sur le terrain, comme toutes les autres cartes spéciales.",
          "Écran des résultats peaufiné : les cartes du coach, du remplaçant et de la structure s'alignent désormais proprement sous vos trois joueurs.",
          "Des textes plus précis sur tout le site, pour que le jeu trouve son public.",
        ],
      },
      {
        version: "1.2.0",
        name: "Regional Champions",
        date: "2026",
        current: false,
        notes: [
          "Nouveau : la draft régionale. Choisissez une région sur l'écran de configuration et draftez parmi toute sa scène : les équipes des Worlds, mais aussi celles du top 8 régional qui n'ont jamais atteint les Worlds. L'Amérique du Sud (SAM) est disponible dès maintenant ; d'autres régions arrivent bientôt.",
          "Un pool sud-américain bien plus fourni : des dizaines de nouvelles équipes et de nouveaux joueurs SAM, documentés à partir de Liquipedia.",
          "Les notes des joueurs et des coachs de tout le jeu ont été réajustées à la main.",
          "Un nouveau succès pour une run régionale gagnée, et une carte cachée qui attend les curieux.",
          "Corrigé : repasser de Difficile à Normal ou Facile réaffiche désormais automatiquement les OVR.",
          "Les tutoriels ont été rafraîchis visuellement, et les moments de promotion de rang, de nouvelle carte et de déblocage de Legacy s'affichent désormais en plein écran et vous attendent : ils ne passent à la suite que lorsque vous le décidez.",
          "Chaque équipe porte désormais son vrai logo, y compris les nouvelles structures sud-américaines, et les structures historiques comme NRG, Dignitas, Spacestation et Vitality affichent le logo correspondant à chaque saison.",
          "En coulisses : des pages qui chargent plus vite et des corrections pour l'indexation Google.",
        ],
      },
      {
        version: "1.1.1",
        name: "",
        date: "2026",
        current: false,
        notes: [
          "Plus de cartes spéciales à collectionner : plus de 80 joueurs légendaires, moments de MVP et coachs.",
          "La collection est plus lisible sur téléphone : deux cartes par ligne au lieu d'une seule carte surdimensionnée.",
          "Des guides de découverte plus clairs : chaque conseil a désormais sa propre carte.",
          "La politique de confidentialité et la page Nouveautés sont désormais disponibles en portugais.",
          "Les bases d'une mesure des performances et de l'usage, qui guidera les prochaines mises à jour.",
        ],
      },
      {
        version: "1.0.0",
        name: "Kickoff",
        date: "2026",
        current: false,
        notes: [
          "Lancement public sur rocketdraft.app.",
          "Traduction complète en portugais (PT-BR), avec un sélecteur de langue.",
          "Paramètres : volume, animations réduites, vitesse des animations et langue.",
          "Des effets sonores discrets pendant la draft et le tournoi.",
          "Des Défis du jour plus riches, avec un tirage fixe et un numéro du jour.",
          "Cartes peaufinées : OVR colorés selon la rareté, cartes spéciales holographiques sur le terrain, mises en page plus nettes.",
          "Exportez ou importez votre progression pour ne jamais la perdre.",
        ],
      },
      {
        version: "0.6.x",
        name: "Main Stage",
        date: "2026",
        current: false,
        notes: [
          "Raretés des cartes spéciales retravaillées (légendaire blanc et or, mythique rouge, épique, rare), avec des effets qui gagnent en intensité à chaque palier.",
          "Célébrations de promotion de rang et de déblocage de carte ; une première victoire en Difficile débloque le parcours du combattant Legacy.",
          "Jeu plus fluide sur mobile et réinitialisation de la run d'un seul geste.",
        ],
      },
      {
        version: "0.5.x",
        name: "",
        date: "2026",
        current: false,
        notes: [
          "Premier playtest en conditions réelles : refonte de l'équilibrage et déroulé du tournoi plus lisible.",
          "Les cartes spéciales appartiennent au joueur ; révélation des line-ups façon machine à sous pendant la draft.",
        ],
      },
      {
        version: "0.4.0",
        name: "",
        date: "2026",
        current: false,
        notes: ["Données complètes des finales RLCS : 208 line-ups, 624 cartes, 2016–2026."],
      },
      {
        version: "0.1.0–0.3.0",
        name: "",
        date: "2025–2026",
        current: false,
        notes: [
          "La draft de base, le tournoi (phase suisse + double élimination), la collection, les succès et la progression.",
          "Modes Draft rapide et Défi du jour.",
        ],
      },
    ],
  },
};
