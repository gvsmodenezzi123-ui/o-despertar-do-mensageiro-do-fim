# Capítulo 2 · Psico e Belt

Abra o jogo normalmente para continuar a campanha. Os atalhos de teste usam progresso temporário e voltam ao título sem salvar sobre a partida.

| Atalho | Ponto de entrada |
| --- | --- |
| [Abertura](index.html?treino=psico) | Chegada a Psico e despertar na gruta |
| [Ilhas](index.html?treino=ecos) | Arquipélago dos Ecos |
| [Quimera](index.html?treino=quimera) | Covil, nível 10 |
| [Corrente](index.html?treino=corrente) | Travessia com rajadas de vento |
| [Belt](index.html?treino=belt) | Rua dos Alfaiates |
| [Usina](index.html?treino=belt&local=usina) | Válvula da comporta |
| [Lago](index.html?treino=belt&local=lago) | Carpas e árvores dos jardins |
| [Praça das Águas](index.html?treino=belt&local=fonte) | Fonte da águia |
| [Canal](index.html?treino=belt&local=canal) | Ponte central |
| [Caçada](index.html?treino=cacada) | Investigação após a perseguição |

## Exploração

Na gruta, use o direcional para levantar. Suba os degraus entre as duas chamas. A entrada na Trilha Negra permite voltar. No arquipélago, o mapa fica na pausa. Na corrente, segure a guarda durante as rajadas.

Na gruta e em Belt, C abre o mapa e X pressionado permite correr. Use setas ou toque nos locais, amplie e escolha **Traçar rota**. A trilha é um guia visual. **Missão principal** volta a apontar para o próximo objetivo.

Na cidade, visite o alfaiate e investigue o beco a leste da torre. À noite, ouça o informante na taverna e o estivador no cais em qualquer ordem. As duas pistas liberam o portão do leste. Os três astrolábios e a fonte da águia formam um desvio opcional.

## Da usina ao cais

1. Use **Z** ou **Ação** diante da válvula de latão. As grades sobem, a roda ganha velocidade e a correnteza aumenta. Use o mesmo controle para reduzir a vazão. A campanha guarda a posição da comporta.
2. Siga para baixo, atravesse a ponte à esquerda e examine a fonte da águia. Com a comporta aberta, a água eleva a Tensão Vital a 50 se estiver abaixo disso. A recompensa dos astrolábios permanece independente.
3. Caminhe perto da margem do lago a oeste para ver os peixes se afastarem. As árvores e suas sombras acompanham o vento. A opção de redução de movimento limita esses efeitos.
4. As três pontes sobre o canal levam ao mercado, aos arquivos e ao porto. Três escadarias ligam os bairros centrais à parte alta. Para conferir a iluminação, use **Ver noite** ou **Ver dia** no mapa. A prévia preserva o horário da investigação. Durante a noite da história, a troca fica disponível apenas em treino.

## Manutenção

A planta de Belt ocupa 2.184 × 1.660 pixels. `js/belt_arte.js` define as margens, a máscara de chão e as travessias. `js/belt_world.js` reúne os destinos, os moradores e o progresso. A entrada converte pontos da avenida de 1.200 × 440 e recupera posições da versão 2 que ficaram sob novos obstáculos. As artes WebP em `assets/psico/` são lidas por `js/psico_folhas.js`.

`js/belt_agua.js` recorta os reflexos e os barcos pelos vãos das pontes. A água, a vegetação e a navegação compartilham as rotinas de `js/cidade_agua.js`, `js/cidade_luz.js` e `js/cidade.js` com Shibuya. O estado das ondas pertence à cena e é descartado na saída.

Com Node e as dependências dos testes de arte, rode `node tests/psico.cjs` para testar a gruta, os retornos, a chegada pela corrente, a migração, as quatro pontes, as três escadarias, os 13 destinos entre si, os percursos dos 20 moradores, a vazão, o vento, a iluminação, o mercado, os astrolábios e a investigação. A suíte `node tests/arte.cjs` cobre as ligações do arquipélago e a progressão do restante da campanha.
