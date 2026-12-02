# Era dos clubes no Road to Worlds — proposta v2 (02/12/2026)

Status: **aprovada em 02/12 (R268–R276 em `ROAD-TO-WORLDS-DECISIONS.md`).** A D2 foi
redesenhada como a Challenger League (R270), e a especificação do motor está em `SPEC-ENGINE.md`. A v1 tinha dois circuitos em paralelo e foi descartada: o
formato novo **substitui** o antigo (decisão do Miguel em 02/12).

## 1. O que as fontes oficiais dizem

Fonte principal: **o regulamento oficial do Club Championship** (Psyonix, atualizado em
16/10/2026; link em `FONTE-formato-rlcs-2027.md`), lido inteiro nas seções 2.1–2.6 e nos
anexos A, C e D. Complementos: as páginas da BLAST (chave de Londres, Worlds 2026) e a
Rocket Caliente (13/11). O site rocketleague.com, a Sheep Esports e o Reddit bloquearam a
leitura automática.

**A temporada tem cinco eventos, em ordem (regulamento 2.2.1):**

| Evento | Quando | Quem | Formato | Sai dali |
|---|---|---|---|---|
| **Club Kick-Off Opens** | 5–22/11/2026, só NA, EU, SAM e MENA | Aberto | Eliminação dupla aberta (MD3 até 192 times, depois MD5) até sobrarem 32 → 2 suíços de 16 em MD5 → GSL 2×8 em MD5 → híbrida de 8 em MD7 | 1 campeão por região vai a Londres |
| **Club Kick-Off (Londres)** | 9–13/12/2026, Copper Box | 20 convidados + 4 campeões dos Opens | Eliminação dupla de 24, seeds 1–8 entram na 2ª rodada, as duas primeiras rodadas em MD5 | A região campeã ganha +1 vaga no Finale |
| **Club League Opens** | Data a definir, 7 regiões | Aberto | Igual aos Kick-Off Opens | Preenchem as vagas da liga que sobram |
| **Club League** | Data a definir (a Rocket Caliente diz "a partir de janeiro") | EU e NA 12; SAM, MENA, OCE, APAC e SSA 8 (64 no total) | Turno único em MD5: 11 rodadas em EU/NA, 7 nas outras. Desempate: séries, saldo de jogos, saldo de gols, seed | Top 4 (EU/NA), top 2 (SAM/MENA), top 1 (OCE/APAC/SSA) vão ao Finale, +1 na região campeã de Londres |
| **Club Finale** | Data a definir | 16 | Suíço de 16 em MD5 → híbrida de 8 em MD7 | Campeão do Club Championship |

**Os convidados de Londres e da liga** (a Rocket Caliente lista por região; os nomes batem
com a BLAST): EU 7 (Gentle Mates, Vitality, Karmine Corp, NiP, Team Heretics, All Gamers
Global, Manchester City), NA 5 (NRG, Spacestation, Gen.G, Shopify Rebellion, FUT), SAM 2
(FURIA, FaZe), MENA 2 (Falcons, Twisted Minds), OCE 2 (PWR, Wildcard), APAC 1 (Wolves), SSA
1 (Pioneers). Os convidados entram direto na liga da sua região, e as Club League Opens
preenchem o resto.

**Os seeds de Londres vêm das "vagas de região" (Region Slots), não do nome do time.** O
seeding usa a média entre a colocação de cada vaga de região no Worlds 2026 e o seed dela
naquele Worlds. A chave da BLAST para a 1ª rodada é: Wolves × Pioneers, Spacestation ×
Geekay, FaZe × NOT, Man City × Karmine Corp, NRG × PCS Stride, FURIA × Wildcard, PWR ×
Heretics e Twisted Minds × M80. Esperam na 2ª rodada: Falcons, FUT, Gentle Mates, Gen.G,
Vitality, Shopify, All Gamers Global e NiP.

**Club Points.** São só dos 20 convidados: Londres paga até 80, a liga até 25, o Finale até
120. No fim, o ranking de Club Points paga **ao dono da org** de US$ 150 mil (1º) a US$ 50
mil (13º–24º), cerca de US$ 1,5 milhão no total. É o grosso dos US$ 2,5 milhões. Prêmio por
evento: Londres US$ 300 mil (campeão US$ 39 mil), Finale cerca de US$ 500 mil (campeão US$
130 mil), liga US$ 1,8–6 mil por colocação.

**Transferências.** Quem tem vaga na liga tem **uma janela durante a temporada, com uma
adição por time**, mais uma adição "isenta" no banco no evento inteiro. As datas da janela
ainda não saíram.

**O que ninguém publicou:** as datas das Club League Opens, da liga e do Finale; Majors ou
Worlds em 2027 (a Rocket Caliente confirma que não há nenhum com data); como os convidados
de 2028 serão escolhidos. Um boato (Insider Gaming, via Sheep Esports, não confirmado) fala
em liga online em janeiro–fevereiro, LAN em março e pausa até o verão por causa do Unreal
Engine 6.

**Worlds 2026 (BLAST):** Fort Worth, 15–20/09, Dickies Arena. **Team Falcons campeã, 4–0
na Spacestation.** Semifinais: Spacestation 4–2 FUT, Falcons 4–2 Karmine Corp. Nas quartas
da lower, Virtus.pro e NRG caíram. A página não mostra MVP nem a ordem do 3º ao 8º.

## 2. A temporada do jogo na era dos clubes (2027 em diante)

Um circuito só. Na era dos clubes saem os regionais, a qualificatória, os Majors, o Worlds
e os Season Points. **A tabela da liga é a moeda da temporada** e o Club Finale é o título
máximo.

**A temporada continua com 32 semanas** (`DAYS_PER_SEASON` tem cerca de 120 leitores). O
modelo de semanas passa a depender da temporada: `seasonSchedule(seasonIndex)` devolve o
clássico até 2026 e o de clubes de 2027 em diante. **O dia 1 de 2027 vai para segunda,
12/10/2026**: depois do Worlds e antes do anúncio. As temporadas seguintes continuam
+364 dias (2028 começa em 11/10/2027).

| Semana | Datas | O que acontece |
|---|---|---|
| S1 | 12–18 out | Retrospectiva do Worlds 2026 · **o anúncio** · janela aberta |
| S2–S3 | 19 out–1 nov | Regulamento e inscrições; os convidados são revelados (23–30/10 no real). Copas não oficiais |
| S4 | 2–8 nov | Opens, fim de semana 1: MENA, NA, SAM (eliminação dupla + suíço) |
| S5 | 9–15 nov | Opens, fim de semana 2 para MENA/NA/SAM (GSL + híbrida); EU, fim de semana 1 |
| S6 | 16–22 nov | Opens EU, fim de semana 2 → os 4 campeões |
| S7–S8 | 23 nov–6 dez | Preparação para Londres (bootcamp) |
| S9 | 7–13 dez | **Londres**, qua–dom, 5 dias |
| S10–S12 | 14 dez–3 jan | Recesso e janela de inverno |
| S13–S14 | jan | Club League Opens (7 regiões) |
| S15–S25 | jan–mar | Club League: 1 rodada por semana (EU/NA 11; as outras regiões acabam em S21). Uma janela no meio |
| S26–S30 | abr | Copas não oficiais e preparação |
| S31 | mai | Janela final |
| S32 | mai | **Club Finale** |

As datas reais (Opens e Londres) estão no lugar certo. As que ainda não saíram (League
Opens, liga, Finale) ficam em `balance.ts` e são ajustadas quando forem anunciadas. Se o
boato do Finale em março se confirmar, a temporada continua com 32 semanas: o fim vira
entressafra de copas.

## 3. Regras do circuito no motor

| Peça | No jogo |
|---|---|
| Opens (Kick-Off e League) | A eliminação dupla aberta com centenas de times fica abstrata: o time do jogador joga 2 ou 3 séries contra times amadores locais (como a R23), e os 32 seguem jogados. Depois: 2 suíços de 16, GSL 2×8 e a híbrida de 8 (já existe) |
| Londres | Formato novo no motor: eliminação dupla de 24 com a chave exata da seção 2.2.3. As séries depois da 2ª rodada não estão no regulamento; proposta: MD5, com semifinais e final em MD7 |
| Liga | Formato novo: turno único, tabela com o desempate oficial (séries → saldo de jogos → saldo de gols → seed) |
| Finale | Já existe: suíço + `hybrid8` (a linha de 2025 dos Majors) |
| Convidados ("clubes parceiros") | Em 2027, os 20 reais. Parceiro tem vaga garantida na liga e recebe o prêmio do ranking de Club Points (renda grande e estável, como uma cota de franquia) |
| Seeds de Londres | Pela regra de vagas de região sobre o Worlds (2027) ou sobre o Finale anterior (2028+) |
| Prêmios | A mesma proporção do regulamento, convertida pelo índice de dinheiro do jogo. O total da temporada fica calibrado contra a economia de hoje, para a carreira não quebrar na virada |
| IDs de evento | Gramática nova e só aditiva: `{s}:club:kopen:{região}`, `{s}:club:london`, `{s}:club:lopen:{região}`, `{s}:club:league:{região}:r{n}`, `{s}:club:finale`. A gramática antiga continua congelada |

**Sistemas que hoje leem Season Points, Major ou Worlds** e precisam de uma versão da era
dos clubes: classificação e widget "Road to Worlds", metas da temporada, mandatos da
diretoria, objetivos de patrocínio, Legacy Grade, conquistas, feed, dias de mídia e o
histórico do dossiê da org. É a maior parte do trabalho: um circuito só simplifica o
calendário, mas toca em mais sistemas que já existem.

## 4. Escolha uma Org Existente: começar antes do anúncio

**Início: segunda, 12/10/2026,** três semanas depois do título da Falcons em Fort Worth.

1. **Dia 1:** retrospectiva do Worlds 2026 com o resultado real (Falcons 4–0 Spacestation,
   as semifinais), e o dossiê da org mostra a campanha dela em Fort Worth.
2. **Dia 3: o anúncio.** Tela cheia "Última hora": o fim dos Majors e do Worlds como eram, o
   Club Championship, US$ 2,5 milhões, Londres, 64 clubes. A data real do anúncio ainda
   precisa ser confirmada.
3. **S3: os convites.** Se a org é um dos 20 clubes parceiros: convite para Londres e vaga
   garantida na liga. Se não for, e for de EU/NA/SAM/MENA: "disputem o Kick-Off Open em
   novembro". Nas outras regiões: "a sua chance é a Club League Open de janeiro".
4. **A diretoria reage ao formato.** O mandato vem depois do anúncio, com metas novas:
   ganhar o Kick-Off Open, top N da liga, ir ao Finale, vencer Londres, top 8 em Club Points.
   Para quem não é parceiro, uma meta do tipo "virar clube parceiro" depende da decisão D4.
5. **Opens e Londres são jogados, não roteirizados.** Os campeões reais (NOT, M80, PCS
   Stride, Geekay) entram como favoritos. Quando Londres acontecer de verdade, o resultado
   entra como notícia "Do arquivo".

As escalações de 2027 são o retrato de 05/11, três semanas depois do início. A janela
está aberta e o mundo é montado com elas; a diferença não aparece no jogo.

## 5. Crie Sua ORG: a história termina no Club Finale de 2027

- **O apito final passa para o fim de 2027** (hoje fica no fim de 2026, em
  `careerFlow.ts`). Vira a constante `CAREER_ERA.storyEndSeasonIndex = 6`. A era infinita já
  começa em 2028 (`CAREER_ENDLESS.fromSeasonIndex = 7`).
- **O título que fecha a história passa a ser o Club Finale 2027.** O fork dos créditos vale
  para "Worlds até 2026 ou Club Finale 2027". No Legacy Grade, o Club Finale vale o mesmo
  que o Worlds.
- **A virada de 2026 para 2027** acontece depois do Worlds 2026 simulado do save, e a tela
  do anúncio é a mesma.
- **O clube fundado nos convites de 2027:** se terminou 2026 dentro da cota de convites da
  sua região, ele é convidado e tira o lugar do convidado real mais fraco dessa região
  (decisão D3).

## 6. Saves existentes

- Campo novo e opcional no save: o modelo de calendário da temporada, gravado na virada.
- Um **save que já está em 2027** termina 2027 no formato clássico e entra na era dos
  clubes na virada para 2028, com o anúncio no dia 1. Nenhuma temporada troca de formato no
  meio.
- Um save fundado que já passou pelo apito final de 2026 não recebe outro.
- Chaves e versões de persistência ficam iguais; o reparo é aditivo.

## 7. Etapas (cada uma termina no staging, com portão)

1. **Calendário por temporada** e início de 2027 em outubro. Portão: a carreira fundada fica
   bit a bit igual até 2026.
2. **Circuito no motor:** Opens, Londres, liga, Finale, parceiros, Club Points e prêmios.
   Rodar o probe de soft-lock (`P1_SOFT=1`).
3. **Os sistemas que liam Season Points/Major/Worlds** (seção 3) na versão da era dos
   clubes.
4. **Telas e narrativa:** tabela da liga, chave de Londres, corrida do Finale, ranking de
   Club Points, a tela "Última hora", a retrospectiva do Worlds 2026 e o início em outubro na
   tomada.
5. **Fim da história em 2027 e equilíbrio:** a lente de sempre (NA/EU/SAM, Normal/Hard) e
   saves antigos continuados.

## 8. Decisões

| # | Pergunta | Recomendação |
|---|---|---|
| D1 | O Club Finale é o título máximo da temporada (no lugar do Worlds) em 2027 e na era infinita, até a Psyonix anunciar outra coisa? | Sim |
| D2 | O que faz um time que ficou fora da liga? | **Decidido (R270):** a Challenger League regional, nas mesmas semanas da Club League, para os melhores das Opens sem vaga. O campeão ganha vaga direta na liga do ano seguinte |
| D3 | O clube fundado pode ser convidado em 2027 no lugar de um convidado real? | Sim, se terminou 2026 dentro da cota da sua região |
| D4 | Em 2028+, como se vira clube parceiro? | Os 20 parceiros continuam; os 4 campeões dos Kick-Off Opens entram no lugar dos 4 últimos do ranking de Club Points. É regra inventada, a revisar quando a Psyonix publicar a de 2028 |
| D5 | Adotar o limite real de uma adição por janela durante a temporada? | Não. A janela no meio da liga fica, sem o limite: no FM a janela é o mercado, e limitar a uma adição tiraria muito do modo |
| D6 | O dia 1 de 2027 cai em 12/10/2026? | Sim, ajustando à data real do anúncio se ela for outra |
| D7 | O que acontece com um save que já está em 2027? | Termina 2027 no formato clássico e entra na era dos clubes na virada |
