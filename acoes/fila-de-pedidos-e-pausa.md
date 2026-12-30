---
id: ACO-008
nome: Fila de pedidos e pausa
tipo: Ação
texto: em vigor
conferido: 2026-12-30
---

# Fila de pedidos e pausa

O personagem faz uma coisa por vez. O que você pede enquanto isso espera em uma fila.

| Dado            | Valor                                   |
| --------------- | --------------------------------------- |
| Pausar          | P                                       |
| Tamanho da fila | 8 pedidos                               |
| Tirar um pedido | Um clique nele, acima da barra de baixo |

## Uma coisa por vez

- **R1.** Só se faz uma ação por vez. Andar também conta, e só combina com as ações em movimento.
- **R2.** O que interrompe uma ação depende de como ela se faz:

| Como se faz  | Quais                                         | Andar      | Virar-se   |
| ------------ | --------------------------------------------- | ---------- | ---------- |
| No lugar     | Coletar, pegar, fabricar, golpear e bloquear  | Interrompe | Interrompe |
| Parado       | Trocar de armadura ou roupa                   | Interrompe | Não        |
| Em movimento | Comer, beber, trocar de arma e mexer no cinto | Não        | Não        |

- **R3.** Sofrer dano interrompe quase tudo. Só não interrompe pegar, trocar de arma, mexer no cinto, beber uma poção e bloquear. O [Guerreiro](../classes/guerreiro.md) também resiste em parte.
- **R4.** O que é interrompido não gasta nem produz nada.

## A fila

- **R5.** Entra na fila o que se pede na mochila e no posto: vestir, empunhar, guardar, largar, mexer no cinto, fabricar, comer e beber. Tudo é feito na ordem dos pedidos. Só o que se larga não espera as ações em movimento, nem a comida e a bebida que estão na fila. Várias unidades da mesma receita ocupam um lugar só.
- **R6.** Comer e beber passam à frente do que espera.
- **R7.** A tecla E passa à frente dos pedidos da mochila e do posto, e age assim que a ação em andamento termina. Só comer, beber, bloquear e usar uma habilidade (R20) vêm antes dela. Quando age, ela tira da fila os pedidos que passou, menos os de largar, que são feitos antes dela. Se não dá para agir, porque não há nada à frente ou falta a ferramenta, ela só mostra um aviso, e a fila continua como está. Sem nada à frente, o aviso vem na hora, mesmo no meio de uma ação. Um toque toma o lugar do anterior que ainda esperava. Só o que se escolhe na [lista do quadrado](../tela/teclas-e-tela.md) espera na ordem, uma escolha atrás da outra.
- **R8.** Andar, virar-se e sofrer dano tiram da fila só os pedidos que eles interromperiam. Os outros continuam. O que o dano tira vem com um aviso.
- **R9.** A fila só aceita o que a mochila consegue cumprir, sem contar o que os pedidos anteriores vão gastar. A mochila mostra quanto de cada coisa está reservado.
- **R10.** O que um pedido vai produzir só serve a outro depois de pronto.
- **R11.** Cada pedido é conferido de novo na vez dele. Se já não dá para cumprir, ele sai com um aviso, e os seguintes continuam.
- **R20.** Bloquear e usar uma habilidade não ocupam lugar na fila. Vêm antes de tudo o que espera, assim que a ação em andamento termina. Pedidos juntos, a habilidade sai primeiro, e o bloqueio começa logo em seguida. A [Investida](../habilidades/investida.md) nem espera: ela interrompe o que um passo interromperia, e tira da fila os mesmos pedidos. O que se pediu antes para largar é largado na hora, antes do avanço.

## A pausa

- **R12.** O jogo pausa com a tecla P, com o mapa ou a ficha do personagem abertos, na [tela da morte](morrer.md), quando a janela perde o foco e quando ela é [pequena demais](../tela/teclas-e-tela.md).
- **R13.** A mochila e o posto **não pausam**. Com eles abertos, o mundo continua, e o personagem pode ser atacado.
- **R14.** Em pausa, não se pede nenhuma ação, nem para depois, e não se experimentam materiais. Dá para olhar tudo, marcar o destino no mapa, distribuir pontos, escolher o uso rápido, fixar um painel e tirar pedidos da fila.
- **R15.** A fila espera durante a pausa, e continua na volta.

## Situações comuns

| Situação                                                            | O que acontece                                                                                                                                                                                                                                                                               |
| ------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **R16.** A fila está cheia?                                         | O pedido novo é recusado, com um aviso. Só a tecla E e o que se escolhe na [lista do quadrado](../tela/teclas-e-tela.md) ainda entram, porque passam à frente dos pedidos da mochila e do posto. Deles cabem também 8, contando com o que se come e bebe                                     |
| **R17.** Quero parar de fabricar várias unidades?                   | Um clique no pedido tira as que faltam. A que está em andamento termina                                                                                                                                                                                                                      |
| **R18.** Peço uma poção e saio andando no meio de uma fabricação?   | A fabricação para, e as que esperavam saem da fila. A poção é bebida andando                                                                                                                                                                                                                 |
| **R19.** Fecho o jogo, ou só a aba, no meio de uma ação?            | A ação é cancelada, sem custo, e a fila se perde                                                                                                                                                                                                                                             |
| **R21.** Peço, andando, algo que se faz parado?                     | Começa quando você para. Se você continua a andar, o pedido sai da fila, com um aviso. A tecla que acabou de virar o personagem, enquanto você a segura, já conta como andar                                                                                                                 |
| **R22.** Toco em uma direção no meio de um passo, e logo peço algo? | O personagem se vira ao fim do passo, e só então faz o que você pediu, para o novo lado. A Investida também. E o que você pede enquanto ela espera o passo, ou avança, vem depois dela. Só a [Lâmina quente](../habilidades/lamina-quente.md) de quem anda sai antes: ela não espera o passo |

## Roadmap

- **M1 · Planejado.** Jogando com amigos, não há pausa. Nenhum desafio vai exigir que se use uma.
- **M2 · Em aberto.** Hoje, tudo o que se come ou bebe passa à frente na fila, também pelo botão da mochila. Devia valer só para as teclas de uso rápido?
- **M3 · Em aberto.** Hoje, quando o personagem sai do lugar, os pedidos que se perdem somem sem aviso. Fica assim?
