---
id: TEL-001
nome: Teclas e tela
tipo: Tela
texto: em vigor
conferido: 2026-12-31
---

# Teclas e tela

O que cada tecla faz, e o que cada parte da tela mostra. No mundo, tudo se faz pelo teclado. Andar, virar, golpear, bloquear e agir no quadrado à frente também se fazem com o mouse.

| Dado                 | Valor                                    |
| -------------------- | ---------------------------------------- |
| Trocar as teclas     | Ainda não dá                             |
| Menor janela         | 1280 por 720 pixels                      |
| Largura de um painel | 352 pixels, em uma tela de 1920 por 1080 |
| Espaço de um item    | 44 pixels na mochila, e 52 na barra      |
| Duração de um aviso  | 4 segundos                               |

## Teclas

| Tecla                              | O que faz                                                                                                               |
| ---------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| **R1.** W, A, S e D, ou as setas   | Andar e virar ([Andar](../acoes/andar.md))                                                                              |
| **R2.** Shift, segurando           | Correr                                                                                                                  |
| **R3.** Barra de espaço, segurando | Ir em silêncio. Com Shift junto, vale correr                                                                            |
| **R4.** E                          | Agir no quadrado à frente, ou escolher na lista dele                                                                    |
| **R5.** V, segurando               | Bloquear ([Lutar](../acoes/lutar.md))                                                                                   |
| **R6.** 1 a 6                      | Usar uma habilidade. O Guerreiro tem duas, na 1 e na 2                                                                  |
| **R7.** Q, R, F e G                | Comer ou beber o que está no uso rápido, ou dar o lugar ao que o pediu (R41)                                            |
| **R8.** I                          | Abrir ou fechar a mochila                                                                                               |
| **R9.** C                          | Abrir ou fechar a ficha do personagem                                                                                   |
| **R10.** M                         | Abrir ou fechar o mapa                                                                                                  |
| **R69.** B                         | Abrir ou fechar a tela do que se fabrica sem posto                                                                      |
| **R11.** P                         | Pausar e voltar. Com o mapa, a ficha ou a tela da morte aberta, que já pausam, não faz nada                             |
| **R12.** Esc                       | Fechar a última tela aberta                                                                                             |
| **R51.** Tab                       | Passar para o ícone seguinte da lista do quadrado                                                                       |
| **R80.** − e +                     | Tirar e pôr uma unidade do que se vai pegar do chão, no aviso ou na lista do quadrado. Com um contador em foco, as dele |

## Mouse

| Botão                                  | O que faz                                                                                                            |
| -------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| **R13.** Esquerdo, no mundo            | Andar até o quadrado, ou golpear a criatura que está à frente                                                        |
| **R14.** Direito, segurando            | Bloquear, como a tecla V                                                                                             |
| **R15.** Nenhum, com o ponteiro parado | Sobre qualquer símbolo da tela, diz o nome dele e, quando ajuda, uma frase curta                                     |
| Roda                                   | Virar o personagem. Sobre um contador, muda a quantidade (R78), e com a lista do quadrado aberta, move a marca (R47) |

- **R16.** Um clique em uma parte da tela, como um painel ou uma barra, não mexe no mundo. Só deixa o clique passar o que aparece por cima do mundo: a barra da ação, o que o personagem obteve, os números dos golpes, a seta do destino, os sinais de som, a ficha do quadrado sob o ponteiro (R76), a palavra **Salvando** e os avisos curtos, quando há um painel aberto embaixo deles. O clique que traz a janela de volta não faz mais nada, nem no mundo nem na tela.
- **R74.** A dica do ponteiro fica acima do símbolo. Junto de uma borda da janela, ela muda de lado para caber inteira.
- **R76.** Sobre aquilo em que se age, fora da mochila, o ponteiro mostra uma ficha pequena, como a da mochila, sem botões: o ícone, o nome, o que a coisa é e os números, com os símbolos. No uso rápido e na lista do quadrado, é a do item. No mundo, é a do que há no quadrado: o item no chão, o recurso, a criatura, o corpo, o posto e a mochila que ficou de uma morte. O recurso diz a ferramenta que pede, com o sinal de que você a tem ou não, o tempo de coletar, com o seu personagem, e o que rende. O que já foi colhido, como a amoreira sem frutos e o toco, diz que não rende nada agora. A criatura diz o nome, o perigo e a vida, em uma barra, sem o número: o que o corpo dá e como ela ataca se descobrem jogando. O corpo diz a faca que pede, o tempo de abrir e o que dá. Com várias coisas no mesmo quadrado, cada uma tem uma linha: o ícone, o nome, com a quantidade, e o peso. No mundo, a ficha fica presa ao quadrado, do lado de fora do personagem, e some em pausa. Com a lista do quadrado aberta (R45), ela fica onde não a cobre.
- **R77.** Um clique no aviso do quadrado à frente (R18) faz o mesmo que a tecla E: pega, coleta, golpeia, abre a lista, e fecha ou reabre a tela do posto. Se falta uma ferramenta ou espaço, a resposta também é a mesma. O clique vale para o quadrado que o aviso mostrava: se o personagem sai dali antes, como com a [Investida](../habilidades/investida.md), nada acontece.
- **R78.** Sobre um contador, o de largar, o de fabricar ou o de pegar, cada passo da roda muda uma unidade: para cima aumenta, e para baixo diminui, de 1 até o máximo. Sobre o aviso de um item no chão, ela muda quantas unidades pegar. Sobre os filtros da mochila, passa de um para outro. As habilidades e o uso rápido não têm nada na roda: um giro sem querer gastaria mana ou uma poção.
- **R79.** Em qualquer outro lugar, cada passo da roda vira o personagem um quarto de volta, para baixo no sentido do relógio e para cima ao contrário, sem nunca o fazer andar. No meio de um passo, ele se vira ao fim dele. Ela não o vira:
    - quando ele perderia o que faz ou o que acabou de pedir, como o corte de uma árvore, uma fabricação, um golpe ou o bloqueio;
    - com uma tecla de direção apertada;
    - em pausa;
    - sobre um painel aberto, mesmo onde nada rola;
    - com a lista do quadrado aberta, em que ela move a marca (R47).

## A tecla E

- **R17.** Com alguém no quadrado à frente, ela golpeia, mesmo com coisas embaixo. Sem ninguém, ela faz o que houver ali: pega o que está no chão, abre o corpo de uma criatura, coleta o recurso, ou fecha e reabre a tela do posto.
- **R18.** Um aviso junto do quadrado mostra a tecla, um ícone, que diz o que ela vai fazer, e uma palavra, que diz no que ela age, como **Carvalho**. Diante de um item no chão, a palavra traz a quantidade, quando é mais de uma, como **7 Pedra**. Quem escolhe pegar só uma parte lê as duas, como **3 de 7 Pedra** ([Coletar](../acoes/coletar.md)). O ponteiro diz o verbo e, em um recurso ou um corpo, o que ele dá. O aviso fica ao lado do quadrado ou, com um painel aberto desse lado, em cima dele. Diante de um posto, ele só aparece depois que a tela abre, sempre com o ícone de fabricar: o ponteiro diz se a tecla fecha ou reabre a tela. Se falta uma ferramenta, ou se o que está ali não cabe na mochila, o ícone fica apagado, com o sinal de falta, e o motivo toma o lugar da palavra: qual ferramenta, ou quanto peso falta. Com mais de uma coisa ali, ele diz quantas são. Sem nada, a tecla só mostra um aviso curto.
- **R19.** Cada toque faz uma coisa só, e segurar não repete.

## Mais de uma coisa no mesmo quadrado

- **R45.** Dois itens diferentes, um item e um corpo, ou um item e uma planta são coisas diferentes. Com mais de uma, a tecla E abre uma lista, no lugar do aviso. O mundo não para, e andar, bloquear, comer e usar habilidades continuam nas teclas de sempre.
- **R46.** A lista é uma fileira de ícones: um para cada item, com a quantidade, um para cada espécie de corpo e um para a planta. A mochila que ficou de uma [morte](../acoes/morrer.md) vem primeiro. Com dois itens ou mais, há também **Pegar tudo**, antes deles. Só o ícone marcado mostra o nome, embaixo da fileira. Se é o de um item de que cabe mais de uma unidade, embaixo do nome fica o contador de quantas pegar, o mesmo de largar e de fabricar. A lista guarda o lugar dele, para os ícones não andarem quando a marca passa para outro. Enquanto você escreve nele, ele e o nome do item continuam ali, com o ponteiro em qualquer lugar. Se você sai dele vazio, ele volta a todas as que cabem.
- **R47.** A tecla E confirma o ícone marcado, que começa no primeiro possível: com vários itens, dois toques pegam tudo. **Tab** ou a roda do mouse, em qualquer lugar menos sobre o contador, passam para o seguinte, e Shift com Tab volta. Um clique escolhe qualquer um: o marcado, com a quantidade do contador, e outro, com todas as unidades. Passar a marca para outro ícone esquece a quantidade.
- **R48.** O que não dá para fazer aparece apagado, com o sinal de falta, e a marca o pula. Com o ponteiro em cima, o motivo aparece junto do nome, como "não cabe: falta 0,5" ou "falta uma faca".
- **R49.** Escolhas seguidas esperam a vez, na ordem, e o ponteiro sobre cada uma diz se é a de agora ou se está à espera. A lista continua aberta enquanto resta mais de uma coisa.
- **R50.** Ela fecha com Esc, um passo, uma virada, alguém que entra no quadrado, o mapa, a ficha, a pausa ou a morte. Sofrer dano não a fecha. Se ela fecha enquanto você escreve uma quantidade, os algarismos do segundo seguinte não usam habilidades. Uma tecla do jogo, como a de andar, acaba com essa espera.

## O que vale para a tela toda

- **R52.** O mundo ocupa a janela inteira, com o personagem no centro, e as barras e os atalhos nunca o cobrem. Nenhuma janela mostra mais de 30 quadrados de largura por 17 de altura: uma maior só amplia o desenho, e uma de outro formato corta o que sobra nas bordas.
- **R53.** Cada coisa tem um só lugar na tela, que não muda. O lugar do que o personagem ainda não tem, como o de uma habilidade que ele não aprendeu, não aparece. Os quatro do uso rápido, os lugares do corpo e os espaços da mochila continuam ali vazios, mais apagados.
- **R54.** A cor nunca é o único sinal. Ela vem sempre com um símbolo, um número, uma forma ou uma palavra.
- **R55.** O dourado mostra o que está escolhido, a tela que está aberta e a ação principal de um item.
- **R56.** Cada tecla aparece onde serve: no aviso do quadrado, nos lugares da barra, nos atalhos, no retrato, no botão de fabricar e, no ponteiro, sobre o botão de fechar de cada tela. Não há uma lista de todas.
- **R57.** O nível, o grau de uma perícia, a qualidade e o perigo têm sempre o mesmo nome, em todas as telas.
- **R61.** O mundo é visto de cima, e as pessoas, as criaturas e os objetos mostram o topo e a frente. Do que está de pé, o que fica mais embaixo na tela aparece na frente: quem passa atrás de uma árvore fica atrás dela.
- **R62.** Um item no chão aparece no meio do quadrado, com o mesmo desenho e o mesmo tamanho que tem na mochila. Em uma tela de 1920 por 1080 pixels, isso é metade do lado do quadrado.
- **R63.** A interface cresce de tamanho inteiro em tamanho inteiro da arte: cada pixel dos ícones e das molduras vale metade do aumento do mundo, arredondada para cima, e as medidas acompanham. De 1280 por 720 até 1920 por 1080, ela tem o mesmo tamanho. Em 2560 por 1440, tem uma vez e meia, e em 3840 por 2160, o dobro. Em uma janela muito mais alta ou mais larga do que essas, ela para no maior tamanho com que ainda cabe tudo. Nenhum texto fica com menos de 14 pixels.
- **R64.** Os painéis são de couro escuro, com moldura de bronze, cantoneiras de metal e cabeçalho de madeira, tudo em pixel art.
- **R65.** Os títulos grandes, como o nível novo, usam uma letra, a Pixelify Sans. Os números, as teclas, os textos e os nomes de itens, receitas e telas usam outra, a VT323, em que o 2 não parece 8, o 5 não parece S, e o C não parece O.
- **R66.** O espaço de um item tem 44 pixels na mochila, com 2 entre eles, e 52 na barra do centro, que se lê no meio da luta.
- **R70.** Algo só fica sempre na tela se você o consulta a cada instante ou se é uma ação de um toque. O resto aparece quando muda, quando está em risco ou quando você pede.
- **R71.** O que acontece em um lugar do mundo aparece naquele lugar, e não em um canto: o progresso da ação, o item obtido, o dano e o aviso de golpe.
- **R72.** O ícone fala primeiro. Ficam escritos só os números, o nome do que está escolhido e o motivo de uma recusa. O resto é símbolo, com o nome no ponteiro (R15).
- **R73.** Um painel tem uma ficha só, sempre no mesmo lugar. Ela mostra o que está escolhido e tem a única faixa de botões: nenhum espaço, receita ou atributo tem os próprios. Parar o ponteiro sobre outra coisa mostra a ficha dela enquanto ele estiver ali, sem os botões. A ficha nunca rola: quando o que há a dizer não cabe, é ela que cresce, e o painel com ela.

## O que fica sempre na tela

| Onde                         | O que mostra                                                                                                                                                                                                                                                                                                                                              |
| ---------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **R20.** Embaixo, à esquerda | O retrato do personagem, com o nível, a tecla C e os pontos que faltam distribuir: um clique nele abre a ficha. Ao lado, a vida, a mana e a alimentação, cada barra com um símbolo, o valor atual e o máximo, e uma barra fina da experiência. A vida aparece até uma casa depois da vírgula, para se ver qualquer golpe                                  |
| **R21.** Embaixo, no centro  | Os lugares das habilidades já aprendidas e os quatro do uso rápido, que estão sempre lá, mesmo vazios. Cada um mostra a tecla e quantos segundos faltam para usar de novo. Sem mana para uma habilidade, o símbolo dela escurece e ganha o sinal de mana. O uso rápido diz quantos há na mochila. A espera de uma poção aparece em todas as que estão ali |
| **R22.** Embaixo, à direita  | Os atalhos da mochila, com o peso em uma barra fina, e do mapa                                                                                                                                                                                                                                                                                            |
| **R23.** No alto, à direita  | O relógio, com a hora e o dia, explicado em [O dia e a noite](../mundo/o-dia-e-a-noite.md)                                                                                                                                                                                                                                                                |

## O que aparece quando acontece

| O que acontece                                                         | Onde aparece                                                                                                                                                                                                                                                                                                                                            |
| ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **R24.** Fome, luta, repouso, pouca vida ou uma habilidade que dura    | Uma etiqueta acima das barras, com o símbolo e, no que tem prazo, o tempo. A de moldura vermelha, de cantos cortados, prejudica, e a verde, de cantos retos, ajuda. O ponteiro diz o que ela é, e nas três primeiras vezes em que ela aparece o nome vem ao lado do símbolo. As que prejudicam vêm primeiro, e as que não cabem passam para outra linha |
| **R25.** Menos de um quarto da vida                                    | A borda da tela fica vermelha                                                                                                                                                                                                                                                                                                                           |
| **R26.** Uma ação que demora                                           | Uma barra junto do personagem, com o nome da ação embaixo, em uma caixa como a da dica do ponteiro                                                                                                                                                                                                                                                      |
| **R27.** Algo que o personagem obtém ou recupera, e a experiência      | O ícone e a quantidade, acima do personagem, por 2,5 segundos, em até três linhas                                                                                                                                                                                                                                                                       |
| **R28.** Um golpe                                                      | O dano, até uma casa depois da vírgula, ou que errou ou foi bloqueado, acima de quem o levou                                                                                                                                                                                                                                                            |
| **R29.** Um ataque forte a caminho                                     | Marcas nos quadrados do chão que ele vai atingir                                                                                                                                                                                                                                                                                                        |
| **R30.** Um nível novo                                                 | No alto, no centro, por 6 segundos, com os pontos e a habilidade que vieram. Os pontos saem do aviso quando você põe o último. O jogo não para                                                                                                                                                                                                          |
| **R31.** Um pedido recusado, uma perícia que sobe ou outro aviso curto | Acima das barras, por 4 segundos. São até três por vez, e os iguais viram um só. Se são recusas, ele diz quantas foram, e, se é uma perícia, só o grau de agora. O que diz quanto falta para algo conta os segundos sozinho, e some quando a espera acaba, também quando é a morte que acaba com ela                                                    |
| **R32.** Pedidos na fila                                               | Acima da barra do centro, na ordem, até cinco à vista. O que a tecla E pediu aparece com a letra E. Um clique tira o que ainda espera, como explica a página [Fila de pedidos e pausa](../acoes/fila-de-pedidos-e-pausa.md). Na mochila, o grupo reservado mostra o total e, com o sinal da fila, quanto está reservado                                 |
| **R33.** O ponteiro sobre o mundo                                      | Uma caixa de quatro cantos no quadrado, menos em pausa. Depois do clique, ela fica dourada no destino. Ela fica por cima de tudo o que há no mundo, e nenhuma árvore fica translúcida por causa dela                                                                                                                                                    |
| **R34.** Um som fora da vista ou um destino no mapa                    | Na borda da tela, como explica a página [Ver, ouvir e o mapa](../mundo/ver-ouvir-e-o-mapa.md)                                                                                                                                                                                                                                                           |
| **R35.** A pausa, a falta de conexão ou um erro que parou o jogo       | No alto, no centro. A pausa mostra só o sinal dela, e o ponteiro diz como voltar. A falta de conexão e o erro vêm escritos                                                                                                                                                                                                                              |
| **R75.** Uma criatura ferida                                           | Uma barra acima dela, que diz quanto da vida lhe resta, sem o número. Some quando ela se cura ou cai. Fica por cima das árvores, e não aparece em quem está com a vida inteira                                                                                                                                                                          |

- **R43.** Quando o jogo é salvo, a palavra **Salvando** aparece por um instante embaixo do relógio, em uma caixa como a da dica do ponteiro.
- **R44.** Em uma janela menor que 1280 por 720, o jogo para, e um aviso cobre a tela e diz o tamanho de que ele precisa. Ele volta de onde parou quando a janela cresce.

## As telas

- **R36.** A mochila abre à direita. A ficha do personagem e o posto abrem à esquerda, um de cada vez. Um painel tem 352 pixels de largura, em uma tela de 1920 por 1080, e fica encostado embaixo, acima das barras ou dos atalhos, sem cobrir a hora: com os dois abertos, o personagem e cerca de 18 quadrados continuam à vista entre eles. O mapa ocupa a tela toda, e a [tela da morte](../acoes/morrer.md) também. Com uma das duas aberta, nenhuma outra abre nem fecha por baixo dela. Só a da morte abre por cima do mapa.
- **R37.** A tela do posto **abre sozinha**, com a mochila ao lado, quando você para de frente para ele. Fecha sozinha quando você anda ou se vira. Se você a fecha, ela só volta com a tecla E, ou quando você sai e para ali de novo.
- **R38.** O botão de fixar, no alto da mochila e do posto, impede a tela de fechar sozinha. Ele só tem o símbolo, que muda quando ela está fixada. Longe do posto, a tela dele só mostra o que se faz sem posto.
- **R39.** Das telas, só o mapa, a ficha e a da morte pausam o jogo. Com a mochila e o posto abertos, o mundo continua.
- **R40.** A mochila mostra, de cima para baixo: o peso; o personagem, com os oito lugares do corpo em volta; o cinto e o botão de fabricar; os filtros; os grupos, 7 por linha; e a ficha (R73). Um lugar do corpo vazio mostra a silhueta do que vai nele. Um clique em algo que está na mochila, no corpo ou no cinto o escolhe, e outro clique no mesmo lugar desfaz a escolha. A ficha diz o que é o item, a qualidade e, em números com símbolos, o peso e o que ele faz, com os números do seu personagem. O que se come cru e também entra em receitas, como a carne e a fruta, aparece como material e consumível. Uma arma ou uma roupa da mochila é comparada com a que está em uso, em números, com uma seta para cima ou para baixo e a cor. Os botões da ficha, só com o símbolo, são o que dá para fazer com o item.
- **R67.** Na mochila, no corpo, no cinto e no uso rápido, **um clique** escolhe, e **dois cliques** fazem a ação principal do item: empunhar, vestir, pôr no cinto, comer ou beber, e guardar o que está em uso. **Arrastar** leva ao corpo, ao cinto, ao uso rápido ou ao chão, e só acendem os lugares que aceitam o item. O que está no corpo ou no cinto volta para a mochila arrastado até os grupos. Os botões da ficha fazem tudo o que os gestos fazem. O que é uma ação do personagem entra na fila, como pelo botão. **Largar** um grupo pergunta a quantidade uma vez só, com o mesmo contador de fabricar: um campo de número, com os sinais de menos, mais e máximo.
- **R68.** Os filtros da mochila são quatro: tudo, equipamento e ferramentas, comida e poções, e materiais. Um clique ou a roda do mouse os troca. O que é material e consumível aparece nos dois.
- **R41.** O **uso rápido** fica só na barra do centro. Na ficha de uma comida ou poção, um botão pede o lugar, e a tecla Q, R, F ou G, ou um clique em um deles, responde. Sem esse pedido, as teclas só usam o que está no lugar, mesmo com a mochila aberta: quem bebe no meio de uma luta não troca o item sem querer. O pedido acaba quando a mochila fecha. Também dá para arrastar a comida ou a poção até um lugar. Cada uma só ocupa um lugar: levá-la a outro, arrastando ou pelo botão, a muda de lugar, e o anterior fica vazio. Arrastá-la para fora da barra esvazia o lugar. Escolher o lugar não é uma ação do personagem, e vale em pausa. Quando a comida ou a poção acaba, o lugar continua com ela e mostra zero.
- **R42.** O botão de fabricar, na mochila, e a tecla B abrem em qualquer lugar a tela do que se faz sem posto. Ela não fecha sozinha, nem com a tecla E, que continua a agir no mundo. Mas, se você para diante de um posto com ela aberta, ela passa a mostrá-lo, e fecha quando você sai dali.
- **R58.** A ficha do personagem mostra a classe, o nível, a experiência, os cinco atributos, os números de luta e as perícias. Não repete a vida, a mana e a alimentação, que estão nas barras. O atributo escolhido diz para que serve e, em números, o que muda hoje em você. Com pontos a distribuir, ele diz também a quanto cada número passaria, e só o botão põe o ponto. A perícia escolhida diz como cresce, o que o grau já melhora e, quando o mais fácil já não ensina, o que procurar.
- **R59.** A mochila mostra o peso que você leva e o limite, no alto do painel e, em uma barra fina, no atalho dela. Perto do limite, a barra do peso muda de cor.
- **R60.** A tela de um posto só mostra as receitas dele: o que não pede posto se faz longe de um, pela tecla B ou pelo botão de fabricar. Nela, as receitas ficam em uma grade de ícones, e a escolhida aparece na ficha: o que o item é, quanto tempo leva, quanto você tem de cada material que ela pede, a quantidade e um botão só. O que falta tem o número e um sinal, além da cor, na ficha e na grade, e os materiais da receita escolhida ficam marcados na mochila. O que se veste ou se empunha mostra também o que faz na luta, comparado com o que está em uso. Experimentar usa três espaços, que se enchem com um clique em um material da mochila e se esvaziam com um clique neles, e o posto responde em uma frase curta, com um sinal.

## Roadmap

- **M1 · Planejado.** Uma tela de opções, em que se trocam as teclas, se escolhe o tamanho da interface, em 100%, 125% ou 150%, e se desliga o número do dano.
- **M2 · Planejado.** Esc, sem nenhuma tela aberta, abre o menu.
- **M3 · Planejado.** Duas telas novas: as habilidades, na tecla K, e o livro de descobertas, na L, com os atalhos delas entre a mochila e o mapa. Duas habilidades de criação, nas teclas 7 e 8, que abrem os lugares delas na barra.
- **M4 · Planejado.** Telas para o baú, a negociação, a conversa e o encantamento.
- **M5 · Planejado.** O frio, o calor, os efeitos de luta e os benefícios de uma refeição também aparecem junto das barras.
- **M6 · Planejado.** A pouca vida e um nível novo têm som próprio.
- **M7 · Planejado.** Jogando com amigos, os companheiros aparecem no alto, à esquerda, que por isso fica vazio.
- **M8 · Planejado.** Um item travado mostra um cadeado na mochila, e não é largado nem gasto sem querer.
- **M9 · Em aberto.** Como se mira de longe, com o arco e as magias, sem marcar um alvo?
