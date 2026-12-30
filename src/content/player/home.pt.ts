/** Player Career strings (PT-BR): the home screen. Keyed exactly like `home.en.ts`. */

import type { DESK_EN } from "./home.en";

export const DESK_PT: typeof DESK_EN = {
  ranked: (q) => `Ranked ${q}`,
  games: (v) => `${v} jogos`,
  change: "Outra atividade",
  otherCup: "Outra copa",
  close: "Fechar",
  days: ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"],
  rests: "Sem energia",
  open: "Você escolhe",
  free: "Fim de semana livre",
  ahead: "Próximas semanas",
  thisWeek: "Agora",
  go: "Até o próximo evento",
  stop: "Parar aqui",
  passing: (v) => (v === 1 ? "1 semana se passou" : `${v} semanas se passaram`),
  split: (v) => `Split ${v}`,
  season: "Temporada nova",
  window: "Janela aberta",
  meetGo: "Ver o time",
  meetTitle: (who) => `${who} quer você no time`,
  meetD: "São dois jogadores com uma vaga aberta, e querem você nela.",
  news: "Notícias",
  noNews: "Nada ainda. Começa com você.",
  ladder: "Ranked",
  state: "Como você está",
  field: "Quem joga",
};
