/** Player Career strings (PT-BR): the Compete and Team screens, and the reports. Keyed exactly like `compete.en.ts`. */

import type { ARENA_EN, CLUB_EN, DEBRIEF_EN } from "./compete.en";

const n = (v: number) => v.toLocaleString("pt-BR");
const s = (v: number, one: string, many: string) => `${n(v)} ${v === 1 ? one : many}`;

/** A short month ends in its own full stop. */
const stop = (t: string) => (t.endsWith(".") ? t : `${t}.`);

const TO = { major: "Major", worlds: "Mundial" } as const;

export const ARENA_PT: typeof ARENA_EN = {
  // Ranked
  play: (q) => `Jogar ${q}`,
  toWeekend: "Ir para o fim de semana",
  lock: { out: "Você está fora esta semana", weekend: "A semana acabou: agora é o fim de semana" },
  cost: (v) => `Gasta ${v} de energia`,
  nights: (v) => `Suas últimas ${v} noites`,
  heldLabel: "MMR do seu nível",
  level: (v) => `MMR do seu nível: ${v}`,
  met: (q, how) => `${how}, no ${q}`,
  ladder: (q, of) => `Ranking ${q} ${of}`,
  toBoard: (v, top) => `precisa de mais ${v} de MMR para entrar no top ${top}`,

  // Calendar
  notHis: "Você não joga este.",
  now: "Agora",
  thisWeekend: "neste fim de semana",
  weeksTo: (v) => (v === 1 ? "semana até lá" : "semanas até lá"),
  yourBest: (p) => `Seu melhor aqui: ${p}`,
  toBeat: "Os times a bater",
  seasonOver: "A temporada acabou",
  seasonOverD: "Agora vêm os prêmios, e depois um ano novo.",
  weekOf: (w, all) => `semana ${w} de ${all}`,
  short: { qualifier: "Qualif.", regional: "Regional", major: "Major", worlds: "Mundial", cup: "Copa", window: "Janela" },
  own: { duel: "1v1", duo: "2v2" },
  locked: "Bloqueado",
  seats: (v, the) => `${s(v, "vaga", "vagas")} para ${the}`,
  ratings: "Como você jogou",
  mean: "Média",
  bests: "Seu melhor na RLCS",
  titles: (v) => s(v, "título", "títulos"),
  notYet: "Ainda não",
  through: (to) => `Você está no ${TO[to]}`,
  passed: "Passou",
  outOf: "Fora",
  points: (v) => `com ${s(v, "ponto", "pontos")}`,
  toCup: (v, cup) => `${v === 1 ? "Falta 1 ponto" : `Faltam ${n(v)} pontos`} para abrir: ${cup}`,

  // RLCS
  waitAge: (age) => `A RLCS abre aos ${age} anos`,
  waitAgeD: (y) => (y === 1 ? "Falta uma temporada." : `Faltam ${y} temporadas.`),
  waitTeam: "Falta um time para jogar a RLCS",
  waitTeamD: "A Qualificatória Aberta é para times de três.",
  findTeam: "Procurar um time",
  off: "Cancelado",
  offWhy: "Por causa da pandemia",
  raceOpen: (to) => `As vagas do ${TO[to]} estão abertas`,
  raceOpenD: "O primeiro Regional distribui os pontos.",
  inside: (to) => `Hoje, você vai ao ${TO[to]}`,
  outside: (to) => `Hoje, você está fora do ${TO[to]}`,
  missed: (to) => `Você ficou fora do ${TO[to]}`,
  nextPoints: (ev, day) => stop(`Próximos pontos: ${ev}, ${day}`),
  gap: (inside, v, slots) =>
    inside ? (v ? `${s(v, "ponto", "pontos")} à frente do primeiro que fica fora.` : "Empatado com o primeiro que fica fora.") : v ? `${s(v, "ponto", "pontos")} atrás ${slots === 1 ? "da única vaga" : `da última das ${slots} vagas`}.` : "Empatado em pontos com a última vaga.",
  nth: (v) => `${v}º`,
  pts: (v) => s(v, "ponto", "pontos"),
  raceLabel: "Qual corrida",
  line: (v, to) => `${v === 1 ? "O primeiro vai" : `Os ${v} primeiros vão`} ao ${TO[to]}`,
  metRival: (v) => (v === 1 ? "Uma série entre vocês" : `${v} séries entre vocês`),
  neverMet: "Vocês ainda não se enfrentaram em um evento",

  // News
  moreNews: "Semana a semana",
  older: "Notícias mais antigas",
  fresh: "Nova",
};

export const CLUB_PT: typeof CLUB_EN = {
  coach: (n) => `Coach: ${n}`,
  coachTag: "Coach",
  parts: { lineup: "Elenco", form: "Sua forma", prep: "Treino", together: "Conjunto" },
  partsHint: "Elenco é a média dos três, com mais peso para os melhores. Forma, entrosamento e treino somam ou tiram. O coach não entra nesta conta.",
  togetherHint: "Elenco é a média dos três, com mais peso para os melhores. Conjunto é o entrosamento e o preparo: um trio bem treinado pode valer mais que nomes maiores. Quanto maior a dificuldade, mais preparados os times da RLCS.",
  askedBy: (n) => `Os pedidos são de ${n}, o coach.`,
  write: "Mensagem",
  trainTwo: "Treinar juntos",
  // Team
  alone: "Livre para assinar",
  aloneD: (day) => `${stop(`A próxima janela abre em ${day}`)} Times independentes podem ligar antes.`,
  plays: (style) => `Estilo: ${style.toLowerCase()}.`,
  titles: (v) => `${s(v, "título", "títulos")} com você.`,
  strength: (place, r) => `${place} time mais forte ${r.of}`,
  regionPlace: (place, r) => `${place} ${r.of}`,
  yourSeat: "Joga quando você não joga",
  scrims: (v, weak) => (weak ? `Scrims: ${v}, o ponto fraco` : `Scrims: ${v}`),
  noScrims: "Ainda sem scrims",
  kind: { loose: "Time sem org, sem salário", org: "Org profissional, paga salário" },
  fix: (f) => `As últimas scrims pediram ${f.toLowerCase()}. Treinar isso agora vale 35% mais.`,
  askScrims: "As scrims mostram o que trabalhar em seguida.",
  train: (f) => `Treinar ${f.toLowerCase()}`,
  cost: (a, b) => `O treino gasta ${a} de energia, as scrims gastam ${b}.`,
  bond: "Como você se encaixa",
  chem: (v) => `${v} de força em todo jogo`,
  chemNone: "Ainda não muda a força",
  trustOk: "Sua vaga está garantida",
  trustLow: (v) => `Abaixo de ${v}, você perde a vaga`,
  trustSub: (v) => `Com ${v}, você vira titular`,
  trustUp: "Na próxima janela, você vira titular",
  contract: "Seu contrato",
  lastYear: "Acaba nesta temporada",
  goalNone: "Ainda não jogou.",
  goalBest: (p) => `Melhor até agora: ${p}.`,
  goalLeft: (v) => (v === 0 ? "Sem mais chances nesta temporada." : `${v === 1 ? "Resta" : "Restam"} ${s(v, "chance", "chances")} nesta temporada.`),
  facility: "em todos os treinos",
  free: "Vocês jogam por conta própria: o prêmio é dividido por três, e dá para sair quando quiser.",

  // Offers
  against: (v) => `${v} sobre o seu time de hoje`,
  noTerm: "Saia quando quiser",
  noGoal: "Nenhuma",
  noFacility: "Sem estrutura de clube",
  odds: (p) => `Pedir mais dá certo ${p}% das vezes, e um não deixa tudo como está.`,
  declineAll: "Recusar todas",
  toWindow: (w) => (w === 1 ? "semana até a janela" : "semanas até a janela"),

  // Interest
  interestAt: "de interesse",
  interestOf: (v) => `de interesse, o teste abre com ${v}`,
  interestHint: (v) => `Seu nível, seu nome e suas notas mexem nele. Com ${v}, o clube marca um dia de teste, e um bom teste termina em proposta.`,
  tryoutD: "Três jogos com eles. Jogue bem e sai um contrato.",
  todo: { age: "Até lá, continue evoluindo.", level: "O caminho é treinar: cada ponto de overall conta.", rep: "Bons resultados em eventos fazem o seu nome.", rating: "Jogue bem nos próximos eventos." },
  toEvents: "Ver o calendário",
  dreamHere: "Você joga aqui",
};

export const DEBRIEF_PT: typeof DEBRIEF_EN = {
  // The time away
  gone: (h) => `Fora por ${h >= 48 ? `${Math.floor(h / 24)} dias` : h === 1 ? "1 hora" : `${h} horas`}`,
  mmrNow: (q, v) => `de MMR no ${q}, agora com ${v}`,
  ovrNow: (v) => `de overall, agora com ${v}`,
  bestAt: (q, no) => `${q}. ${no}`,
  yourRating: "Sua nota",
  stop: "Fechar a partida",
  around: "O que rolou à sua volta",

  // An event
  of: (team, teams) => `${team}, entre ${teams} times`,
  rated: (v) => `Sua nota: ${v}`,
  rivalHere: "Seu rival",
  season: "O que isso muda",
  regional: "Você joga o Regional",
  regionalD: (day) => `${stop(`Começa em ${day}`)} Vale pontos para o Major e para o Mundial.`,
  nextQualifier: "Este Regional vai ser sem você",
  nextQualifierD: (day) => stop(`A próxima Qualificatória Aberta é em ${day}`),
  amateur: (place) => `Você é o ${place} do ranking amador`,
  amateurTop: "Todas as copas estão abertas para você.",
  major: (split) => `Major do Split ${split}`,
  worlds: "Mundial",
  going: (to) => `Você vai para o ${to}`,
  notGoing: (to) => `O ${to} vai ser sem você`,
  inside: (to) => `Você tem vaga no ${to}`,
  outside: (to) => `Você está fora do ${to} por enquanto`,
  over: "A temporada acaba aqui",
  overD: "Agora vêm os prêmios e, depois, a janela de transferências.",
  mvpRace: "A disputa pelo MVP",
  mvpHint: "A nota vale mais, e a campanha do time também conta.",
  noVotes: "Desta vez você ficou fora da disputa.",
  played: "Como você jogou",
  games: (v) => s(v, "jogo", "jogos"),
  total: "Total",
  perGame: "Por jogo",
  bestSeries: (opp, v) => `Sua melhor série foi contra ${opp}, nota ${v}.`,
  cupPoints: "Pontos amadores",
  rlcsPoints: "Pontos da RLCS",
};
