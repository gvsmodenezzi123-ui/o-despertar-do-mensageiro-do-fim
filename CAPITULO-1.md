# Shibuya · O início do fim

Documento de design do primeiro capítulo. A referência narrativa é o roteiro em js/s_*.js da versão ee74bfe. A comparação com o manuscrito de Chūmon permanece em aberto.

## Uma promessa que o jogador pode descobrir

A manhã dá sentido ao custo do Voto de Sacrifício. Quem investiga a mesa dos três e o desenho do clube percebe que Haru já planejou o fim da tarde. Na despedida, Shin pede que guardem seu lugar. Quem vai direto à aula ouve a despedida original. O encontro com os amigos e a aparição dos caçadores continuam essenciais.

## Primeira versão implementada

- O jogador sai do apartamento e escolhe entre a multidão do cruzamento e a passagem da galeria, perto da loja de conveniência. A galeria liga as duas calçadas por transição curta. O cruzamento oferece uma página opcional. Ambos desembocam na rua do café e permitem o retorno.
- O portão conecta a escola à cidade. A porta sul da 2-B devolve o grupo ao corredor. Sentar e confirmar encerra a manhã. Não há relógio de punição.
- A pausa mostra Missões durante a exploração. Depois da aula aceita os dois objetos em qualquer ordem e rende 15 XP extras uma única vez. Última chamada usa o contador de resgates da campanha.
- Nas ruínas, o relógio e a página são opcionais. Falar com Lúcios inicia a despedida. As respostas variam a conversa e a partida permanece comum.

## Próximos trechos do mesmo capítulo

| Trecho e diagnóstico | Mudança planejada | Critério jogável |
| --- | --- | --- |
| A aula em s_school encadeia os presságios até a queda | Devolver o controle após o apagão. A janela revela a fenda e ajudar Mori abre uma saída lateral | As duas ações conduzem ao impacto sem travar a turma |
| foundHaru em s_fight salta ao pátio | Percorrer a Ala B com Haru, sinalizar espaços perigosos e manter a opção de socorrer os colegas | Resgates permanecem únicos ao voltar pela 2-B |
| schoolDoor em s_routes exige nível 4 | Medir XP da rota direta e compensar com XP de missão se necessário | Chegar ao ginásio sem repetir ondas, mesmo ignorando os opcionais |
| O dragão já tem escolta, barreira e despertar | Conferir o alcance do sopro, a leitura da cauda e o gasto de Tensão Vital após o Voto | Derrota e nova tentativa possíveis, vitória exige ação do jogador |
| O relógio marca 07:03 antes da aula das 08:30 | Confirmar o horário no original antes de atribuir uma causa à parada | Manter coerência entre o objeto e as falas |

## Validação

Execute node tests/arte.cjs com @napi-rs/canvas. As transições usam coordenadas simuladas. Em aparelho físico, caminhe pelos dois percursos, volte do clube ao café, cancele a aula, abra o diário e confira se os comandos por toque ficam livres. Teste também a derrota antes e depois do Voto e o carregamento dos checkpoints. Não publicar na versão principal até a aprovação.
