---
id: TEL-001
nome: Teclas e tela
tipo: Tela
texto: em vigor
conferido: 2026-12-29
---

# Teclas e tela

O que cada tecla faz, e o que cada parte da tela mostra. No mundo, tudo se faz pelo teclado. Andar, golpear e bloquear também se fazem com o mouse.

| Dado             | Valor               |
| ---------------- | ------------------- |
| Trocar as teclas | Ainda não dá        |
| Menor janela     | 1280 por 720 pixels |

## Teclas

| Tecla                              | O que faz                                                                                   |
| ---------------------------------- | ------------------------------------------------------------------------------------------- |
| **R1.** W, A, S e D, ou as setas   | Andar e virar ([Andar](../acoes/andar.md))                                                  |
| **R2.** Shift, segurando           | Correr                                                                                      |
| **R3.** Barra de espaço, segurando | Ir em silêncio. Com Shift junto, vale correr                                                |
| **R4.** E                          | Agir no quadrado à frente, ou escolher na lista dele                                        |
| **R5.** V, segurando               | Bloquear ([Lutar](../acoes/lutar.md))                                                       |
| **R6.** 1 a 6                      | Usar uma habilidade. O Guerreiro tem duas, na 1 e na 2                                      |
| **R7.** Q, R, F e G                | Comer ou beber o que está no uso rápido                                                     |
| **R8.** I                          | Abrir ou fechar a mochila                                                                   |
| **R9.** C                          | Abrir ou fechar a ficha do personagem                                                       |
| **R10.** M                         | Abrir ou fechar o mapa                                                                      |
| **R11.** P                         | Pausar e voltar. Com o mapa, a ficha ou a tela da morte aberta, que já pausam, não faz nada |
| **R12.** Esc                       | Fechar a última tela aberta                                                                 |
| **R51.** Tab                       | Passar para a linha seguinte da lista do quadrado                                           |

## Mouse

| Botão                                  | O que faz                                                                    |
| -------------------------------------- | ---------------------------------------------------------------------------- |
| **R13.** Esquerdo, no mundo            | Andar até o quadrado, ou golpear a criatura que está à frente                |
| **R14.** Direito, segurando            | Bloquear, como a tecla V                                                     |
| **R15.** Nenhum, com o ponteiro parado | Sobre um atalho, uma habilidade, um pedido da fila ou o relógio, diz o que é |

- **R16.** Um clique em uma parte da tela, como um painel ou uma barra, não mexe no mundo. Só deixa o clique passar o que aparece por cima do mundo: a barra da ação, o que o personagem obteve, os números dos golpes, a seta do destino, os sinais de som, a palavra **Salvando** e os avisos curtos, quando há um painel aberto embaixo deles. O clique que traz a janela de volta não faz mais nada, nem no mundo nem na tela.

## A tecla E

- **R17.** Com alguém no quadrado à frente, ela golpeia, mesmo com coisas embaixo. Sem ninguém, ela faz o que houver ali: pega o que está no chão, abre o corpo de uma criatura, coleta o recurso, ou fecha e reabre a tela do posto.
- **R18.** Um aviso junto do quadrado diz o que ela vai fazer e, em um recurso ou um corpo, o que ele dá. Ele fica ao lado do quadrado ou, com um painel aberto desse lado, em cima dele. Diante de um posto, ele só aparece depois que a tela abre. Se falta uma ferramenta, ele diz qual, e, se o que está ali não cabe na mochila, quanto peso falta. Com mais de uma coisa ali, ele diz **Escolher** e quantas são. Sem nada, a tecla só mostra um aviso curto.
- **R19.** Cada toque faz uma coisa só, e segurar não repete.

## Mais de uma coisa no mesmo quadrado

- **R45.** Dois itens diferentes, um item e um corpo, ou um item e uma planta são coisas diferentes. Com mais de uma, a tecla E abre uma lista, no lugar do aviso. O mundo não para, e andar, bloquear, comer e usar habilidades continuam nas teclas de sempre.
- **R46.** A lista tem uma linha para cada item, com a quantidade, uma para cada espécie de corpo e uma para a planta. A mochila que ficou de uma [morte](../acoes/morrer.md) vem primeiro. Com dois itens ou mais, há também **Pegar tudo**, antes deles.
- **R47.** A tecla E confirma a linha marcada, que começa na primeira possível: com vários itens, dois toques pegam tudo. **Tab** ou a roda do mouse passam para a seguinte, e Shift com Tab volta. Um clique escolhe qualquer linha.
- **R48.** O que não dá para fazer aparece apagado, com o motivo, como "não cabe: falta 0,5" ou "falta uma faca", e a marca o pula.
- **R49.** Escolhas seguidas esperam a vez, na ordem, e a linha de cada uma diz se é a de agora ou se está à espera. A lista continua aberta enquanto resta mais de uma coisa.
- **R50.** Ela fecha com Esc, um passo, uma virada, alguém que entra no quadrado, o mapa, a ficha, a pausa ou a morte. Sofrer dano não a fecha.

## O que vale para a tela toda

- **R52.** O mundo ocupa a janela inteira, com o personagem no centro, e as barras e os atalhos nunca o cobrem. Nenhuma janela mostra mais de 30 quadrados de largura por 17 de altura: uma maior só amplia o desenho, e uma de outro formato corta o que sobra nas bordas.
- **R53.** Cada coisa tem um só lugar na tela, que não muda. Um lugar vazio, como o de uma habilidade que ainda não chegou, continua ali, quase transparente.
- **R54.** A cor nunca é o único sinal. Ela vem sempre com um símbolo, um número ou uma palavra.
- **R55.** O dourado mostra o que está escolhido, a tela que está aberta e a ação principal de um item.
- **R56.** Cada tecla aparece onde serve: no aviso do quadrado, nos lugares da barra, nos atalhos e no alto de cada tela. Não há uma lista de todas.
- **R57.** O nível, o grau de uma perícia, a qualidade e o perigo têm sempre o mesmo nome, em todas as telas.
- **R61.** O mundo é visto de cima, e as pessoas, as criaturas e os objetos mostram o topo e a frente. Do que está de pé, o que fica mais embaixo na tela aparece na frente: quem passa atrás de uma árvore fica atrás dela.
- **R62.** Um item no chão aparece no meio do quadrado, com o mesmo desenho e o mesmo tamanho que tem na mochila. Em uma tela de 1920 por 1080 pixels, isso é metade do lado do quadrado.

## O que fica sempre na tela

| Onde                         | O que mostra                                                                                                                                                                                                                                                                                                                           |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **R20.** Embaixo, à esquerda | A vida, a mana e a alimentação. A vida aparece até uma casa depois da vírgula, para se ver qualquer golpe                                                                                                                                                                                                                              |
| **R21.** Embaixo, no centro  | Seis lugares de habilidade, dois de criação, ainda sem uso, e os quatro do uso rápido. Os do uso rápido e os que têm uma habilidade mostram a tecla e quantos segundos faltam para usar de novo. A habilidade diz também se falta mana, e o uso rápido, quantos há na mochila. A espera de uma poção aparece em todas as que estão ali |
| **R22.** Embaixo, à direita  | Os atalhos da mochila, do personagem e do mapa, e dois lugares ainda vazios. O do personagem diz quantos pontos faltam distribuir                                                                                                                                                                                                      |
| **R23.** No alto, à direita  | O relógio, explicado em [O dia e a noite](../mundo/o-dia-e-a-noite.md)                                                                                                                                                                                                                                                                 |

## O que aparece quando acontece

| O que acontece                                                         | Onde aparece                                                                                                                                                                                                                                                                                         |
| ---------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **R24.** Fome, luta, repouso, pouca vida ou uma habilidade que dura    | Uma etiqueta acima das barras. As que prejudicam vêm primeiro, e as que não cabem passam para outra linha                                                                                                                                                                                            |
| **R25.** Menos de um quarto da vida                                    | A borda da tela fica vermelha                                                                                                                                                                                                                                                                        |
| **R26.** Uma ação que demora                                           | Uma barra junto do personagem                                                                                                                                                                                                                                                                        |
| **R27.** Algo que o personagem obtém ou recupera, e a experiência      | Acima do personagem, por 2,5 segundos, em até três linhas                                                                                                                                                                                                                                            |
| **R28.** Um golpe                                                      | O dano, até uma casa depois da vírgula, ou que errou ou foi bloqueado, acima de quem o levou                                                                                                                                                                                                         |
| **R29.** Um ataque forte a caminho                                     | Marcas nos quadrados do chão que ele vai atingir                                                                                                                                                                                                                                                     |
| **R30.** Um nível novo                                                 | No alto, no centro, por 6 segundos, com os pontos e a habilidade que vieram. Os pontos saem do aviso quando você põe o último. O jogo não para                                                                                                                                                       |
| **R31.** Um pedido recusado, uma perícia que sobe ou outro aviso curto | Acima das barras, por 4 segundos. São até três por vez, e os iguais viram um só. Se são recusas, ele diz quantas foram, e, se é uma perícia, só o grau de agora. O que diz quanto falta para algo conta os segundos sozinho, e some quando a espera acaba, também quando é a morte que acaba com ela |
| **R32.** Pedidos na fila                                               | Acima da barra do centro, na ordem, até cinco à vista. O que a tecla E pediu aparece com a letra E. Um clique tira o que ainda espera, como explica a página [Fila de pedidos e pausa](../acoes/fila-de-pedidos-e-pausa.md)                                                                          |
| **R33.** O ponteiro sobre o mundo                                      | Uma caixa de quatro cantos no quadrado, menos em pausa. Depois do clique, ela fica dourada no destino. Ela fica por cima de tudo o que há no mundo, e nenhuma árvore fica translúcida por causa dela                                                                                                 |
| **R34.** Um som fora da vista ou um destino no mapa                    | Na borda da tela, como explica a página [Ver, ouvir e o mapa](../mundo/ver-ouvir-e-o-mapa.md)                                                                                                                                                                                                        |
| **R35.** A pausa, a falta de conexão ou um erro que parou o jogo       | Uma faixa no alto, no centro                                                                                                                                                                                                                                                                         |

- **R43.** Quando o jogo é salvo, a palavra **Salvando** aparece por um instante embaixo do relógio.
- **R44.** Em uma janela menor que 1280 por 720, o jogo para, e um aviso cobre a tela e diz o tamanho de que ele precisa. Ele volta de onde parou quando a janela cresce.

## As telas

- **R36.** A mochila abre à direita. A ficha do personagem e o posto abrem à esquerda, um de cada vez. O personagem continua à vista entre os painéis. O mapa ocupa a tela toda, e a [tela da morte](../acoes/morrer.md) também. Com uma das duas aberta, nenhuma outra abre nem fecha por baixo dela. Só a da morte abre por cima do mapa.
- **R37.** A tela do posto **abre sozinha**, com a mochila ao lado, quando você para de frente para ele. Fecha sozinha quando você anda ou se vira. Se você a fecha, ela só volta com a tecla E, ou quando você sai e para ali de novo.
- **R38.** O botão **Fixar** impede a mochila ou o posto de fechar sozinho. Longe do posto, a tela dele só mostra o que se faz sem posto.
- **R39.** Das telas, só o mapa, a ficha e a da morte pausam o jogo. Com a mochila e o posto abertos, o mundo continua.
- **R40.** Um clique em algo que está na mochila, no corpo, no cinto ou no uso rápido abre uma caixa ao lado. Onde ela cobriria o personagem, como em uma janela pequena, ela fica abaixo dele e rola o que não cabe. Ela diz o que é, a qualidade, o peso e o que faz, com os números do seu personagem. O que se come cru e também entra em receitas, como a carne e a fruta, aparece como material e consumível. Uma arma ou uma roupa da mochila é comparada com a que está em uso. Os botões da caixa são o que dá para fazer com o item. Outro clique no mesmo lugar a fecha.
- **R41.** O **uso rápido** se escolhe na caixa de uma comida ou poção que está na mochila, com um botão para cada um dos quatro lugares. Quando ela acaba, o lugar continua com ela e mostra zero.
- **R42.** O botão **Fabricar**, na mochila, abre em qualquer lugar a tela do que se faz sem posto. Ela não fecha sozinha, nem com a tecla E, que continua a agir no mundo. Mas, se você para diante de um posto com ela aberta, ela passa a mostrá-lo, e fecha quando você sai dali.
- **R58.** A ficha do personagem mostra a classe, o nível, a experiência, a vida, a mana, a alimentação, os cinco atributos e as perícias. Cada atributo diz para que serve e, em números, o que muda hoje em você. Cada perícia diz como cresce, o que o grau já melhora e, quando o mais fácil já não ensina, o que procurar.
- **R59.** A mochila mostra o peso que você leva e o limite. Perto dele, a barra do peso muda de cor.
- **R60.** Na tela do posto, cada receita diz o que o item é, quanto tempo leva e quanto você tem de cada material que ela pede. O que se veste ou se empunha mostra também o que faz na luta, comparado com o que está em uso.

## Roadmap

- **M1 · Planejado.** Uma tela de opções, em que se trocam as teclas, se escolhe o tamanho da interface, em 100%, 125% ou 150%, e se desliga o número do dano.
- **M2 · Planejado.** Esc, sem nenhuma tela aberta, abre o menu.
- **M3 · Planejado.** Duas telas novas: as habilidades, na tecla K, e o livro de descobertas, na L. Duas habilidades de criação, nas teclas 7 e 8.
- **M4 · Planejado.** Telas para o baú, a negociação, a conversa e o encantamento.
- **M5 · Planejado.** Parar o ponteiro sobre qualquer símbolo mostra o nome dele e uma frase curta.
- **M6 · Planejado.** O frio, o calor, os efeitos de luta e os benefícios de uma refeição também aparecem junto das barras.
- **M7 · Planejado.** A pouca vida e um nível novo têm som próprio.
- **M8 · Planejado.** Jogando com amigos, os companheiros aparecem no alto, à esquerda, que por isso fica vazio.
- **M9 · Planejado.** Painéis menores, de couro, madeira e bronze. O que se escolhe aparece em uma ficha dentro do painel, e a caixa ao lado (R40) sai.
- **M10 · Planejado.** A barra do centro só mostra os lugares das habilidades já aprendidas (R21). O atalho do personagem (R22) vira o retrato dele, junto das barras. A ficha (R58) deixa de repetir as três barras e ganha os números de luta.
- **M11 · Planejado.** Na mochila, dois cliques fazem a ação principal do item, e arrastar o leva ao corpo, ao cinto, ao chão ou ao uso rápido, que sai do painel (R41). Ícones filtram por tipo.
- **M12 · Planejado.** No posto, uma grade de ícones com uma ficha só. A tecla B abre a tela do que se faz sem posto (R42).
- **M13 · Planejado.** Símbolos no lugar das palavras, nas etiquetas (R24), no que o personagem obtém (R27), na pausa (R35) e na lista do quadrado (R46).
- **M14 · Planejado.** Uma barra mostra quanta vida tem uma criatura ferida.
- **M15 · Em aberto.** Como se mira de longe, com o arco e as magias, sem marcar um alvo?
- **M16 · Em aberto.** Vai dar para jogar com controle?
