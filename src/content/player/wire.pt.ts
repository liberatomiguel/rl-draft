/** Player Career strings (PT-BR): the RLCS newsroom. Keyed exactly like `wire.en.ts`. */

import type { WIRE_EN, WireWords as W } from "./wire.en";
import { SAGA_PT } from "../saga/pt";
import { sagaWire } from "../saga/wire";

const run = (p: W) => (p.kind === "qualifier" ? (Number(p.place) <= 8 ? 5 : 4) : p.place === "1" ? 1 : p.place === "2" ? 2 : Number(p.place) <= 8 ? 3 : 4);
/** Events that take the feminine: a Copa, a Qualificatória; and the plural: as Finais. */
const FEM = new Set(["local", "community", "contender", "rising", "qualifier"]);

export const WIRE_PT: typeof WIRE_EN = {
  title: "Redação da RLCS",
  lead: "A manchete da semana",
  empty: "Ainda não há notícias.",
  you: "Você",
  breaking: "Urgente",
  weeksAgo: (n) => (n <= 0 ? "Esta semana" : n === 1 ? "Semana passada" : `Há ${n} semanas`),

  region: {
    NA: { n: "América do Norte", the: "a América do Norte", in: "na América do Norte", of: "da América do Norte" },
    EU: { n: "Europa", the: "a Europa", in: "na Europa", of: "da Europa" },
    SAM: { n: "América do Sul", the: "a América do Sul", in: "na América do Sul", of: "da América do Sul" },
    MENA: { n: "MENA", the: "a MENA", in: "na MENA", of: "da MENA" },
    OCE: { n: "Oceania", the: "a Oceania", in: "na Oceania", of: "da Oceania" },
    APAC: { n: "Ásia-Pacífico", the: "a Ásia-Pacífico", in: "na Ásia-Pacífico", of: "da Ásia-Pacífico" },
    SSA: { n: "África Subsaariana", the: "a África Subsaariana", in: "na África Subsaariana", of: "da África Subsaariana" },
  },
  event: (kind, split, name) => {
    const n = split && (kind === "regional" || kind === "major" || kind === "qualifier" || kind === "rising") ? `${name} do Split ${split}` : name;
    const a = kind === "finals" ? "as" : FEM.has(kind) ? "a" : "o";
    return { n, the: `${a} ${n}`, at: `n${a} ${n}`, of: `d${a} ${n}` };
  },

  k: {
    result: {
      t: (p) =>
        Number(p.nth) >= 2
          ? [`${p.team} vence outro Major`, `De novo ${p.team}: ${p.nth} Majors na mesma temporada`, `Ninguém para ${p.team}: ${p.evName} também é do time`]
          : p.home === "1"
            ? [`O título fica com um time ${p.awayOf}: ${p.team} vence ${p.ev}`, `${p.team} vence ${p.ev} e põe ${p.awayThe} no topo`]
            : [`${p.team} vence ${p.ev}`, `O título ${p.evOf} é de ${p.team}`, p.vs ? `${p.team} bate ${p.vs} e leva ${p.ev}` : `${p.team} leva ${p.ev}`, `${p.team} levanta o troféu ${p.evOf}`],
      b: (p) => (p.vs ? `${p.a} a ${p.b} sobre ${p.vs} na final.` : p.regOf ? `Está definido o campeão ${p.regOf}.` : "O evento tem seu campeão."),
    },
    upset: {
      t: (p) => [`${p.team} derruba ${p.vs}`, `${p.vs} cai diante de ${p.team}`, `A zebra ${p.evOf}: ${p.team} vence ${p.vs}`, `Quase ninguém apostava em ${p.team} contra ${p.vs}`],
      b: (p) => `${p.a} a ${p.b} na série, a maior surpresa ${p.evOf}.`,
    },
    mvp: {
      t: (p) => [`${p.name} é MVP ${p.evOf}`, `Ninguém jogou mais que ${p.name} ${p.evAt}`, `MVP ${p.evOf}: ${p.name}`],
      b: (p) => `Nota média de ${p.rating} jogando por ${p.team}.`,
    },
    through: {
      t: (p) => [`${p.team} lidera os classificados da Qualificatória Aberta`, `${p.team} e ${p.vs} estão no Regional`, `A Qualificatória Aberta já tem seus oito times`],
      b: (p) => `${p.n} times ${p.regOf} garantem vaga no próximo Regional.`,
    },
    eve: {
      t: (p) => [`É neste fim de semana: ${p.evName}`, `${p.team} chega como favorito ${p.evAt}`, `${p.n} times, um fim de semana: ${p.evName}`, `${p.team} e ${p.vs} são os times a bater ${p.evAt}`],
      b: (p) => (p.kind === "qualifier" ? "Três séries vencidas levam um time ao Regional." : `${p.team} é o cabeça de chave número um, e ${p.vs}, o número dois.`),
    },
    soon: {
      t: (p) => [p.weeks === "1" ? `Falta uma semana: ${p.evName}` : `Faltam ${p.weeks} semanas: ${p.evName}`, `Quem vai representar ${p.regThe} ${p.evAt}`, `Últimas vagas ${p.regIn}: ${p.evName}`],
      b: (p) => (p.n === "1" ? `Hoje, a única vaga é de ${p.team}.` : p.vs ? `Hoje, ${p.team} e ${p.vs} ficam com ${p.n === "2" ? "as duas vagas" : `duas das ${p.n} vagas`}.` : `Hoje, ${p.team} fica com uma das ${p.n} vagas.`),
    },
    cupEve: {
      t: (p) => [`É neste fim de semana: ${p.evName}`, `Times amadores se preparam: vem aí ${p.ev}`, `O fim de semana tem ${p.evName}`],
      b: (p) => (p.kind === "invite" ? "Os grandes clubes da região jogam só pelo prêmio." : p.kind === "finals" ? "Os melhores times sem clube, no mesmo palco." : p.kind === "rising" ? "Os oito melhores times amadores do split." : "Dezesseis times, com inscrição aberta a todos."),
    },
    window: {
      t: () => ["A janela de transferências está aberta", "Os clubes começam a ligar", "Semana de possíveis mudanças nos elencos"],
      b: () => "Clubes e elencos sem org procuram jogadores.",
    },
    opening: {
      t: (p) => [`Começa a temporada: ${p.season}`, `${p.season} dá a largada`, `${p.season} começa com todo mundo zerado`],
      b: (p) => (p.back === "1" ? "O Mundial volta depois de um ano cancelado pela pandemia." : p.team ? `${p.team} defende o título mundial.` : "Sete regiões, três splits e um Mundial."),
    },
    race: {
      t: (p) =>
        p.level === "1"
          ? [`${p.team} lidera o split ${p.regIn}`, `${p.team} na frente, ${p.vs} logo atrás: a corrida ${p.regIn}`, `${p.vs} persegue ${p.team} ${p.regIn}`]
          : p.level === "2"
            ? [`${p.team} e ${p.vs} estão empatados ${p.regIn}`, `${p.team} e ${p.vs} dividem a liderança ${p.regIn}`, `Nada separa ${p.team} e ${p.vs} ${p.regIn}`]
            : [`${p.level} times dividem a liderança ${p.regIn}`, `Sem líder isolado ${p.regIn}: ${p.level} times empatados`, `Split em aberto ${p.regIn}`],
      b: (p) => (p.level === "1" ? `${p.team} tem ${p.pts} pontos da RLCS, e ${p.vs}, ${p.vpts}.` : p.level === "2" ? `Cada um tem ${p.pts} pontos da RLCS neste split.` : `São ${p.level} times com ${p.pts} pontos da RLCS cada neste split.`),
    },
    world: {
      t: (p) =>
        p.level === "1"
          ? [`${p.team} é quem mais pontuou no mundo`, `A corrida ao Mundial tem líder: ${p.team}`, `${p.team} dita o ritmo, e ${p.vs} vem atrás`]
          : p.level === "2"
            ? [`${p.team} e ${p.vs} dividem a liderança mundial`, `${p.team} e ${p.vs} estão empatados no topo do mundo`, `A corrida ao Mundial tem dois líderes: ${p.team} e ${p.vs}`]
            : [`${p.level} times dividem a liderança mundial`, `A corrida ao Mundial não tem líder isolado: ${p.level} times empatados`, `A corrida ao Mundial está em aberto`],
      b: (p) => (p.level === "1" ? `São ${p.pts} pontos na temporada, contra ${p.vpts} de ${p.vs}.` : p.level === "2" ? `Cada um tem ${p.pts} pontos na temporada.` : `São ${p.level} times com ${p.pts} pontos cada na temporada.`),
    },
    rising: {
      t: (p) => [`Com ${p.age} anos, ${p.name} chama a atenção ${p.regIn}`, `${p.team} tem uma joia: ${p.name}`, `${p.name}, só ${p.age} anos e já titular em ${p.team}`],
      b: (p) => `Poucos jogadores dessa idade estão nesse nível ${p.regIn}.`,
    },
    ladder: {
      t: (p) => [`${p.name} é número um do mundo no ${p.q}`, `${p.name} está no topo do ranking de ${p.q}`, `O ${p.q} tem dono: ${p.name}`],
      b: (p) => `São ${p.mmr} de MMR${p.team ? ` para o nome de ${p.team}` : ""}.`,
    },
    move: {
      t: (p) =>
        !p.from
          ? [`${p.team} contrata ${p.name}`, p.first === "1" ? `${p.team} vence a corrida por ${p.name}` : `${p.name} volta à RLCS por ${p.team}`]
          : p.big === "1"
            ? [`${p.team} compra ${p.name}`, `Bomba no mercado: ${p.name} deixa ${p.from} por ${p.team}`, `${p.team} tira ${p.name} de ${p.from}`]
            : [`${p.name} assina com ${p.team}`, `${p.team} contrata ${p.name}`, `${p.name} troca ${p.from} por ${p.team}`],
      b: (p) =>
        !p.from
          ? p.first === "1"
            ? `O nome que os clubes queriam estreia na RLCS ao lado de ${p.x} e ${p.y}.`
            : `${p.name} fecha o trio com ${p.x} e ${p.y}.`
          : p.big === "1"
            ? `Uma das maiores contratações da janela: ${p.name} joga esta temporada com ${p.x} e ${p.y}.`
            : `${p.name} jogou por ${p.from} na temporada passada.`,
    },
    lineup: {
      t: (p) =>
        p.from
          ? p.whole === "1"
            ? [`${p.team} contrata o elenco inteiro de ${p.from}`, `${p.team} leva os três jogadores de ${p.from}`]
            : [`${p.team} contrata a base de ${p.from}`, `A base de ${p.from} agora é de ${p.team}`]
          : p.enters === "1"
            ? [`${p.team} entra na RLCS com ${p.x}`, p.big === "1" ? `${p.team} chega à RLCS com um supertime` : `${p.team} monta um time e entra na RLCS`]
            : p.enters === "2"
              ? [`${p.team} está de volta à RLCS`, `${p.team} volta à RLCS com ${p.x}`]
              : p.big === "1"
                ? [`${p.team} contrata um elenco bombástico`, `Supertime: ${p.team} reúne ${p.x}, ${p.y} e ${p.z}`]
                : [`${p.team} apresenta elenco novo`, `${p.team} recomeça com ${p.x}`, `Caras novas em ${p.team}`],
      b: (p) => (p.big === "1" ? `${p.x}, ${p.y} e ${p.z}: no papel, ${p.place === "1" ? "o elenco mais forte do mundo" : `o ${p.place}º elenco mais forte do mundo`}.` : `${p.x}, ${p.y} e ${p.z} formam o time nesta temporada.`),
    },
    relocate: {
      t: (p) => [`${p.team} troca ${p.awayThe} pel${p.regThe}`, `${p.team} leva o projeto para ${p.regThe}`, `${p.team} vai jogar ${p.regIn}`],
      b: (p) => (Number(p.kept) >= 2 ? `O clube se inscreve ${p.regIn} nesta temporada e mantém a base do elenco.` : `O clube se inscreve ${p.regIn} nesta temporada com um elenco novo.`),
    },
    exit: {
      t: (p) => [`${p.team} está fora da RLCS`, `${p.team} não joga a RLCS nesta temporada`, `A RLCS perde um gigante ${p.regIn}: ${p.team}`],
      b: (p) => `O clube não inscreveu um elenco ${p.regIn} para esta temporada.`,
    },
    prodigy: {
      t: (p) => [`Quem é ${p.name}?`, `Todo mundo ${p.regIn} fala de ${p.name}`, `Os clubes já anotaram o nome: ${p.name}`],
      b: (p) => ["Ainda não joga a RLCS e já ganha de profissionais na ranked.", "Sem clube na RLCS, por enquanto: os olheiros estão de olho.", "Os melhores da região já querem o nome no mesmo time."][Number(p.turn ?? 0)],
    },
    rumour: {
      t: (p) => [`Rumor: ${p.team} quer ${p.name}`, `${p.team} de olho em ${p.name}`, `${p.name} pode trocar ${p.from} por ${p.team}`],
      b: (p) => `A temporada está no fim, e ${p.name} ainda joga por ${p.from}.`,
    },
    worldsOff: {
      t: (p) => [`Mundial da ${p.season} é cancelado por causa da pandemia`, `Pandemia cancela o Mundial da ${p.season}`],
      b: () => "O Split 3 e o Major dele estão mantidos, e a temporada termina ali. Ninguém será campeão mundial neste ano.",
    },
    rivalMove: {
      t: (p) => [`${p.name} chega a ${p.team}`, `${p.team} aposta em ${p.name}`, `${p.name} tem casa nova: ${p.team}`],
      b: (p) => `Seu rival joga esta temporada por ${p.team}.`,
    },
    rivalWin: {
      t: (p) => [`${p.name} vence ${p.ev}`, `${p.name} e ${p.team} levam ${p.ev}`, `Título para ${p.name} ${p.evAt}`],
      b: (p) => `Seu rival levanta o troféu com ${p.team}.`,
    },
    duel: {
      t: (p) => (p.won === "1" ? [`${p.me} vence ${p.name}`, `${p.me} leva a melhor no duelo com ${p.name}`, `Ponto para ${p.me}: ${p.name} fica pelo caminho`] : [`${p.name} vence ${p.me}`, `${p.name} leva a melhor no duelo com ${p.me}`, `Ponto para ${p.name}: ${p.me} fica pelo caminho`]),
      b: (p) => {
        const series = p.won === "1" ? `${p.a} a ${p.b} na série.` : `${p.b} a ${p.a} na série.`;
        const [w, l] = [Number(p.w), Number(p.l)];
        return `${series} ${w === l ? `No confronto geral, tudo igual: ${w} a ${l}.` : `No confronto geral, ${w > l ? p.me : p.name} leva vantagem: ${Math.max(w, l)} a ${Math.min(w, l)}.`}`;
      },
    },
    award: {
      t: (p) => [`${p.name} leva o prêmio: ${p.awardName}`, `${p.awardName}: ${p.name}`, `A votação da temporada escolhe ${p.name}`],
      b: (p) => `${p.awardName}, jogando por ${p.team}.`,
    },
    shortlist: {
      t: (p) => [`Saem os dez indicados ao Boost de Ouro`, `Dez nomes na disputa pelo Boost de Ouro`],
      b: (p) => `A votação fecha depois do Mundial. ${p.x}, ${p.y} e ${p.z} largam na frente dos outros indicados.`,
    },
    mateMove: {
      t: (p) => [`${p.team} troca ${p.out} por ${p.in}`, `${p.in} chega a ${p.team}`, `${p.out} deixa ${p.team}`],
      b: (p) => `${p.me} tem gente nova ao lado: ${p.in} fica com a vaga de ${p.out}.`,
    },
    poached: {
      t: (p) => [`${p.name} sai para um clube`, `Um clube contrata ${p.name}`, `Sai ${p.name}, entra ${p.by}`],
      b: (p) => `${p.by} fica com a vaga ao lado de ${p.me}.`,
    },

    meResult: {
      t: (p) =>
        run(p) === 1
          ? p.star === "1"
            ? [`${p.me} de novo: ${p.team} vence ${p.ev}`, `${p.me} manda ${p.evAt}`, `Mais um troféu para ${p.me}: ${p.evName}`]
            : [`${p.team} vence ${p.ev}`, `${p.me} e ${p.team} conquistam ${p.ev}`, `Troféu para ${p.me}: ${p.team} leva ${p.ev}`]
          : run(p) === 2
            ? [`${p.team} para na final ${p.evOf}`, `${p.me} joga a final ${p.evOf}`, `Vice: faltou um passo para ${p.team} ${p.evAt}`]
            : run(p) === 3
              ? [`${p.team} chega ao top ${p.place === "4" ? 4 : 8} ${p.evOf}`, `${p.me} vai longe ${p.evAt}`, `Boa campanha de ${p.team} ${p.evAt}`]
              : run(p) === 5
                ? [`${p.team} está no Regional`, `${p.me} e ${p.team} garantem vaga no Regional`, `O Regional espera por ${p.team}`]
              : p.star === "1"
                ? [`Queda precoce de ${p.me} ${p.evAt}`, `${p.team} decepciona ${p.evAt}`, `${p.me} está fora ${p.evOf}`]
                : [`${p.team} está fora ${p.evOf}`, `Acaba cedo para ${p.team}: ${p.evName}`, `${p.me} e ${p.team} aprendem do jeito difícil ${p.evAt}`],
      b: (p) => (run(p) === 5 ? "Três séries vencidas na Qualificatória Aberta." : p.kind === "qualifier" ? `O time de ${p.me} fica fora do Regional.` : `Resultado de ${p.me} com ${p.team}: ${p.placeName}.`),
    },
    meUpset: {
      t: (p) => [`${p.me} e ${p.team} derrubam ${p.vs}`, `${p.vs} cai diante de ${p.me} e ${p.team}`, `A zebra ${p.evOf} tem nome: ${p.me}`],
      b: (p) => `${p.a} a ${p.b} na série contra um time bem mais forte.`,
    },
    meMvp: {
      t: (p) => [`${p.me} é MVP ${p.evOf}`, `Ninguém jogou mais que ${p.me} ${p.evAt}`, `MVP: ${p.me}`],
      b: (p) => `Nota média de ${p.rating} jogando por ${p.team}.`,
    },
    meSigned: {
      t: (p) =>
        p.renewal === "1"
          ? [`${p.me} fica em ${p.team}`, `${p.team} renova com ${p.me}`, `Sem despedida: ${p.me} assina de novo com ${p.team}`]
          : p.deal === "trio"
            ? [`Três amigos, um nome: ${p.team}`, `Nasce ${p.team}`, `${p.me} monta um time: ${p.team}`]
            : p.deal === "indie"
              ? [`${p.me} entra no elenco de ${p.team}`, `${p.team} aposta em ${p.me}`, `Sem clube, com planos: ${p.me} vai para ${p.team}`]
              : p.star === "1"
                ? [`${p.me} assina com ${p.team}`, `A contratação da janela: ${p.me} em ${p.team}`, `${p.team} tem sua estrela: ${p.me}`]
                : [`${p.me} assina com ${p.team}`, `${p.team} contrata ${p.me}`, `${p.me} tem clube: ${p.team}`],
      b: (p) => (p.deal === "trio" ? "Um time novo na cena amadora." : p.deal === "indie" ? "Jogadores conhecidos, sem clube, atrás de um." : p.role === "sub" ? `${p.me} começa na reserva.` : `${p.me} chega para ser titular.`),
    },
    meLeft: {
      t: (p) => [`${p.me} deixa ${p.team}`, `${p.team} e ${p.me} seguem caminhos diferentes`, `${p.me} está sem time`],
      b: (p) => `Termina a passagem por ${p.team}.`,
    },
    meSeat: {
      t: (p) => (p.up === "1" ? [`${p.me} vira titular em ${p.team}`, `${p.team} promove ${p.me}`, `Do banco para o campo: ${p.me}`] : [`${p.me} perde a vaga de titular em ${p.team}`, `${p.team} põe ${p.me} no banco`, `${p.me} vai para o banco`]),
      b: (p) => (p.up === "1" ? `${p.me} agora começa jogando em ${p.team}.` : `${p.team} muda o trio titular.`),
    },
    meLadder: {
      t: (p) => [`${p.me} é número ${p.place} do mundo no ${p.q}`, `${p.me} está no ranking de ${p.q}`, `Top 100 no ${p.q}: ${p.me} em ${p.place}º`],
      b: (p) => `${p.place}º lugar no ranking mundial da ranked.`,
    },
    meEligible: {
      t: (p) => [`${p.me} faz 15 anos e já pode jogar a RLCS`, `A RLCS abre as portas para ${p.me}`, `Chegou a idade: ${p.me} pode jogar a RLCS`],
      b: () => "A partir desta temporada, a Qualificatória Aberta está ao alcance.",
    },
    meAward: {
      t: (p) => (p.won === "1" ? [`${p.me} leva o prêmio: ${p.awardName}`, `${p.awardName}: ${p.me}`, `A votação da temporada escolhe ${p.me}`] : [`${p.me} concorreu ao prêmio: ${p.awardName}`, `${p.me}, entre os melhores da temporada`, `Uma indicação para ${p.me}`]),
      b: (p) => (p.won === "1" ? `${p.me} leva para casa: ${p.awardName}.` : `${p.awardName}: na lista, sem o prêmio.`),
    },
    meShortlist: {
      t: (p) => [`${p.me} concorre ao Boost de Ouro`, `${p.me} está entre os dez indicados ao Boost de Ouro`],
      b: (p) => `${p.x}, ${p.y} e ${p.z} também concorrem. A votação fecha depois do Mundial.`,
    },
    meSaga: sagaWire(SAGA_PT),
    meRecord: {
      t: (p) => [`Recorde pessoal de ${p.me}`, `${p.me} supera uma marca antiga`, `${p.me} tem uma nova melhor marca`],
      b: (p) => `${p.recordName}: ${p.vText}.`,
    },
    meTryout: {
      t: (p) => (p.won === "1" ? [`${p.me} passa no teste em ${p.team}`, `${p.team} gosta do que vê em ${p.me}`, `Bom dia de teste para ${p.me} em ${p.team}`] : [`${p.team} não segue com ${p.me}`, `Sem acordo depois do teste: ${p.me} e ${p.team}`, `${p.me} fez teste em ${p.team}`]),
      b: (p) => (p.won === "1" ? "Uma proposta pode vir em seguida." : "O clube continua procurando."),
    },
    meName: {
      t: (p) => (p.place === "1" ? [`Ninguém ${p.regIn} joga mais que ${p.me}`, `O topo ${p.regOf} é de ${p.me}`, `${p.me}, número um ${p.regIn}`] : [`${p.me} está entre os melhores ${p.regOf}`, `${p.me} no top 10 ${p.regOf}`, `Poucos ${p.regIn} estão acima de ${p.me}`]),
      b: (p) => (p.place === "1" ? "Primeiro lugar da região em nível de jogo." : `${p.place}º lugar da região em nível de jogo.`),
    },
    meBoard: {
      t: (p) => [`${p.me} é número ${p.place} entre os amadores`, `Um nome para anotar: ${p.me}`, `${p.me} sobe no ranking amador`],
      b: (p) => `${p.place}º lugar no ranking da cena amadora.`,
    },
  },
};
