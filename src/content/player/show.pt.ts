/** Player Career strings (PT-BR): the brackets, the Majors and the Worlds. */

import type { SHOW_EN } from "./show.en";

export const SHOW_PT: typeof SHOW_EN = {
  open: "A definir",
  draw: "Ver a chave",
  first: { major: "Seu primeiro Major", worlds: "Seu primeiro Mundial" },
  again: { major: "De volta ao Major", worlds: "De volta ao Mundial" },
  about: {
    major: (n) => `${n} times de sete regiões no mesmo palco. Três vitórias no suíço levam ao top 8, e dali em diante uma derrota manda para casa.`,
    worlds: (n) => `O último campeonato do ano. ${n} times conquistaram a vaga, e um deles sai como o melhor do mundo.`,
  },
  seed: (n) => `Cabeça de chave ${n} do torneio`,
  enter: "Subir ao palco",
  field: "Quem veio",
  watch: "Fique de olho",
  favourite: "O time mais forte daqui",
  rival: (n) => `${n} também está aqui`,
  friend: (n) => `O time de ${n} chegou lá`,
  champion: (ev) => `Campeões: ${ev}`,
  final: (n, score) => `${score} contra ${n} na final.`,
  home: "A taça fica na sua região.",
  told: "O que estão comentando",
  dream: { major: "Este você viu de casa. Vão ao Major os times com mais pontos em cada split.", worlds: "Este você viu de casa. Os pontos da temporada inteira decidem quem vai." },
  back: "Voltar para a sua semana",
  worldChampion: "Campeão mundial",
  majorChampion: "Campeão do Major",
};
