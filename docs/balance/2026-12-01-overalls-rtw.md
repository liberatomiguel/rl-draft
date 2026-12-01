# Rocket Draft: auditoria de overalls e títulos no Road to Worlds

> Implementação posterior: [ajustes e medições da v2.2.9](2026-12-01-rtw-retune.md). Este documento conserva a auditoria anterior à implementação.

Data: 01/12/2026. Base: `main` em `03b10fe81e745d1b7aff9734498babe2d1df564b`; comparação com o catálogo de buffs da v2.2.8.

## Conclusão

**Há pontos de balanceamento a revisar, mas não há uma regra que reserve os Mundiais à Europa.** Na amostra com os buffs novos, NA ganhou 54,1% dos replays de 2021–22 e MENA ganhou 31,4% dos de 2026. A concentração europeia é forte em 2022–23 (79,8%) e 2024 (61,1%). SAM tem poucas chances de título e o representante mais forte de MENA em 2021–22 fica muito abaixo dos melhores EU/NA.

A padronização das orgs corrige uma inconsistência própria, mas **não resolve sozinha a distribuição de força entre regiões**. Minha prioridade para a próxima etapa é definir uma referência explícita de overall por jogador/época na carreira, depois revisar os elencos históricos que venceram ou disputaram LANs. Não recomendo adicionar outro bônus geral de região agora.

Nesta versão foram alterados os buffs de orgs e os consumidores desses buffs. Nenhum overall de jogador ou coach e nenhum coeficiente regional foi alterado. As recomendações abaixo permanecem propostas.

## O que foi aplicado em main

- Catálogo editável em `data-sources/org-buffs.json`: nível e atributo únicos por identidade. Os símbolos em `teams.md` são validados contra ele.
- 277 IDs de orgs/seleções e 510 lineups cobertos. Entre os 257 IDs de clubes: 20 com +3, 52 com +2, 87 com +1 e 98 com zero. As 20 seleções permanecem neutras.
- 301 lineups mudaram de nível: 289 subiram e 12 desceram. As outras 209, incluindo seleções, mantiveram o nível. A contagem por ID preserva as variantes regionais/patrocinadas que o jogo usa.
- G2/G2 Stride, FUT NA/SSA, Pioneers OCE/SSA, KOI/Movistar KOI e Kaydop/Radosin Corp compartilham perfis, sem fundir IDs, histórico de química ou saves.
- A resolução de cartas, picks salvos, times do usuário e adversários não aceita mais o buff histórico do lineup como substituto do catálogo.
- Customizações da org criada na carreira e kits de projetos rivais continuam sendo mecânicas próprias.
- O otimizador das dailies consulta o mesmo catálogo; zero deixa de ser confundido com +1 pelo comprimento do símbolo `~`.

O +1 de uma org significa +0,6 no rating bruto do time; +3 fornece +1,8. Acima do pivô 94, a compressão de supertimes reduz o incremento no total final. Portanto, “org +3” não acrescenta três pontos ao overall individual dos jogadores.

## Experimento realizado

Comparação pareada entre o commit anterior e o catálogo novo:

- 9 carreiras por versão: região do manager NA, SAM ou MENA, cada uma com seeds 9100, 17019 e 24938.
- Dificuldade Normal, política `tuned`, seis temporadas de carreira desde Season X.
- Flags de gameplay usadas em produção habilitadas: mundo vivo, formatos por temporada, estilos e decisões de partida, diretoria, vestiário e demais recursos de carreira.
- Cada carreira usa o fluxo real de calendário, transferências, evolução e classificações.
- No fim de cada temporada com Mundial, reconstruí o campo classificado com `fieldForEvent` e repeti o torneio 100 vezes com seu **formato/layout real no jogo**. Não substituí os formatos por um Swiss genérico de 16.
- Ao retirar o time do usuário dos replays, uma vaga dele é preenchida pela regra real de backfill do motor. Isso mede a disputa entre IAs, não a taxa de vitória de um manager humano.
- 45 campos de Mundial por versão, 4.500 replays por versão; 900 por temporada. Os 100 seeds de replay são comuns aos campos, para comparação controlada.
- Season X não entra na tabela de Mundiais: o calendário do jogo respeita o cancelamento do Mundial daquela temporada.

**Limites:** são nove trajetórias por versão, com cem replays condicionados a cada campo. Não são 4.500 carreiras independentes, nem uma estimativa exata da população de jogadores. As mudanças nos buffs alteram resultados regionais e decisões posteriores da simulação; as diferenças entre versões incluem esses efeitos, além do efeito direto de rating. Esta auditoria cobre Normal e o início histórico de carreira; não estima Hard/Legacy, takeover 2027 ou saves antigos já evoluídos.

## Distribuição dos títulos nos replays

Valores percentuais. OCE/APAC/SSA não ganharam replays nesta amostra.

| Temporada | EU antes → depois | NA antes → depois | SAM antes → depois | MENA antes → depois |
|---|---:|---:|---:|---:|
| 2021–22 | 46.1% → 40.9% | 47.3% → 54.1% | 6.1% → 4.9% | 0.4% → 0.1% |
| 2022–23 | 75.0% → 79.8% | 22.1% → 20.1% | 0.8% → 0.1% | 2.1% → 0.0% |
| 2024 | 73.1% → 61.1% | 20.1% → 30.1% | 2.1% → 2.3% | 4.7% → 6.4% |
| 2025 | 54.4% → 62.7% | 24.0% → 24.1% | 8.9% → 5.7% | 12.7% → 7.6% |
| 2026 | 29.8% → 43.3% | 18.6% → 22.0% | 6.0% → 3.2% | 45.7% → 31.4% |

A padronização melhora a presença de NA em 2021–22 e 2024, mas também eleva projetos europeus. Em 2022–23, 2025 e 2026 a participação de EU aumenta nesta amostra. Logo, não seria correto apresentar os buffs como correção completa da dominância europeia.

Região significa a região em que o time joga naquela carreira, não a nacionalidade de seus atletas nem a sede da org. Por exemplo, a FURIA pode competir em NA em 2022–23; um título dela nessa condição conta para NA.

## Diferença de força dos representantes

Média, entre as nove carreiras, do rating total do melhor classificado de cada região no campo do Mundial, já incluindo os ajustes de Worlds. São forças dos times simulados, não médias do catálogo inteiro.

| Temporada | EU | NA | SAM | MENA |
|---|---:|---:|---:|---:|
| 2021–22 | 96.07 | 96.77 | 94.79 | 91.79 |
| 2022–23 | 96.97 | 95.52 | 92.17 | 92.32 |
| 2024 | 96.83 | 96.82 | 94.81 | 96.17 |
| 2025 | 97.26 | 97.13 | 96.13 | 96.87 |
| 2026 | 97.39 | 96.97 | 95.96 | 97.69 |

MENA em 2021–22 é o caso mais claro para investigar: seu melhor representante fica cerca de cinco pontos abaixo do melhor NA nesta amostra, e a região vence apenas 1 de 900 replays. Um finalista de Major deveria conseguir disputar um internacional com chance plausível, mesmo sem virar favorito ao Mundial. O sinal pede olhar para o elenco formado e seus anchors, além das cartas originais.

## Inconsistência estrutural: overall escolhido pela ordem do catálogo

`src/engine/career/development.ts` agrupa cartas por jogador e ordena apenas por `season.order`. `anchorOverall()` percorre a lista e mantém a última carta anterior ou igual à temporada. Quando duas cartas de clube têm a mesma ordem, a última inserida vence, sem uma regra explícita de split, momento ou referência da carreira.

Encontramos **62 pares jogador/ordem de temporada com overalls diferentes**. Destes, 61 estão da Season X em diante. As cartas de seleções já são corretamente excluídas desse cálculo. A diferença entre cartas de momentos distintos pode ser válida para o draft; a inconsistência está em o Road to Worlds escolher silenciosamente uma delas pela ordem do arquivo.

| Jogador/temporada | Cartas presentes | Anchor atualmente escolhido | Problema |
|---|---|---:|---|
| Radosin, 2022–23 | Vitality com Zen: 95; Vitality com Saizen: 87 | 87 | O recorte anterior da equipe toma o lugar do elenco campeão. |
| Alpha54, 2022–23 | Vitality com Zen: 94; com Saizen: 89 | 89 | Mesmo efeito no companheiro de Zen. |
| JKnaps, 2021–22 | G2 com Atomic: 91; com dreaz: 93 | 93 | A carta alternativa define a força anual sem critério de data. |
| Chicago, 2021–22 | G2 com Atomic: 90; com dreaz: 92 | 92 | Mesmo desempate implícito. |
| RelatingWave, 2021–22 | Endpoint: 82; recorte com Seikoo: 88 | 88 | Variação de seis pontos decidida pela inserção. |
| Metsanauris, 2021–22 | Endpoint: 80; recorte com Seikoo: 86 | 86 | Mesmo problema. |
| Reveal, 2026 | SSG: 92; recorte Boston: 85 | 85 | Variação de sete pontos no anchor. |

Essa regra **não favorece EU uniformemente**: também derruba Radosin e Alpha54. Corrigi-la pode fortalecer a Vitality de 2022–23. Por isso, resolver os anchors deve preceder um ajuste de regiões: tentar compensar tudo com um bônus pode mascarar ou agravar a causa.

**Proposta:** separar a carta histórica do draft da referência da carreira. Autorizar explicitamente um `careerAnchor` por jogador/época (ou introduzir uma cronologia de splits quando esse detalhe fizer parte do design). Validar unicidade/cobertura no build. Não usar simplesmente o máximo: isso transformaria toda a temporada no melhor momento individual e também fortaleceria favoritos europeus.

## Elencos que merecem revisão histórica

Os números abaixo são das cartas de clube atuais, não uma sugestão já aplicada.

| Elenco | Overalls individuais | Média | Comparação relevante | Próximo experimento |
|---|---|---:|---|---|
| Gen.G 2022–23 | ApparentlyJack 90, Noly 88, Chronic 89 | 89,0 | Campeã do Fall Major; Vitality com Zen tem média 95,7, BDS 93,3 e KC 92,7. | Testar +1/+2 nos jogadores subavaliados desse recorte, com referência de split e comparação com os finalistas de LAN. |
| Falcons 2021–22 | Ahmad 88, oKhaliD 87, trk511 89 | 88,0 | Vice do Spring Major; G2 com Atomic tem média 91,7 e BDS com Seikoo 94,7. | Revisar principalmente o pico de trk511 e conferir qual trio MENA realmente chega aos eventos simulados. |
| FURIA 2021–22 | caard 88, caioTG1 87, yanxnz 93 | 89,3 | Top 4 do Mundial e campeã do Gamers8. O representante SAM já vence 4,9% dos replays de Worlds dessa temporada. | Auditar suporte/coach e preservação do trio antes de elevar yanxnz, que já tem 93. |
| G2 Stride 2024 | BeastMode 94, Atomic 94, Daniel 95 | 94,3 | Campeã em Londres e vice do Mundial. BDS 2024 tem média 94,3. | Não parece exigir buff geral de NA; conferir química, evolução, transferências e seed dos campos. |
| Falcons 2025 | trk511 93, Rw9 94, Kiileerrz 95 | 94,0 | Campeã de Raleigh. Seu coach no catálogo tem 83. | Comparar o pacote completo com favoritos EU; não adicionar +3 novamente, pois a org já o recebe. |

O coach e a química também entram no rating. Por exemplo, o coach da FURIA 2021–22 tem 80 no catálogo; o da BDS com Seikoo tem 88. Melhorar a força de um time não precisa significar subir igualmente o overall de seus três jogadores.

Um campeão de Major não precisa dominar a temporada inteira. A Gen.G ganhou o Fall; a Vitality foi excepcional no fim de 2022–23. Se mantivermos um único overall por temporada no RTW, precisamos escolher um compromisso explícito entre a força média e o pico de LAN.

## O que já existe no balanceamento regional

Com mundo vivo habilitado, `CAREER_REGION_FIELD` já contém:

- Ajuste regional inicial: EU −5 e NA −1,5, com SAM/MENA em zero; aplicado ao campo **regional**, com fade. Não deve ser interpretado como −5 no Mundial.
- Ajuste próprio do Mundial: EU −0,5, NA +1, SAM +1,5 e MENA +1, com fade.
- Compressão comum de supertimes: acima de 94, o excesso de rating conta com inclinação 0,55.

Assim, não há ausência de compensação para as regiões menores. O tamanho do campo europeu, os anchors, os elencos efetivamente montados, coaches e caminhos do bracket precisam ser considerados antes de ampliar esses números. Ter mais candidatos fortes também aumenta a chance agregada da região mesmo quando o melhor NA tem rating parecido.

## Outro caso para conferir

O catálogo contém 1.530 cartas base, com overall entre 50 e 98, e todos os `manualAdjustment` em zero. Uma carta tem 50: Commutator, Gaimin Gladiators 2021–22. A carreira aplica piso 60 em `realPlayerView`, então essa carta já tem um valor diferente entre o draft e o RTW. Isso merece decisão de design, mas não explica a concentração europeia. Não foi alterado nesta versão.

## Ordem recomendada para o próximo balanceamento

1. **Fixar o contrato dos anchors.** Definir a referência da carreira por jogador/época e impedir desempate implícito pela ordem do JSON. Manter os recortes históricos próprios das cartas do draft.
2. **Revisar os candidatos a LAN por época.** Prioridade: Falcons 2021–22 e Gen.G 2022–23; depois pacote FURIA, incluindo coach. Usar G2 2024 como controle de um favorito NA já comparável ao campeão europeu.
3. **Medir Majors e Worlds separadamente.** Incluir classificação, top 4, finais e títulos por org, além da região, e observar os trios escalados. Só a taxa de título regional não identifica se o time sequer chegou completo ao evento.
4. **Repetir a comparação em mais trajetórias e dificuldades.** Usar os mesmos seeds, as flags de produção e os formatos reais. Avaliar também continuidade de saves antigos. Manter os buffs de org fixos durante esse experimento.
5. **Só então testar ajustes regionais residuais**, se ainda necessários. Fazer varreduras pequenas e medir o custo para o manager de cada região. Não estabelecer cotas artificiais de campeões.

Não há base nesta amostra para um aumento uniforme de todos os jogadores de NA/MENA/SAM, nem para reduzir todos os europeus. Há base para corrigir a seleção de referências e revisar casos específicos com evidência histórica.

## Regressões e calibração da versão

A nova força das orgs muda partidas determinísticas. As quatro soluções de challenges afetadas foram recalculadas sem mudar suas seeds. As soluções das 365 dailies foram recalculadas preservando todos os seeds até 01/12/2026 inclusive. Oito datas futuras precisaram de novos seeds para manter uma solução de vitória + bônus encontrada pelo auditor: 22 e 27/12/2026; 11/02, 21 e 27/04, 17/06, 01/07 e 09/09/2027. Nenhuma regra, meta ou recompensa foi relaxada.

Os digests de carreira com flags desligadas foram atualizados porque o catálogo modifica os ratings das IAs em todos os builds. Os digests anteriores passaram no worktree do commit-base antes da atualização; os testes seguem comparando saves completos.

Os cards de orgs na landing da carreira foram sincronizados com a nova ordem do seletor e a categoria calculada de KC/NRG. Isso reflete o pick atual de takeover 2027, não uma mudança na categoria histórica do buff.

Validação local concluída: `build:data`, `validate:data`, typecheck, ESLint dos arquivos alterados, suíte completa com **3.644 testes aprovados** (70 opt-in/condicionais ignorados) e build estático com pós-exportação aprovado. Os dois experimentos opt-in também concluíram sem softlocks.

## Evidência e reprodução

- Observador opt-in: `src/store/careerCatalogue.probe.test.ts`.
- Evidência compacta por carreira/temporada, resultados e os 62 casos de ambiguidade: [2026-12-01-rtw-evidence.json](2026-12-01-rtw-evidence.json).
- Rodar o observador no commit-base e na versão nova, com o mesmo comando (mudar o caminho do output):

```bash
CATALOG_AUDIT_OUT=/tmp/rtw-audit.json \
NEXT_PUBLIC_WORLD_LIFE=1 NEXT_PUBLIC_EVENT_FORMATS=1 \
NEXT_PUBLIC_MATCHDAY_STYLES=1 NEXT_PUBLIC_MATCHDAY_DECISIONS=1 \
NEXT_PUBLIC_MATCHDAY_BOXSCORE=1 NEXT_PUBLIC_REAL_ORG_START=1 \
NEXT_PUBLIC_BOARD=1 NEXT_PUBLIC_ENDLESS_VARIETY=1 NEXT_PUBLIC_FAN_FEED=1 \
NEXT_PUBLIC_LOCKER_ROOM=1 NEXT_PUBLIC_MEDIA_DAYS=1 \
npx vitest run src/store/careerCatalogue.probe.test.ts
```

O observador precisa ser copiado para o worktree antigo antes da execução. Por padrão roda nove carreiras e 100 replays por campo; `CATALOG_AUDIT_SEEDS`, `CATALOG_AUDIT_REGIONS` e `CATALOG_AUDIT_REPS` permitem ampliar a amostra. O output completo inclui cada time do campo com seu breakdown de rating. A evidência compacta no repositório preserva contagens, top 5 e melhor rating por região.

## Fontes históricas

Consultadas em 01/12/2026. As probabilidades deste documento vêm do código e do experimento; os links abaixo sustentam os marcos históricos usados para priorizar a revisão.

- [G2 Esports: resultados, Liquipedia](https://liquipedia.net/rocketleague/G2_Esports/Results): Winter Major 2022, London Major 2024 e finais de Worlds.
- [Gen.G: resultados, Liquipedia](https://liquipedia.net/rocketleague/Gen.G_Mobil1_Racing/Results): título do Fall Major 2022–23.
- [Fall Major 2022, BLAST](https://blast.tv/rl/tournaments/fall-major-2022): Gen.G 4–2 Moist na final.
- [Spring Major 2022, Liquipedia](https://liquipedia.net/rocketleague/Rocket_League_Championship_Series/2021-22/Spring): Falcons finalista.
- [Raleigh Major 2025, Liquipedia](https://liquipedia.net/rocketleague/Rocket_League_Championship_Series/2025/Raleigh_Major): título da Falcons.
- [Gamers8 2022, Liquipedia](https://liquipedia.net/rocketleague/Gamers8/2022): título da FURIA, em formato crew battle com 1v1, 2v2 e 3v3. É um título internacional relevante; não é equivalente a um Mundial RLCS exclusivamente 3v3.
- [Worlds 2022, Liquipedia](https://liquipedia.net/rocketleague/Rocket_League_Championship_Series/2021-22): campanha da FURIA e campeã BDS.
- [Season X, Liquipedia](https://liquipedia.net/rocketleague/Rocket_League_Championship_Series/Season_X): Mundial cancelado e campeonatos regionais.
