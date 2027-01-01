---
id: ACO-003
nome: Fabricar
tipo: Ação
texto: em vigor
conferido: 2027-01-01
---

# Fabricar

Transformar materiais em ferramentas, armas, roupas, comida e poções. **Nunca falha** e nunca gasta material à toa.

| Dado               | Valor                                                           |
| ------------------ | --------------------------------------------------------------- |
| Tecla              | No posto, a tela abre sozinha. Longe dele, I e o botão Fabricar |
| Duração            | De 2 a 20 segundos, conforme a receita                          |
| O que a interrompe | Andar, virar-se ou sofrer dano                                  |

## Como se faz

1. Tenha os materiais na mochila.
2. Pare de frente para a [bancada](../objetos/bancada.md) ou o [caldeirão](../objetos/fogueira-com-caldeirao.md). O que não pede posto se faz em qualquer lugar, pela mochila ou pela tecla B, e não aparece na tela de um posto.
3. Escolha a receita e quantas unidades quer.

- **R1.** É preciso conhecer a receita, ter os materiais e estar de frente para o posto que ela pede.
- **R2.** A receita pede um tipo de material, e não uma coisa exata: onde se lê fruta, qualquer fruta serve.
- **R3.** Os materiais só saem da mochila quando a unidade fica pronta. Quem é interrompido não gasta nada.
- **R16.** Cada receita tem um campo que diz quantas unidades fazer. Ele começa em 1, vai até quantas os seus materiais livres dão, e volta a 1 depois do pedido. Enquanto você escreve nele, os números não usam habilidades. Uma tecla do jogo, como W ou E, ou um clique no mundo tira você do campo, e os números voltam a usá-las.
- **R4.** Várias unidades são feitas uma depois da outra. Para parar, ande, vire-se ou tire o pedido da fila. O que já ficou pronto é seu.

## Como se aprende uma receita

- **R5.** Todo personagem já sabe fazer o machado, a picareta e a faca simples.
- **R6.** As outras se aprendem com os materiais. Quando um item entra na mochila, você passa a conhecer todas as receitas que o usam, mesmo sem ter o resto do que elas pedem. Vale para o que você colhe, pega do chão, tira de um corpo ou fabrica. O que não coube e ficou no chão só ensina quando é pego. Cada receita nova ganha um aviso, com o ícone e o nome do que ela faz e o símbolo do posto.
- **R7.** O que se aprende é para sempre.

## O que muda o resultado

- **R8.** Cada ponto de Destreza acima de 5 deixa 2% mais rápido fabricar qualquer coisa.
- **R9.** A perícia de cozinha apressa as refeições: no grau 100, levam metade do tempo. Cada material gasto nelas treina a perícia. Nas poções, ela não conta.
- **R10.** Quem cozinha bem às vezes gasta menos: a refeição fica pronta, e 1 unidade do segundo ingrediente continua na mochila. Na carne com frutas, sobra a fruta. Quanto maior a perícia, mais vezes isso acontece. No grau 100, é em metade das refeições.
- **R11.** A qualidade do que se faz é a do material principal, o primeiro da receita.
- **R17.** Nada do que se fabrica pesa mais que os materiais gastos nele. Fabricar no local é um jeito de voltar mais leve. Só a [poção de vida](../itens/pocao-de-vida.md) ainda foge disso.

## Situações comuns

| Situação                                           | O que acontece                                                                                      |
| -------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| **R12.** Sofro dano no meio de várias unidades?    | A que estava em andamento e as que faltavam são canceladas. As prontas ficam                        |
| **R13.** O item pronto não cabe na mochila?        | Cai no quadrado à frente ou, se ali não há espaço, como em um posto, aos seus pés                   |
| **R14.** Posso pedir outra coisa enquanto fabrico? | Sim. Os pedidos esperam em uma fila de até 8, e várias unidades da mesma receita ocupam um lugar só |
| **R15.** Dá para fabricar nadando?                 | Não, nem o que não pede um posto                                                                    |

## Roadmap

- **M1 · Planejado.** Receitas também se aprendem com artesãos, em livros e ao examinar um item.
- **M2 · Planejado.** Outras perícias de fabricação, como a das poções, e a perícia passa a limitar a qualidade: grau 20 para a qualidade 2, 40 para a 3, e assim por diante.
- **M3 · Planejado.** Os materiais no animal ao alcance e nos baús a até 5 quadrados contam junto com os da mochila.
- **M4 · Planejado.** Itens de metal se derretem no forno, e devolvem parte do metal.
