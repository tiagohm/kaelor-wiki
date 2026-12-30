---
id: ACO-004
nome: Lutar
tipo: Ação
texto: em vigor
conferido: 2026-12-30
---

# Lutar

Um golpe por toque, só contra o que está à frente. Vence quem golpeia na hora certa e sai do lugar antes do ataque forte.

| Dado               | Valor                                                      |
| ------------------ | ---------------------------------------------------------- |
| Golpear            | E, ou um clique na criatura à frente                       |
| Bloquear           | Segurar V ou o botão direito do mouse, com uma arma pesada |
| Preparo do golpe   | 0,3 segundo                                                |
| O que o interrompe | Andar, virar-se ou sofrer dano                             |
| Onde não se luta   | Nadando, como diz [Solos e água](../mundo/solos-e-agua.md) |

## Golpear

- **R1.** Cada toque dá um golpe, e segurar não repete. Um toque dado cedo demais espera a vez, e só o último espera.
- **R2.** O golpe pega só o quadrado à frente, nas quatro direções. Não há golpe na diagonal.
- **R3.** Andar ou virar-se durante o preparo desiste do golpe, sem perder nada. Sofrer dano também o cancela, mas o [Guerreiro](../classes/guerreiro.md) só o perde para um ataque forte.
- **R4.** A arma diz o dano e o tempo entre um golpe e outro, e os valores estão na página de cada uma. De mãos vazias, são 3 de dano a cada 0,8 segundo.

## Acertar e errar

- **R5.** O golpe comum às vezes erra. Em geral, acerta 9 em cada 10, e nunca menos da metade.
- **R6.** Cada ponto de Sentidos acima de 5 soma 1 acerto em cada 100. Cada ponto de Destreza acima de 5 faz o inimigo errar 1 a mais em cada 100.
- **R7.** Ninguém erra três golpes seguidos no mesmo alvo. Cair e voltar à luta não recomeça a conta. Golpear outro alvo, sim.
- **R8.** O **ataque forte** não erra por sorte. Ele demora 1 segundo, marca no chão os quadrados que vai atingir, e só erra se o alvo sair dali. Se o que barrava a linha sai, como uma árvore cortada, a marca cresce na hora. É assim a rolada do [carrapicho](../criaturas/carrapicho.md).
- **R30.** Os seus golpes comuns são sempre rápidos. Só um golpe de habilidade, como o da [Investida](../habilidades/investida.md), conta como ataque forte.

## Abertura

- **R9.** Quem está em abertura sofre **metade a mais de dano**, e nenhum golpe contra ele erra.

| Quando se fica em abertura                                     | Quem             |
| -------------------------------------------------------------- | ---------------- |
| **R10.** De costas para quem ataca                             | Criaturas e você |
| **R11.** Sem ter percebido quem ataca                          | Criaturas        |
| **R12.** Logo depois de errar um ataque forte, por 1,5 segundo | Criaturas        |
| **R13.** Preso, como quem rolou contra uma árvore              | Criaturas        |

## Bloquear

- **R14.** O bloqueio corta pela metade o dano de um ataque que vem da frente. Dos lados e de costas, não adianta.
- **R15.** Dura até 1 segundo. Soltar, andar ou virar-se o termina antes, mas sofrer dano não.
- **R16.** Depois que ele acaba, é preciso esperar 4 segundos para bloquear de novo.
- **R27.** Cada aperto dá um bloqueio só. Para outro, é preciso soltar e apertar de novo. No meio de uma ação ou de um passo, ele espera o fim, se você ainda estiver segurando.

## O que muda o dano

- **R17.** Cada ponto acima de 5 soma 2% ao dano: de Força, com arma pesada ou mãos vazias, e de Destreza, com arma leve.
- **R18.** Cada grau da perícia de armas pesadas soma 1% ao dano delas. Derrotar criaturas perigosas com uma arma pesada treina a perícia.
- **R19.** Cada qualidade da arma acima de 1 soma 25% ao dano.
- **R20.** A armadura tira uma parte do dano, que nunca passa de 60%. Contra o dano de magia, ela vale metade.
- **R21.** O dano nunca é sorteado nem arredondado para um número inteiro: um golpe pode tirar 19,5 de vida. O que acerta tira pelo menos 1.

## Situações comuns

| Situação                                                          | O que acontece                                                                                                                                           |
| ----------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **R22.** Posso fugir?                                             | Sempre, e ninguém ganha um golpe extra por isso. Mas quem corre dá as costas, e fica em abertura                                                         |
| **R23.** Quando a luta acaba?                                     | 10 segundos depois do último dano, se nenhuma criatura persegue você. A que o perdeu de vista e o procura já não conta. Até lá, a vida não volta sozinha |
| **R24.** Dá para golpear correndo?                                | Não. O golpe se dá parado                                                                                                                                |
| **R25.** Meu golpe interrompe o ataque da criatura?               | Não. O preparo dela vai até o fim                                                                                                                        |
| **R26.** O que sobra de quem eu derroto?                          | O corpo, que se abre com a [faca](../itens/faca-simples.md)                                                                                              |
| **R28.** A criatura sai do quadrado antes de o meu golpe acertar? | O golpe se perde, com um aviso, e o próximo espera o tempo normal da arma                                                                                |
| **R29.** Eu e a criatura caímos no mesmo instante?                | Os dois caem, e você ainda ganha a experiência por ela                                                                                                   |

## Roadmap

- **M1 · Planejado.** Escudo: para um ataque inteiro que venha da frente e, no momento certo, deixa quem atacou em abertura.
- **M2 · Planejado.** Arcos e magias acertam de longe, em qualquer direção.
- **M3 · Planejado.** Ataques enormes, com preparo de até 2 segundos, que mesmo bloqueados com escudo passam pela metade.
- **M4 · Planejado.** Efeitos de luta, como queimando, envenenado e atordoado.
- **M5 · Planejado.** Perícias para as armas leves e para a defesa.
- **M6 · Em aberto.** Hoje, o golpe de uma pessoa não interrompe o ataque que a criatura prepara. Fica assim?
- **M7 · Em aberto.** O jogo supôs o que o design não dizia: quem desiste de um golpe não perde o tempo da arma (R3), e o bloqueio espera a ação em andamento (R27). Isso fica assim?
