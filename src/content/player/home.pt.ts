/** Player Career strings (PT-BR): the home screen. Keyed exactly like `home.en.ts`. */

import type { DESK_EN } from "./home.en";

const n = (v: number) => v.toLocaleString("pt-BR");

export const DESK_PT: typeof DESK_EN = {
  ranked: (q) => `Ranked ${q}`,
  toRank: (v, r) => `${n(v)} de MMR para ${r}`,
  atTop: "Rank máximo",
  games: (v) => `${v} jogos`,
  change: "Mudar",
  close: "Fechar",
  days: ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"],
  rests: "Descansa, está sem energia",
  open: "Você escolhe",
  weekend: "Fim de semana",
  free: "Fim de semana livre",
  ahead: "Próximas semanas",
  thisWeek: "Agora",
  go: "Até o próximo evento",
  stop: "Parar aqui",
  passing: (v) => (v === 1 ? "1 semana se passou" : `${v} semanas se passaram`),
  split: (v) => `Split ${v}`,
  season: "Temporada nova",
  window: "Janela aberta",
  nothing: "Sem evento",
  meetGo: "Ouvir a ideia",
  meetTitle: (who) => `${who} tem uma ideia`,
  meetD: "Vocês se conheceram na ranked. Agora dá para montar um time.",
  news: "Redação da RLCS",
  all: "Todas as notícias",
  noNews: "Nada ainda. Começa com você.",
  ladder: "Sua ranked",
  holds: "Seu nível segura mais do que isto",
  state: "Como você está",
  field: "Quem joga",
};
