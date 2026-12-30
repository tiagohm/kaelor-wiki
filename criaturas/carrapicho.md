---
id: CRI-008
nome: Carrapicho
tipo: Criatura
texto: em vigor
conferido: 2026-12-30
---

# Carrapicho

![Carrapicho parado, visto de frente](../../art/CRI-008-carrapicho-parado.png?recorte=0,0,32,32)

Bola de espinhos do tamanho de um cão, que rola em linha reta sobre quem chega perto. Pare diante de uma árvore, saia do caminho, e ele quase sempre fica preso nela.

| Dado               | Valor                                       |
| ------------------ | ------------------------------------------- |
| Tipo               | Monstro, agressivo                          |
| Perigo             | 1                                           |
| Vida               | 250                                         |
| Velocidade         | 150 ao andar; 200 ao rolar                  |
| Enxerga até        | 8 quadrados; 4 à noite, se alguém o acorda  |
| É ouvido a até     | 18 quadrados ao andar, 22 ao rolar          |
| Precisão e esquiva | 95 e 5, as comuns                           |
| Proteção           | Nenhuma                                     |
| Onde               | [Bosque](../mundo/bosque.md), nas clareiras |
| Quando             | Do amanhecer ao entardecer                  |

## Como reconhecer

- **R1.** Muitas vezes se ouve o carrapicho antes de vê-lo. O som aparece como um sinal na borda da tela, do lado em que ele está: uma onda quando está longe, três quando está perto. O sinal some assim que ele entra na tela.

## O que ele faz

- **R2.** Do amanhecer ao entardecer, ronda a clareira sem se afastar mais de 6 quadrados do lugar em que dorme.
- **R3.** À noite, dorme à vista, fechado e encostado a uma pedra. Dormindo, não percebe nada: só acorda ferido ou quando amanhece. Ferido, só volta a dormir depois de 1 hora do mundo sem levar outro golpe. Até lá, fica acordado no lugar em que dorme.
- **R4.** Quando vê alguém, para e se vira para a pessoa. Fica assim por 1 segundo, e então vai atrás dela. De quem não para de andar, ele também corta o caminho: a cada 2 segundos, troca entre acompanhar a pessoa e ir para onde ela vai.
- **R5.** Não foge, nem quase sem vida. Com menos de um terço dela, rola mais vezes (R7).

## Ataques

| Ataque                | Dano | Intervalo                                   | Aviso                                          | Como escapar                                        |
| --------------------- | ---- | ------------------------------------------- | ---------------------------------------------- | --------------------------------------------------- |
| **R6.** Ataque rápido | 5    | 2 segundos                                  | 0,3 segundo                                    | A esquiva, que é sorte, ou sair do quadrado a tempo |
| **R7.** Rolada        | 20   | 8 segundos; 5 com menos de um terço da vida | 1 segundo fechado, com a linha marcada no chão | Sair da linha                                       |

- **R8.** Ele só começa a rolar quando está na mesma linha ou coluna que a pessoa, a até 6 quadrados e sem nada entre os dois, nem outra criatura. Quem entra na linha depois leva a rolada (R9).
- **R9.** A rolada vai até 6 quadrados, a 200 de velocidade, e fere o primeiro que estiver no caminho, mesmo que seja outra criatura. A rolada para ali.

## Como lidar com ele

1. Fique com uma árvore ou uma pedra atrás de você, na linha dele.
2. Quando ele se fechar, dê um passo para o lado.
3. Golpeie enquanto ele está preso.

- **R10.** Ao bater em algo que barra o caminho, como uma árvore, um arbusto, uma pedra, um posto ou a montanha, ele fica **preso por 3 segundos**. Nesse tempo está em abertura: nenhum golpe seu erra, e todos causam metade a mais de dano.
- **R11.** Se nada o para, se ele só atinge outra criatura ou se a rolada chega à beira da água em que só se nada, ele fica em abertura por 1,5 segundo.
- **R12.** Se a rolada acerta você, ele não fica em abertura, e continua a atacar.
- **R13.** Uma arma pesada, como a [clava de pedra](../itens/clava-de-pedra.md), bloqueia metade do dano de um ataque que vem da frente.
- **R14.** Para ele desistir, fique a mais de 12 quadrados, ou fora da vista dele por 5 segundos. Ele também para quando se afasta mais de 20 quadrados do território. Depois volta para casa, e ataca quem encontrar no caminho ou ao chegar, como explica a página [Como as criaturas agem](../mundo/como-as-criaturas-agem.md).

<details>
<summary>Mostrar um segredo da rolada</summary>

- **R15.** Em uma de cada dez batidas, ele não fica preso: **ricocheteia**. Gira no lugar por 1 segundo e rola de novo, para o lado em que você está naquele momento. Enquanto ele gira, o chão não mostra a linha. Nunca faz isso duas vezes seguidas.

</details>

## O que dá

- **R16.** O corpo dá sempre o mesmo: **3 de [osso ou espinho](../itens/osso-ou-espinho.md)** e **1 de [carne](../itens/carne.md)**. É preciso ter uma faca, na mão ou no cinto, e abrir o corpo leva 3 segundos. Um corpo que ninguém abre some depois de 1 dia do mundo, quando você não está por perto.
- **R17.** Derrotar um carrapicho dá 20 de experiência, e 10 depois do vigésimo. Ver um pela primeira vez também dá 20.

## Como volta

- **R18.** A cada **6 dias do mundo**, chega metade dos que faltam, cada um para o lugar em que outro dormia. O resto está em [O mundo guardado](../mundo/o-mundo-guardado.md).

## O que se diz dele

Que persegue quem carrega amoras. Não é verdade: os dois só se encontram nos mesmos arbustos.

## Roadmap

- **M1 · Planejado.** Em um mundo gerado, são 4 em cada área de 60 por 60 quadrados.
- **M2 · Planejado.** Ele deixa sinais: riscos retos na relva, troncos com furos na base e sementes grudadas nas pedras.
- **M3 · Planejado.** Ele também ouve. Dormindo, acorda com um ruído médio ou com uma luz por perto.
- **M4 · Planejado.** Ele come frutos caídos e presas pequenas, e leva sementes de uma clareira a outra nos espinhos.
- **M5 · Planejado.** Ele estala os espinhos quando nota alguém, e a batida que ricocheteia soa mais curta e mais aguda.
- **M6 · Pendente de aprovação.** O estalo é avisado só pelo som, sem um desenho próprio.
- **M7 · Em aberto.** Estes valores foram supostos pelo jogo, porque o design não os dizia. Eles ficam? Enxerga melhor de dia.
- **M8 · Em aberto.** Um golpe deve interromper o preparo da rolada? Hoje, não interrompe.
