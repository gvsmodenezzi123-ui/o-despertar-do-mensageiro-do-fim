# O Despertar do Mensageiro do Fim · Etapa 1

A versão de trabalho está no ramo `etapa-1-jogabilidade`, a partir de `capitulo-1-shibuya`. Mantém os mapas, personagens, cenas, retratos e a estrutura do jogo. As mudanças se concentram nos sistemas da partida. O jogo continua em HTML5.

## Onde testar

O endereço `index.html?treino=jornada` abre nove pontos de teste independentes. A primeira opção já entra na Bolsa. Para seguir a campanha, selecione **Jogo completo** ou abra `index.html` sem parâmetros.

| Trecho | O que experimentar |
| --- | --- |
| Bolsa | Fixar chá, observar o ganho previsto, consumir e fechar. Testar a mochila vazia e a leitura de memórias. |
| Escolta | Ficar perto de Haru. Desviar da cauda e rebater as esferas para quebrar as escamas. |
| Executor | Alternar guarda com ataques e esquivar do mergulho. No Eclipse, entrar no olho. |
| Quimera | Induzir o bote e sair da área. A fera se expõe se errar. O atordoamento tem recuperação. |
| Canal | Revisitar o cais sudoeste e o sudeste. As três remessas desmobilizam patrulhas e permitem alcançar o nível 20. |
| Julios | Na segunda fase, usar Lua Negra durante a preparação da pancada e Corte Sombrio durante a varredura. |
| Al-Zaman | Dar golpes pesados em diferentes soldados da falange para prolongar o Apagão de Sora. |
| Malik | Atacar na recuperação para romper o bloqueio. A ferida causada por Estein permanece. |
| Kaiser | Observar a seleção de investidas em função da distância e da defesa de Lúcios. |

Na Bolsa, toque nas abas e nas linhas. No teclado, I abre, Q e E trocam de aba, as setas selecionam, Z confirma, F fixa e Esc fecha. Na luta, use Z para golpear, X para esquivar, Shift para guardar e C para usar o poder. V alterna as técnicas desbloqueadas.

## Progresso

O navegador salva no espaço `mensageiro.jornada.1`. A leitura tenta esse registro, depois os dois formatos anteriores no mesmo navegador e origem. A importação mantém o nível e converte a fração de XP. Abrir outra origem ou outro navegador não transfere o progresso. A gravação inclui itens, efeitos temporários, multiplicador do Voto e quedas. Algumas cenas recuperam vida ou Tensão Vital no início da tentativa. Se o armazenamento falhar, o retorno só estará disponível na aba aberta.

## Verificação local

Com Node 22 ou posterior e `@napi-rs/canvas@0.1.100` disponível, execute na raiz.

```sh
node tests/arte.cjs
node tests/jornada.cjs
```

Os testes usam o Canvas 2D com armazenamento e DOM simulados em computador, celular na vertical e na horizontal. O segundo conjunto verifica carga e migração, treino, Bolsa, técnicas, dano, efeitos, pausa, ondas, caminhos até o reator e isolamento das repetições. Para salvar capturas, defina a variável `FRAMES` com uma pasta de saída. As capturas do cenário não incluem os elementos HTML sobre o Canvas. Os testes não medem o desempenho do Safari, o áudio nem o pós-processamento em uma GPU real.
