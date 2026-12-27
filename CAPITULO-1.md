# Shibuya · O início do fim

Versão de teste em `capitulo-1-shibuya`. A adaptação usa o roteiro do jogo na revisão ee74bfe. Ren, Nao, Souta e as histórias opcionais são propostas para o jogo, sem conferência com o manuscrito de Chūmon. A passagem ao Capítulo 2 permanece a da campanha original. A integração na main aguarda aprovação.

## O que testar

1. Saia do apartamento e siga pelo cruzamento ou pela galeria coberta em Dōgenzaka. É possível voltar do colégio ao bairro antes da aula. Na pausa, abra Missões.
2. Em **Sinal adiantado**, ouça os receptores de Som, Flores e Chá, nessa ordem. Depois procure Souta na biblioteca. A gravação de Mori indica a trava da passagem leste da Ala B.
3. Em **Asas de papel**, peça ajuda a Nao em Artes, escolha a cor e entregue o pássaro a Ren na enfermaria. É possível conversar com Ren primeiro. O sinal combinado reduz o tempo de resgate de 180 para 85 quadros, aproximadamente. Em **Depois da aula**, procure a mesa no café e o cavalete em Artes em qualquer ordem.
4. Confirmar na carteira encerra a manhã. Durante o apagão, ajude Mori na porta direita ou examine a janela à esquerda. A primeira opção abre o atalho mesmo sem resolver os rádios. A segunda aumenta o aviso do sopro de 44 para 58 quadros.
5. Pegue o cano perto da entrada. Vá pelo corredor ou atravesse a Ala B para chegar ao extremo leste. Os dois registros desativam os respectivos jatos nos dois corredores. A 2-B contém a lista de chamada e uma bolsa de atletismo. Os tênis reduzem a recarga da esquiva de 24 para 18 quadros. A munhequeira reduz de 35% para 25% a parcela de dano que atravessa a guarda. Volte à bolsa para trocar.
6. Quebre as portas e permaneça junto de cada colega para socorrê-lo. Depois de encontrar Haru na 2-A, saia pela Ala B ou volte pelos demais alunos. Encontrar Haru dá 130 XP uma vez. A última onda vale 33 XP e o pátio interno 24 XP, suficientes juntos para superar os 180 XP do nível 4 sem repetir ondas.
7. Escolte Haru, proteja a barreira e use a esquiva no aviso de desabamento. O Voto pede três acertos em nove batidas. Abaixo da metade da vida, o Executor combina cauda e sopro na fase desperta. A Tensão Vital pode se esgotar.
8. Nas ruínas, use o direcional para levantar. Procure os colegas que saíram ou seus objetos antes de falar com Lúcios. A ausência de alguém não confirma sua morte.

## Validação

Execute `node tests/arte.cjs` com Node 22+ e @napi-rs/canvas. Para testar só Shibuya use `ONLY_C1=1 node tests/arte.cjs desktop`. A suíte controla a posição e os comandos, simula o DOM, encerra inimigos para isolar transições e verifica consequências, repetição, checkpoints e combate. Não mede o equilíbrio de uma partida humana. Em aparelho físico, conferir toques simultâneos, leitura dos avisos, áudio e retomada do save. Em saves antigos sem identidade dos resgatados, o total é preservado e atribuído pela ordem das portas.
