---
id: HAB-008
nome: Lâmina quente
tipo: Habilidade
texto: em vigor
conferido: 2026-12-29
---

# Lâmina quente

![Ícone da Lâmina quente, uma lâmina em chamas](../../art/icone-lamina-quente.png)

Esquenta a arma por um tempo, e cada golpe passa a queimar. É a única magia do jogo por enquanto.

| Dado     | Valor                                |
| -------- | ------------------------------------ |
| Classe   | [Guerreiro](../classes/guerreiro.md) |
| Nível    | 3                                    |
| Tecla    | 2                                    |
| Natureza | Fogo                                 |
| Mana     | 15                                   |
| Recarga  | 30 segundos                          |
| Dura     | 20 segundos                          |

## O que faz

- **R1.** Enquanto dura, cada golpe causa **20% a mais**, em dano de Fogo. O golpe da [Investida](investida.md) também.
- **R2.** A armadura do alvo só vale metade contra essa parte.
- **R3.** A abertura e o bloqueio, explicados em [Lutar](../acoes/lutar.md), mudam o dano de Fogo como mudam o resto.

## Quando usar

No começo de uma luta longa, ou contra quem tem boa armadura. A recarga conta desde o uso: entre o fim de uma e o começo da outra, são 10 segundos.

## Limites

- **R4.** Sem 15 de mana, ela não começa.
- **R5.** Quem está nadando não a usa. Quem anda a usa na hora, mesmo com a [Investida](investida.md) já pedida e à espera do passo, e o golpe dela leva o Fogo. Quem corre a usa entre um passo e outro, na ordem em que pediu as duas.
- **R6.** Espera a ação em andamento terminar, e passa à frente dos pedidos que estão na fila.
- **R7.** Morrer a termina, e a recarga continua a contar.

## Como melhora

- **R8.** Cada ponto de Inteligência acima ou abaixo de 5 muda em 2% o dano de Fogo e a duração. O Guerreiro começa com 3: para ele, são 19,2% a mais, por 19,2 segundos.

## Roadmap

- **M1 · Planejado.** Fora da luta, a arma ilumina 2 quadrados e acende fogueiras e tochas.
- **M2 · Planejado.** O lugar muda a força dela: rende mais no campo, no deserto e na savana.
- **M3 · Planejado.** Contra quem tem afinidade com o Fogo, o dano a mais cai pela metade.
- **M4 · Planejado.** Uma perícia de Fogo a deixa mais forte. No grau 40, o primeiro golpe deixa o alvo queimando.
- **M5 · Em aberto.** Hoje, ela espera a ação em andamento (R6) e acaba com a morte (R7), o que a ficha não dizia. Isso fica assim?
