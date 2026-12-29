/** Player Career strings (PT-BR): the first weeks. Keyed exactly like `early.en.ts`. */

import type { EARLY_EN } from "./early.en";

export const EARLY_PT: typeof EARLY_EN = {
  friendCalls: (f) => `${f} joga há mais tempo, é melhor que você e está chamando para um 2v2.`,
  friendGo: (f) => `Jogar com ${f}`,
  friendSkip: "Pular a partida",
  friendGame: (f) => `2v2 com ${f}`,
  friendWon: (f) => `${f}: "Falei que você era bom. Treina um pouco e sobe de rank comigo."`,
  friendLost: (f) => `${f}: "Na próxima a gente ganha. Treina um pouco e sobe de rank comigo."`,
  friendTeam: (f) => `Time de ${f}`,
  soloPlan: { attack: "Disputa cedo, lá na frente. Mais gols dos dois lados.", balanced: "Escolhe a hora de atacar e volta a tempo.", defend: "Recua, rouba a bola e sai rápido. Menos gols dos dois lados." },
  soloStyle: { attack: "Pressiona desde o kickoff e não sai do seu campo.", defend: "Espera o seu erro e chuta de longe." },
  champion: "Campeão",
  among: (n) => `Entre ${n} jogadores`,
  stake: (rank) => `Se vencer, você vira ${rank}`,
  watch: "Jogar em 3D",
  result: "Só o resultado",
  trialTitle: (t) => `Falta um jogador em ${t}`,
  trialD: (a, b) => `${a} e ${b} viram você na ranked e querem fazer um teste de dois jogos.`,
  trialGo: "Fazer o teste",
  trialWill: ["Dois jogos com eles", "Se jogar bem, a vaga é sua quando você chegar a Campeão"],
  trialNo: "Agora não",
  trialNoWill: "Eles procuram outra pessoa.",
  trialGame: (t) => `Teste em ${t}`,
  trialNeed: (v) => `Eles querem nota média de ${v}`,
  trialWon: (t) => `${t} quer você. A vaga é sua quando você chegar a Campeão.`,
  trialLost: (t) => `${t} escolheu outro jogador.`,
  waits: (t) => `${t} está guardando uma vaga para você.`,
  meetTrial: (who, team) => `Você chegou a Campeão, e ${team} cumpriu a palavra: ${who} quer você no time. Escolha quem joga com vocês, o nome e o escudo.`,
};
