---
id: ACO-002
nome: Coletar
tipo: Ação
texto: em vigor
conferido: 2026-12-31
---

# Coletar

Cortar, quebrar, colher e abrir corpos. É de onde vem todo material, e **nunca falha**.

| Dado               | Valor                          |
| ------------------ | ------------------------------ |
| Tecla              | E, de frente para o recurso    |
| Duração            | De 1,5 a 6 segundos            |
| O que a interrompe | Andar, virar-se ou sofrer dano |

## Como se faz

1. Fique de frente para o recurso. Um aviso mostra a tecla e, se faltar uma ferramenta, diz qual.
2. Aperte E uma vez e espere. O que ele dá vai direto para a mochila.

- **R1.** Cada recurso pede as mãos ou uma ferramenta, que é usada sozinha, da mão ou do cinto. Na mochila, ela não serve.

| O que se coleta                                   | Com o quê                                | Tempo       |
| ------------------------------------------------- | ---------------------------------------- | ----------- |
| Planta, como a [urtiga](../plantas/urtiga.md)     | Mãos                                     | 1,5 segundo |
| Corpo de criatura                                 | [Faca](../itens/faca-simples.md)         | 3 segundos  |
| [Pedregulho](../plantas/pedregulho.md)            | [Picareta](../itens/picareta-simples.md) | 5 segundos  |
| Árvore, como o [carvalho](../plantas/carvalho.md) | [Machado](../itens/machado-simples.md)   | 6 segundos  |

- **R2.** Quem é interrompido não ganha nada, e recomeça. Na árvore e no pedregulho, o trabalho feito fica guardado por 1 hora do mundo.
- **R13.** O corpo de uma criatura some assim que é aberto.

## O que muda o resultado

- **R3.** Cada ponto de Força acima de 5 deixa 2% mais rápido cortar e quebrar.
- **R4.** Cada ponto de Destreza acima de 5 deixa 2% mais rápido colher plantas e abrir corpos. O tempo muda de 0,05 em 0,05 segundo: em uma colheita curta, um ponto só pode não aparecer.
- **R5.** A perícia de plantas também apressa a colheita: no grau 100, ela leva metade do tempo. Cada unidade colhida treina a perícia, também a que não coube na mochila e a que veio a mais.
- **R6.** A mesma perícia dá, às vezes, 1 unidade a mais de uma planta. No grau 100, isso acontece em metade das colheitas.

## Pegar e largar

- **R7.** Pegar o que está no chão também é com E, e leva 0,5 segundo. Sofrer dano não interrompe. Com vários itens no quadrado, escolhe-se entre levar tudo o que couber ou um item só. De um item, dá para dizer quantas unidades levar, com as teclas − e +, com a roda do mouse sobre o aviso ou, na [lista do quadrado](../tela/teclas-e-tela.md), com o contador. Sem dizer, vêm todas as que cabem. A quantidade vale por uma vez, e é esquecida diante de outro quadrado. Com uma escolhida, tocar em E outra vez, antes de o item chegar à mochila, não leva mais nada.
- **R8.** Largar é na hora, pela mochila, de uma unidade até todas. A coisa cai no quadrado à frente ou, se ele não aceita nada, aos seus pés. Quem está andando larga ao fim do passo, sem precisar parar, e quem come, bebe ou troca de arma larga sem esperar terminar. O que se pede para largar antes da [Investida](../habilidades/investida.md) ou da tecla E cai antes delas, à frente de onde o personagem estava.

## Situações comuns

| Situação                                                                                              | O que acontece                                                                                             |
| ----------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------- |
| **R9.** A mochila enche no meio da coleta?                                                            | O que não cabe cai no chão: onde estava o recurso ou, se ali não há espaço, como na amoreira, aos seus pés |
| **R10.** Há coisas no chão e um recurso no mesmo quadrado?                                            | A tecla E abre uma lista, e você escolhe, como explica a página [Teclas e tela](../tela/teclas-e-tela.md)  |
| **R11.** O quadrado à frente não aceita nada, como uma árvore, uma pedra ou a água em que só se nada? | A coisa cai aos seus pés. Só quem nada, sem margem à frente, não tem onde largar: nada fica na água        |
| **R12.** A mochila está cheia, e não há onde a sobra cair, como para quem nada junto de um arbusto?   | A coleta não começa, e o aviso do quadrado diz quanto peso falta                                           |
| **R14.** Fecho o jogo, ou só a aba, no meio de um corte?                                              | O trabalho dessa vez se perde. Só fica guardado o de quem parou antes de fechar                            |

## Roadmap

- **M1 · Planejado.** Cortar, minerar, caçar e pescar passam a treinar perícias próprias.
- **M2 · Planejado.** Pescar com vara: o peixe morde em 3 a 10 segundos, e é preciso puxar em até 1 segundo.
- **M3 · Planejado.** Cavar barro e areia com uma pá, e tirar minério de veios.
- **M4 · Planejado.** Abrir caminho na mata fechada com o machado. Dá 1 de madeira e 2 de fibra.
- **M5 · Planejado.** Um material melhor pede uma ferramenta melhor: no máximo uma qualidade abaixo da dele.
