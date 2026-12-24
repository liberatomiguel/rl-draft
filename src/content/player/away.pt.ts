/** Player Career strings (PT-BR): the time away. Keyed exactly like `away.en.ts`. */

import type { AWAY_EN } from "./away.en";

const n = (v: number) => v.toLocaleString("pt-BR");
const s = (v: number, one: string, many: string) => `${n(v)} ${v === 1 ? one : many}`;

export const AWAY_PT: typeof AWAY_EN = {
  card: "Enquanto você está fora",
  hint: "Feche a página e sua carreira continua praticando por até doze horas: ranked e treino, em tempo real. São muitas partidas, e cada uma vale bem menos que uma jogada por você. O calendário não anda e não gasta energia.",
  closed: "Treine uma vez e jogue ranked uma vez. A partir daí, sua carreira continua praticando quando você sai.",
  on: "Continuar praticando enquanto estou fora",
  off: "Desligado",
  what: "O que você faz",
  program: "Treino",
  queue: "Fila",
  mix: { both: "Treino e ranked", train: "Treino", ranked: "Ranked" },
  now: { train: (p) => `Treinando: ${p}`, ranked: (q) => `Ranked ${q}` },
  next: { train: "O treino termina em", ranked: "Próximo resultado em" },
  sofar: (games, trains) => [games ? s(games, "partida", "partidas") : "", trains ? s(trains, "treino", "treinos") : ""].filter(Boolean).join(" e "),
  full: "Já foram doze horas. É tudo o que cabe em uma ausência.",
  night: (hours) => `Se você sair agora, uma noite de ${hours} horas`,
  nightLine: (games, trains) => [games ? `cerca de ${s(games, "partida", "partidas")}` : "", trains ? s(trains, "treino", "treinos") : ""].filter(Boolean).join(", "),
  worth: (v) => `Cerca de ${v} de overall`,

  title: "Enquanto você esteve fora",
  away: (h) => (h >= 48 ? `${Math.floor(h / 24)} dias fora` : s(h, "hora fora", "horas fora")),
  capped: (h) => `Você praticou nas primeiras ${h} horas e dormiu no resto.`,
  games: (x) => s(x, "partida ranqueada", "partidas ranqueadas"),
  record: (w, l) => `${s(w, "vitória", "vitórias")}, ${s(l, "derrota", "derrotas")}`,
  line: "A noite, partida por partida",
  high: "Maior",
  low: "Menor",
  rankUp: (r, no) => `Subiu para ${r} na partida ${no}`,
  rankDown: (r, no) => `Caiu para ${r} na partida ${no}`,
  up: (x) => `Melhor sequência: ${s(x, "vitória seguida", "vitórias seguidas")}`,
  down: (x) => `Pior sequência: ${s(x, "derrota seguida", "derrotas seguidas")}`,
  best: "Sua melhor partida",
  bestNo: (no) => `Partida ${no} da noite`,
  watch: "Assistir",
  train: "Treino",
  minutes: (m) => (m < 60 ? `${m} min` : m % 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${m / 60} h`),
  level: (l) => `Nível ${l}`,
  taught: "O que você aprendeu",
  goals: "Objetivos concluídos",
  met: (who) => `Você conheceu ${who} no ranked`,
  go: "Continuar",
};
