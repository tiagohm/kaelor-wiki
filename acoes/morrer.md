---
id: ACO-007
nome: Morrer
tipo: Ação
texto: em vigor
conferido: 2026-12-30
---

# Morrer

Quem fica sem vida acorda no ponto de partida, com pouca vida e pouca alimentação. A mochila fica onde ele caiu, à espera. **Nada do que aprendeu se perde.**

| Dado            | Valor                                               |
| --------------- | --------------------------------------------------- |
| Quando acontece | A vida chega a zero                                 |
| Onde se acorda  | No ponto de partida do mundo                        |
| Com quanto      | Um quarto da vida, sem mana e com 25 de alimentação |
| Tela da morte   | Até 5 segundos                                      |

## Como se acorda

- **R10.** Uma tela escura cobre o jogo e diz o que matou o personagem, onde ficou a mochila e onde ele vai acordar. Enquanto ela está aberta, o mundo para. Ela some sozinha em 5 segundos, ou antes, com Esc ou com o botão Acordar. Esse tempo não corre enquanto você está em outra janela, nem com a janela do jogo [pequena demais](../tela/teclas-e-tela.md).
- **R1.** O personagem acorda na mesma hora do mundo.
- **R2.** Se há alguém no ponto de partida, ele acorda no quadrado livre a menos passos dali, e nunca na água em que só se nada.
- **R3.** Quem o perseguia desiste e volta para casa em paz: por até 1 hora do mundo, só ataca você no caminho se for ferido.
- **R4.** Não há como desfazer a morte nem voltar a um momento anterior.

## O que se perde e o que fica

| O que                                                                                                     | O que acontece                                           |
| --------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| **R5.** Nível, experiência, atributos, perícias, habilidades, receitas e mapa                             | Ficam                                                    |
| **R6.** O que está vestido, na mão e no cinto                                                             | Fica                                                     |
| **R7.** A mochila e tudo o que há nela, menos o que diz a R21                                             | Fica onde o personagem caiu. Ele acorda com outra, vazia |
| **R8.** O que se fazia, a fila de pedidos, os reforços ativos e a espera do golpe e do bloqueio seguintes | Acabam                                                   |
| **R9.** A recarga das habilidades e a espera da poção                                                     | Continuam a contar                                       |

- **R21.** O último machado e a última picareta nunca ficam para trás: sem eles, não há como conseguir a madeira e a pedra de outros. Se não há um na mão nem no cinto, o da mochila vai para o cinto. De vários, vai o de melhor qualidade. Com o cinto cheio, ele vai para a mochila nova.

## A mochila que ficou

- **R11.** Ela espera o tempo que for preciso, e nenhuma criatura mexe nela.
- **R12.** Um losango amarelo mostra no [mapa](../mundo/ver-ouvir-e-o-mapa.md) o lugar exato. À vista, ela brilha de leve.
- **R13.** Ela fica sempre onde dá para chegar. A de quem morre na água em que só se nada vai para a margem mais próxima. A de quem morre no território de uma criatura agressiva fica no quadrado mais próximo fora dele.
- **R14.** De frente para ela, a tecla E pega o que couber. Com outras coisas no quadrado, ela é a primeira da lista, e escolhê-la leva só o que havia nela. O resto fica no chão, ali mesmo, como qualquer coisa largada, e outra morte não o leva.
- **R15.** Só uma espera por vez. **Quem morre de novo antes de alcançá-la a perde**, com tudo o que havia nela, e a nova fica no lugar.
- **R16.** Morrer com a mochila vazia não deixa nenhuma. A que já esperava continua onde estava.
- **R17.** Quando uma luta começa e outra morte faria perder a que espera, um aviso curto lembra disso.

## Situações comuns

| Situação                                                    | O que acontece                                                         |
| ----------------------------------------------------------- | ---------------------------------------------------------------------- |
| **R18.** Chego à mochila sem espaço para nada?              | Nada entra, mas ela já não se perde: tudo vira coisas comuns no chão   |
| **R19.** Morro ao lado dela, sem pegá-la?                   | Conta como não alcançada (R15)                                         |
| **R20.** Não há onde ela ficar, como em um lago sem margem? | Ela continua com o personagem, e a que já esperava também não se perde |

## Roadmap

- **M1 · Planejado.** Povoados e acampamentos com cama também servem de lugar para acordar. Vale o último visitado.
- **M2 · Planejado.** Em um povoado, quem acorda ganha uma refeição simples e um lugar junto ao fogo.
- **M3 · Planejado.** Viajantes levam a mochila perdida ao povoado mais próximo, onde dá para comprar as coisas de volta.
- **M4 · Planejado.** O que se vestia e usava perde um décimo da duração.
- **M5 · Planejado.** O animal amansado espera junto da mochila, com a carga.
- **M6 · Em aberto.** O jogo supôs o que o design não dizia. A tela da morte fecha com Esc, e não com a tecla E, que se aperta na luta (R10). O território que conta é o de toda criatura agressiva, e não o dos animais ariscos (R13). A mochila se alcança com E, sem uma tela própria (R14), e conta como alcançada mesmo sem espaço para nada (R18). O lembrete é um aviso no começo da luta (R17). Sem lugar ao alcance, ela continua com o personagem (R20). Isso fica assim?
