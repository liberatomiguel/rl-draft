# Road to Worlds: referências históricas e balanceamento v2.2.9

01/12/2026. Base: v2.2.8, commit `cc000812cbceedd5dde1202256c0aa3dc35a8b11`. Implementação autorizada por Miguel após a auditoria de orgs/overalls.

## O que foi corrigido

1. **Referência anual explícita por jogador.** `data-sources/career-history.json` registra as escolhas para os 84 casos com mais de uma carta de clube na mesma temporada, incluindo os 62 com overalls diferentes. O build gera `src/data/careerHistory.json`: 1.345 referências de jogador/temporada e um lineup por org/temporada. A ordenação dos arquivos deixa de escolher o overall. Uma nova ambiguidade sem revisão, uma referência inválida ou uma revisão obsoleta faz o build falhar.
2. **Um único destino histórico por jogador.** A pré-temporada usa um elenco anual por org, com 16 escolhas explícitas para os grupos de lineups alternativos. Um recorte anterior não pode puxar um atleta do seu destino posterior, como Sandrock/Falcons em 2021–22. Os recortes continuam disponíveis como cartas do draft.
3. **Montagem dos trios preservada.** Ao preencher uma vaga histórica, a IA não expulsa quem já faz parte do trio desejado nem uma contratação protegida naquela janela. Se a troca exige uma permuta sem free agent, o time de origem recebe o jogador realmente deslocado, evitando duplicatas. O elenco do usuário e clubes que ele já gerenciou continuam protegidos.
4. **Coaches históricos atualizados por temporada.** A qualidade do coach acompanha a mesma referência anual na pré-temporada, em vez de ficar presa ao valor da temporada de entrada da org. Projetos fora da cronologia histórica continuam usando seus mecanismos próprios.
5. **Revisão localizada de ratings.** Nove cartas de jogadores e quatro de coaches foram ajustadas. Não houve aumento geral de NA/SAM/MENA nem redução geral de EU. Buffs de orgs permanecem os da v2.2.8.
6. **Compensação regional deixa de durar demais.** Os valores iniciais de Worlds permanecem iguais até 2022–23. A partir de 2024, diminuem gradualmente e chegam a zero em 2026. Antes, ficavam integrais até 2026 e só zeravam mais tarde. O ajuste do campo regional não mudou.

Os anchors são referências anuais do circuito, não uma regra de usar sempre o máximo. Por exemplo, Radosin passa a usar 95 e Alpha54 94 no recorte campeão da Vitality; JKnaps usa 91 e Chicago 90 na G2 com Atomic, em lugar dos valores mais altos do recorte anterior com dreaz. A história das cartas e os picos usados no cálculo de potencial continuam disponíveis separadamente.

## Valores alterados no catálogo

| Elenco | Jogadores antes → depois | Coach antes → depois |
|---|---|---|
| FURIA 2021–22 | caard 88 → 89; caioTG1 87 → 89; yanxnz permanece 93 | Kairos 80 → 84 |
| Falcons 2021–22 | Ahmad 88 → 90; oKhaliD 87 → 89; trk511 89 → 92 | d7oom-24 81 → 85 |
| Gen.G 2022–23 | ApparentlyJack 90 → 93; Noly 88 → 91; Chronic 89 → 92 | Allushin 83 → 86 |
| Falcons 2025 | Sem alteração nos jogadores | d7oom-24 83 → 86 |
| Gaimin Gladiators 2021–22 | Commutator 50 → 60 | Sem alteração |

A Gen.G passa a ser um candidato internacional crível, abaixo do pico da Vitality. A FURIA recebe suporte ao redor de yanxnz, sem inflar sua estrela. A Falcons ganha força compatível com um finalista de Major. G2 Stride 2024 permanece como controle, com os mesmos ratings. Commutator passa a respeitar no draft o piso de 60 que a carreira já aplicava.

São escolhas de design informadas pelo histórico e pelo experimento, não avaliações numéricas publicadas pela Liquipedia. O jogo mantém um único overall anual no RTW: não reproduz dentro do mesmo ano toda a variação entre Fall, Winter, Spring e Worlds.

## Experimento final

Comparação pareada com o commit-base, usando o fluxo real de carreira e as flags de gameplay de produção:

- **Normal:** 12 carreiras por versão, quatro regiões do manager (NA, EU, SAM, MENA) × três seeds (9100, 17019, 24938).
- **Hard:** quatro carreiras por versão, mesmas regiões e seed 9100.
- Seis temporadas desde Season X, sem softlocks. Foram observados todos os 18 Majors e cinco Worlds de cada carreira, totalizando 368 campos por versão. Os Majors de Season X aqui são o formato simplificado do calendário do jogo, não uma afirmação de que existiram LANs internacionais naquela temporada.
- Cem replays por campo, seeds 83000–83099, mantendo o formato/layout real da temporada. Total de **36.800 replays por versão**, dos quais 8.000 são de Worlds.
- O observador lê o campo no momento do fechamento do evento, incluindo atletas, overalls, coach e breakdown de rating. Na repetição entre IAs, a vaga do usuário é substituída pela regra real de backfill do motor.
- **Oito saves antigos de v2.2.8** (quatro regiões × Normal/Hard), capturados no início de 2022–23, foram carregados pela migração existente e continuados por duas temporadas na versão nova. Todos concluíram as duas, sem softlock, sem encerramento de carreira e sem duplicatas de jogadores no mundo ao fim das temporadas.

Estes replays são condicionados aos campos classificados de 16 trajetórias por versão; não são 36.800 carreiras independentes. A amostra Hard é menor. As diferenças incluem mudanças de classificação, transferências e evolução ao longo das carreiras, além do efeito direto dos ratings. Não garantem uma distribuição idêntica nos saves de todos os usuários nem cobrem toda a era infinita.

O observador foi ampliado em relação à auditoria anterior: agora inclui EU como região do manager, Majors, finais/top 4 e fotografa o campo no fechamento do evento, em vez de apenas na revisão da temporada. Por isso, a referência da tabela abaixo foi medida novamente no commit-base com o mesmo observador.

## Títulos de Worlds em Normal

Percentual dos 1.200 replays por temporada. OCE/APAC/SSA não tiveram títulos nesta amostra.

| Temporada | EU antes → depois | NA antes → depois | SAM antes → depois | MENA antes → depois |
|---|---:|---:|---:|---:|
| 2021–22 | 41.8% → 48.2% | 53.4% → 37.0% | 4.7% → 10.8% | 0.1% → 4.1% |
| 2022–23 | 79.9% → 63.3% | 20.0% → 36.5% | 0.1% → 0.0% | 0.0% → 0.2% |
| 2024 | 65.2% → 38.6% | 26.6% → 32.8% | 2.2% → 11.5% | 6.1% → 17.1% |
| 2025 | 62.8% → 35.2% | 23.5% → 37.8% | 5.4% → 5.8% | 8.2% → 21.2% |
| 2026 | 39.0% → 21.0% | 20.9% → 40.8% | 4.6% → 2.5% | 35.5% → 35.7% |

A Europa continua favorita em 2022–23, coerente com a força da Vitality/BDS/KC, mas deixa de ter uma concentração tão alta em Normal. SAM e MENA passam a disputar o primeiro Mundial com chances mensuráveis. Em 2024–26, os títulos se distribuem entre EU, NA e MENA; SAM mantém chances menores e variáveis conforme o elenco que chega ao evento.

## Títulos de Worlds em Hard

Percentual dos 400 replays por temporada. A menor amostra torna as diferenças entre trajetórias mais visíveis.

| Temporada | EU antes → depois | NA antes → depois | SAM antes → depois | MENA antes → depois |
|---|---:|---:|---:|---:|
| 2021–22 | 47.5% → 42.8% | 48.5% → 34.8% | 3.8% → 13.8% | 0.2% → 8.8% |
| 2022–23 | 80.5% → 82.5% | 19.0% → 15.8% | 0.5% → 1.2% | 0.0% → 0.5% |
| 2024 | 52.5% → 28.0% | 40.2% → 37.5% | 2.2% → 22.5% | 5.0% → 12.0% |
| 2025 | 64.5% → 39.5% | 17.2% → 26.2% | 6.0% → 13.5% | 12.2% → 20.8% |
| 2026 | 50.0% → 39.2% | 10.5% → 22.8% | 6.2% → 3.8% | 33.2% → 34.2% |

Em Hard, a Europa ainda domina 2022–23 nesta amostra. Não foi aplicada uma cota artificial de vencedores por região. Os demais anos mostram competição entre regiões e os primeiros representantes de SAM/MENA ficam mais competitivos.

## Classificação e desempenho por org em Normal

Os números abaixo contam presença nos campos das carreiras, antes dos replays. A porcentagem de título usa **todos** os replays daquele evento/temporada, incluindo os campos em que a org não se classificou. “Final” e “top 4” são contagens dos replays, disponíveis na evidência.

| Org / temporada | Evento | Presença antes → depois | Títulos antes → depois |
|---|---|---:|---:|
| Falcons 2021–22 | Majors | 36/36 → 35/36 | 0.06% → 1.42% |
| Falcons 2021–22 | Worlds | 12/12 → 12/12 | 0.08% → 4.08% |
| FURIA 2021–22 | Majors | 36/36 → 36/36 | 0.61% → 1.53% |
| FURIA 2021–22 | Worlds | 12/12 → 12/12 | 4.67% → 10.75% |
| Gen.G 2022–23 | Majors | 11/36 → 23/36 | 0.08% → 5.58% |
| Gen.G 2022–23 | Worlds | 2/12 → 7/12 | 0.00% → 6.33% |

A Gen.G passa de 11 para 23 presenças em 36 campos de Major e de duas para sete em 12 campos de Worlds. O ganho não vem só da partida final: a reconstrução do elenco e sua força afetam também o caminho de classificação.

## Por que antecipar o fim da compensação de Worlds

O primeiro experimento aplicou os anchors, ratings e correções de montagem mantendo o fade antigo. Em Normal, EU caiu para 15,4% em 2025 e 6,2% em 2026; os melhores representantes de NA/MENA já estavam fortes e ainda recebiam o bônus integral. A versão final preserva a compensação inicial e a retira gradualmente em 2024–25. EU termina com 35,2% em 2025 e 21,0% em 2026, sem aumentar ratings individuais europeus. A tabela de forças e os resultados dos experimentos ficam reproduzíveis pelo mesmo observador e commit-base.

## Dailies, desafios e compatibilidade

As novas cartas mudam elegibilidade, ofertas e resultados determinísticos também no draft. As soluções de cinco desafios foram renovadas mantendo objetivos, limites, recompensas e IDs. Apenas Perfect Storm precisou de seed nova: **29814 → 29815**, após busca de 50 mil políticas no seed antigo sem encontrar três estrelas. Progresso já conquistado continua associado ao mesmo ID.

As 365 dailies mantêm uma solução legal de vitória + bônus. Todos os seeds até **01/12/2026 inclusive** foram preservados; em um caso passado, o auditor precisou de uma busca de ações legais além das políticas amostradas. Oito datas futuras foram recalibradas: 21/12/2026; 31/01, 27 e 29/03, 02/05, 31/08, 12/09 e 07/11/2027. Nenhum objetivo ou recompensa foi reduzido, e nenhum resultado já conquistado foi apagado.

Os digests completos de carreira com flags desligadas foram renovados após confirmar os da v2.2.8 no commit-base. Isso registra os novos anchors/mercado/coaches, mantendo as comparações de save completas. Persist keys, versões do formato de save, migrações e IDs das cartas permanecem iguais. O balanceamento é atualizado para saves existentes conforme as referências derivadas do catálogo; elencos/eventos já armazenados não são reescritos retroativamente.

`BALANCE_VERSION` passa de 59 para 60. Os buffs de org permanecem canônicos e inalterados.

## Arquivos e reprodução

- Fontes: `data-sources/teams.md` e `data-sources/career-history.json`.
- Build puro e validação de ambiguidades: `scripts/lib/career-history.mjs` e `src/data/careerHistory.test.ts`.
- Regressões do motor: `src/engine/career/historyAnchors.test.ts`.
- Comparador de campos reais: `src/store/careerCatalogue.probe.test.ts`.
- Continuidade entre versões: `src/store/careerHistory.continuation.probe.test.ts`.
- [Evidência por campo, classificações, títulos, finais/top 4 e valores alterados](2026-12-01-rtw-retune-evidence.json).

```bash
CATALOG_AUDIT_OUT=/tmp/rtw-normal.json \
NEXT_PUBLIC_WORLD_LIFE=1 NEXT_PUBLIC_EVENT_FORMATS=1 \
NEXT_PUBLIC_MATCHDAY_STYLES=1 NEXT_PUBLIC_MATCHDAY_DECISIONS=1 \
NEXT_PUBLIC_MATCHDAY_BOXSCORE=1 NEXT_PUBLIC_REAL_ORG_START=1 \
NEXT_PUBLIC_BOARD=1 NEXT_PUBLIC_ENDLESS_VARIETY=1 NEXT_PUBLIC_FAN_FEED=1 \
NEXT_PUBLIC_LOCKER_ROOM=1 NEXT_PUBLIC_MEDIA_DAYS=1 \
npx vitest run src/store/careerCatalogue.probe.test.ts
```

Para Hard: `CATALOG_AUDIT_DIFFICULTY=hard CATALOG_AUDIT_SEEDS=1`, mantendo as demais variáveis. Copiar o observador para o worktree de v2.2.8 para a comparação pareada. Para capturar saves antigos no início de 2022–23, usar `CATALOG_AUDIT_SAVE_DIR=/tmp/old-saves` no worktree antigo. No novo, executar a probe de continuidade com `HISTORY_OLD_SAVES=/tmp/old-saves`, as mesmas flags e, opcionalmente, `HISTORY_CONTINUATION_OUT=/tmp/continuation.json`.

## Validação da publicação

`build:data`, `validate:data`, TypeScript e ESLint dos arquivos alterados aprovados. Suíte completa: **3.651 testes aprovados**, 71 opt-in/condicionais ignorados. Build de produção e pós-exportação estática aprovados. As probes Normal/Hard e de continuidade também concluíram sem softlocks.

## Fontes históricas usadas na revisão

- [Falcons: resultados, Liquipedia](https://liquipedia.net/rocketleague/Team_Falcons/Results): vice do Spring Major 2021–22.
- [Gen.G: resultados, Liquipedia](https://liquipedia.net/rocketleague/Gen.G_Mobil1_Racing/Results): campeã do Fall Major 2022–23.
- [Gen.G × Moist, final do Fall Major, BLAST](https://blast.tv/rl/tournaments/fall-major-2022/series/ef308bb5/moist-gen-g): título e desempenho do elenco.
- [FURIA, Liquipedia](https://liquipedia.net/rocketleague/FURIA): histórico do elenco e de seus coaches.
- [Gamers8 2022, Liquipedia](https://liquipedia.net/rocketleague/Gamers8/2022): título da FURIA em crew battles, com 1v1, 2v2 e 3v3; não foi tratado como um Mundial RLCS exclusivamente 3v3.
- [Raleigh Major 2025, Liquipedia](https://liquipedia.net/rocketleague/Rocket_League_Championship_Series/2025/Raleigh_Major): título da Falcons.
