# Revisão de gameplay: "Escolha sua org" (takeover 2027)

15/12/2026, main v2.2.9. Só medição e diagnóstico: nenhum valor do jogo foi mudado.

## Veredito

1. **No topo, a economia dispara.** A verba do board cresce 15 % por temporada e ainda sobe com a confiança, sem acompanhar a folha. Uma elite termina a 4ª temporada com 6 a 17 M em caixa e nada em que gastar.
2. **Embaixo, a economia fica parada.** Fora da venda de jogadores, o time mais fraco da região recebe de 0,85 a 1,0× o que paga de salário. Não sobra nada para investir: em 4 temporadas o rating sobe uns 2 pontos, e o top 4 da região sobe 2 a 4.
3. **Quase não existe zebra.** Uma série é decidida pela diferença de rating. Em ~45 mil séries:

   | Diferença de rating (usuário − adversário) | ≥ +6 | +2 a +6 | ±2 | −2 a −6 | ≤ −6 |
   |---|---|---|---|---|---|
   | Normal | 100 % | 98 % | 77 % | 37 % | 5 % |
   | Difícil | 100 % | 95 % | 60 % | 12 % | 0 % |

   Por isso a elite ganha 94 % das séries oficiais e o fraco fica preso.
4. **O board fala chances que não valem no club era.** A tabela de calibração foi ajustada em temporadas clássicas (rc.6). Metas anunciadas a 75 %+ foram cumpridas 0 vezes em 4; metas a menos de 45 %, 65 % das vezes. Duas metas são quebradas: veja os bugs B1 e B2.
5. **O board não demite.** Foram 432 temporadas e nenhuma demissão, mesmo com confiança 11. A ameaça é só de enfeite.
6. **O calendário está bom.** Todo mundo joga de 14 a 21 semanas oficiais de 32, com no máximo 3 a 5 semanas sem jogo oficial, e as Community Cups preenchem o resto. Quem fica sem vaga na liga joga a League Open, as 10 etapas da Regional Series e a Regional Cup.

## Como medi

`src/store/orgReview.probe.test.ts` é um probe opt-in, novo e não versionado. Ele joga takeovers a partir de 2027 com todas as flags de release ligadas e grava, por temporada: entradas e saídas por tipo no razão, folha, caixa mínimo, a vaga no club era, cada evento do usuário (séries, semana), rating, posição, Standing, confiança e mandato.

- **Bots.** `tuned` é o gestor engajado: segue o mandato, faz upgrades, contrata técnico e treina. `autopilot` é o passivo: renova todo mundo e não mexe no elenco.
- **Orgs**, a primeira de cada porte em cada região: elite (Shopify, Gentle Mates, FURIA), contender (Gen.G, AGG, MIBR), mid (NRG, Karmine, True Neutral), mid que não é partner (Next2Nu, Ikkaku, True Neutral), underdog (arancini, Radosin, parmiticos) e a última da região (Gentlemen, Seleção, BoDySplash).
- **Amostra.** NA, EU e SAM; Normal e Difícil; 120 carreiras e 432 temporadas: tuned 2 seeds × 4 temporadas, autopilot 5 temporadas, mais uma rodada de 2 temporadas que registrou as chances anunciadas.
- **Limites.** O bot não usa a base (prospects), não joga as decisões do matchday e vende rápido quando o caixa aperta. Um humano pode fazer melhor ou pior. Uma seed por célula é ruído alto por linha: leia as médias, não as carreiras isoladas.

## Respostas diretas

### 1. A economia está calibrada?

Não, e o desvio vai para lados opostos no topo e na base. Médias do bot tuned:

| Porte | Verba S1 → S4 | Folha S1 → S4 | (board + prêmio + patrocínio) / folha | Caixa S1 → S4 |
|---|---|---|---|---|
| Elite | 3,7 M → 7,1 M | 4,9 M → 6,8 M | 1,08 → 1,35 (1,69 na S3) | 3,3 M → 7,6 M |
| Contender | 1,3 M → 2,9 M | 1,9 M → 2,6 M | 1,12 → 1,54 | 0,9 M → 2,7 M |
| Mid | 0,8 M → 1,8 M | 1,3 M → 2,6 M | 0,94 → 1,06 | 0,7 M → 1,4 M |
| Underdog | 0,3 M → 0,6 M | 0,5 M → 0,9 M | 1,05 → 1,15 | 0,4 M → 0,35 M |
| Última da região | 0,10 M → 0,17 M | 0,27 M → 0,37 M | 0,85 → 0,97 | 0,12 M → 0,19 M |

- **Por que dispara no topo.** A verba da org estabelecida é `grantBase` (fixada no takeover) × índice monetário (1,15 por temporada) × `budgetMult` (até 1,3), em `store/boardFlow.ts` → `grantBaseNow`. Não olha para a folha real. Some a isso a promoção de Standing (×1,2 por degrau) e os bônus do mandato (até 5,5 semanas de folha). A elite passiva chega a 13 M na S5; a Gentle Mates, a 17 M na S4.
- **Por que trava na base.** A verba cobre só 40 a 50 % da folha (`grantWeeks` 18 contra 22 da elite, e a confiança baixa ainda corta `budgetMult`). O prêmio de quem não tem vaga é de 20 a 80 k por temporada. O resto vem de vender o elenco inicial.
- **O meio pode quebrar.** O Karmine passivo no Difícil foi à **falência** na S5. As renovações dos jogadores que evoluíram levaram a folha de 2,1 M para 3,9 M, enquanto o board cortava a verba porque a confiança tinha caído para 11. Parte dessa queda veio do bug B1.

### 2. Um time fraco consegue progredir?

Pouco, e devagar demais para sentir. No tuned, as médias das 4 temporadas:

| Porte | Rating S1 → S4 | Posição na região | Com vaga (liga, Challenger ou partner) |
|---|---|---|---|
| Underdog | 86,3 → 88,3 | #8 → #14 | 100 % → 50 % |
| Última, Normal | 82,7 → 84,8 | #12 em média | 79 % |
| Última, Difícil | média 83,3 | #21 em média | 29 % |

- **A IA sobe mais rápido.** O top 4 do NA vai de [96,5 94,3 94,2 92,6] para [98 97,6 96,7 95,4]; o do EU chega a 101,7. Com séries quase determinísticas, um time 86 contra a liga de 90 a 98 perde.
- **O progresso não fica guardado.** A vaga na Club League é disputada de novo na League Open todo ano (`clubEra.ts` → `leagueSeatsFor`). O mesmo time vai liga → open → open, ou Challenger → liga → open.
- **Tetos estruturais.** O `signCap` limita contratações a 86 (underdog) e 90 (mid) até o Standing subir, e ele sobe um degrau por temporada.
- **O caminho que funciona é a base, e ninguém conta isso ao jogador.** No Gentlemen passivo, o kahzii de 16 anos foi de 75 para 87,7 em 5 temporadas.

### 3. Um time de elite consegue manter os salários? E melhorar?

- **Manter: com folga.** A verba sozinha passa da folha a partir da S2. Nem a elite passiva chega perto de apertar.
- **Melhorar: não há para onde.** As estrelas da elite batem o potencial já na 1ª temporada (Firstkiller 94 → 98,8; Vatira 94 → 98,9). Depois disso o teto de 99 trava. O rating mostrado na tela de escolha (96,5) subestima o elenco real (98).
- **O dinheiro não compra nada que importe.** Todo o catálogo de estrutura (o performance centre custa uns 140 k no dinheiro de 2027) cabe numa fração de uma temporada de sobra.
- **A meta de elenco gira demais.** O mandato pede `signStarter` também a quem já tem 96 de rating: foi a meta de elenco em 21 de 60 temporadas de elite. Por isso o bot troca 3 a 7 jogadores por temporada e o rating oscila (AGG no Difícil: 92 → 83 → 88).

### 4. Tem campeonato para jogar?

Tem, para todo mundo:

| Situação | Semanas oficiais (de 32) | Maior intervalo sem jogo oficial |
|---|---|---|
| Partner | 18–22 | 3–4 semanas |
| Liga ou Challenger | 19–23 | 3 semanas |
| Sem vaga | 11–14 | 5 semanas |

- **Partner** joga London, Club League (11 rodadas no EU/NA, 7 nas outras), Regional Cup, 5 etapas da Series como convidado e a Finale.
- **Liga ou Challenger:** Kick-Off Open (NA/EU/SAM/MENA), League Open, a liga ou a Challenger com playoffs, Cup e Series.
- **Sem vaga:** 10 etapas da Series, Cup e as Opens, mais de 9 a 16 Community Cups.
- **Quem não se classifica joga um Open, sim.** A League Open (W13–14) dá as vagas da Club League e da Challenger. A Kick-Off Open (W4–6) dá London e a vaga de partner na temporada seguinte (no lugar dos 4 partners com menos Club Points). Esse rebaixamento de partner funciona e dá drama: o NRG passivo perdeu a vaga na S4.
- **O que fica fraco** é que o time sem vaga é justamente o que tem menos jogos oficiais e menos dinheiro, quando mais precisa jogar e crescer.

### 5. A progressão funciona? Fica chato? Fácil ou difícil demais?

| Porte | Vitória em séries oficiais | Posição | Finale | Título da Finale |
|---|---|---|---|---|
| Elite, Normal | 94 % | #1,3 | 96 % | 17 % |
| Elite, Difícil | 91 % | #1,5 | 88 % | 21 % |
| Contender, Normal | 82 % | #2,3 | 92 % | — |
| Mid, Normal | 74 % | #3,7 | 67 % | — |
| Última, Normal | 51 % | #11,8 | 0 % | — |
| Última, Difícil | 37 % | #20,6 | 0 % | — |

- **Fácil demais no topo.** A Shopify fez 79-1 em séries numa temporada. Para a elite, a única incerteza real é a Finale, contra os campeões das outras regiões.
- **O Difícil quase não muda o topo e esmaga a base.** O Difícil só aproxima o `opponentRatingShift` de −0,6 para −0,2 e encolhe a rolagem do usuário (`CAREER_DIFFICULTY.match`). Para quem tem 4 a 5 pontos de vantagem, isso não pesa. A última da região, que vive no fio, perde a vaga: de 79 % para 29 %.
- **Chato nas pontas.** Na elite: dinheiro infinito, 9 vitórias em 10 e mandato cumprido 83 % das vezes. Na base: renda parada, vaga que não se mantém e rating que anda menos que a região. O meio é o mais interessante (vitórias de 65 a 75 %, Finale às vezes) e é onde ficam os bugs do board.
- **O Standing anda rápido, até para quem não merece.** O arancini passivo chegou a contender terminando em #10–13, porque as metas de underdog são fáceis demais (veja B4).

## Problemas, por prioridade

### Bugs e calibração (pequenos, alto impacto)

- **B1. A meta da Challenger não pode ser cumprida por quem sobe para a liga.** `seasonGoals.ts` → `clubGoalProgressOf`, caso `clubChal`: com `club.inLeague`, a meta conta como perdida. Das 23 metas da Challenger nas baterias, 22 foram para times que terminaram na liga (ou como partner), e todas essas contaram como perdidas. O time que vai além do pedido toma −18 de confiança. Foi o que derrubou o Next2Nu para 32 e ajudou a quebrar o Karmine.
- **B2. "Ganhar a Regional Cup" é anunciado a ~70 % e nunca acontece.** Foi cumprido 0 vez em 22 por orgs mid partner e 1 em 12 por mid não-partner. O modelo (`clubGoalChance`, caso `clubCup`) trata cada eliminatória como "top 8 de regional", com a mesma chance da 1ª à final, ignorando que as rodadas finais são contra as partners de 96 a 98.
- **B3. A mesma meta impossível volta toda temporada.** O NRG passivo recebeu "ganhar a Cup" 4 vezes seguidas. É o mesmo sintoma da R421, agora no club era.
- **B4. Calibração da era clássica.** `CAREER_BOARD.calibration` foi ajustada na bateria clássica da rc.6. No club era:

  | Recorte | Anunciado | Medido | N |
  |---|---|---|---|
  | Elite | 48 % | 83 % | 12 |
  | Underdog | 31 % | 100 % | 12 |
  | Cup, rodada de 16 | 18 % | 76 % | 21 |
  | Faixa de 75 %+ | 82 % | 0 % | 4 |

  As palavras do board (esperado, alcançável, difícil, improvável) não querem dizer nada no club era.

### Economia

- **E1. A verba da org estabelecida não segue a folha** (`grantBaseNow` × `budgetMult` × promoções), o que dá o caixa explosivo da elite e do contender.
- **E2. Não há onde gastar dinheiro com efeito esportivo.** No topo, o limite real é o mercado (os 97+ estão nas partners da IA), não o dinheiro.
- **E3. O board é pró-cíclico.** Confiança baixa corta `budgetMult` justo quando a folha sobe com as renovações. Com B1 e B2 errando metas, isso vira espiral (o Karmine quebrou).
- **E4. A renda da base não cresce com bom trabalho.** Prêmio de Series e Cup pequeno e verba de 18 semanas fazem a renda ficar igual à folha, e o único jeito de investir é vender.

### Competição

- **C1. Séries quase determinísticas pela diferença de rating** (tabela do veredito, as 120 carreiras, Community Cups incluídas). A rolagem por jogo (±4) é estreita perto das diferenças entre elencos, o Bo5/Bo7 amplifica, e o usuário ainda leva vantagem de rolagem (`userRollRange` [−3, 4] contra [−4, 4] da IA). O motor é o mesmo da carreira fundada e dos âncoras de balanço: mexer aqui pede bateria.
- **C2. Elite no teto em uma temporada,** e a tela de escolha mostra um rating abaixo do real.
- **C3. A IA cresce, mas não reage ao jogador.** Ninguém tenta tirar a estrela do líder nem se reforça porque perdeu dele.

### Board e progressão

- **P1. O board não demite (0 em 432 temporadas).** A virada de temporada perdoa 25 % do déficit de confiança (de 11 para ~27, acima da linha do ultimato). Quando o ultimato sai, a missão do club era ("vencer k rodadas da liga", `clubMissionFor`) é fácil e devolve a confiança para 45.
- **P2. A vaga não persiste entre temporadas** (League Open todo ano). Não existe sensação de subir de divisão e ficar.
- **P3. O `signStarter` vale até para elenco de elite** e força giro de elenco sem motivo.

## Soluções propostas

Em ordem: as primeiras são correções pequenas; as últimas mudam o desenho e pedem sua decisão.

1. **Corrigir B1.** Uma vaga na Club League conta como meta da Challenger cumprida, e o texto vira "top 4 da Challenger ou vaga na liga". Uma linha em `clubGoalProgressOf`, mais um teste.
2. **Corrigir B2 e B3.** Modelar a Cup rodada a rodada contra a força provável do adversário, ou tirar "vencer ou chegar à final da Cup" das metas de quem não é favorito. Não repetir uma meta perdida na temporada anterior quando houver alternativa perto da mira.
3. **Recalibrar o board no club era (B4).** Rodar `careerBoard.probe` com `BOARD_ERA=6` e as flags do club era, gerar `CAREER_BOARD.calibration` por porte e dificuldade, e conferir com `BOARD_EVAL` que as faixas ficam a no máximo uma de distância.
4. **Dar dentes ao board (P1).** A missão do ultimato no club era mira a meta de classificação que falta (não "vencer rodadas"), e a recuperação de virada não tira ninguém de baixo da linha do ultimato quando o déficit foi de duas temporadas seguidas. Alvo: um gestor passivo numa org acima do seu nível deveria ser demitido de vez em quando; o competente, quase nunca.
5. **Verba que segue a folha (E1).** Verba = min(folha semanal real, teto salarial) × `grantWeeks` × `budgetMult`, que é a regra do board de clube fundado, com `budgetMult` numa faixa mais estreita (0,85–1,15). Corta a sobra no topo sem tocar na base. Medir de novo com este probe.
6. **Um mecanismo do modo: "o lucro é dos donos".** Na revisão, o caixa acima de N semanas de custo (por exemplo, 20) volta para os donos. O que o gestor deixar reservado para um projeto aprovado (estrutura, contratação) fica. Em troca, o board paga em confiança e Standing. É o que uma org real faz e é coerente com a direção "arrumar a casa", não um reskin do clube fundado.
7. **Onde gastar com efeito (E2, C3).** Multa rescisória: pagar caro para tirar um 97 de uma partner rival, com a rival reagindo. Academia: verba anual que compra intake de prospects melhores. Rivais que fazem proposta pelas suas estrelas depois de um título, tornando a renovação uma disputa e não um formulário.
8. **Board anticíclico para quem afunda (E3).** Se a meta perdida foi uma das quebradas, ou se a renovação é de um jogador que o próprio board pediu para manter (`keepCore` / `renew`), não cortar `budgetMult`. Mostrar no Finances a projeção das renovações da próxima janela.
9. **Base que pode crescer (E4, P2).** Persistir parte da pirâmide: os melhores não-partners da Club League mantêm a vaga, e os 2 primeiros da Challenger sobem direto, não só o campeão (R270). Subir o prêmio de Series e Cup para quem não tem vaga, para que um time bem gerido tenha sobra. Mostrar na tela de escolha o teto de contratação do porte e quando ele sobe.
10. **Elite com desafio (C1, C2, P3).** Primeiro: mandato de elite exigente (vencer a liga e chegar ao top 2 de London ou da Finale) e `signStarter` só quando há um elo fraco de verdade. Depois, se ainda for fácil, um Difícil que pese no topo (rolagem simétrica para o usuário, `opponentRatingShift` ≥ 0) só no takeover, ou um fator "todo mundo joga mais contra o líder". O alargamento da variância por jogo afeta o modo fundado e o draft; só mexer com a matriz de dificuldade rodando junto.

## Decisões que são suas

- **Formato real ou pirâmide do jogo?** A vaga persistente (item 9) foge do rulebook de 2027, onde não-partner se qualifica de novo pelas Opens. A Cup e a Series já são do jogo. Pode persistir?
- **"O lucro é dos donos" (item 6) ou orçamento de transferências estilo FM?** No modelo FM, o caixa não é seu: o board dá orçamento de transferência e de salário por janela.
- **Quanto o board pode demitir.** Hoje é zero. Qual frequência você quer para um gestor passivo numa org grande?
- **Elite: dinastia fácil é aceitável** (escolheu o melhor time, colhe), ou o desafio da elite precisa vir do jogo (rivais reagindo, Difícil que pesa no topo)?

## Rodar de novo

```bash
ORG_REVIEW=1 ORG_OUT=<arquivo.json> ORG_REGIONS=NA,EU,SAM ORG_DIFFS=normal,hard \
ORG_PICKS=elite,contender,mid,midOpen,underdog,last ORG_SEASONS=4 ORG_POLICY=tuned ORG_SEEDS=9100 ORG_SLICE=0/3 \
node node_modules/vitest/vitest.mjs run src/store/orgReview.probe.test.ts --disable-console-intercept
```

Uma carreira de 4 temporadas leva de 3 a 4 min. Três fatias em paralelo rodam a bateria de 36 carreiras em ~45 min. O probe não muda nenhum valor; os dados desta revisão ficaram fora do repositório.

## Depois das correções (R451, v2.2.10)

Mesma bateria (60 carreiras; o engajado por 4 temporadas e o passivo por 5), com as correções. Detalhes e as decisões pendentes estão na R451 (`docs/ROAD-TO-WORLDS-DECISIONS.md`).

| Medida | Antes | Depois |
|---|---|---|
| Metas de classificação: anunciado → cumprido | 75 %+ → 0 de 4; < 45 % → 65 % | 39 → 42 %, 55 → 54 %, 70 → 64 % (264 metas) |
| "Top 4 da Challenger" com vaga na liga | perdida (22 de 23) | cumprida |
| "Ganhar a Cup", org mid | ~70 % anunciado, 1 em 34 | 3 % anunciado, 6 % medido |
| Demissões, passivo / engajado | 0 em 432 temporadas | 1 em ~120 por bateria / 0 |
| Caixa da elite | 6 a 17 M na 4ª temporada | 2,3 a 3,4 M |
| Última da região: (verba + prêmio + patrocínio) / folha | 0,85 → 0,97 | 0,95 → 1,18 (1,31 na 3ª) |
| Elite, séries oficiais, Normal / Difícil | 94 % / 91 % | 92 % / 85 % |
| Elite, título da Finale, Normal / Difícil | 17 % / 21 % | 19 % / 7 % |
| Última da região com vaga, Normal / Difícil | 79 % / 29 % | 83 % / 33 % |

O que continua aberto: o time fraco melhora devagar (+2 a +3 de rating em 4 temporadas, a IA também sobe), a tela de escolha mostra rating abaixo do real (C2), e os novos destinos para o dinheiro (item 7) não entraram.

Para reajustar a calibração depois de mudar o modelo, rode a bateria com `ORG_CAL_OUT=<arquivo>` e depois `ORG_FIT=<arquivos separados por vírgula>` com `-t fit`; ele imprime a curva da Cup (`clubCupSeries`), a tabela (`CLUBCAL`), as correções por meta (`CLUBSHIFT`) e a tabela anunciado × medido.
