# Etapa 2 · Exploração

O ramo `etapa-2-mundo` continua a Etapa 1 em `d87c7b1`. A campanha abre em `index.html`. Para testar trechos específicos sem alterar o ponto salvo, abra `index.html?treino=mundo`. Use **Menu → Título** para retornar aos treinos e **Jogo completo** para seguir para a campanha. O acesso direto à Bolsa é `index.html?treino=bolsa`. Os nove treinos da Etapa 1 continuam em `?treino=jornada`.

## Roteiro de teste

| Treino | Experimento |
| --- | --- |
| Rua e rio | Desça pela calçada ao sul da rua do café. Hakkai chega ao pé da escada, voltado para o rio. Suba de volta ou caminhe para oeste até o cruzamento. |
| Fonte e Nao | Passe pelo gradil atrás da fonte. Fale com Nao, escolha o motivo do desenho e saia pelo portão a sudoeste. Na margem, vá até a câmera à direita do pescador. Aperte Ação para enquadrar e outra vez quando a moldura ficar verde. Volte pelo portão a leste e entregue a foto. |
| Sala 2-B | Ande entre as fileiras, encoste em uma carteira na diagonal e volte ao corredor. A manhã continua até confirmar o começo da aula. |
| Bolsa | Fixe um item, confira o ganho indicado na barra, use o item e mude de aba. O retrato de Hakkai acompanha a região. |
| Evacuação | Percorra as ligações entre corredor, 2-B, Ala B e pátio. No mapa, marque o resgate que deseja fazer. |
| Esfera | No Despertar, use o botão circular ou **C**. A Esfera custa 50 de Tensão Vital. Rebatidas e esquivas perfeitas acumulam até três cargas. A abertura do Executor conta no momento do impacto. |
| Arquipélago e Três Luas | Em **Menu → Missões**, marque a missão opcional. A linha verde indica o próximo objetivo. A rota avança com a coleta. A missão principal pode ser retomada pelo mesmo menu. |

**A ponte de Nao** é opcional. A foto e o desenho entram no progresso normal da manhã. O desenho vale 15 XP uma única vez e pode ser lido nas Memórias da Bolsa. A passagem não fica disponível durante a evacuação. A versão de movimento reduzido mantém o trem enquadrado e espera o disparo manual.

## Verificação

Use Node 22 ou mais recente com `@napi-rs/canvas@0.1.100`. Execute os comandos na raiz do projeto.

```sh
node tests/mundo.cjs
node tests/arte.cjs
node tests/jornada.cjs
node tests/audio.cjs
node tests/aura.cjs
```

Os três primeiros programas cobrem computador, celular vertical e celular horizontal. O teste de mundo verifica, entre outros pontos, a orientação na volta do rio, o desvio de carteiras, o retorno com a foto salva, o custo e o impacto da Esfera e a separação entre treino e campanha. O teste de arte verifica 73 acessos e percorre a evacuação por comandos. O teste de áudio simula uma falha de rede seguida de recuperação.

## Desempenho medido

Em um servidor HTTP local, com Playwright e Chromium 143, rode o teste a seguir por versão. O segundo argumento seleciona a qualidade baixa (0) ou média (1). A variável opcional `CHROME_BIN` define o executável.

```sh
node tests/desempenho.cjs http://127.0.0.1:8000/index.html 0
node tests/desempenho.cjs http://127.0.0.1:8000/index.html 1
```

O volume inicial de recursos registrado pelo navegador diminuiu de 7.254 para 5.263 KiB, cerca de 27%. A versão passou a carregar um atlas de sprites no lugar das pranchas grandes de retratos. Os arquivos originais continuam no repositório.

| Cena | Canvas 2D · Etapa 1 → 2 | WebGL médio · Etapa 1 → 2 |
| --- | ---: | ---: |
| Rua do café | 2,3 → 1,2 ms | 3,2 → 2,5 ms |
| Rio | 1,9 → 1,1 ms | 2,8 → 2,3 ms |
| Pátio da fonte | 2,2 → 0,9 ms | 3,1 → 2,2 ms |
| Sala 2-B | 2,2 → 1,3 ms | 3,2 → 2,6 ms |
| Corredor | 3,1 → 2,2 ms | 4,6 → 4,4 ms |
| Executor | 4,3 → 3,6 ms | 5,9 → 5,3 ms |

Valores em milissegundos por passo e desenho, em 844 × 390 com toque emulado. Cada célula usa a mediana de três execuções com 30 quadros de aquecimento e 100 amostras. Canvas 2D rodou por software com leitura de um pixel. Em WebGL, a medição vai até o envio do quadro e exclui a espera pela GPU. Compare as versões dentro de cada coluna. O teste não mede FPS em um iPhone físico. O custo pode variar conforme o navegador, a composição gráfica e o aparelho.
