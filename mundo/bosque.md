---
id: REG-01
nome: Bosque
tipo: Lugar
texto: em vigor
conferido: 2026-12-28
---

# Bosque

![Clareira com trilha de terra, carvalhos, uma lebre e um carrapicho junto da água](../imagens/bosque.png)

_Desenho de estudo, feito com a arte do jogo. Não é uma tela do jogo._

Clareiras cheias de vida, com carvalhos espaçados e uma lagoa. É onde todo personagem começa, e onde se aprende a ouvir antes de ver.

| Dado   | Valor                                                         |
| ------ | ------------------------------------------------------------- |
| Perigo | 1                                                             |
| Solos  | Relva, terra e rocha                                          |
| Água   | Rasa, que se atravessa a pé, e média, que se atravessa a nado |
| Limite | Montanhas em toda a volta                                     |

## Como reconhecer

- **R1.** A relva cobre quase tudo. As trilhas são de terra, e há um trecho de rocha.
- **R2.** As montanhas fecham o mapa e escondem o que está atrás delas. Árvores isoladas e pedregulhos barram o caminho, mas deixam ver.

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

- **R4.** Por enquanto, todo mundo novo tem o mesmo mapa, de 64 por 40 quadrados, com 256 carvalhos, 18 urtigas, 12 sálvias, 6 lebres e 3 carrapichos. O que se colhe e se caça volta aos poucos, como diz [O mundo guardado](o-mundo-guardado.md). O pedregulho quebrado, não.

## O que muda com a hora

| Momento                        | O que muda                                                                                 |
| ------------------------------ | ------------------------------------------------------------------------------------------ |
| **R5.** Amanhecer e entardecer | As lebres comem, e são mais fáceis de caçar                                                |
| **R6.** Dia                    | As lebres ficam paradas na relva. Os carrapichos rondam, como ao amanhecer e ao entardecer |
| **R7.** Noite                  | As lebres somem nas tocas, e os carrapichos dormem à vista                                 |

## Roadmap

### O mapa

- **M1 · Em desenvolvimento.** Cada mundo tem o próprio bosque, gerado por uma seed: uma ilha, com mar em volta, montanhas em cadeia, rios, um começo seguro, os recursos e as duas criaturas. Entre as clareiras, ligadas por trilhas de terra, há arvoredos de carvalhos juntos, até a mata fechada existir.
- **M2 · Planejado.** Paredes de mata fechada separam as clareiras, que se ligam por trilhas. Dá para abrir a mata com o machado, mas o barulho se ouve a 18 quadrados.
- **M3 · Planejado.** Chove a cada 2 dias, em média. Os cogumelos nascem no dia seguinte.
- **M4 · Planejado.** O **bosque velho**, de perigo 2: árvores enormes, musgo, clareiras pequenas e mais silêncio.

### O que vive nele

- **M5 · Planejado.** As perdizes (CRI-002) cantam enquanto não há perigo por perto. Quando se calam, algo se aproxima.
- **M6 · Planejado.** Outros animais: veado (CRI-003), javali (CRI-004), raposa (CRI-005), lince (CRI-006), gralha (CRI-007) e urso (CRI-010).
- **M7 · Planejado.** Outros seres: o cepo (CRI-009), que se passa por um toco, e a mariposa-lume (CRI-011).
- **M8 · Planejado.** Outras plantas: freixo, macieira-silvestre, taboa, cogumelos, sineta-da-noite, trufa e erva-lume, além de colmeias.

### Lugares

- **M9 · Planejado.** A árvore-mãe, o pomar esquecido, os marcos de pedra, a árvore das gralhas, a roda de cogumelos e a gruta de raízes.
- **M10 · Planejado.** Vilas do povo da mata e do povo das margens.

<details>
<summary>Mostrar um segredo planejado</summary>

- **M11 · Planejado.** O javali fareja trufas enterradas. Quem o segue de longe, sem ser visto, acha onde elas estão. A pista é a terra revolvida em fila.

</details>
