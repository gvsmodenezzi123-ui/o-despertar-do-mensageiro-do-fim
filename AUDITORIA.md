# Revisão da campanha · sala18

## Achados e correções

| Prioridade | Módulo | Problema e intervenção |
|---|---|---|
| P0 | c2_julios | A condição do corte lia a direção da travessia ao contrário. Julios fica com zero HP enquanto aguarda a esquiva. O corte aceita aproximação pelas duas direções, inclusive com pouco espaço atrás dele. |
| P0 | s_fight, s_routes | Era possível abandonar uma onda e retornar com a trava de combate ativa. As saídas ficam antes da primeira onda e bloqueiam durante resgates e combates. A chamada na 2-B dá Tensão, a Ala B tem socorro e o pátio repõe o treino se faltar nível. Haru continua obrigatória. |
| P0 | c3_askad | A fuga levava direto ao confronto narrado. Agora há um checkpoint e um duelo de Hakkai contra Malik, com 840 HP, recuperação vulnerável e derrota possível. Só a vitória libera o Epitáfio na campanha. Replays e DEV permitem escolher cenas. |
| P1 | combat, s_intro | A pausa de interação invalidava a saída dos acompanhantes. Fontes preservam o salto concluído. Haru e Kuro continuam seguindo Hakkai. |
| P1 | prog, econ, c3_askad | Estein herdava multiplicadores do herói e a guarda reduzia dano duas vezes. Usa 320 HP, força 4,2, guarda de 60%, sem XP ou inventário. O nível de Hakkai permanece salvo. |
| P1 | c2_hunt | Faltava caminho de treino antes do galpão. O Canal das Fundições oferece três travessias, oito patrulhas renováveis, remessas e três fontes. Um save no portão abaixo do nível 20 permite retornar ao canal. |
| P1 | sprites, combat, art | O encaixe da arma dependia de deslocamentos fixos. A mão do quadro atual orienta a ponta de apoio. Ataques laterais e reações usam poses da própria sprite. A aura compartilha nove quadros com variações de cor. |
| P1 | main, s_intro, s_school, s_city | Os retratos disputavam espaço com o texto e apareciam como recortes. As falas usam nome e texto, com reação do ator disponível em cena. O HUD e os menus mantêm retratos. |
| P1 | c3_aeth, epitafio, goldweek | Jinichi passa a se deitar depois da chegada. As imobilizações usam aproximação e poses dos atores, sem o braço sobreposto. |
| P1 | duelo, kaiser, goldweek | A audiência e as duas fases do duelo usam o mesmo salão do trono. A entrada, a repulsão e a retomada do controle acontecem no local. O Epitáfio também transcorre sem ilustrações externas. |
| P2 | scenery, relics, c2_psico | Revisão das ilhas distantes, névoa, borda rochosa e cobertura da entrada da caverna. |

## Progressão

Hakkai ganha 9 HP máximos por nível. A força base aumenta 0,16 por nível. A região define a vida dos inimigos comuns e o multiplicador de XP. A diferença de nível ajusta o dano recebido dentro de limites. A Quimera tem 365 HP.

| Acesso | Nível |
|---|---|
| Quimera | 10 |
| Corrente | Livre após a Quimera |
| Galpão | 20 |
| Magnólia | 25 |

Continuam os requisitos anteriores do ginásio, da ponte de corda e da vila. Os atalhos de auditoria usam uma chave de checkpoint separada.

## Verificação

Executar na raiz com Node e as dependências do ambiente de teste.

- `node tests/arte.cjs desktop`, `node tests/arte.cjs phone` e `node tests/arte.cjs land` executam 63 casos de cena por configuração e sequências adicionais de jogo.
- `node auditoria/tests/arte.cjs land` repete a suíte na versão de teste.
- `node tests/aura.cjs` compara os quadros em três cenários nos modos normal e suave.

A suíte usa Canvas e entradas simuladas. Ela verifica transições da escola, fonte, nível 19/20 no canal, finalização de Julios, isolamento de Estein, derrota e vitória contra Malik e as duas fases de Kaiser, incluindo compatibilidade com um save anterior de fase 2. A finalização de Julios é testada após aplicar dano diretamente. Os testes de passagem deslocam o jogador aos pontos de interação.

Falta validar em aparelho físico o controle por toque, a legibilidade das legendas com o teclado do navegador e o ritmo de XP numa campanha contínua. Capturas pontuais não cobrem todos os quadros de ataques, roupas ou combinações de saves antigos.

## Revisão de continuidade

O último quadro do choque e o início da luta usam os mesmos pontos de apoio. A arena tem origem 64 pixels abaixo da origem do salão. A suíte confere as posições dos dois atores nessa passagem e testa se o desafio acontece com os dois no chão. A transformação conserva a sala. A rota de teste de Lúcios começa na entrada do salão e a de Kaiser começa diretamente no combate.

As cenas do altar e da gravata usam Hakkai no apartamento. O rastreador aparece com Jinichi na viela. O painel de trânsito exibe a visibilidade em Tóquio e a abertura sobre a escola usa as camadas da cidade. A Lâmina do Julgamento, a Relíquia e a chegada a Magnólia são mostradas com os atores em cena. O fogo usa uma folha de animação.
