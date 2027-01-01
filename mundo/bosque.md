---
id: REG-01
nome: Bosque
tipo: Lugar
texto: em vigor
conferido: 2027-01-01
---

# Bosque

![Clareira com trilha de terra, carvalhos, uma lebre e um carrapicho junto da água](../imagens/bosque.png)

_Desenho de estudo, feito com a arte do jogo. Não é uma tela do jogo._

Uma ilha de clareiras cheias de vida, com carvalhos, rios e montanhas no meio. É onde todo personagem começa, e onde se aprende a ouvir antes de ver.

| Dado   | Valor                                                         |
| ------ | ------------------------------------------------------------- |
| Perigo | 1                                                             |
| Solos  | Relva, terra e rocha                                          |
| Água   | Rasa, que se atravessa a pé, e média, que se atravessa a nado |
| Limite | O mar, em toda a volta                                        |

## Como reconhecer

- **R1.** A relva cobre quase tudo. As trilhas são de terra, e a rocha fica ao pé das montanhas.
- **R2.** As montanhas escondem o que está atrás delas. Árvores isoladas e pedregulhos barram o caminho, mas deixam ver.
- **R8.** Entre as clareiras há **arvoredos:** carvalhos juntos, sem espaço para passar. Dá para abrir caminho neles com o machado.

## O que há

- **R3.** O **ponto seguro** é onde o jogo começa. Tem uma [bancada](../objetos/bancada.md) e uma [fogueira com caldeirão](../objetos/fogueira-com-caldeirao.md), sempre acesa e com água. Nenhum carrapicho tem território ali, nem vê, do território dele, quem está no começo, em um posto ou descansando junto do fogo.

| Planta ou recurso                      | Onde              | O que dá                                       | Com o quê |
| -------------------------------------- | ----------------- | ---------------------------------------------- | --------- |
| [Carvalho](../plantas/carvalho.md)     | Todo o bosque     | [Madeira](../itens/madeira-comum.md)           | Machado   |
| [Amoreira](../plantas/amoreira.md)     | Clareiras         | [Amora](../itens/frutas-comuns.md)             | Mãos      |
| [Urtiga](../plantas/urtiga.md)         | Clareiras         | [Fibra](../itens/fibra-comum.md)               | Mãos      |
| [Sálvia](../plantas/salvia.md)         | Perto das árvores | [Erva de cura](../itens/erva-de-cura-comum.md) | Mãos      |
| [Pedregulho](../plantas/pedregulho.md) | Todo o bosque     | [Pedra](../itens/pedra.md)                     | Picareta  |

| Criatura                                 | Onde                                               | Perigo |
| ---------------------------------------- | -------------------------------------------------- | ------ |
| [Lebre](../criaturas/lebre.md)           | Em volta das tocas, nas clareiras                  | Nenhum |
| [Carrapicho](../criaturas/carrapicho.md) | Na relva, perto de um pedregulho e longe do começo | 1      |

- **R4.** Em cada trecho de 60 por 60 quadrados há cerca de 10 lebres, 4 carrapichos, 15 amoreiras, 24 urtigas, 17 sálvias e 31 pedregulhos. O que se colhe e se caça volta aos poucos, como diz [O mundo guardado](o-mundo-guardado.md). O pedregulho quebrado, não.

## A ilha

- **R9.** Cada mundo tem o próprio bosque, que sai da seed dele, como diz [O mundo guardado](o-mundo-guardado.md). É uma ilha com cerca de 360 mil quadrados de terra, e perto de 800 de um lado ao outro.
- **R10.** O mar cerca a ilha: raso na praia, depois médio, e depois fundo. O que cada água deixa fazer está em [Solos e água](solos-e-agua.md).
- **R11.** As montanhas formam uma cadeia grande, que atravessa cerca de metade da ilha, e uma ou duas menores. Nenhuma chega à costa: sempre dá para contornar uma cadeia pela praia, ou cruzá-la por uma passagem.
- **R12.** Os rios nascem ao pé das montanhas e descem até o mar. Há lagoas longe da costa.
- **R13.** As clareiras, de 10 a 16 quadrados de largura, são ligadas por trilhas de terra. Do ponto seguro chega-se a pé a todas elas e a toda criatura, sem nadar e sem precisar de ferramenta.
- **R14.** A até uma tela do ponto seguro há água doce: onde não há rio nem lagoa, uma lagoa pequena e rasa. A até 10 passos dele há ao menos um carvalho, um pedregulho, uma amoreira, uma urtiga e uma sálvia.
- **R15.** Nenhum trecho da ilha fica sem nada. Em todo trecho de 64 por 64 quadrados com mais da metade de terra há ao menos um carvalho, um pedregulho, uma amoreira, uma urtiga e uma sálvia, e moram ao menos duas lebres.

## O que muda com a hora

| Momento                        | O que muda                                                                                 |
| ------------------------------ | ------------------------------------------------------------------------------------------ |
| **R5.** Amanhecer e entardecer | As lebres comem, e são mais fáceis de caçar                                                |
| **R6.** Dia                    | As lebres ficam paradas na relva. Os carrapichos rondam, como ao amanhecer e ao entardecer |
| **R7.** Noite                  | As lebres somem nas tocas, e os carrapichos dormem à vista                                 |

## Roadmap

### O mapa

- **M1 · Planejado.** Paredes de mata fechada separam as clareiras, que se ligam por trilhas. Dá para abrir a mata com o machado, mas o barulho se ouve a 18 quadrados.
- **M2 · Planejado.** Chove a cada 2 dias, em média. Os cogumelos nascem no dia seguinte.
- **M3 · Planejado.** O **bosque velho**, de perigo 2: árvores enormes, musgo, clareiras pequenas e mais silêncio.
- **M4 · Em aberto.** As quantidades de cada trecho de 60 por 60 quadrados são as certas? Partem do que o mapa de antes tinha, e das 10 lebres e dos 4 carrapichos do design.
- **M5 · Em aberto.** O tamanho das clareiras, de 10 a 16 quadrados, a parte da ilha que os arvoredos cobrem, perto de 11 quadrados em cada 100, e os 10 passos do ponto seguro aos recursos estão bons? E a tela até a água doce, contada como 30 quadrados para os lados e 16 para cima e para baixo?
- **M6 · Em aberto.** A ilha deve ter uma cadeia grande e uma ou duas menores, como hoje?
- **M7 · Em aberto.** Para o mínimo de cada trecho, a montanha conta como terra, como hoje?

### O que vive nele

- **M8 · Planejado.** As perdizes (CRI-002) cantam enquanto não há perigo por perto. Quando se calam, algo se aproxima.
- **M9 · Planejado.** Outros animais: veado (CRI-003), javali (CRI-004), raposa (CRI-005), lince (CRI-006), gralha (CRI-007) e urso (CRI-010).
- **M10 · Planejado.** Outros seres: o cepo (CRI-009), que se passa por um toco, e a mariposa-lume (CRI-011).
- **M11 · Planejado.** Outras plantas: freixo, macieira-silvestre, taboa, cogumelos, sineta-da-noite, trufa e erva-lume, além de colmeias.

### Lugares

- **M12 · Planejado.** A árvore-mãe, o pomar esquecido, os marcos de pedra, a árvore das gralhas, a roda de cogumelos e a gruta de raízes.
- **M13 · Planejado.** Vilas do povo da mata e do povo das margens.

<details>
<summary>Mostrar um segredo planejado</summary>

- **M14 · Planejado.** O javali fareja trufas enterradas. Quem o segue de longe, sem ser visto, acha onde elas estão. A pista é a terra revolvida em fila.

</details>
