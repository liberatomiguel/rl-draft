# Season 2: revisão dos cosméticos e lista de novos

Proposta de 31/12/2026, para o Miguel cortar, trocar e aprovar. Nada daqui está no
jogo. Quando a lista fechar, o que entrar vai para `src/data/cosmetics.ts` e
`src/config/onlineGarage.ts`, e este arquivo sai (regra dos arquivos de trabalho).

Os números vêm do banco de produção em 31/12, sobre as 1.077 contas com 10 runs ou
mais, salvo quando o texto diz outra base.

## 1. Antes da virada: três problemas no código

Simulei a virada (`SEASON.id` de 1 para 2) com um save cheio.

1. **A virada tira itens já conquistados.** `normalizeToSeason` zera as estrelas de
   challenge, e `refreshOwned` só preserva os itens de season e de presente datado.
   Somem 15 itens do perfil: Rising Star, Constellation, Supernova, Hypernova e os 11
   títulos e banners de challenge. Na garagem voltam a ficar bloqueados 12: Metallic,
   Hazard, Scales, Shisa, Web, Orbit, Fizz, Wet Paint, Stardust, Shockwave, Twister e
   Portal. **344 contas têm algum desses 15 itens, e 214 estão usando um deles agora.**
2. **Quem joga sem conta não vira de season.** O reset local mora no `migrate`, que só
   roda quando a versão do save muda (hoje 12). Só subir o `SEASON.id` deixa o save
   local na Season 1, com o rating e o XP antigos, e nenhum item da trilha nova abre.
   Quem tem conta vira ao sincronizar.
3. **A Season 1 não é arquivada.** Só a pre-season tem um arquivo (`legacy.preseason`).
   O pico de rank da Season 1 se perde na virada, e sem ele não há como entregar a
   badge de rank. Os lugares nos boards também precisam ser congelados no banco, como em
   `SEASON-FREEZE.md`.

Além disso, os 11 itens da trilha da Season 1 continuariam aparecendo como "a
conquistar" para quem não os tem, sem que ninguém mais possa ganhá-los.

## 2. O que já existe

| Tipo | Quantos | Observação |
|---|---|---|
| Badges | 37 | 14 da pre-season, 6 de concessão manual |
| Titles | 47 | 20 têm exatamente o mesmo cinza |
| Banners | 28 | Nenhum mostra um carro; boa parte é azul ou roxo escuro |
| Garagem da conta | 89 itens e 51 decals de time | Carros 3, acabamentos 4, decals 21, rodas 19, boosts 23, explosões 19 |

**Roda, boost, decal e explosão já existem**, desde a v2.4.0, com desbloqueio em todos os
modos, e já aparecem na partida 3D quando o carro foi montado na garagem. O que falta
neles é novidade por season. A garagem abriu há poucos dias (54 contas salvaram um
carro), então ainda não dá para dizer o que agrada.

### O que os números dizem

- **As pessoas vestem troféu.** Crowned World Champion está em uso por 352 dos 451
  donos; Regional Dynasty, por 123 de 277; o title de campeão do Road to Worlds, por 210.
- **Quase ninguém veste presença.** Kickoff tem 226 donos e 2 em uso. Victory Lane, 212
  e 9. Regional Laurels, 407 e 9. Target Practice, 108 e 3.
- **Um terço não usa nada**: 340 contas sem banner e 327 sem title, embora 78% tenham
  ao menos um banner.
- **A sequência de login é dura demais.** Só 9 contas chegaram a 30 dias seguidos, e 98%
  têm no máximo 18. Contando dias no total, 19% passaram de 10 e 7% passaram de 20.
- **Três modos não dão nada para o perfil**: Player Career, Friends League e duelo. No
  último mês, 326 pessoas jogaram a liga e 263 o duelo.
- **Indicação não anda**: 6 no total, em todo o jogo. O banner Party Leader pede 5 por
  pessoa.

### O que fazer com cada família

| Família | Proposta |
|---|---|
| Pre-season (28 itens), concessões manuais (12), Natal (2) | Manter como estão |
| Trilha da Season 1 (11) | Fechar na virada: quem tem fica, quem não tem deixa de ver. Avisar no jogo nesta última semana |
| Challenges (15) | Manter e corrigir o problema 1. Voltam a ser conquistáveis na Season 2 |
| Login em sequência (11) | Manter. Os novos contam dias na season, não dias seguidos |
| Runs, quiz, missões, coleção, compartilhar (23) | Manter. Os novos contam só a Season 2 |
| Road to Worlds (10) | Manter. São os mais usados; dar continuação a eles |
| Titles cinza | Não mexer nos antigos. Nos novos, cor própria de Rare para cima |
| Raridades já dadas | Não rebaixar nada. Crowned World Champion é Epic com 42% de donos e Clean Sweep é Rare com 66%, mas tirar raridade de quem já tem não vale a pena. A régua vale para os novos |

## 3. Como ler a lista

- **Regra.** *Pronta*: o perfil já guarda o dado, falta só ligar ao item. *Marca*: o jogo
  precisa passar a registrar o feito. *Contador*: precisa de uma contagem nova.
- **Onda.** *1*: no dia da virada. *2*: durante a season, em uma ou duas levas. *3*:
  precisa de uma peça nova do jogo.
- **Raridade** segue as decisões #447 e #448: abaixo de 8% Epic, 8 a 20% Rare, 20 a 50%
  Uncommon. Legendary só com até 2% **e** um feito de habilidade, mais o topo de rank e o
  pódio. A porcentagem ao lado é quem já fez, ou quem fez o equivalente na Season 1.
- **Title não precisa de arte.** Banner e badge precisam. Item de carro precisa de trabalho
  no projeto `rocket-draft-garage`, que não aparece entre os repositórios que esta sessão
  alcança.
- Nomes em inglês, como os atuais. Milagre, Calçadão e Bloco são de propósito.

**Tema: em teste.** A seção 5 usa On the Road como exemplo; os outros três estão na seção
5.1. Trocar de tema muda só os 7 banners e os 3 itens de carro da trilha. Cor da season: o
magenta, que já é a cor da faixa S2 no arquivo de badges.

## 4. Fechamento da Season 1

**Os 9 boards da Season 1 pagam** (Miguel, 31/12): rating, títulos, Legacy, SAM, NA, EU,
OCE, MENA e Worlds. Cada conta recebe uma badge, pela melhor colocação entre os nove. Pelos
boards de 31/12 seriam 163 contas: 6 em 1º, 4 em 2º, 3 em 3º, 28 do 4º ao 10º e 122 do 11º
ao 50º. Na pre-season, com três boards, foram 77. Os boards regionais são menores: o 50º da
OCE tem 3 títulos, o da SAM 4 e o da MENA 5. Se o Top 50 deles valer só até o 10º, o total
cai para 113.

O 1º lugar ganha também um title com o nome do board que venceu. A mesma conta pode levar
mais de um (hoje, até três).

As badges já saem do arquivo de design com a faixa dourada "S1": basta listar no
`build-badges.mjs`. A do primeiro lugar, que tinha o "PS" fixo no desenho, já foi gerada:
`public/badges/season-champion-s1.svg`.

| Item | Tipo | Raridade | Como desbloquear | Regra | Onda |
|---|---|---|---|---|---|
| Season 1 Bronze | Badge | Common | Pico Bronze na Season 1 (paga só o pico, como na pre-season) | Marca | 1 |
| Season 1 Silver | Badge | Common | Pico Silver | Marca | 1 |
| Season 1 Gold | Badge | Uncommon | Pico Gold | Marca | 1 |
| Season 1 Platinum | Badge | Uncommon | Pico Platinum | Marca | 1 |
| Season 1 Diamond | Badge | Rare | Pico Diamond | Marca | 1 |
| Season 1 Champion | Badge | Rare | Pico Champion | Marca | 1 |
| Season 1 Grand Champion | Badge | Epic | Pico Grand Champion | Marca | 1 |
| Season 1 Supersonic | Badge | Legendary | Pico Supersonic Legend (56 contas) | Marca | 1 |
| Season 1 Finalist | Badge | Epic | 11º a 50º em um board da Season 1 | Marca | 1 |
| Season 1 Elite | Badge | Epic | 4º a 10º | Marca | 1 |
| Season 1 Third Place | Badge | Legendary | 3º | Marca | 1 |
| Season 1 Runner-up | Badge | Legendary | 2º | Marca | 1 |
| Season 1 Leader | Badge | Legendary | 1º | Marca | 1 |
| S1 Grand Champion | Title | Epic | Pico Grand Champion, em vermelho | Marca | 1 |
| S1 Supersonic Legend | Title | Legendary | Pico Supersonic Legend, em ouro branco | Marca | 1 |
| S1 Leaderboard Contender | Title | Epic | 11º a 50º | Marca | 1 |
| S1 Leaderboard Elite | Title | Epic | 4º a 10º | Marca | 1 |
| S1 Leaderboard #3 | Title | Legendary | 3º, em ouro | Marca | 1 |
| S1 Leaderboard #2 | Title | Legendary | 2º, em ouro | Marca | 1 |
| S1 Rating Champion | Title | Legendary | 1º no board de rating, em ouro branco | Marca | 1 |
| S1 Titles Champion | Title | Legendary | 1º no board de títulos, em ouro branco | Marca | 1 |
| S1 Legacy Champion | Title | Legendary | 1º no board de títulos no Legacy, em ouro branco | Marca | 1 |
| S1 SAM Champion | Title | Legendary | 1º no board de títulos com a SAM, em ouro branco | Marca | 1 |
| S1 NA Champion | Title | Legendary | 1º no board de títulos com a NA, em ouro branco | Marca | 1 |
| S1 EU Champion | Title | Legendary | 1º no board de títulos com a EU, em ouro branco | Marca | 1 |
| S1 OCE Champion | Title | Legendary | 1º no board de títulos com a OCE, em ouro branco | Marca | 1 |
| S1 MENA Champion | Title | Legendary | 1º no board de títulos com a MENA, em ouro branco | Marca | 1 |
| S1 Worlds Champion | Title | Legendary | 1º no board de Worlds no Road to Worlds, em ouro branco | Marca | 1 |

Sem um title para cada rank: a trilha da Season 1 já deu titles, e os de rank baixo da
pre-season quase não são usados.

## 5. Trilha de rank da Season 2

A novidade é o carro: os ranks altos dão também um item de garagem.

| Item | Tipo | Raridade | Como desbloquear | Regra | Onda |
|---|---|---|---|---|---|
| Backyard Pitch | Banner | Common | Bronze (78%). Cena: campinho de terra, gol de madeira, fim de tarde | Pronta | 1 |
| Rising Threat | Title | Common | Silver (76%) | Pronta | 1 |
| Harbor Lights | Banner | Common | Gold (70%). Cena: porto à noite, contêineres, carro parado na luz | Pronta | 1 |
| Air Dribbler | Title | Uncommon | Platinum (61%) | Pronta | 1 |
| Desert Highway | Banner | Uncommon | Platinum. Cena: estrada reta, poeira laranja, carro de costas | Pronta | 1 |
| Flip Reset | Title | Uncommon | Diamond (44%) | Pronta | 1 |
| Neon Downtown | Banner | Uncommon | Diamond. Cena: rua molhada, letreiros, reflexo do carro | Pronta | 1 |
| Ceiling Shot | Title | Rare | Champion (26%) | Pronta | 1 |
| Above the Clouds | Banner | Rare | Champion. Cena: arena suspensa, nuvens embaixo, sol nascendo | Pronta | 1 |
| Roadmap | Decal | Rare | Champion. Traçado de estrada que corta a lataria | Pronta | 2 |
| Mach Speed | Title | Epic | Grand Champion (11%) | Pronta | 1 |
| Red Zone | Banner | Epic | Grand Champion. Cena: túnel vermelho, carro em supersônico | Pronta | 1 |
| Afterburner | Boost | Epic | Grand Champion. Chama azul com anéis de choque | Pronta | 2 |
| Beyond Supersonic | Title | Legendary | Supersonic Legend (5%) | Pronta | 1 |
| Zero Gravity | Banner | Legendary | Supersonic Legend. Cena: carro em órbita, bola como lua | Pronta | 1 |
| Liftoff | Explosão | Legendary | Supersonic Legend. O gol vira plataforma de lançamento | Pronta | 2 |

### 5.1 Quatro temas para testar

Os titles são mecânicas do jogo e servem a qualquer tema. Mudam os banners e os itens de
carro. Recomendo Host Cities: é o único que conta a história do esport, que é o assunto do
jogo.

| Degrau | Host Cities | On the Road | Under the Hood | Insert Coin |
|---|---|---|---|---|
| Bronze | Hollywood Nights | Backyard Pitch | Cold Start | Press Start |
| Gold | Amsterdam Canals | Harbor Lights | Tire Stack | Bonus Stage |
| Platinum | London Calling | Desert Highway | Spark Gap | High Score |
| Diamond | Madrid Sunset | Neon Downtown | Dyno Day | Secret Level |
| Champion | Vegas Lights | Above the Clouds | Twin Turbo | Boss Room |
| Grand Champion | Lyon Roars | Red Zone | Into the Red | Final Round |
| Supersonic Legend | Fort Worth Forever | Zero Gravity | Heart of the Machine | Kill Screen |
| Decal (Champion) | Passport | Roadmap | Cutaway | Scanline |
| Boost (Grand Champion) | Confetti Cannon | Afterburner | Blue Flame | Power-Up |
| Explosão (Supersonic Legend) | Closing Ceremony | Liftoff | Blown Gasket | Game Over |

Host Cities usa cidades que receberam o Worlds. Fort Worth fecha a trilha porque recebeu
três (2022, 2024 e 2026). Lyon, Madrid, Amsterdã, Londres e Hollywood conferem com fontes
públicas; **Las Vegas ainda precisa de conferência**.

## 6. Presença na season

**Decidido em 31/12: contam dias jogados na Season 2**, sem precisar ser seguidos. Teto em Epic: presença não é
habilidade. Como banner de login quase não é usado, aqui há mais itens de carro.

| Item | Tipo | Raridade | Como desbloquear | Regra | Onda |
|---|---|---|---|---|---|
| Season Opener | Title | Uncommon | Entrar nos 3 primeiros dias da Season 2 | Pronta | 1 |
| Green Light | Banner | Uncommon | Entrar nos 3 primeiros dias. Cena: semáforo de largada, três carros | Pronta | 1 |
| Frequent Flyer | Title | Uncommon | 5 dias na season | Contador | 1 |
| Roadside | Rodas | Uncommon | 7 dias. Aro de aço com parafusos aparentes | Contador | 2 |
| Open Road | Banner | Rare | 12 dias (perto de 15%). Cena: mapa com a rota já percorrida acesa | Contador | 1 |
| Exhaust | Boost | Rare | 18 dias. Fumaça densa com brasas | Contador | 2 |
| Creature of Habit | Title | Epic | 25 dias (perto de 5%) | Contador | 1 |
| Odometer | Badge | Epic | 35 dias (perto de 2%). Um hodômetro no lugar da gema | Contador | 1 |

## 7. Vitórias e regiões da Season 2

| Item | Tipo | Raridade | Como desbloquear | Regra | Onda |
|---|---|---|---|---|---|
| Back in Business | Title | Uncommon | 5 títulos na season (49%) | Pronta | 1 |
| Trophy Truck | Banner | Rare | 25 títulos na season (20%). Cena: caminhão aberto, taças empilhadas | Pronta | 1 |
| Checkered | Decal | Rare | 50 títulos na season (13%). Quadriculado que se desfaz na traseira | Pronta | 2 |
| Centurion | Title | Epic | 100 títulos na season (8%) | Pronta | 1 |
| Relentless | Badge | Epic | 250 títulos na season (3%). Pistão com louros | Pronta | 1 |
| NA Royalty | Title | Rare | 10 títulos na season com a região NA travada | Pronta | 1 |
| EU Royalty | Title | Rare | 10 com a EU | Pronta | 1 |
| SAM Royalty | Title | Rare | 10 com a SAM | Pronta | 1 |
| MENA Royalty | Title | Rare | 10 com a MENA | Pronta | 1 |
| OCE Royalty | Title | Rare | 10 com a OCE | Pronta | 1 |
| Crown of NA | Badge | Epic | 25 títulos na season com a NA (7% fizeram isso em alguma região) | Pronta | 2 |
| Crown of EU | Badge | Epic | 25 com a EU | Pronta | 2 |
| Crown of SAM | Badge | Epic | 25 com a SAM | Pronta | 2 |
| Crown of MENA | Badge | Epic | 25 com a MENA | Pronta | 2 |
| Crown of OCE | Badge | Epic | 25 com a OCE | Pronta | 2 |
| Five Crowns | Banner | Epic | As cinco badges de região. Cena: cinco coroas orbitando um globo | Pronta | 2 |
| Legacy Master I | Badge | Epic | 25 títulos no Legacy, na vida (5%) | Pronta | 1 |
| Legacy Master II | Badge | Epic | 50 no Legacy (2,4%) | Pronta | 1 |
| Legacy Master III | Badge | Legendary | 100 no Legacy (1,2%) | Pronta | 1 |

## 8. Feitos do draft

Achievements que o perfil já guarda e que hoje não dão nada para vestir. Quem já fez ganha
no primeiro acesso.

| Item | Tipo | Raridade | Como desbloquear | Regra | Onda |
|---|---|---|---|---|---|
| Ice Cold | Title | Uncommon | Vencer uma final no jogo 7, na prorrogação (34%) | Pronta | 1 |
| So Close | Title | Uncommon | Perder uma final no jogo 7, na prorrogação (26%) | Pronta | 1 |
| Upset Artist | Title | Uncommon | Vencer uma final como azarão claro (25%) | Pronta | 1 |
| The Long Way | Banner | Rare | Título depois de perder a primeira série dos playoffs (20%). Cena: estrada de serra em zigue-zague até a taça | Pronta | 2 |
| Spotless | Banner | Rare | Título no Hard ou Legacy sem perder um jogo (9%). Cena: pista branca, um rastro só | Pronta | 1 |
| Blind Faith | Title | Epic | Título no Normal com overalls escondidos (6%) | Pronta | 1 |
| Brick Wall | Badge | Legendary | Título sem sofrer gol (0,9%). Muro com a bola cravada | Pronta | 1 |
| Budget Champion | Title | Legendary | Título no Hard ou Legacy com overall 90 ou menos (0,9%) | Pronta | 1 |
| Never Say Die | Title | Legendary | Vencer uma final depois de estar 0 a 3 (0,4%) | Pronta | 1 |
| From the Brink | Banner | Legendary | O mesmo 0 a 3. Cena: placar 0-3 rachando, luz saindo pela fenda | Pronta | 2 |
| Frontier Scout | Title | Epic | Montar um trio só da África Subsaariana e outro só da Ásia-Pacífico (menos de 1%) | Pronta | 1 |
| Card Wall | Banner | Rare | 100 special cards (17%). Cena: parede de cartas, uma brilhando | Pronta | 2 |
| Full Binder | Badge | Epic | Todas as special cards (1%). Fichário aberto | Pronta | 2 |
| Flag Bearer | Badge | Epic | Completar todas as seleções (ninguém ainda). Bandeiras em leque | Pronta | 2 |
| Daily Duty | Badge | Epic | Vencer o Daily 7 dias seguidos (1%). Calendário com selo | Pronta | 1 |
| Galaxy Brain | Title | Rare | Acertar o Daily Quiz de primeira (8%) | Pronta | 1 |
| Quizmaster | Badge | Epic | Acertar o quiz 7 dias seguidos (17 contas) | Pronta | 2 |

## 9. Challenges sem prêmio próprio

Três estrelas em cada um. As raridades são provisórias: falta medir por challenge.

| Item | Tipo | Raridade | Como desbloquear | Regra | Onda |
|---|---|---|---|---|---|
| GOAT Hunter | Title | Epic | The GOAT Hunt | Pronta | 1 |
| Boss Rush | Badge | Epic | Final Bosses. Três caveiras de capacete | Pronta | 2 |
| Milagre | Banner | Epic | South American Miracle. Cena: arquibancada sul-americana, papel picado | Pronta | 2 |
| Wallbreaker | Title | Epic | Break the Wall | Pronta | 1 |
| Mirage | Banner | Epic | Desert Crossing. Cena: arena tremendo no calor do deserto | Pronta | 2 |
| Calçadão | Decal | Rare | Samba Style. Ondas em preto e branco | Pronta | 2 |
| Tricolore | Decal | Rare | Vive la France. Três faixas pintadas a pincel | Pronta | 2 |
| Time Traveler | Title | Rare | Time Machine | Pronta | 1 |
| Perfect Link | Boost | Epic | Perfect Link. Dois fios de luz trançados | Pronta | 2 |
| Night Shift | Banner | Epic | Oceania After Dark. Cena: praia à noite, arena acesa no mar | Pronta | 2 |

## 10. Road to Worlds (manager)

| Item | Tipo | Raridade | Como desbloquear | Regra | Onda |
|---|---|---|---|---|---|
| Lifer | Title | Uncommon | Chegar à sétima temporada com a mesma org (33%) | Pronta | 1 |
| Triple Crown | Banner | Rare | 3 Worlds com a mesma org (18%). Cena: três taças, uma por holofote | Pronta | 1 |
| Five Stars | Badge | Rare | 5 Worlds, somando os saves (17%). Escudo com cinco estrelas | Pronta | 1 |
| The Architect | Title | Epic | 10 Worlds (6%) | Pronta | 1 |
| Nobody Believed | Banner | Epic | Vencer um Regional, Major ou Worlds com nota abaixo da média dos rivais (6%). Cena: um carro contra uma parede de luz | Pronta | 1 |
| Grand Slam | Badge | Legendary | Worlds no Easy, no Normal e no Hard, somando os saves (1,5%). Três gemas em triângulo | Pronta | 1 |
| Founding Roster | Title | Legendary | Worlds com o elenco da fundação, sem nenhuma contratação (1,2%) | Pronta | 1 |
| Club Champion | Title | Rare | Vencer o Club Championship de 2027 | Marca | 2 |
| Open Bus | Banner | Epic | Worlds com um clube fundado por você. Cena: desfile em ônibus aberto | Marca | 2 |

## 11. Player Career

Hoje o modo não dá nada para o perfil, e as marcas já chegam à conta. Cerca de 190 contas
já venceram a primeira copa nele, e a raridade foi pensada sobre esse grupo.

| Item | Tipo | Raridade | Como desbloquear | Regra | Onda |
|---|---|---|---|---|---|
| Signed | Title | Uncommon | Assinar com um clube | Pronta | 1 |
| Under the Lights | Banner | Uncommon | Jogar um Major ou Worlds. Cena: entrada no palco, visto de trás | Pronta | 1 |
| Major Champion | Title | Rare | Vencer um Major como jogador | Pronta | 1 |
| Ninety Club | Badge | Rare | Chegar a 90 de overall. O número em uma placa de metal | Pronta | 1 |
| World's Best | Title | Epic | Vencer o Worlds como jogador, em ouro | Pronta | 1 |
| Golden Boost | Badge | Epic | Ganhar o Golden Boost ou ser MVP de Major ou Worlds. Frasco de boost dourado | Pronta | 1 |
| From the Bedroom | Banner | Epic | Vencer o Worlds como jogador. Cena: o quarto do começo com a taça na mesa | Pronta | 1 |
| Living Legend | Title | Epic | Virar lenda (46 contas) | Pronta | 1 |
| Player-Manager | Title | Epic | Vencer o Worlds nos dois modos de carreira (2%) | Pronta | 1 |
| Jersey Retired | Badge | Epic | Terminar uma carreira. Camisa pendurada no teto da arena | Marca | 2 |

## 12. Carta do jogador na Player Career

A carta existe na home do modo (`MyCard`), com moldura só por overall. A proposta é uma
escolha de **estilo de carta**, trocada na garagem ou no perfil, que aparece na home, na
aposentadoria e na imagem de compartilhar. O jogo já tem o componente que veste uma carta
fora do banco de cartas (`SkinCard`) e um gerador de paletas (`build-card-skins.mjs`); o
trabalho é criar paletas novas, guardar a escolha no save e juntar os dois. Não usar as
paletas das special cards: a carta dele não pode parecer uma Hall of Fame.

| Item | Tipo | Raridade | Como desbloquear | Regra | Onda |
|---|---|---|---|---|---|
| Metal | Carta | Common | De todos (a atual) | Pronta | 2 |
| Bedroom Hero | Carta | Common | Capítulo 2. Adesivos e fita adesiva | Pronta | 2 |
| Club Edition | Carta | Uncommon | Primeiro contrato. Cores e escudo do clube atual | Pronta | 2 |
| Regional Edition | Carta | Rare | Vencer um Regional. Louros gravados | Pronta | 2 |
| LAN Pass | Carta | Rare | Jogar um Major ou Worlds. Credencial com cordão | Pronta | 2 |
| Supersonic | Carta | Rare | Supersonic Legend no modo. Rastro que muda de cor | Pronta | 2 |
| Major Chrome | Carta | Epic | Vencer um Major. Cromado com reflexo em movimento | Pronta | 2 |
| Champion's Gold | Carta | Epic | Vencer o Worlds. Ouro escovado com o ano do título | Pronta | 2 |
| Boost Core | Carta | Epic | Golden Boost ou MVP. Centro em brasa | Pronta | 2 |
| The Legend | Carta | Epic | Virar lenda. Retrato em mármore, sem cor de time | Pronta | 2 |
| Season 2 Edition | Carta | Rare | Champion na trilha da Season 2. Magenta e estrada | Pronta | 2 |
| Second Life | Carta | Epic | Começar outra carreira depois de se aposentar | Marca | 2 |

## 13. Garagem

Além dos itens de carro já citados. Decal é o mais barato (desenhado em tela); roda, boost
e explosão pedem modelo ou efeito 3D.

| Item | Tipo | Raridade | Como desbloquear | Regra | Onda |
|---|---|---|---|---|---|
| Card Back | Decal | Uncommon | 20 títulos na season. O verso das cartas do draft | Pronta | 2 |
| Drafting Table | Decal | Rare | 15 challenges completos na season. Linhas técnicas do carro | Pronta | 2 |
| Topographic | Decal | Rare | 5 Regionais no manager. Curvas de nível | Pronta | 2 |
| Pixel Rush | Decal | Rare | 15 quizzes acertados. Lataria em 8 bits | Pronta | 2 |
| Kintsugi | Decal | Epic | Final vencida depois de estar 0 a 2 (15%). Rachaduras em ouro | Pronta | 2 |
| Aurora | Decal | Epic | Overall 90 na Player Career. Luz que corre devagar | Pronta | 2 |
| Satin | Acabamento | Rare | 50 missões. Entre o fosco e o brilho | Pronta | 2 |
| Chameleon | Acabamento | Epic | 60 estrelas na season. Muda de cor com o ângulo | Pronta | 2 |
| Compass | Rodas | Uncommon | Títulos em 3 regiões travadas diferentes | Pronta | 2 |
| Gyro | Rodas | Epic | 25 títulos no Hard (4%). Anéis que giram soltos | Pronta | 2 |
| Twin Ring | Rodas | Epic | Player-Manager (Worlds nos dois modos) | Pronta | 2 |
| Paper Trail | Boost | Uncommon | Primeira missão semanal completa. Fichas do draft voando | Marca | 2 |
| Sakura Storm | Boost | Rare | 15 dias na season. Pétalas em espiral | Contador | 2 |
| Comet Tail | Boost | Epic | 75 estrelas na season | Pronta | 2 |
| Slam Dunk | Explosão | Rare | 1.000 gols na season. A bola quica e afunda o chão | Contador | 2 |
| Card Shuffle | Explosão | Epic | 50 special cards. O baralho explode do gol | Pronta | 2 |
| Blackout | Explosão | Epic | 10 Worlds no manager. A arena apaga e só o gol fica aceso | Pronta | 2 |

## 14. Liga, duelo e amigos

Para valer, a sala precisa de pelo menos mais uma pessoa de verdade (bot não conta).

| Item | Tipo | Raridade | Como desbloquear | Regra | Onda |
|---|---|---|---|---|---|
| Party Crasher | Title | Uncommon | Vencer uma Friends League | Marca | 1 |
| Full Lobby | Banner | Rare | Jogar uma liga com 6 pessoas ou mais. Cena: seis carros na linha | Marca | 2 |
| Host with the Most | Badge | Rare | Criar 5 ligas que chegaram ao fim. Controle com coroa | Contador | 2 |
| One More Game | Title | Uncommon | Vencer um duelo | Marca | 1 |
| Rivalry | Banner | Rare | Vencer 10 duelos. Cena: azul contra laranja, frente a frente | Contador | 2 |
| Plus One | Title | Uncommon | 1 amigo indicado termina a primeira run | Marca | 1 |
| Party Leader | Banner | Epic | 3 amigos indicados, no lugar dos 5 previstos | Marca | 2 |

## 15. Presentes com data

A regra de login em um período já existe (foi a do Natal). Mais que um por mês cansa.

| Item | Tipo | Raridade | Como desbloquear | Regra | Onda |
|---|---|---|---|---|---|
| Bloco | Banner | Rare | Carnaval, 6 a 9/2/2027. Cena: carro alegórico com a bola | Pronta | 2 |
| Carnival MVP | Title | Rare | Carnaval, mesmas datas | Pronta | 2 |
| Own Goal | Title | Rare | 1º de abril de 2027 | Pronta | 2 |
| Last Lap | Banner | Rare | Últimos 3 dias da Season 2. Cena: bandeirada | Pronta | 2 |
| Major Weekend | Badge | Rare | Entrar durante um Major da RLCS 2027 (datas a confirmar) | Pronta | 2 |

## 16. Ideias que pedem uma peça nova (onda 3)

Em ordem do que eu faria primeiro.

1. **Comemoração de campeão.** O efeito da tela de título: papel picado, fogos, chuva de
   cartas, apagão. É o momento mais visto do jogo e hoje é igual para todos.
2. **Verso de carta.** O verso das cartas que viram no draft. Aparece em toda run.
3. **Antena com bandeira.** O jogo já tem as bandeiras dos países. Primeira peça de antena
   e a mais fácil de querer.
4. **Entrada na liga.** Seu banner e seu carro na apresentação antes do jogo 1.
5. **Estante de troféus.** Três feitos escolhidos, com data, no perfil.
6. **Decoração do quarto na Player Career.** Pôster, cadeira, luz e taça na mesa.
7. **Rastro supersônico**, separado do boost.
8. **Toppers.** Coroa de campeão, capacete, bola de cristal do quiz.

Fora da lista de propósito: avatares e molduras de perfil, que o Miguel tirou na rc.3.

## 17. O que sai em 05/01

Faltam cinco dias. O mínimo do dia da virada são 74 itens, e só 8 pedem arte nova:

1. Corrigir os três problemas da seção 1 e testar a virada com save local e com conta.
2. Fechar a trilha da Season 1 e congelar os 9 boards no banco.
3. As 13 badges da Season 1. A arte já existe.
4. Os 53 titles da onda 1. Não precisam de arte.
5. Os 7 banners da trilha e o Green Light. **É a única arte que trava a data.**

As outras 11 badges e 7 banners da onda 1 podem sair depois sem prejuízo: nada neles
depende do dia da virada. Primeiro Golden Boost, Five Stars, Brick Wall e Legacy Master I
a III.

Quem já cumpriu vários feitos receberia muitos avisos de desbloqueio de uma vez. Vale
juntar todos em uma tela só, com um botão para equipar.

## 18. Decisões do Miguel

Tomadas em 31/12:
- Virada provavelmente em 05/01/2027. `season.ts` ainda tem 13/01, um marcador que nenhuma
  tela mostra.
- Os 9 boards da Season 1 pagam prêmio, e o 1º lugar tem badge própria.
- Login: dias jogados na season, no lugar de dias seguidos (Miguel deixou para o Claude).

Em aberto:
- O tema da trilha (seção 5.1).
- Se os boards regionais pagam até o 50º, como os outros, ou só até o 10º.
- A carta da Player Career como tipo novo de cosmético, ainda na Season 2.
- Cortes e trocas na lista.
