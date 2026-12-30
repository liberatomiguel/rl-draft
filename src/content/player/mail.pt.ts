/** Player Career strings (PT-BR): his inbox and the call with his friend. Keyed exactly like `mail.en.ts`. */

import type { MAIL_EN, TALK_EN } from "./mail.en";

export const MAIL_PT: typeof MAIL_EN = {
  title: "Email",
  empty: "Nenhuma mensagem ainda",
  unread: (n) => (n === 1 ? "1 mensagem não lida" : `${n} mensagens não lidas`),
  filter: { all: "Todas", unread: "Não lidas", reply: "Para responder" },
  none: { unread: "Você já leu tudo.", reply: "Nada espera resposta." },
  reply: "Espera sua resposta",
  closed: "Esta já foi respondida ou venceu.",
  compare: (n) => `Comparar as ${n} propostas`,
  details: "Ver o clube por dentro",
  wait: (n) => (n === 1 ? "Uma proposta espera sua resposta" : `${n} propostas esperam sua resposta`),
  read: "Ler",
  readAll: "Marcar todas como lidas",
  more: "Mostrar antigas",
  hi: (n) => `Oi, ${n}.`,
  terms: { wage: "Salário", role: "Função", term: "Contrato", goal: "Meta", mates: "Companheiros", pay: "Pagamento", weeks: "Duração", bonus: "Bônus" },
  week: (v) => `${v} por semana`,
  weeks: (n) => `${n} semanas`,
  rlcs: "RLCS",
  k: {
    hello: {
      t: () => "Que bom que você veio",
      d: (p) =>
        [
          "Coloquei você na minha lista de amigos. Chama quando quiser jogar.",
          p.aim === 0 ? "Se é sério que você quer virar pro, me avisa quando chegar a Campeão. É aí que os times começam a olhar." : p.aim === 2 ? "E continua subindo. Você disse que um dia ganha de mim, e eu quero ver." : "Me avisa quando chegar a Campeão. Quero estar junto.",
        ].join("\n\n"),
    },
    friendChamp: {
      t: () => "Campeão!",
      d: (p) => ["Vi seu rank e conferi duas vezes.", p.aim === 0 ? "Lembra do que você me falou no primeiro dia? Agora dá. Responde quem escrever para você." : p.aim === 2 ? "Tá bom, talvez você já consiga ganhar de mim. Vamos descobrir." : "Agora vão querer você no time. Só não esquece quem chamou primeiro."].join("\n\n"),
    },
    friendSigned: { t: (p) => `Você assinou com ${p.team}?`, d: (p) => [`Contrato de verdade, com ${p.team}. Já contei para todo mundo.`, p.aim === 0 ? "Você falou antes do nosso primeiro jogo: virar profissional. Conseguiu." : "Parece que foi ontem que a gente jogou aquele primeiro 2v2."].join("\n\n") },
    friendWon: { t: () => "Boa série", d: (p) => [`${p.b} a ${p.a} para a gente, mas você deu trabalho.`, p.aim === 2 ? "Você ainda me deve essa vitória. Na próxima copa?" : "Contei para o meu time como você joga, e mesmo assim quase não bastou. Até a próxima."].join("\n\n") },
    friendLost: { t: () => "Dessa vez foi você", d: (p) => [`${p.a} a ${p.b}. Meu time quis saber quem é você.`, p.aim === 2 ? "Você disse que um dia ganhava de mim. Só não achei que ia ser na frente de todo mundo." : "Falei que fui eu que ensinei tudo. Na próxima eu ganho."].join("\n\n") },
    friendTitle: { t: (p) => `Título: ${p.event}`, d: () => "Vi todos os jogos. Vou passar a vida dizendo que joguei com você antes disso tudo.\n\nMe liga quando chegar em casa." },
    offer: { t: (p) => `Proposta: ${p.team}`, d: (p) => `Queremos você em ${p.team}. ${p.whyText}.\n\nEstas são as nossas condições.` },
    renewal: { t: () => "Um novo contrato", d: (p) => `Seu contrato está acabando, e ${p.team} quer que você fique.\n\nEstas são as nossas condições.` },
    trial: { t: (p) => `Teste em ${p.team}`, d: (p) => `Falta um jogador no nosso time. ${p.a} e ${p.b} viram você na ranked e querem fazer dois jogos com você.\n\nDá para ser nesta semana?` },
    trialYes: { t: () => "Você passou no teste", d: (p) => `A gente conversou, e todo mundo gostou do seu jogo. Queremos você em ${p.team}.\n\nO time ainda não está fechado. Continue subindo na ranked, que a gente te chama para começar.` },
    trialNo: { t: () => "Sobre o seu teste", d: (p) => `Obrigado pelos dois jogos. A gente conversou, e desta vez você não passou no teste de ${p.team}.\n\nContinue subindo na ranked. Outros times estão procurando jogador.` },
    tryoutNo: { t: () => "Sobre o seu teste", d: (p) => `Obrigado pelo dia com a gente. ${p.team} não vai fazer uma proposta agora.\n\nNossos olheiros seguem acompanhando seus resultados.` },
    signed: { t: (p) => `Bem-vindo: ${p.team}`, d: (p) => (p.end === -1 ? `Agora você faz parte de ${p.team}. A gente se vê no treino desta semana.` : `O contrato está assinado. Você agora joga por ${p.team}, como ${p.roleName}.${p.goalName ? `\n\nNossa meta na temporada: ${p.goalName}.` : ""}`) },
    renewed: { t: () => "Contrato renovado", d: (p) => `Obrigado por ficar. ${p.team} conta com você.${p.goalName ? `\n\nNossa meta na temporada: ${p.goalName}.` : ""}` },
    left: { t: () => "Obrigado por tudo", d: (p) => `Sua passagem por ${p.team} terminou. Obrigado pelo trabalho e boa sorte no que vier.` },
    benched: { t: () => "Seu lugar no time", d: () => "A comissão técnica decidiu começar com outro jogador por enquanto. Você continua com a gente como reserva.\n\nTreine bem e a vaga pode voltar a ser sua." },
    promoted: { t: () => "Você é titular", d: () => "A comissão técnica quer você entre os titulares a partir de agora. Você mereceu." },
    asks: { t: () => "O que precisamos de você neste split", d: () => "A comissão técnica tem três pedidos para este split." },
    goalMet: { t: () => "Meta cumprida", d: (p) => `O time fez o que pedimos nesta temporada. Seu bônus de ${p.money} já foi pago.` },
    goalMissed: { t: () => "A meta da temporada", d: () => "Não chegamos à meta da temporada. Esperamos mais da próxima: duas metas seguidas sem cumprir podem encerrar um contrato." },
    mateLeft: { t: (p) => `${p.name} está de saída`, d: (p) => `${p.name} assinou com ${p.by} e não joga mais por ${p.team}. O time terá alguém novo.` },
    meet: { t: () => "Quer fechar o time com a gente?", d: () => "Você joga bem, e a gente procura alguém que leve isso a sério. Já somos dois, e falta um.\n\nA vaga é sua, se quiser." },
    deal: { t: (p) => `Patrocínio: ${p.payText}`, d: () => `Acompanhamos a sua carreira e queremos você com a gente.\n\nEstas são as nossas condições.` },
    dealDone: { t: () => "Seu bônus foi pago", d: (p) => `Você cumpriu o combinado. O bônus de ${p.money} já está na sua conta.` },
    eligible: { t: () => "Você já pode jogar a RLCS", d: () => "Você fez 15 anos, a idade mínima para competir na RLCS.\n\nInscreva-se com o seu time na próxima Qualificatória Aberta." },
    noRenewal: { t: () => "Sobre o seu contrato", d: (p) => `Seu contrato acaba com a temporada, e ${p.team} decidiu não renovar.\n\nObrigado pelo trabalho. Você já pode ouvir outros clubes.` },
    released: { t: () => "O fim do seu contrato", d: (p) => `Foram duas temporadas sem cumprir a meta. ${p.team} encerra o seu contrato no fim desta.\n\nOs ${p.money} da rescisão já estão na sua conta.` },
    promise: { t: (p) => `Até a próxima temporada: ${p.team}`, d: (p) => `O contrato está assinado. Você chega a ${p.team} no começo da temporada em que faz 15 anos.\n\nAté lá, continue jogando com o seu time. O bônus de assinatura já foi pago.` },
    promiseOff: { t: () => "Sobre o seu contrato", d: (p) => `${p.team} encerrou o time de Rocket League, e o seu contrato deixou de valer. O bônus de assinatura fica com você.\n\nBoa sorte no que vier.` },
    shortlist: {
      t: (p) => (p.mine ? "Você concorre ao Boost de Ouro" : "Os indicados ao Boost de Ouro"),
      d: (p) => (p.mine ? "Parabéns. Você é um dos dez indicados a melhor jogador da temporada.\n\nA votação fecha depois do Mundial, e o vencedor sai na noite de prêmios." : "Estes são os dez indicados a melhor jogador da temporada.\n\nA votação fecha depois do Mundial, e o vencedor sai na noite de prêmios."),
    },
    award: { t: (p) => String(p.awardName), d: (p) => `Parabéns. Você ganhou um prêmio da temporada: ${p.awardName}.` },
  },
};

export const TALK_PT: typeof TALK_EN = {
  label: (f) => `Conversa com ${f}`,
  you: "Sua resposta",
  typing: (f) => `${f} está digitando`,
  hello: {
    open: (me) => `fala ${me}, Diamante enfim!`,
    first: {
      ask: "agora dá pra gente cair na mesma fila. deu trabalho?",
      list: [
        { t: "Deu trabalho", back: "eu sei, vi metade desses jogos" },
        { t: "Foi fácil", back: "sei. então hoje você carrega" },
      ],
    },
    aim: {
      ask: "e o que você quer com isso?",
      list: [
        { t: "Virar profissional", back: "então chega a Campeão. é ali que os times começam a chamar" },
        { t: "Jogar com você", back: "fechado. mas sobe comigo, senão a gente para de cair na mesma fila" },
        { t: "Ganhar de você", back: "um dia, quem sabe. hoje você joga do meu lado" },
      ],
    },
    last: "bora um 2v2? eu passo, você finaliza",
    go: "Bora",
    skip: "Hoje não",
  },
  after: {
    open: (a, b) => `${a} a ${b}! falei que você era bom`,
    first: {
      ask: "quer que eu te mostre como funciona daqui pra frente?",
      list: [
        { t: "Me mostra", back: "é rápido" },
        { t: "Já sei como é", back: "beleza, então só uma coisa" },
      ],
    },
    week: {
      ask: ["sua semana tem três dias e o fim de semana. em cada dia você escolhe uma coisa pra fazer", "ranked sobe seu rank, treino sobe seu overall. os dois gastam energia, então descansa quando ela baixar"],
      list: [
        { t: "O que vem primeiro?", back: "joga uma ranked, treina no dia seguinte. você precisa dos dois" },
        { t: "Quando os times chamam?", back: "no Campeão. chega lá que eles vêm até você" },
      ],
    },
    watch: {
      ask: "esse a gente viu do começo ao fim. nos próximos dá pra assistir só aos melhores momentos",
      list: [
        { t: "Só os melhores momentos", back: "feito. dá pra trocar embaixo de qualquer jogo" },
        { t: "Jogos completos", back: "feito. dá pra trocar embaixo de qualquer jogo" },
      ],
    },
    last: "é isso. agora sobe",
    go: "Bora",
  },
};
