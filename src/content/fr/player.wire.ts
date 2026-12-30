/** Player Career, French: the RLCS newsroom. A team is singular and has no article ("Vitality gagne le Major"). */

import type { PlayerCopy } from "../copy.player.en";
import type { WireWords as W } from "../player/wire.en";
import type { DeepPartial } from "../i18n/fallback";
import { de, que } from "./helpers";
import { auEv, duEv, leEv } from "./player.helpers";
import { SAGA_FR } from "../saga/fr";
import { sagaWire } from "../saga/wire";

/** How an event went: 1 the title, 2 the final, 3 the top eight, 4 less; 5 through the Open Qualifier, which nobody wins. */
const run = (p: W) => (p.kind === "qualifier" ? (Number(p.place) <= 8 ? 5 : 4) : p.place === "1" ? 1 : p.place === "2" ? 2 : Number(p.place) <= 8 ? 3 : 4);

export const FR_PLAYER_WIRE: DeepPartial<PlayerCopy> = {
  WIRE: {
    title: "La rédaction RLCS",
    lead: "La une de la semaine",
    empty: "Aucune info pour l'instant.",
    you: "Vous",
    breaking: "Flash",
    weeksAgo: (n) => (n <= 0 ? "Cette semaine" : n === 1 ? "La semaine dernière" : `Il y a ${n} semaines`),

    region: {
      NA: { n: "Amérique du Nord", the: "l'Amérique du Nord", in: "en Amérique du Nord", of: "d'Amérique du Nord" },
      EU: { n: "Europe", the: "l'Europe", in: "en Europe", of: "d'Europe" },
      SAM: { n: "Amérique du Sud", the: "l'Amérique du Sud", in: "en Amérique du Sud", of: "d'Amérique du Sud" },
      MENA: { n: "MENA", the: "la région MENA", in: "en MENA", of: "de MENA" },
      OCE: { n: "Océanie", the: "l'Océanie", in: "en Océanie", of: "d'Océanie" },
      APAC: { n: "Asie-Pacifique", the: "l'Asie-Pacifique", in: "en Asie-Pacifique", of: "d'Asie-Pacifique" },
      SSA: { n: "Afrique subsaharienne", the: "l'Afrique subsaharienne", in: "en Afrique subsaharienne", of: "d'Afrique subsaharienne" },
    },
    event: (kind, split, name) => {
      const n = kind === "worlds" ? "Worlds" : split && (kind === "regional" || kind === "major" || kind === "qualifier" || kind === "rising") ? `${name} du Split ${split}` : name;
      return { n, the: leEv(n), at: auEv(n), of: duEv(n) };
    },

    k: {
      result: {
        t: (p) =>
          Number(p.nth) >= 2
            ? [`${p.team} gagne encore un Major`, `Encore ${p.team} : ${p.nth} Majors dans la même saison`, `Rien n'arrête ${p.team} : ${p.evName}, c'est aussi pour eux`]
            : p.home === "1"
              ? [`Le titre part chez une équipe ${p.awayOf} : ${p.team} gagne ${p.ev}`, `${p.team} gagne ${p.ev} et place ${p.awayThe} au sommet`]
              : [`${p.team} gagne ${p.ev}`, `Le titre ${p.evOf} est pour ${p.team}`, p.vs ? `${p.team} bat ${p.vs} et gagne ${p.ev}` : `${p.team} s'offre ${p.ev}`, `${p.team} soulève le trophée ${p.evOf}`],
        b: (p) => (p.vs ? `${p.a}-${p.b} contre ${p.vs} en finale.` : p.regOf ? `Le champion ${p.regOf} est connu.` : "Le tournoi a son champion."),
      },
      upset: {
        t: (p) => [`${p.team} renverse ${p.vs}`, `${p.vs} tombe face à ${p.team}`, `L'exploit ${p.evOf} : ${p.team} bat ${p.vs}`, `Personne ne voyait ${p.team} battre ${p.vs}`],
        b: (p) => `${p.a}-${p.b} dans la série, la plus grande surprise ${p.evOf}.`,
      },
      mvp: {
        t: (p) => [`${p.name} est MVP ${p.evOf}`, `Personne n'a mieux joué ${que(p.name)} ${p.evAt}`, `MVP ${p.evOf} : ${p.name}`],
        b: (p) => `Une note moyenne de ${p.rating} pour ${p.team}.`,
      },
      through: {
        t: (p) => [`${p.team} mène les qualifiés des Qualifications ouvertes`, `${p.team} et ${p.vs} seront au Régional`, `Les Qualifications ouvertes ont leurs huit équipes`],
        b: (p) => `${p.n} équipes ${p.regOf} gagnent leur place au prochain Régional.`,
      },
      eve: {
        t: (p) => [`C'est ce week-end : ${p.evName}`, `${p.team} arrive en favori ${p.evAt}`, `${p.n} équipes, un week-end : ${p.evName}`, `${p.team} et ${p.vs}, les équipes à battre ${p.evAt}`],
        b: (p) => (p.kind === "qualifier" ? "Trois séries gagnées mènent au Régional." : `${p.team} est tête de série numéro un, ${p.vs} numéro deux.`),
      },
      soon: {
        t: (p) => [`Plus que ${p.weeks} ${p.weeks === "1" ? "semaine" : "semaines"} : ${p.evName}`, `Qui ira ${p.evAt} pour ${p.regThe} ?`, `Dernières places ${p.regIn} : ${p.evName}`],
        b: (p) => (p.n === "1" ? `À ce jour, l'unique place est pour ${p.team}.` : `À ce jour, ${p.vs ? `${p.team} et ${p.vs} tiennent ${p.n === "2" ? "les deux places" : `deux des ${p.n} places`}` : `${p.team} tient une des ${p.n} places`}.`),
      },
      cupEve: {
        t: (p) => [`C'est ce week-end : ${p.evName}`, `Les équipes amateurs se préparent : ${p.evName} ce week-end`, `Au programme du week-end : ${p.evName}`],
        b: (p) => (p.kind === "invite" ? "Les grands clubs de la région jouent pour la dotation seule." : p.kind === "finals" ? "Les meilleures équipes sans club, sur une seule scène." : p.kind === "rising" ? "Les huit meilleures équipes amateurs du split." : "Seize équipes, et tout le monde peut s'inscrire."),
      },
      window: {
        t: () => ["Le mercato est ouvert", "Les clubs commencent à téléphoner", "Des équipes peuvent changer cette semaine"],
        b: () => "Les clubs et les équipes sans contrat cherchent des joueurs.",
      },
      opening: {
        t: (p) => [`${p.season} commence`, `Une nouvelle saison : ${p.season}`, `${p.season} s'ouvre avec toutes les équipes à zéro`],
        b: (p) => (p.back === "1" ? "Les Worlds sont de retour après une année perdue à cause de la pandémie." : p.team ? `${p.team} est champion du monde en titre.` : "Sept régions, trois splits et un seul titre mondial."),
      },
      race: {
        t: (p) =>
          p.level === "1"
            ? [`${p.team} mène le split ${p.regIn}`, `${p.team} devant, ${p.vs} derrière : la course ${p.regIn}`, `${p.vs} à la poursuite ${de(p.team)} ${p.regIn}`]
            : p.level === "2"
              ? [`${p.team} et ${p.vs} à égalité ${p.regIn}`, `${p.team} et ${p.vs} se partagent la tête ${p.regIn}`, `Rien ne sépare ${p.team} et ${p.vs} ${p.regIn}`]
              : [`${p.level} équipes se partagent la tête ${p.regIn}`, `Pas de leader ${p.regIn} : ${p.level} équipes à égalité`, `Un split grand ouvert ${p.regIn}`],
        b: (p) => (p.level === "1" ? `${p.team} a ${p.pts} points RLCS, ${p.vs} en a ${p.vpts}.` : p.level === "2" ? `Chacun a ${p.pts} points RLCS ce split.` : `${p.level} équipes ont ${p.pts} points RLCS chacune ce split.`),
      },
      world: {
        t: (p) =>
          p.level === "1"
            ? [`${p.team} a le plus de points au monde`, `La course aux Worlds a un leader : ${p.team}`, `${p.team} donne le rythme, ${p.vs} suit`]
            : p.level === "2"
              ? [`${p.team} et ${p.vs} se partagent la tête du monde`, `${p.team} et ${p.vs} à égalité au sommet mondial`, `Deux équipes mènent la course aux Worlds : ${p.team} et ${p.vs}`]
              : [`${p.level} équipes se partagent la tête du monde`, `La course aux Worlds n'a pas de leader : ${p.level} équipes à égalité`, `La course aux Worlds est grande ouverte`],
        b: (p) => (p.level === "1" ? `${p.pts} points cette saison, contre ${p.vpts} pour ${p.vs}.` : p.level === "2" ? `Chacun a ${p.pts} points cette saison.` : `${p.level} équipes ont ${p.pts} points chacune cette saison.`),
      },
      rising: {
        t: (p) => [`${p.name}, ${p.age} ans, à suivre de près ${p.regIn}`, `${p.team} tient une pépite : ${p.name}`, `Seulement ${p.age} ans, et ${p.name} est déjà titulaire à ${p.team}`],
        b: (p) => `Peu de joueurs aussi jeunes ont ce niveau ${p.regIn}.`,
      },
      ladder: {
        t: (p) => [`${p.name} est numéro un mondial en ${p.q}`, `${p.name} en tête du classement ${p.q}`, `Le sommet du ${p.q} est à ${p.name}`],
        b: (p) => `${p.mmr} MMR${p.team ? `, pour ${p.team}` : ""}.`,
      },
      move: {
        t: (p) =>
          !p.from
            ? [`${p.team} recrute ${p.name}`, p.first === "1" ? `${p.team} remporte la course pour ${p.name}` : `${p.name} revient en RLCS avec ${p.team}`]
            : p.big === "1"
              ? [`${p.team} s'offre ${p.name}`, `Bombe du mercato : ${p.name} quitte ${p.from} pour ${p.team}`, `${p.team} arrache ${p.name} à ${p.from}`]
              : [`${p.name} signe à ${p.team}`, `${p.team} attire ${p.name}`, `${p.name} passe ${de(p.from)} à ${p.team}`],
        b: (p) =>
          !p.from
            ? p.first === "1"
              ? `Le nom que tous les clubs voulaient débute en RLCS aux côtés ${de(p.x)} et ${de(p.y)}.`
              : `${p.name} complète le trio avec ${p.x} et ${p.y}.`
            : p.big === "1"
              ? `L'une des plus grosses signatures du mercato : ${p.name} joue cette saison avec ${p.x} et ${p.y}.`
              : `${p.name} jouait pour ${p.from} la saison dernière.`,
      },
      lineup: {
        t: (p) =>
          p.from
            ? p.whole === "1"
              ? [`${p.team} recrute toute l'équipe ${de(p.from)}`, `${p.team} prend les trois joueurs ${de(p.from)}`]
              : [`${p.team} recrute l'ossature ${de(p.from)}`, `L'ossature ${de(p.from)} joue désormais pour ${p.team}`]
            : p.enters === "1"
              ? [`${p.team} entre en RLCS avec ${p.x}`, p.big === "1" ? `${p.team} débarque en RLCS avec une superteam` : `${p.team} monte une équipe et entre en RLCS`]
              : p.enters === "2"
                ? [`${p.team} est de retour en RLCS`, `${p.team} revient en RLCS avec ${p.x}`]
                : p.big === "1"
                  ? [`${p.team} signe une équipe de rêve`, `Superteam : ${p.team} réunit ${p.x}, ${p.y} et ${p.z}`]
                  : [`${p.team} présente sa nouvelle équipe`, `${p.team} repart avec ${p.x}`, `De nouveaux visages à ${p.team}`],
        b: (p) => (p.big === "1" ? `${p.x}, ${p.y} et ${p.z} : sur le papier, ${p.place === "1" ? "l'équipe la plus forte du monde" : `la numéro ${p.place} mondiale`}.` : `${p.x}, ${p.y} et ${p.z} forment l'équipe cette saison.`),
      },
      relocate: {
        t: (p) => [`${p.team} quitte ${p.awayThe} pour ${p.regThe}`, `${p.team} emmène son projet ${p.regIn}`, `${p.team} jouera ${p.regIn}`],
        b: (p) => (Number(p.kept) >= 2 ? `Le club s'engage cette saison ${p.regIn} et garde l'ossature de son équipe.` : `Le club s'engage cette saison ${p.regIn} avec une nouvelle équipe.`),
      },
      exit: {
        t: (p) => [`${p.team} quitte la RLCS`, `${p.team} ne jouera pas la RLCS cette saison`, `La RLCS perd un géant ${p.regIn} : ${p.team}`],
        b: (p) => `Le club n'a engagé aucune équipe ${p.regIn} pour cette saison.`,
      },
      prodigy: {
        t: (p) => [`Qui est ${p.name} ?`, `Tout le monde parle ${de(p.name)} ${p.regIn}`, `Les clubs ont noté le nom : ${p.name}`],
        b: (p) => ["Pas encore en RLCS, et déjà des pros battus en ranked.", "Aucun club RLCS pour l'instant : les recruteurs observent.", "Les meilleurs de la région veulent déjà ce nom dans leur équipe."][Number(p.turn ?? 0)],
      },
      rumour: {
        t: (p) => [`Rumeur : ${p.team} veut ${p.name}`, `${p.team} a un œil sur ${p.name}`, `${p.name} pourrait passer ${de(p.from)} à ${p.team}`],
        b: (p) => `La saison touche à sa fin, et ${p.name} joue toujours pour ${p.from}.`,
      },
      worldsOff: {
        t: (p) => [`Le Championnat du monde ${p.season} est annulé à cause de la pandémie`, `La pandémie annule le Championnat du monde ${p.season}`],
        b: () => "Le Split 3 et son Major ont bien lieu, et la saison s'arrête là. Il n'y aura pas de champion du monde cette année.",
      },
      rivalMove: {
        t: (p) => [`${p.name} rejoint ${p.team}`, `${p.team} mise sur ${p.name}`, `${p.name} a une nouvelle maison : ${p.team}`],
        b: (p) => `Votre rival joue cette saison pour ${p.team}.`,
      },
      rivalWin: {
        t: (p) => [`${p.name} gagne ${p.ev}`, `${p.name} et ${p.team} s'offrent ${p.ev}`, `Un titre pour ${p.name} ${p.evAt}`],
        b: (p) => `Votre rival soulève le trophée avec ${p.team}.`,
      },
      duel: {
        t: (p) => (p.won === "1" ? [`${p.me} bat ${p.name}`, `${p.me} gagne le duel contre ${p.name}`, `Avantage ${p.me} : ${p.name} s'incline`] : [`${p.name} bat ${p.me}`, `${p.name} gagne le duel contre ${p.me}`, `Avantage ${p.name} : ${p.me} s'incline`]),
        b: (p) => {
          const series = p.won === "1" ? `${p.a}-${p.b} dans la série.` : `${p.b}-${p.a} dans la série.`;
          const [w, l] = [Number(p.w), Number(p.l)];
          return `${series} ${w === l ? `Au total, égalité : ${w} ${w < 2 ? "série" : "séries"} chacun.` : `Au total, ${w > l ? p.me : p.name} mène ${Math.max(w, l)} à ${Math.min(w, l)}.`}`;
        },
      },
      award: {
        t: (p) => [`${p.name} est récompensé : ${p.awardName}`, `${p.awardName} : ${p.name}`, `Le vote de la saison va à ${p.name}`],
        b: (p) => `${p.awardName}, pour ${p.team}.`,
      },
      shortlist: {
        t: () => ["Les dix nommés pour le Golden Boost sont connus", "Dix noms en course pour le Golden Boost"],
        b: (p) => `Le vote se termine après les Worlds. ${p.x}, ${p.y} et ${p.z} partent devant les autres nommés.`,
      },
      mateMove: {
        t: (p) => [`${p.team} remplace ${p.out} par ${p.in}`, `${p.in} arrive à ${p.team}`, `${p.out} quitte ${p.team}`],
        b: (p) => `${p.me} a un nouveau coéquipier : ${p.in} prend la place ${de(p.out)}.`,
      },
      poached: {
        t: (p) => [`${p.name} part dans un club`, `Un club recrute ${p.name}`, `${p.name} s'en va, ${p.by} arrive`],
        b: (p) => `${p.by} prend la place aux côtés ${de(p.me)}.`,
      },

      meResult: {
        t: (p) =>
          run(p) === 1
            ? p.star === "1"
              ? [`${p.me} remet ça : ${p.team} gagne ${p.ev}`, `${p.me} règne sur ${p.ev}`, `Le titre ${p.evOf} est pour ${p.me}`]
              : [`${p.team} gagne ${p.ev}`, `${p.me} et ${p.team} sont les champions ${p.evOf}`, `Un trophée pour ${p.me} : ${p.team} gagne ${p.ev}`]
            : run(p) === 2
              ? [`${p.team} s'arrête à une marche du titre ${p.evAt}`, `${p.me} joue la finale ${p.evOf}`, `Finaliste : ${p.team} perd la finale ${p.evOf}`]
              : run(p) === 3
                ? [`${p.team} atteint le top ${p.place === "4" ? "4" : "8"} ${p.evAt}`, `${p.me} va loin ${p.evAt}`, `Beau parcours ${de(p.team)} ${p.evAt}`]
                : run(p) === 5
                  ? [`${p.team} se qualifie pour le Régional`, `${p.me} et ${p.team} qualifiés pour le Régional`, `Le Régional attend ${p.team}`]
                  : p.star === "1"
                    ? [`Sortie précoce de ${p.me} ${p.evAt}`, `${p.team} déçoit ${p.evAt}`, `C'est fini pour ${p.me} ${p.evAt}`]
                    : [`C'est fini pour ${p.team} ${p.evAt}`, `${p.evName} : fin prématurée pour ${p.team}`, `${p.me} et ${p.team} apprennent à la dure ${p.evAt}`],
        b: (p) => (run(p) === 5 ? "Trois séries gagnées aux Qualifications ouvertes." : p.kind === "qualifier" ? `L'équipe ${de(p.me)} manque le Régional.` : `${p.evName} : ${p.me} termine avec ${p.team}, ${p.placeName}.`),
      },
      meUpset: {
        t: (p) => [`${p.me} et ${p.team} font tomber ${p.vs}`, `${p.vs} chute face à ${p.team}, l'équipe ${de(p.me)}`, `L'exploit ${p.evOf} a un nom : ${p.me}`],
        b: (p) => `${p.a}-${p.b} dans la série contre une équipe bien plus forte.`,
      },
      meMvp: {
        t: (p) => [`${p.me} est MVP ${p.evOf}`, `Personne n'a mieux joué ${que(p.me)} ${p.evAt}`, `MVP : ${p.me}`],
        b: (p) => `Une note moyenne de ${p.rating} pour ${p.team}.`,
      },
      meSigned: {
        t: (p) =>
          p.renewal === "1"
            ? [`${p.me} reste à ${p.team}`, `${p.team} prolonge ${p.me}`, `Pas d'adieu : ${p.me} signe de nouveau à ${p.team}`]
            : p.deal === "trio"
              ? [`Trois amis, un nom : ${p.team}`, `${p.team} est né`, `${p.me} monte une équipe : ${p.team}`]
              : p.deal === "indie"
                ? [`${p.me} rejoint l'équipe ${p.team}`, `${p.team} donne sa chance à ${p.me}`, `Sans club, mais avec de grands projets : ${p.me} rejoint ${p.team}`]
                : p.star === "1"
                  ? [`${p.me} signe à ${p.team}`, `La signature du mercato : ${p.me} à ${p.team}`, `${p.team} tient sa star : ${p.me}`]
                  : [`${p.me} signe à ${p.team}`, `${p.team} fait venir ${p.me}`, `Un club pour ${p.me} : ${p.team}`],
        b: (p) => (p.deal === "trio" ? "Une nouvelle équipe dans la scène amateur." : p.deal === "indie" ? "Des joueurs établis sans club, qui jouent pour en trouver un." : p.role === "sub" ? `${p.me} commence comme remplaçant.` : `${p.me} est parmi les titulaires.`),
      },
      meLeft: {
        t: (p) => [`${p.me} quitte ${p.team}`, `${p.team} et ${p.me} se séparent`, `${p.me} est sans équipe`],
        b: (p) => `L'aventure à ${p.team} est terminée.`,
      },
      meSeat: {
        t: (p) => (p.up === "1" ? [`${p.me} gagne une place de titulaire à ${p.team}`, `${p.team} titularise ${p.me}`, `Du banc au terrain : ${p.me}`] : [`${p.me} perd sa place de titulaire à ${p.team}`, `${p.team} met ${p.me} sur le banc`, `${p.me} redescend sur le banc`]),
        b: (p) => (p.up === "1" ? `${p.me} est désormais titulaire à ${p.team}.` : `${p.team} change ses trois titulaires.`),
      },
      meLadder: {
        t: (p) => [`${p.me} est numéro ${p.place} mondial en ${p.q}`, `${p.me} entre au classement ${p.q}`, `Top 100 en ${p.q} : ${p.me} est ${p.place === "1" ? "1er" : `${p.place}e`}`],
        b: (p) => `Place ${p.place} au classement mondial de la ranked.`,
      },
      meEligible: {
        t: (p) => [`${p.me} a 15 ans et peut jouer la RLCS`, `La RLCS ouvre ses portes à ${p.me}`, `Enfin l'âge requis : ${p.me}`],
        b: () => "Dès cette saison, les Qualifications ouvertes sont à portée.",
      },
      meAward: {
        t: (p) => (p.won === "1" ? [`${p.me} est récompensé : ${p.awardName}`, `${p.awardName} : ${p.me}`, `Le vote de la saison va à ${p.me}`] : [`${p.me} était en lice : ${p.awardName}`, `${p.me}, parmi les meilleurs de la saison`, `Une nomination pour ${p.me}`]),
        b: (p) => (p.won === "1" ? `${p.me} repart avec le prix : ${p.awardName}.` : `${p.awardName} : sur la liste, sans le prix.`),
      },
      meShortlist: {
        t: (p) => [`${p.me} est en lice pour le Golden Boost`, `${p.me} est parmi les dix nommés pour le Golden Boost`],
        b: (p) => `${p.x}, ${p.y} et ${p.z} sont nommés aussi. Le vote se termine après les Worlds.`,
      },
      meSaga: sagaWire(SAGA_FR),
      meRecord: {
        t: (p) => [`Un record personnel pour ${p.me}`, `${p.me} dépasse une ancienne marque`, `${p.me} établit un nouveau record`],
        b: (p) => `${p.recordName} : ${p.vText}.`,
      },
      meTryout: {
        t: (p) => (p.won === "1" ? [`${p.me} réussit son essai à ${p.team}`, `${p.team} aime ce que montre ${p.me}`, `Une bonne journée pour ${p.me} à ${p.team}`] : [`${p.team} ne retient pas ${p.me}`, `Pas d'accord après l'essai : ${p.me} et ${p.team}`, `${p.me} a fait un essai à ${p.team}`]),
        b: (p) => (p.won === "1" ? "Une offre pourrait suivre." : "Le club continue de chercher."),
      },
      meName: {
        t: (p) => (p.place === "1" ? [`${p.me} est le meilleur joueur ${p.regOf}`, `Personne ${p.regIn} n'est au-dessus ${de(p.me)}`, `Le sommet ${p.regIn} : ${p.me}`] : [`${p.me} est parmi les meilleurs ${p.regIn}`, `${p.me} est dans le top 10 ${p.regOf}`, `Peu de joueurs ${p.regIn} sont au-dessus ${de(p.me)}`]),
        b: (p) => (p.place === "1" ? "Premier de la région par le niveau." : `Numéro ${p.place} de la région par le niveau.`),
      },
      meBoard: {
        t: (p) => [`${p.me} est numéro ${p.place} chez les amateurs`, `Un nom à retenir : ${p.me}`, `${p.me} grimpe au classement amateur`],
        b: (p) => `Place ${p.place} au classement de la scène amateur.`,
      },
    },
  },
};
