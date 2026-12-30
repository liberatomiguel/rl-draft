/** Player Career strings (PT-BR): the world's best, the night of the Golden Boost and the ambition of a season. Keyed exactly like `golden.en.ts`. */

import type { GOLDEN_EN } from "./golden.en";

const n = (v: number) => v.toLocaleString("pt-BR");

export const GOLDEN_PT: typeof GOLDEN_EN = {
  best: "Melhores do mundo",
  bestHint: "Quem ganharia o Boost de Ouro hoje. A votação olha overall, pontos na RLCS, nota, títulos e os MVPs de Major e de Mundial.",
  race: "A disputa pelo Boost de Ouro",
  you: (place) => `Hoje você é o nº ${place}.`,
  notIn: "Você entra na lista quando jogar a RLCS com um time.",
  soon: (games) => `Você entra na lista depois de ${games} jogos como titular na temporada.`,
  winners: "Vencedores do Boost de Ouro",
  all: "Mostrar 20",
  less: "Mostrar 10",
  countdown: "Os três melhores da temporada",
  opening: "A votação acabou. O terceiro lugar vem primeiro.",
  nominees: "Indicados ao Boost de Ouro",
  nomineesHint: "Só um indicado pode ganhar: os dez escolhidos antes do Mundial, mais o campeão mundial se ele não estiver entre eles. O resultado sai na noite de prêmios.",
  per: { attacker: "Gols por jogo", defender: "Defesas por jogo" },
  and: "E o Boost de Ouro vai para",
  skip: "Mostrar quem venceu",
  came: (place) => `Você terminou em ${place}º no mundo.`,
  outside: "Você não ficou entre os vinte melhores nesta temporada.",
  times: (v) => (v === 1 ? "Seu primeiro Boost de Ouro" : `Seu ${v}º Boost de Ouro`),

  startsIn: (season) => `Começa na ${season}, quando você faz 15 anos. Até lá, você joga onde está.`,
  promised: (team, season) => `Você já assinou com ${team}, a partir da ${season}.`,
  wouldStay: "Hoje, o clube renovaria.",
  wouldLeave: "Hoje, o clube não renovaria.",
  renewHint: "O clube compara o seu overall com o do companheiro mais fraco e olha a confiança do coach, a sua idade e a meta da temporada. A proposta chega nas últimas semanas do contrato.",
  missedOnce: "A última meta não foi cumprida. Duas seguidas podem encerrar o contrato.",

  ambition: "Ambição da temporada",
  ambitionHint: "Cumprir dá pontos aos seus atributos mais baixos, seja qual for o seu overall, e também reputação e legado. Quanto mais difícil, mais ela dá.",
  pick: "Escolha a ambição da temporada",
  gives: (v) => `Até ${v} de overall`,
  tier: ["", "Ao alcance", "Difícil", "Muito difícil"],
  met: "Ambição cumprida",
  notMet: "Ambição não cumprida",
  metLine: (what, v) => `${what}: ${v} de overall.`,
  atEnd: "Vale no fim da temporada",
  placeNow: (place) => `${place}º hoje`,
  k: {
    worldTitle: () => "Vencer o Mundial",
    twoMajors: () => "Vencer dois Majors na temporada",
    goldenBoost: () => "Ganhar o Boost de Ouro",
    oneMajor: () => "Vencer um Major",
    threeRegionals: () => "Vencer três Regionais na temporada",
    worldBest: (v) => `Terminar entre os ${v} melhores do mundo`,
    ladderTop: (v) => `Entrar no top ${v} mundial da ranked`,
    goodYear: (v) => `Ter média ${n(v)} de nota em 40 jogos`,
    manyGoals: (v) => `Marcar ${n(v)} gols na temporada`,
    oneMind: (v) => `Levar o entrosamento do time a ${v}`,
    moreFans: (v) => `Ganhar ${v}% de seguidores`,
    clubGoal: () => "Cumprir a meta do clube na temporada",
  },
};
