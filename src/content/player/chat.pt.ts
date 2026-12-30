/** Player Career strings (PT-BR): the chats. Keyed exactly like `chat.en.ts`. */

import type { CHAT_EN } from "./chat.en";

export const CHAT_PT: typeof CHAT_EN = {
  title: "Conversas",
  empty: "Ninguém escreveu ainda",
  emptyD: "Seu amigo escreve depois do seu primeiro treino.",
  unread: (n) => (n === 1 ? "1 conversa nova" : `${n} conversas novas`),
  who: { friend: "Seu amigo", mate: "Do seu time", rival: "Seu rival", left: "Jogou com você" },
  you: "Sua resposta",
  see: "Ver conversa",
  open: (page) => `Abrir ${page}`,
  fresh: "Página nova",
  ok: "Beleza",
  skip: "Já sei tudo isso",
  skipD: "Abre todas as páginas e encerra as explicações.",
  write: (n) => `Escrever para ${n}`,
  wait: "Uma mensagem por semana para cada um.",
  list: "Suas conversas",
  acts: { praise: "Elogiar", push: "Cobrar", plan: "Combinar jogadas" },
  actsD: { praise: "Entrosamento", push: "Ele evolui, o entrosamento cai um pouco", plan: "Rotação" },
  say: {
    praise: ["jogou demais essa semana", "aquela defesa salvou a gente", "tá muito fácil jogar do seu lado"],
    push: ["dá pra render mais, vamos acelerar", "a gente precisa de você mais ligado na segunda bola", "essa semana quero ver você chegando antes"],
    plan: ["quando eu subir, fica no meio", "se eu for no boost de trás, você pressiona", "no kickoff eu vou e você já cobre"],
  },
  back: {
    praise: ["valeu! tô sentindo que encaixou", "tava precisando ouvir isso", "então bora continuar assim"],
    push: ["justo. vou treinar isso hoje", "tá, mas me avisa na hora também", "beleza, pode cobrar"],
    plan: ["fechou, testo na próxima scrim", "boa, assim ninguém bate junto", "anotado"],
  },
  /** A real player: what happened, never his words. */
  fact: {
    praise: (n) => `${n} viu a mensagem. O entrosamento subiu.`,
    push: (n) => `${n} ficou mais tempo no treino livre depois disso.`,
    plan: (n) => `${n} e você testaram a jogada no treino.`,
  },
  k: {
    // The guide
    gTrain: { m: () => ["boa, primeiro treino feito", "abri a página Treino pra você: tem todos os treinos e a árvore de mecânicas", "cada treino sobe atributos diferentes. quanto mais você repete um, mais difícil e melhor ele fica"] },
    gRanked: { m: () => ["e aí, sobreviveu à fila?", "na página Ranked você vê seu rank em 1v1, 2v2 e 3v3. são três escadas separadas", "vitória contra gente mais forte vale mais. chega em Campeão em qualquer uma que os times chamam"] },
    gCup: {
      m: (p) => [`fim de semana tem campeonato: ${p.eventName}`, "agora é toda semana. uma no 1v1, outra no 2v2 comigo. tá tudo na página Calendário"],
      c: ["Vou ganhar", "Vou pra aprender"],
      r: ["gostei. mas come alguma coisa antes", "é assim mesmo. perder ali não custa nada"],
    },
    gEnergy: { m: () => ["você tá jogando cansado, dá pra ver daqui", "com pouca energia você rende menos e perde mais. tira um dia de descanso que volta quase tudo"] },
    gDuo: {
      m: () => ["sábado tem o 2v2 da Comunidade e já coloquei nosso nome", "eu passo, você finaliza. igual sempre"],
      c: ["Eu passo, você finaliza", "Fechado"],
      r: ["olha ele, todo generoso", "vou avisar os outros sete"],
    },
    gGarage: { m: () => ["cansei de ver você de carro padrão", "a página Garagem abriu. lá você troca o carro e a pintura, e ganha peça nova jogando", "não faz você jogar melhor. mas ajuda a perder com estilo"] },
    gTrial: { m: (p) => [`${p.team} te chamou pra um teste? isso é grande`, "são dois jogos com eles. se você jogar bem, eles guardam sua vaga até você chegar em Campeão"] },
    gNews: { m: () => ["abri as Notícias pra você: resultado da RLCS, quem trocou de time, essas coisas", "um dia seu nome sai ali. manda print"] },
    gSocial: { m: () => ["já tem gente procurando seu nome, sabia?", "abri a página Rede social: seus seguidores, sua reputação e uma postagem por semana", "postar vitória é sempre bom. dizer que vai ganhar ANTES de ganhar já é outra história"] },
    gForm: {
      m: (p) => (Number(p.up) ? ["você tá em boa fase, hein", "quando você joga acima do esperado a fase sobe, e com ela você rende mais em tudo", "se segura com treino bem feito, scrim ganha e noite boa na ranked"] : ["tá numa fase ruim, né? acontece", "a fase cai quando você joga abaixo do esperado, e volta pro meio sozinha com as semanas", "pra acelerar: um treino bem feito, uma noite boa na ranked, um descanso quando tiver cansado"]),
    },
    gTeam: {
      m: (p) => [`${p.team}! você tem um time de verdade`, "página Time: ali tem os três, o entrosamento e no que vocês precisam melhorar", "agora tem campeonato de time todo fim de semana. o 1v1 e o nosso 2v2 vão pra quarta"],
      c: ["Vou te enfrentar um dia", "Você continua sendo minha dupla"],
      r: ["pode vir. aviso que eu não passo a bola pra você", "claro. quarta-feira é sagrada"],
    },
    gHouse: { m: () => ["reparou que seu quarto melhorou? a cada capítulo ele muda sozinho", "o que vai dentro é com você: controle, monitor, cadeira. compra na página Casa, cada item ajuda em uma coisa"] },
    gScrim: { m: () => ["scrim é jogo treino contra outro time. não vale nada e vale muito", "depois dela o time sabe o que está pior: ataque, defesa ou rotação. treina isso junto na semana seguinte que rende mais"] },
    gSide: { m: (p) => [`essa semana tem ${p.eventName} na quarta`, "ocupa um dia da sua semana e não atrapalha o campeonato do time. entra se tiver com energia"] },
    gRlcs: { m: () => ["mais duas páginas: RLCS e Histórico", "na RLCS você acompanha a sua região e quem tá indo pro Major. dá pra entrar com 15 anos e um time", "no Histórico fica tudo o que você já ganhou"] },
    gSwap: { m: () => ["se alguém do time não estiver acompanhando, dá pra trocar um jogador na página Time", "o entrosamento cai no começo. gente que você conheceu na ranked aparece na lista"] },
    gClubs: { m: () => ["agora é sério: a página Clubes mostra quem está de olho em você e o que falta pra cada um te chamar", "clube olha overall, resultado e reputação. e paga salário"] },
    gStudio: { m: () => ["comprou um estúdio?? já tá famoso", "tem dia que a semana vai sugerir gravar. live dá mais dinheiro, vídeo traz mais gente, ensinar dá reputação"] },
    gMoney: { m: () => ["com fama vem patrocínio. os contratos aparecem na página Dinheiro", "e sua casa agora também tem coisa pra conforto: melhora o humor, e com humor bom você treina melhor"] },
    gPeople: { m: () => ["última coisa que eu te ensino, prometo", "na página Pessoas dá pra contratar analista, psicólogo, preparador. cada um cobra por semana", "daqui pra frente você já sabe mais do que eu"] },

    // The friend
    fDuoWon: { m: () => ["CAMPEÕES", "minha mãe achou que a casa tava caindo"], c: ["A melhor dupla do servidor", "Quero a próxima já"], r: ["e a mais humilde também", "calma, deixa eu comemorar essa"] },
    fDuoOut: { m: () => ["desculpa aquele gol. eu pulei achando que você ia"], c: ["Relaxa, foi bom jogar", "Vamos treinar isso agora"], r: ["foi mesmo. semana que vem tem mais", "abri o lobby. traz água"] },
    fTitle: { m: (p) => [`vi a final do ${p.eventName} inteira`, "gritei tanto que o cachorro saiu da sala"], c: ["Obrigado por assistir", "É só o começo"], r: ["sempre. mas avisa o cachorro antes", "eu sei. por isso guardei o print"] },
    fRank: { m: (p) => [`${p.rankName}?!`, "ontem você tava me perguntando como se dava flip"], c: ["Tive um bom professor", "Ainda falta muito"], r: ["vou botar isso no currículo", "falta. mas hoje pode comemorar"] },
    fDown: { m: () => ["tá tudo bem? seus últimos jogos não pareceram você"], c: ["Joga um 1v1 comigo", "Só uma fase"], r: ["abri. sem pena, hein", "passa. todo mundo tem"] },
    fRest: { m: () => ["quando foi a última vez que você dormiu direito?"], c: ["Vou dormir", "Só mais uma"], r: ["isso. a fila não foge", "sempre é só mais uma"] },
    fSchool: { m: () => ["tirei 4 em matemática. contei pro professor que ia ser pro de Rocket League", "ele perguntou se pro precisa saber somar"], c: ["Conta os boosts com ele", "Quer estudar junto?"], r: ["cem dividido por três dá um time inteiro. é isso", "quero. mas depois da ranked"] },
    fCar: { m: () => ["pergunta séria: Octane ou Fennec?"], c: ["Octane", "Fennec"], r: ["resposta certa. passou no teste", "a amizade continua, mas vou lembrar disso"] },
    fCrew: { m: (p) => [`o pessoal do ${p.crew} perguntou do ${p.team}`, "falei que vocês são bons. falei baixo"], c: ["Fala alto da próxima vez", "Marca uma scrim"], r: ["só depois que ganhar da gente", "vou falar com eles. sem gravação"] },
    fMajor: { m: (p) => [`fim de semana de ${p.eventName}! passa aqui pra assistir`, "tem pizza e uma cadeira ruim"], c: ["Tô indo", "Vou assistir estudando"], r: ["a cadeira ruim é sua", "então me explica as rotações, porque eu só vejo gol"] },
    fFar: { m: () => ["um cara na escola me pediu seu autógrafo", "eu dei o meu. ele não gostou"], c: ["Manda o endereço dele", "Ele perdeu"], r: ["sério? vai fazer o ano dele", "foi o que eu disse"] },
    fWorlds: { m: () => ["mundial. MUNDIAL", "lembra que a gente comemorou Diamante?"], c: ["Lembro de tudo", "Vou ganhar por nós dois"], r: ["eu também. agora vai lá", "eu fico com metade da taça então"] },

    // The mates
    mHello: { m: (p) => [`e aí ${p.me}, animado pra jogar junto`, "como você prefere: eu cubro e você ataca, ou o contrário?"], c: ["Eu ataco", "Eu cubro"], r: ["fechado, fico na segunda bola", "então vou pra cima sem olhar pra trás"] },
    mTitle: { m: (p) => [`a gente ganhou o ${p.eventName}. ainda não caiu a ficha`], c: ["Hoje é dia de comemorar", "Segunda tem scrim"], r: ["já pedi comida pra três", "eu sabia que você ia falar isso"] },
    mOut: { m: (p) => [`fiquei pensando no ${p.eventName}. aquele último gol foi culpa minha`], c: ["Foi dos três", "Então vamos corrigir"], r: ["valeu. precisava ouvir", "tá. amanhã, antes da scrim"] },
    mBig: { m: (p) => [`${p.eventName} no fim de semana. tô nervoso, confesso`], c: ["Joga solto", "Segue o que a gente treinou"], r: ["solto eu sei jogar", "então revisa comigo o kickoff"] },
    mIdea: { m: () => ["vi o replay de ontem. a gente sobe junto toda hora"], c: ["Me mostra", "Confio em você, ajusta"], r: ["abri aqui. olha o minuto dois", "beleza, eu fico atrás quando você for"] },
    mSlump: { m: () => ["não tô acertando nada na ranked essa semana"], c: ["Treina comigo hoje", "Tira um dia de folga"], r: ["fechou, abro o lobby", "acho que é isso mesmo"] },
    mLate: { m: () => ["foi mal o atraso ontem, minha internet caiu"], c: ["Acontece", "Avisa antes da próxima vez"], r: ["valeu pela paciência", "justo. não vai repetir"] },
    mSchool: { m: () => ["meu pai perguntou se isso aqui dá futuro", "respondi que depende do seu overall"], c: ["Diz que dá", "Vamos provar pra ele"], r: ["disse. ele quer ver um troféu", "é isso. próximo campeonato então"] },
    mRanked: { m: () => ["bora uma fila hoje à noite?"], c: ["Bora", "Hoje vou descansar"], r: ["levo o microfone bom", "tranquilo, amanhã então"] },
    mHalf: { m: (p) => [`já faz meses de ${p.team}. no começo eu achei que ia durar duas semanas`], c: ["Eu nunca duvidei", "Falta ganhar algo grande"], r: ["mentira. mas obrigado", "falta. e vai ser com esse time"] },

    // The rival
    rHello: { m: (p) => (Number(p.won) ? ["você ganhou hoje. anota aí, porque não acontece de novo"] : ["bom jogo. você é melhor do que falaram", "não o bastante, mas melhor"]), c: ["Até a próxima", "Você fala bastante"], r: ["vou esperar", "e jogo mais ainda"] },
    rWon: { m: (p) => [`${p.w} a ${p.l} pra você. eu conto também`], c: ["Bom jogo", "Vai continuar contando"], r: ["foi. não se acostuma", "vou. até virar"] },
    rLost: { m: (p) => [`${p.l} a ${p.w} pra mim. quer que eu te mande o replay?`], c: ["Manda. vou estudar", "Aproveita enquanto dura"], r: ["mandei. começa pelo terceiro gol", "tô aproveitando"] },
    rTitle: { m: (p) => [`vi que você ganhou o ${p.eventName}`, "eu não tava lá, só pra constar"], c: ["Na próxima aparece", "Percebi, foi mais fácil"], r: ["vou aparecer", "engraçado. guarda essa"] },
    rBig: { m: (p) => [`${p.eventName} no fim de semana. torce pra cair do outro lado da chave`], c: ["Prefiro cair com você", "Boa sorte"], r: ["eu também, pra ser sincero", "pra você também. vai precisar"] },
    rPost: { m: () => ["vi sua postagem. fofo"], c: ["Era para você mesmo", "A gente se vê no campo"], r: ["eu sei. tirei print", "leva a postagem junto"] },
    rRank: { m: () => ["caí contra você na ranked ontem e você nem percebeu"], c: ["Percebi sim", "Era você?"], r: ["então por que não falou nada", "era. e eu ganhei"] },
    rTeam: { m: (p) => [`${p.team}, hein. agora ficou sério`], c: ["Sempre foi", "Medo?"], r: ["é. sempre foi", "vontade"] },
    rOld: { m: (p) => [`${Number(p.w) + Number(p.l)} séries entre a gente. ninguém me fez treinar tanto`], c: ["Digo o mesmo", "Ainda tem mais"], r: ["não conta pra ninguém que eu falei isso", "espero que sim"] },
  },
};
