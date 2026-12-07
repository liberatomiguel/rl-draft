import type { CareerCopy } from "../copy.career.en";
import type { DeepPartial } from "../i18n/fallback";
import { de, plural, que } from "./helpers";

/**
 * French, T3, the locker room and media days.
 * Owns: locker, media. Read GLOSSARY.md first.
 *
 * A squad player may be a real pro, so no sentence is put in his mouth: the
 * staff report, the manager answers (same rule as the English).
 */

type P = Record<string, string | number>;

const MOODS_FR: Record<string, string> = {
  angry: "En colère",
  unhappy: "Mécontent",
  neutral: "Serein",
  content: "Content",
  delighted: "Ravi",
};

/** Why a mood moved: completes "… parce que …" in the mood mail, and reads as a sentence in the log. */
const REASONS_FR: Record<string, string> = {
  bench: "il enchaîne les tournois sur le banc",
  played: "il a du temps de jeu",
  backInSide: "il retrouve sa place de titulaire",
  title: "la structure a remporté un titre",
  deepRun: "la structure est allée loin dans un grand tournoi",
  losingRun: "les mauvais résultats s'enchaînent",
  listed: "il a été placé sur la liste des transferts",
  promiseMade: "vous lui avez fait une promesse",
  promiseKept: "vous avez tenu parole",
  promiseBroken: "vous n'avez pas tenu la promesse que vous lui aviez faite",
  teammateBroken: "vous n'avez pas tenu une promesse faite à un coéquipier",
  blunt: "vous lui avez répondu sèchement",
  refused: "sa demande de transfert a été refusée",
  agreedSale: "la structure a accepté de le laisser partir",
  settling: "le temps a passé",
  inherited: "le précédent manager a laissé un vestiaire perturbé",
  mediaFatigue: "il a enchaîné deux journées médias trop rapprochées",
  managerPost: "vous avez pris la parole devant les fans après la série",
  goodResults: "l'équipe gagne plus de séries que sa note ne le promettait",
  poorResults: "l'équipe perd des séries qu'elle devait gagner",
  goodForm: "il a surclassé ses coéquipiers lors des derniers matchs",
  poorForm: "ses derniers matchs sont en dessous de ceux de ses coéquipiers",
  heavyLoad: "la lourde charge d'entraînement l'use",
  rested: "il a eu une semaine d'entraînement plus légère",
  heard: "vous avez accepté sa demande",
  passedOver: "vous avez refusé sa demande",
  madeWay: "il a cédé sa place à un remplaçant le temps d'un tournoi",
  sideEvent: "il a joué un tournoi annexe",
};

/** The mood chip's reason line on Squad and HQ: short, what the save shows. */
const WHY_FR: Record<string, string> = {
  bench: "Sur le banc",
  played: "Du temps de jeu",
  backInSide: "De nouveau titulaire",
  title: "Un titre remporté",
  deepRun: "Un beau parcours en grand tournoi",
  losingRun: "Une série d'éliminations précoces",
  listed: "Placé sur la liste des transferts",
  promiseMade: "Promesse faite",
  promiseKept: "Parole tenue",
  promiseBroken: "Promesse non tenue",
  teammateBroken: "Promesse non tenue à un coéquipier",
  blunt: "Votre réponse sèche",
  refused: "Demande de transfert refusée",
  agreedSale: "Départ accepté",
  settling: "Le temps a passé",
  inherited: "Déstabilisé par le précédent manager",
  mediaFatigue: "Trop de journées médias",
  goodResults: "Résultats au-dessus de la note",
  poorResults: "Résultats en dessous de la note",
  goodForm: "Au-dessus de ses coéquipiers",
  poorForm: "En dessous de ses coéquipiers",
  heavyLoad: "Une lourde charge d'entraînement",
  rested: "Une semaine d'entraînement allégée",
  heard: "Demande acceptée",
  passedOver: "Demande refusée",
  madeWay: "Écarté pour un remplaçant",
  sideEvent: "Tournoi annexe joué",
  managerPost: "Votre message aux fans",
};

const changesOf = (p: P): string =>
  String(p.changes ?? "")
    .split("|")
    .filter(Boolean)
    .map((part) => {
      const [name, mood] = part.split("~");
      return `${name} : ${MOODS_FR[mood] ?? mood}`;
    })
    .join("\n");

/** "les 4 prochains tournois" / "le prochain tournoi". */
const nextEvents = (of: unknown, own = false): string =>
  Number(of) <= 1 ? (own ? "son prochain tournoi" : "le prochain tournoi") : `${own ? "ses" : "les"} ${of} prochains tournois`;

const starts = (n: unknown): string => `${n} ${plural(Number(n), "titularisation", "titularisations")}`;

/** "la coupe 1v1" / "la coupe 2v2" when the size is known, else "la coupe". */
const cupOf = (p: P): string => (Number(p.size) === 1 || Number(p.size) === 2 ? `la coupe ${p.size}v${p.size}` : "la coupe");

const ANSWER_LABELS_FR: Record<string, (p: P) => string> = {
  promiseMinutes: (p: P) => `Lui promettre ${starts(p.need)} sur ${nextEvents(p.of)}`,
  promiseStay: () => "Lui promettre qu'il restera jusqu'à la fin du mercato",
  earnIt: () => "Lui dire de gagner sa place à l'entraînement",
  focus: () => "Lui dire de se concentrer sur le prochain tournoi",
  blunt: () => "Lui dire que la compo n'est pas négociable",
  sell: () => "Accepter de le vendre",
  refuse: () => "Refuser la demande",
  lighten: () => "Lui donner une charge légère jusqu'à la fin du cycle",
  keepLoad: () => "Garder le plan tel quel",
  pushHim: () => "Lui donner une charge lourde jusqu'à la fin du cycle",
  holdBack: () => "Garder sa charge actuelle",
  enterHim: () => "L'inscrire à la coupe",
  passCup: () => "Faire l'impasse sur la coupe cette fois",
  startHim: () => "Le titulariser pour le régional",
  notYet: () => "Garder la composition",
};

const DOW_FR = ["lun.", "mar.", "mer.", "jeu.", "ven.", "sam.", "dim."] as const;
const MONTH_FR = ["janv.", "févr.", "mars", "avr.", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."] as const;

/** The brand bank: fictional names, the same in every language. */
const BRANDS_FR = [
  "Blue Stag Energy",
  "Tri-Stripe Athletics",
  "Pop-Sip Cola",
  "Logistik Gear",
  "Viper Edge Gaming",
  "Nvidious Graphics",
  "Interlock Chips",
  "Uberly Rides",
  "McDolan's Burgers",
  "Netflux",
  "Spotifly",
  "Amazin' Parcels",
  "Samsong Mobile",
  "Nubanco",
  "iFud Delivery",
] as const;

const brandOf = (p: P): string => BRANDS_FR[Number(p.brand) % BRANDS_FR.length];
/** "mer. 12 mars". */
const dayText = (dow: unknown, d: unknown, m: unknown): string => `${DOW_FR[(Number(dow) - 1) % 7]} ${d} ${MONTH_FR[(Number(m) - 1) % 12]}`;
/** "du mer. 12 mars au ven. 14 mars". */
const rangeOf = (p: P): string => `du ${dayText(p.fromDow, p.fromD, p.fromM)} au ${dayText(p.toDow, p.toD, p.toM)}`;
const eventsOf = (p: P): string => (p.event2 ? `${p.event} et ${p.event2}` : String(p.event));

export const FR_CAREER_LOCKER: DeepPartial<CareerCopy> = {
  locker: {
    moods: MOODS_FR,
    reasons: REASONS_FR,
    why: WHY_FR,
    matchLine: (points: number) =>
      points === 0
        ? "Aucun effet sur sa note de match."
        : `${points > 0 ? "+" : "−"}${Math.abs(points).toLocaleString("fr-FR")} sur sa note de match tant qu'il se sent ainsi.`,
    trend: { up: "En hausse", down: "En baisse", steady: "Stable" },
    answers: ANSWER_LABELS_FR,
    answeredLabel: (answer: string) => `Votre réponse : « ${answer} ».`,
    answeredAuto: (answer: string) => `Aucune réponse à temps. Le staff a répondu pour vous : « ${answer} ».`,
    talkHint: "Un entretien laissé sans réponse se règle de lui-même après une semaine, avec la réponse neutre.",
    ui: {
      title: "Vestiaire",
      lead: "L'humeur des joueurs, les promesses que vous avez faites et les entretiens qui vous attendent.",
      room: "Le vestiaire",
      whyOf: (player: string) => `Pourquoi ${player} se sent ainsi`,
      recent: "Ce qui l'a influencé",
      noChanges: "Rien ne l'a encore influencé. Un joueur sans historique est serein.",
      word: "Votre parole",
      // French singular for 0 and 1.
      kept: (n: number) => (n <= 1 ? "tenue" : "tenues"),
      broken: (n: number) => (n <= 1 ? "rompue" : "rompues"),
      wordLine: {
        fresh: "Aucune promesse tenue ou rompue pour l'instant : une nouvelle promesse apaise normalement.",
        trusted: "Le vestiaire croit en votre parole : une nouvelle promesse apaise davantage.",
        damaged: "Votre parole a perdu du poids : une nouvelle promesse apaise moins, et celle d'un menteur n'apaise plus rien.",
      },
      promises: "Promesses en cours",
      noPromises: "Aucune promesse en cours.",
      hisPromise: "Promesse en cours",
      promiseOf: {
        minutes: (need: number, of: number) => `${starts(need)} sur ${nextEvents(of, true)}`,
        stay: () => "Ni vendu ni placé sur la liste avant la fin du mercato",
      },
      progress: (started: number, need: number, left: number) =>
        `${started} sur ${starts(need)}, ${plural(left, `${left} tournoi restant`, `${left} tournois restants`)}`,
      stayUntil: (date: string) => `Jusqu'au ${date}`,
      lapses: (date: string) => `Expire le ${date}`,
      atRisk: "Encore un tournoi sur le banc et la promesse est rompue.",
      inherited: "Faite par le précédent manager",
      talks: "Entretiens en attente",
      fromStaff: "Le rapport du staff",
      answerBy: (date: string) => `Réponse d'ici le ${date}`,
      defaultTag: "Si vous ne répondez pas",
      commits: {
        promiseMinutes: (p: P) =>
          `Une promesse : il sera titularisé ${p.need} fois sur ${nextEvents(p.of)}. Si vous la tenez, son humeur remonte et votre parole gagne du poids. Si vous la rompez, lui et l'effectif le vivent mal.`,
        promiseStay: () => "Une promesse : il n'est ni vendu ni placé sur la liste avant la fin du mercato. Le placer sur la liste la rompt.",
        earnIt: () => "Aucune promesse. Rien ne change, et il continue de se battre pour une place.",
        focus: () => "Aucune promesse. Rien ne change.",
        blunt: () => "Aucune promesse, et il le prend mal : son humeur baisse.",
        sell: () =>
          "Il est placé sur la liste des transferts à sa valeur, et il est soulagé. Si le mercato est fermé, la mise sur la liste attend le suivant.",
        refuse: () => "Il reste, mécontent : son humeur baisse, et il ne redemandera pas avant quelques semaines.",
        lighten: () =>
          "Il s'entraîne avec une charge légère jusqu'à la fin du cycle. Il progresse un peu moins vite, s'use moins, et son humeur remonte.",
        keepLoad: () => "La charge lourde reste. Il continue de s'user, et son humeur baisse.",
        pushHim: () =>
          "Il s'entraîne avec une charge lourde jusqu'à la fin du cycle. Il progresse plus vite, mais l'usure augmente son risque de manquer un tournoi. Son humeur remonte.",
        holdBack: () => "Rien ne change, et il le prend bien.",
        enterHim: (p: P) => `Vous l'inscrivez à ${cupOf(p)}. Son humeur remonte. Le résultat dépend de sa propre note.`,
        passCup: (p: P) => `Il ne joue pas ${cupOf(p)}, et son humeur baisse un peu.`,
        startHim: () =>
          "Son humeur remonte. Il prend la place du titulaire le plus faible pour ce régional seulement, puis la compo d'origine revient. Un nouveau trio a moins de collectif, et le titulaire écarté n'est pas ravi.",
        notYet: () => "La compo ne change pas. Son humeur baisse un peu.",
      },
      nowMood: (player: string, mood: string) => `${player} est maintenant ${mood.toLowerCase()}.`,
      promiseOpened: "La promesse apparaît dans le vestiaire, sur l'écran Effectif.",
      toLockerRoom: "Vestiaire",
      nowRisk: (player: string) => `Promesse menacée : ${player}`,
      nowRiskHint: "Titularisez-le au prochain tournoi, sinon la promesse est rompue.",
      toSquad: "Choisir la composition",
    },
    mail: {
      tpl: {
        lockerTalk_bench: (p: P) => `${p.player} s'interroge sur son temps de jeu`,
        lockerTalk_bid: (p: P) => `${p.player} s'interroge après l'offre refusée`,
        lockerTalk_request: (p: P) => `${p.player} demande son transfert`,
        lockerTalkAuto: (p: P) => `Entretien avec ${p.player} clos`,
        lockerPromiseKept: (p: P) => `Promesse tenue : ${p.player}`,
        lockerPromiseBroken: (p: P) => `Promesse rompue : ${p.player}`,
        lockerMood: (p: P) => (Number(p.count) === 1 ? "Un changement dans le vestiaire" : `${p.count} changements dans le vestiaire`),
        lockerListLater: (p: P) => `${p.player} : la vente attend le mercato`,
        lockerTalk_load: (p: P) => `${p.player} demande une charge plus légère`,
        lockerTalk_more: (p: P) => `${p.player} demande plus d'entraînement`,
        lockerTalk_side: (p: P) => `${p.player} veut jouer ${cupOf(p)}`,
        lockerTalk_start: (p: P) => `${p.player} demande à être titulaire pour le régional`,
        lockerSwapBack: (p: P) => `${p.player} retrouve sa place de titulaire`,
      },
      body: {
        lockerTalk_bench_0: (p: P) =>
          `${p.player} n'a pas joué ${Number(p.n) <= 1 ? "le dernier tournoi" : `les ${p.n} derniers tournois`} et a demandé à vous parler. Répondez-lui au QG. Une promesse ne s'oublie pas, une promesse rompue non plus.`, // rc4 F3 : la réponse se donne sur la carte du QG
        lockerTalk_bench_1: (p: P) =>
          `${p.n} ${plural(Number(p.n), "tournoi", "tournois d'affilée")} sur le banc pour ${p.player}. Il a demandé au staff un entretien sur sa place dans l'équipe. Votre réponse donnera le ton.`,
        lockerTalk_bench_2: (p: P) =>
          `Le staff signale que ${p.player} est frustré après ${p.n} ${plural(Number(p.n), "tournoi", "tournois de suite")} sans jouer. Il veut l'entendre de votre bouche.`,
        lockerTalk_bid_0: (p: P) =>
          `Vous avez refusé une offre pour ${p.player}. Cet intérêt l'a perturbé et il a demandé où il en était.`,
        lockerTalk_bid_1: (p: P) =>
          `${p.player} sait qu'une autre structure a fait une offre pour lui et que vous avez dit non. Il a demandé un entretien sur son avenir ici.`,
        lockerTalk_bid_2: (p: P) =>
          `L'offre refusée pour ${p.player} est sur toutes les lèvres à l'entraînement. Il a demandé à connaître vos projets pour lui.`,
        lockerTalk_request_0: (p: P) =>
          `${p.player} est mécontent depuis des semaines et a officiellement demandé à partir. Vendre, promettre ou refuser : à vous de choisir.`,
        lockerTalk_request_1: (p: P) =>
          `Une demande de transfert écrite ${de(p.player)} est sur votre bureau. Son moral est en berne depuis plusieurs semaines.`,
        lockerTalk_request_2: (p: P) =>
          `${p.player} veut partir. Le staff indique que son moral ne s'est pas redressé depuis des semaines, et la demande est officielle.`,
        lockerTalkAuto: (p: P) =>
          `L'entretien avec ${p.player} est resté sans réponse pendant une semaine : le staff l'a clos avec la réponse neutre, « ${ANSWER_LABELS_FR[String(p.answer)]?.(p) ?? p.answer} ».`,
        lockerPromiseKept_minutes: (p: P) =>
          `${p.player} a obtenu les titularisations promises${Number(p.inherited) ? " par le précédent manager" : ""}. Son humeur remonte, et votre parole pèse davantage dans le vestiaire.`,
        lockerPromiseKept_stay: (p: P) =>
          `Le mercato s'est fermé et ${p.player} est toujours là, comme promis. Son humeur remonte, et votre parole pèse davantage dans le vestiaire.`,
        lockerPromiseBroken_minutes: (p: P) =>
          `${p.player} s'était vu promettre ${starts(p.need)} sur ${p.of} ${plural(Number(p.of), "tournoi", "tournois")}${Number(p.inherited) ? " par le précédent manager" : ""} et ne ${plural(Number(p.need), "l'a pas obtenue", "les a pas obtenues")}. Il le vit mal, l'effectif le remarque, et votre prochaine promesse aura moins de poids.`,
        lockerPromiseBroken_stay: (p: P) =>
          `${p.player} s'était vu promettre qu'il resterait jusqu'à la fin du mercato. Cette promesse est rompue : il le vit mal, l'effectif le remarque, et votre prochaine promesse aura moins de poids.`,
        lockerMood: (p: P) => `Changements d'humeur, parce ${que(REASONS_FR[String(p.reason)] ?? String(p.reason))} :\n\n${changesOf(p)}`,
        lockerListLater: (p: P) =>
          `Vous avez accepté de vendre ${p.player}, mais le mercato est fermé. Placez-le sur la liste depuis le Mercato à sa réouverture ; cela ne le contrariera pas.`,
        lockerTalk_load_0: (p: P) =>
          `${p.player} s'entraîne avec une charge lourde depuis plusieurs semaines et a dit au staff qu'il était fatigué. Il demande une charge plus légère.`,
        lockerTalk_load_1: (p: P) =>
          `Le staff indique que ${p.player} accuse le coup de ce cycle d'entraînement chargé. Il a demandé si sa charge pouvait baisser.`,
        lockerTalk_load_2: (p: P) =>
          `${p.player} est allé voir le staff après une nouvelle semaine chargée. Il veut une charge plus légère avant le prochain tournoi.`,
        lockerTalk_more_0: (p: P) =>
          `${p.player} a le moral et a dit au staff qu'il pouvait en faire plus. Il demande une charge plus lourde.`,
        lockerTalk_more_1: (p: P) =>
          `Le staff signale que ${p.player} se sent affûté et veut s'entraîner plus dur jusqu'à la fin du cycle.`,
        lockerTalk_more_2: (p: P) =>
          `${p.player} a demandé du travail supplémentaire au staff. Il se sent bien et veut une charge lourde.`,
        lockerTalk_side_0: (p: P) => `${p.player} a demandé au staff de l'inscrire à ${cupOf(p)} cette semaine.`,
        lockerTalk_side_1: (p: P) =>
          `${p.player} a vu ${cupOf(p)} au calendrier et veut la jouer. Il a demandé au staff de voir avec vous.`,
        lockerTalk_side_2: (p: P) =>
          `Le staff vous transmet une demande ${de(p.player)} : il aimerait participer à ${cupOf(p)} cette semaine.`,
        lockerTalk_start_0: (p: P) =>
          `${p.player} a suivi les derniers tournois depuis le banc et a demandé au staff à être titulaire pour le régional de cette semaine.`,
        lockerTalk_start_1: (p: P) =>
          `Le staff indique que ${p.player} veut sa chance au régional. Il n'a pas joué depuis un moment et se sent prêt.`,
        lockerTalk_start_2: (p: P) =>
          `${p.player} a demandé au staff s'il pouvait être titulaire pour le régional de cette semaine au lieu de le regarder.`,
        lockerSwapBack: (p: P) =>
          `Le régional est terminé : ${p.player} retrouve sa place et ${p.sub} retourne sur le banc. Changez la compo sur l'écran Effectif si vous voulez garder le nouveau trio.`,
      },
    },
  },

  media: {
    brands: BRANDS_FR,
    answers: {
      accept: (p: P) => `Accepter : ${p.player} y va (${p.cash})`,
      decline: () => "Refuser",
    },
    hint: "Une offre sans réponse expire à sa date limite et vaut refus. Rien d'autre ne change.",
    closed: {
      accepted: (p: P) => `Vous avez accepté. ${p.player} est absent ${rangeOf(p)}.`,
      declined: () => "Vous avez refusé.",
      lapsed: () => "Aucune réponse avant la date limite : l'offre a expiré et vaut refus.",
      cancelled: () => "Le déplacement a été annulé.",
    },
    mail: {
      tpl: {
        mediaOffer: (p: P) => `${brandOf(p)} veut ${p.player} pour une journée médias`,
        mediaCalledOff: (p: P) => `Journée médias annulée : ${p.player}`,
      },
      body: {
        mediaOffer: (p: P) =>
          `${brandOf(p)} demande ${p.player} pour une journée médias ${rangeOf(p)}, loin de l'équipe (${p.days} ${plural(Number(p.days), "jour", "jours")}). La marque paie ${p.cash}.\n\n` +
          (p.event ? `Il manquerait ${eventsOf(p)}.` : "Aucun de vos tournois ne tombe sur ces dates.") +
          (Number(p.fatigue) ? "\n\nIl a déjà fait une journée médias il y a peu, et y retourner si vite pèsera sur son moral." : "") +
          // rc4 F3 (R384) : la réponse se donne sur la carte de décision du QG, plus sous le message.
          `\n\nRépondez au QG d'ici le ${dayText(p.deadlineDow, p.deadlineD, p.deadlineM)}. Sans réponse, l'offre expire et vaut refus.`,
        mediaCalledOff: (p: P) =>
          p.why === "gone"
            ? `${brandOf(p)} annule la journée médias : ${p.player} n'est plus dans la structure. Rien n'a été versé.`
            : `${brandOf(p)} annule la journée médias avec ${p.player} : un autre joueur est déjà absent pour ${p.event}, et la structure ne peut pas se retrouver en sous-effectif. Rien n'a été versé.`,
      },
    },
  },
};
