# Capítulo 2 · Psico e Belt

Abra o jogo normalmente para continuar a campanha. Os atalhos de teste usam progresso temporário e voltam ao título sem salvar sobre a partida.

| Atalho | Ponto de entrada |
| --- | --- |
| [Abertura](index.html?treino=psico) | Chegada a Psico e despertar na gruta |
| [Ilhas](index.html?treino=ecos) | Arquipélago dos Ecos |
| [Quimera](index.html?treino=quimera) | Covil, nível 10 |
| [Corrente](index.html?treino=corrente) | Travessia com rajadas de vento |
| [Belt](index.html?treino=belt) | Rua dos Alfaiates |
| [Caçada](index.html?treino=cacada) | Investigação após a perseguição |

## Exploração

Na gruta, use o direcional para levantar. Suba os degraus entre as duas chamas. A entrada na Trilha Negra permite voltar. No arquipélago, o mapa fica na pausa. Na corrente, segure a guarda durante as rajadas.

Na gruta e em Belt, C abre o mapa e X pressionado permite correr. Use setas ou toque nos locais, amplie e escolha **Traçar rota**. A trilha é um guia visual. **Missão principal** volta a apontar para o próximo objetivo.

Na cidade, visite o alfaiate e investigue o beco a leste da torre. À noite, ouça o informante na taverna e o estivador no cais em qualquer ordem. As duas pistas liberam o portão do leste. Os três astrolábios e a fonte da águia formam um desvio opcional.

## Manutenção

A planta da cidade e as coordenadas das portas ficam em `js/belt_world.js`. Os salvamentos anteriores usavam uma avenida de 1.200 × 440. A entrada lê essas coordenadas e grava os novos pontos com `v: 2`. O atlas gráfico contém sprites e texturas WebP em escala de jogo. A camada de desenho e os limites das ilhas usam a mesma máscara de chão.

Com Node e as dependências dos testes de arte, rode `node tests/psico.cjs` para testar a gruta, os retornos, a chegada pela corrente, a migração de pontos salvos, as pontes, as rotas, os astrolábios e a investigação. A suíte `node tests/arte.cjs` cobre as ligações do arquipélago e a progressão do restante da campanha.
