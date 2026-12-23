/**
 * rc4 F4: as strings da frente do mercado (a proposta pelo passe que leva
 * dias, as transferências reais da janela de abertura, o card do mercado, o
 * overall no clube comprador), em português do Brasil. Gêmea de
 * copy.career.rc4Offers.en.ts, com as mesmas chaves.
 */

type P = Record<string, string | number>;

const dias = (n: number) => (n === 1 ? "1 dia" : `${n} dias`);

export const CAREER_RC4_OFFERS_PT = {
  /** A etapa do passe na ficha da proposta (Mercado). */
  offer: {
    kicker: "Passe para o clube dele",
    title: "Fazer proposta",
    ask: (fee: string) => `Pedem ${fee}`,
    share: (pct: number) => `${pct}% do valor pedido`,
    /** O que o técnico pode esperar (o piso do clube é oculto, a faixa não). */
    outlook: {
      sure: "Vão aceitar",
      likely: "Provável sim",
      even: "Pode ir para qualquer lado",
      counter: "No máximo uma contraproposta",
      refuse: "Baixa demais: vão recusar",
    } as Record<string, string>,
    answerIn: (lo: number, hi: number) => (lo === hi ? `Resposta em ${dias(lo)}` : `Resposta em ${lo} a ${hi} dias`),
    answerTomorrow: "Último dia da janela: a resposta chega quando virar o dia, e um acordo fechado ainda se conclui.",
    send: "Enviar proposta",
    triesLeft: (n: number) => (n <= 0 ? "Sua última proposta por ele nesta janela" : n === 1 ? "Mais 1 proposta por ele nesta janela depois desta" : `Mais ${n} propostas por ele nesta janela depois desta`),
    noHold: "Nada fica reservado enquanto você espera: o dinheiro é conferido de novo quando ele assinar.",
    viewOffer: "Ver proposta",
    waiting: (org: string, date: string) => `Proposta enviada. A ${org} responde até ${date}.`,
    agreed: (org: string, fee: string) => `A ${org} aceitou ${fee}. Agora acerte os termos dele.`,
    countered: (org: string, fee: string, offered: string) => `A ${org} quer ${fee}. Você ofereceu ${offered}.`,
    acceptCounter: (fee: string) => `Aceitar ${fee}`,
    walkAway: "Desistir",
    withdraw: "Retirar proposta",
    talkTerms: "Acertar os termos",
    /** Um acordo respondido segura o relógio como uma oferta (R110). */
    answerDue: "O relógio espera a sua resposta.",
    afterClose: "A janela fechou: este negócio ainda pode ser concluído.",
    agreedFee: "Passe acertado",
    theirPrice: "O preço deles",
    offered: "Sua proposta",
  },
  /** A aba Negócios: as propostas em andamento. */
  deals: {
    title: "Suas propostas",
    empty: "Nenhuma proposta em andamento. Escolha um jogador com contrato e faça uma.",
    status: { waiting: "Aguardando", agreed: "Aceita", countered: "Contraproposta" } as Record<string, string>,
    answerBy: (date: string) => `Resposta até ${date}`,
    yourAnswer: "Falta a sua resposta",
    of: (n: number, max: number) => `${n} de ${max}`,
  },
  /** O card do mercado (item 3): o passe para o clube dele na frente, o salário em segundo. */
  card: {
    fee: "Passe",
    wage: "Salário semanal",
    offerTag: { waiting: "Proposta enviada", agreed: "Passe acertado", countered: "Contraproposta" } as Record<string, string>,
  },
  /** O card de decisão do QG e a linha "Também". */
  decision: {
    title: "Proposta de transferência",
    label: (player: string) => `Passe de ${player}`,
    /** Integração rc4: a proposta respondida como o card único de decisão do HQ (ganhos e custos). */
    contextCountered: (offered: string) => `Você ofereceu ${offered}. Aceite o preço deles e acerte os termos dele depois, ou desista.`,
    contextAgreed: "O passe está acertado. Salário, duração e bônus se acertam no Mercado.",
    feeOnSigning: "Passe, pago quando ele assinar",
    feeSettled: "O passe fica acertado: os termos dele vêm depois",
    overOffer: (amount: string) => `${amount} acima da sua proposta`,
    joinsOnTerms: (player: string) => `${player} chega quando os termos forem acertados`,
    wageToAgree: "O salário dele ainda está por acertar",
    nothingPaid: "Nada é pago",
    lapsed: "o acordo vence e nada é pago",
  },
  /** A confirmação da venda: o overall com que o comprador o escala (R404). */
  sale: {
    atBuyer: (org: string) => `O overall dele na ${org}`,
  },
  /** Recusas do fluxo (o Mercado lê depois de career.market.errors). */
  errors: {
    feeOfferFirst: "Faça antes uma proposta ao clube dele: o passe vem antes dos termos.",
    feeOfferOpen: "Você já tem uma proposta em andamento por ele.",
    feeOfferMax: "Suas propostas estão no limite: espere uma resposta ou retire uma.",
    feeOfferTries: "Sem mais propostas por ele nesta janela.",
    feeOfferDisabled: "As propostas estão desligadas.",
    feeOfferFreeAgent: "Ele está livre: não há passe a acertar.",
    feeOfferLapsed: "Esse acordo venceu.",
    feeOfferTerms: "O passe está acertado: conclua o negócio com os termos dele no Mercado.",
  } as Record<string, string>,
  /** Modelos de notícia e de caixa de entrada (resolvidos depois dos grupos de notícias e e-mail). */
  mail: {
    tpl: {
      openingMove: (p: P) => `Pré-temporada: ${p.player} troca a ${p.from} pela ${p.to}`,
      openingMoves: (p: P) => `Pré-temporada: ${p.n} jogadores trocaram de time para a nova temporada`,
      feeOfferAgreed: (p: P) => `A ${p.org} aceita ${p.fee} por ${p.player}`,
      feeOfferCountered: (p: P) => `A ${p.org} quer ${p.fee} por ${p.player}`,
      feeOfferRefused: (p: P) => `A ${p.org} recusa sua proposta por ${p.player}`,
      feeOfferLapsed: (p: P) => `Seu acordo por ${p.player} venceu`,
      feeOfferGone: (p: P) => `Sua proposta por ${p.player} caiu`,
    } as Record<string, (p: P) => string>,
    body: {
      openingMove: (p: P) => `${p.player} deixa a ${p.from} e vai para a ${p.to}. Ele está "Recém-contratado": nenhum clube pode comprá-lo até a janela de inverno.`,
      openingMoves: (p: P) =>
        `${p.n} jogadores trocaram de time na pré-temporada. Todos estão "Recém-contratados": nenhuma proposta por eles, sua ou de outro clube, até a janela de inverno. O Mercado mostra quem são.`,
      feeOfferAgreed: (p: P) =>
        `A ${p.org} aceitou sua proposta de ${p.fee} por ${p.player}. Agora acerte os termos dele no Mercado (salário, duração e luvas), ou desista: o relógio espera a sua resposta. O dinheiro é conferido quando ele assinar.`,
      feeOfferCountered: (p: P) =>
        `A ${p.org} não vende ${p.player} por ${p.offered}. Vende por ${p.fee}. Aceite o preço e siga para os termos dele, ou desista: o relógio espera a sua resposta.`,
      feeOfferRefused: (p: P) =>
        `A ${p.org} recusou sua proposta de ${p.fee} por ${p.player}: ficou longe demais dos ${p.ask} que pedem.` +
        (Number(p.n) > 0 ? ` Você pode oferecer de novo enquanto a janela estiver aberta (${Number(p.n) === 1 ? "resta 1 tentativa" : `restam ${p.n} tentativas`}).` : " A janela não permite outra proposta por ele."),
      feeOfferLapsed: (p: P) => `O acordo por ${p.player} com a ${p.org} chegou ao último dia sem a assinatura dele. Nada foi pago.`,
      feeOfferGone: (p: P) => `${p.player} não está mais na ${p.org}, então sua proposta caiu. Nada foi pago.`,
    } as Record<string, (p: P) => string>,
  },
};
