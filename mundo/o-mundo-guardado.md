---
id: MUN-004
nome: O mundo guardado
tipo: Mundo
texto: em vigor
conferido: 2026-12-29
---

# O mundo guardado

O jogo salva sozinho, e o que aconteceu não se desfaz. Ao voltar, você encontra tudo como deixou.

| Dado                              | Valor                                                                                          |
| --------------------------------- | ---------------------------------------------------------------------------------------------- |
| Salva                             | A cada 30 segundos de jogo, em toda pausa, ao morrer, ao fabricar, ao subir de nível e ao sair |
| Se o jogo fecha de repente        | Perdem-se no máximo os últimos 30 segundos                                                     |
| Com o jogo fechado                | Nada muda, e o tempo não passa                                                                 |
| Perto do personagem               | Até 60 quadrados para os lados e 34 para cima e para baixo                                     |
| Nada volta nem some perto de você | A até 21 quadrados para os lados e 14 para cima e para baixo                                   |

## Salvar

- **R1.** O jogo salva sozinho. Não há botão para isso.
- **R16.** [Morrer](../acoes/morrer.md) é salvo na hora. Fechar o jogo logo depois não desfaz a morte.
- **R23.** Fabricar e subir de nível também são salvos na hora.
- **R2.** Só fica guardado o momento mais recente. Não dá para voltar a um anterior, nem depois de um engano ou de [morrer](../acoes/morrer.md).
- **R3.** Por enquanto, há um mundo só, com um personagem.
- **R25.** Um mundo só abre em um jogo de cada vez. Um segundo jogo no mesmo mundo é recusado, e o primeiro continua.
- **R4.** Um mundo que já existe continua como é, mesmo quando uma versão nova do jogo cria mundos diferentes.

## O que você encontra ao voltar

| O que                                                                                                | Como está                                                                             |
| ---------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| **R5.** O personagem                                                                                 | No mesmo lugar, com a mesma vida, mana e alimentação, e com tudo o que levava e sabia |
| **R6.** A espera de uma poção, de uma habilidade, de um bloqueio ou do golpe seguinte, e os reforços | Continuam de onde pararam                                                             |
| **R7.** O que foi cortado, colhido ou quebrado                                                       | Continua assim                                                                        |
| **R8.** O que você largou no chão                                                                    | No mesmo quadrado, até alguém pegar, mesmo muitos dias depois                         |
| **R9.** As criaturas                                                                                 | Onde estavam, com os mesmos ferimentos e fazendo o mesmo                              |

O que se perde é a ação que estava no meio e a fila, como diz [Fila de pedidos e pausa](../acoes/fila-de-pedidos-e-pausa.md). O que fica no mapa está em [Ver, ouvir e o mapa](ver-ouvir-e-o-mapa.md).

## Perto e longe

- **R10.** Perto do personagem, tudo age de verdade, mesmo fora da tela. São duas telas para cada lado.
- **R11.** Mais longe, as criaturas param. Quando você se aproxima, elas continuam de onde estavam, com os mesmos ferimentos.
- **R12.** Os prazos não param. Mesmo longe, o corpo de uma criatura some no prazo dele, e o trabalho deixado no meio de uma árvore ou de uma pedra também.
- **R22.** O corpo de uma criatura fica no lugar por 1 dia do mundo, e nunca some à sua vista. Se o prazo acaba com você por perto, ele espera você se afastar, e ainda dá para abri-lo.
- **R13.** O [bosque](bosque.md) de hoje cabe inteiro nessa distância. Nele, nada chega a parar.

## O que volta

- **R17.** Plantas e animais voltam. A cada prazo, volta metade do que falta, arredondada para cima, até a quantidade que o mapa tinha no começo. O prazo está na página de cada um, conta desde que algo passa a faltar, e é o mesmo com você perto ou longe.
- **R18.** Se não sobrou nenhum, o primeiro prazo passa sem trazer nada: a volta demora o dobro para começar. Deixe ao menos um, e o resto vem mais cedo. Os frutos da [amoreira](../plantas/amoreira.md) não seguem estas duas regras: cada arbusto tem o prazo dele, e todos os frutos voltam de uma vez.
- **R19.** Nada nasce, chega nem some à sua vista, nem um pouco além da borda da tela. O que já devia ter voltado espera você se afastar.
- **R26.** A planta que não tem onde nascer também espera, até haver um lugar que sirva.
- **R20.** Quem chega é outro animal, para morar onde morava o que morreu. Se dali você pode vê-lo, ele vem andando, de fora da vista.
- **R21.** Em um mundo criado antes de as coisas voltarem, vale o que ele tinha quando abriu com esta regra pela primeira vez. Cada toco conta como um carvalho.

O [pedregulho](../plantas/pedregulho.md) quebrado não volta nunca.

## Situações comuns

| Situação                                                    | O que acontece                                                                                               |
| ----------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| **R14.** Fecho o jogo no meio de uma luta, para não morrer? | A luta continua de onde parou                                                                                |
| **R15.** O jogo trava?                                      | Você volta ao último momento salvo                                                                           |
| **R24.** Falta luz?                                         | Também, mas pode se perder um pouco mais: o computador leva um tempo para guardar de vez o que o jogo salvou |

## Roadmap

- **M1 · Aprovado.** Abrir um baú, comprar, vender e descobrir um lugar também são salvos na hora, quando existirem.
- **M2 · Planejado.** Ao criar um mundo, você escolhe a seed ou deixa que ela seja sorteada. A mesma seed dá sempre o mesmo mundo.
- **M3 · Planejado.** Longe, vale o que teria acontecido. Até 1 hora do mundo, tudo está como você deixou. De 1 hora a 1 dia, as criaturas já se recuperaram e estão onde deveriam naquela hora. Depois de 1 dia, o lugar se refez. O mesmo vale para quem dorme.
- **M4 · Planejado.** Nada do que é seu é destruído, roubado ou gasto enquanto você está longe. O acampamento, os baús abertos e os caminhos que você abriu ficam como estavam. A fogueira acesa se apaga.
- **M5 · Planejado.** Ao criar um mundo, você também escolhe o nome e o tamanho: pequeno, médio ou grande. Só o nome pode mudar depois.
- **M6 · Planejado.** Um mundo pode ter vários personagens, jogados um de cada vez. O mundo é o mesmo para todos, com o que cada um mudou e guardou nele. O mapa e as descobertas são de cada um. Quem não está em jogo não sente fome nem é atacado.
- **M7 · Planejado.** Apagar um mundo apaga os personagens dele, e por isso pede confirmação. Gastar material de qualidade 4 ou 5 também pede.
- **M8 · Planejado.** Um lugar de que alguém falou aparece no mapa só como um sinal na direção dele, sem nome. O nome e o lugar exato vêm com a visita.
- **M9 · Planejado.** O livro de descobertas guarda os lugares, as plantas, as criaturas, os materiais e as receitas que o personagem conheceu. Cada registro se completa aos poucos: quem só viu uma criatura não sabe a fraqueza dela. Ele não dá bônus nem conta quanto falta.
- **M10 · Planejado.** Acontecimentos mudam o mundo longe de você: monstros ocupam uma estrada, falta comida em uma cidade, um animal raro passa. Cada um tem uma causa, dá sinais e termina sozinho em 3 a 10 dias. Quem ajuda ganha algo.
- **M11 · Planejado.** Há no máximo um acontecimento por região. No mundo inteiro, são até 3 ao mesmo tempo no pequeno, 5 no médio e 8 no grande, e um novo começa a cada 4, 3 ou 2 dias. Nenhum destrói uma cidade nem mata um morador. Perto do começo, não há nenhum ruim nos 3 primeiros dias.
- **M12 · Planejado.** Nos povoados, o estoque e os preços mudam enquanto você está longe. Ao chegar, cada morador está onde a rotina dele manda.
- **M13 · Planejado.** Em cada vila da mata, o personagem pode plantar uma árvore com o próprio nome. Ela fica para sempre.
- **M14 · Pendente de aprovação.** Perder menos do jogo em uma queda de luz. Alguma coisa ainda se perde.
- **M15 · Em aberto.** Estes pontos foram supostos pelo jogo, porque o design não os dizia. Eles ficam? A que distância de você nada volta nem some (R19 e R22); quem chega mora onde morava o que morreu (R20); um carvalho não nasce onde fecharia uma passagem, e, se todos os tocos estão à sua vista, espera (PLA-001 R6 e R7); a urtiga nunca nasce encostada a uma árvore, e a sálvia sempre nasce (PLA-003 R5 e PLA-004 R5).
