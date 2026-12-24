/** Player Career strings (PT-BR): the last page, and from player to manager. Keyed exactly like `chair.en.ts`. */

import type { CHAIR_EN } from "./chair.en";

const list = (names: readonly string[]): string => (names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} e ${names[names.length - 1]}`);
const many = (n: number, one: string, more: string): string => `${n} ${n === 1 ? one : more}`;

export const CHAIR_PT: typeof CHAIR_EN = {
  years: (from, to, age) => `Da ${from} à ${to}, aposentadoria aos ${age} anos`,
  another: "Começar outra carreira",
  copy: "Copiar o resumo",
  copied: "Copiado",
  copyText: (p) =>
    `${p.name}, carreira de jogador no Rocket Draft: melhor overall ${p.ovr}, ${p.worlds} Mundiais, ${p.majors} Majors, ${p.regionals} Regionais, legado ${p.legacy} (${p.tier}). rocketdraft.app`,
  peak: "Melhor overall",
  seasons: "Overall por temporada",
  worldsKey: "Campeão mundial",
  seasonBar: (season, ovr, team) => `${season}, overall ${ovr}, ${team}`,
  clubs: "Times",
  span: (from, to) => (from === to ? from : `${from} a ${to}`),
  mates: (names) => `Com ${list(names)}`,
  bestRun: "A melhor temporada",
  awards: "Prêmios",
  times: (n) => `${n}x`,
  allCards: (n) => `Mostrar as ${n} cartas`,

  title: {
    stayed: (org) => `A ${org} quer você como manager`,
    back: (org) => `A ${org} quer você de volta, como manager`,
    own: (org) => `Funde a ${org} e comande o time`,
  },
  line: {
    stayed: (season) => `Você sai da escalação e continua no clube. Sua primeira temporada no comando é a ${season}.`,
    back: (season) => `Você já jogou lá, e a vaga está aberta. Sua primeira temporada no comando é a ${season}.`,
    own: (season) => `Você se aposenta sem clube, então pode fundar o seu. A primeira temporada dele é a ${season}.`,
  },
  take: "Aceitar o cargo",
  found: "Fundar o clube",
  pass: "Não, encerrar aqui",
  roster: "Seu time na próxima temporada",
  changes: "Mudanças",
  leave: (names) => (names.length === 1 ? `${names[0]} sai` : `${list(names)} saem`),
  join: (names) => (names.length === 1 ? `${names[0]} chega` : `${list(names)} chegam`),
  bring: "Você traz",
  bringLine: (reputation, confidence) => `Reputação de manager ${reputation}, confiança da diretoria ${confidence}`,
  bringRep: (reputation) => `Reputação de manager ${reputation}`,
  world: "O mundo",
  worldLine: "Os clubes e jogadores da sua carreira, uma temporada depois",
  money: "Seu dinheiro",
  moneyLine: "Continua com você. O clube tem o próprio orçamento.",
  full: (slots) => `Suas ${slots} carreiras de manager estão ocupadas. Libere uma e volte: a oferta espera aqui.`,
  toSlots: "Abrir as carreiras de manager",

  works: (org) => `Você comanda a ${org}`,
  since: (season) => `No comando desde a ${season}`,
  now: (season) => `Agora na ${season}`,
  open: "Abrir a carreira de manager",
  gone: "A carreira de manager que você começou foi apagada. A vaga está aberta de novo.",
  still: { stayed: (org) => `A ${org} ainda quer você como manager`, back: (org) => `A ${org} ainda quer você de volta, como manager`, own: () => "Você ainda pode fundar o seu clube" },
  see: "Ver a oferta",
  won: (n) => many(n, "título", "títulos"),
};
