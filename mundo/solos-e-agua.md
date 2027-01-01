---
id: MUN-003
nome: Solos e água
tipo: Mundo
texto: em vigor
conferido: 2027-01-01
---

# Solos e água

O chão diz por onde dá para passar. Terra, relva e rocha são iguais para quem anda. A água rasa atrasa, a média só se atravessa a nado, e na funda ninguém entra.

| Dado     | Valor                           |
| -------- | ------------------------------- |
| Solos    | Terra, relva e rocha            |
| Água     | Rasa, média e funda             |
| Direções | Quatro: não se anda na diagonal |

## Solos

- **R1.** Todo quadrado por onde se anda tem um solo só. Quanto cada um atrasa está em [Andar](../acoes/andar.md).
- **R2.** O solo não muda. Pisar na relva ou colher o que há nela não a transforma em terra.
- **R14.** As trilhas de terra têm 3 quadrados de largura e ligam as clareiras do [bosque](bosque.md). Nelas não nasce nada que barre o caminho.

## O que barra o caminho

- **R3.** Estes obstáculos ocupam o quadrado inteiro, e ninguém passa por cima:

| Obstáculo                                                                                         | Dá para ver atrás? | Dá para tirar?             |
| ------------------------------------------------------------------------------------------------- | ------------------ | -------------------------- |
| [Carvalho](../plantas/carvalho.md)                                                                | Sim                | Sim, com o machado         |
| [Pedregulho](../plantas/pedregulho.md)                                                            | Sim                | Sim, com a picareta        |
| [Amoreira](../plantas/amoreira.md)                                                                | Sim                | Não, nem depois de colhida |
| [Bancada](../objetos/bancada.md) e [fogueira com caldeirão](../objetos/fogueira-com-caldeirao.md) | Sim                | Não                        |
| Montanha                                                                                          | Não                | Não                        |

- **R4.** Urtigas, sálvias, tocos, tocas, corpos e coisas no chão não barram ninguém.
- **R5.** Dois obstáculos que se tocam pelo canto fecham a passagem, porque não se anda na diagonal.
- **R12.** A montanha é feita de rochas, com picos no meio. O desenho dela quase não passa dos quadrados que ela ocupa, e não esconde quem está junto dela.
- **R15.** As montanhas formam cadeias. Cada cadeia tem ao menos uma **passagem estreita:** um corredor de rocha, de 3 quadrados de largura, que a atravessa de um lado ao outro.

## Água

- **R6.** A água **rasa** é mais clara, e se atravessa a pé. A **média** é mais escura, e só se atravessa a nado.
- **R13.** A água **funda** é a mais escura de todas. Ninguém entra nela, nem a pé nem a nado: quem nada para na beira, como diante de um obstáculo. Ela não esconde o que está do outro lado.
- **R16.** O mar é raso na praia, por 3 a 4 quadrados. Depois é de água média, por ao menos o dobro dessa largura, e dá para nadar ao longo da costa. Mais longe, é fundo. A costa é recortada, sem trechos retos longos.
- **R17.** Os rios nascem ao pé de uma montanha e descem até o mar ou até uma lagoa. Correm em curvas. Juntam-se pelo caminho, e nunca se dividem. O riacho, de 1 ou 2 quadrados de largura, é todo raso. O rio, de 3 a 6, é médio no meio e raso nas margens.
- **R18.** O rio tem **vaus:** trechos em que o meio também é raso, e se atravessa a pé. De qualquer ponto de um rio, subindo por ele, acha-se em até 96 quadrados um vau ou o trecho em que ele ainda é um riacho.
- **R19.** A lagoa é rasa na beira e média no meio. A beira dela é irregular.
- **R7.** Nadar é lento, mas não cansa: dá para nadar quanto quiser, com qualquer peso.
- **R8.** Nadando, dá para comer, beber, trocar de arma, mexer no cinto e colher ou pegar o que está na margem. Não dá para trocar de roupa ou armadura, fabricar, golpear, bloquear nem usar habilidades.
- **R9.** As criaturas do bosque não nadam: param na margem. De lá, ainda atacam quem está na água ao lado delas. A rolada do [carrapicho](../criaturas/carrapicho.md) também alcança o primeiro quadrado de água média.
- **R10.** Nada fica na água média nem na funda: não dá para largar uma coisa nelas.
- **R11.** A água não muda de lugar nem de nível, e não é preciso beber: não há sede.

## Roadmap

- **M1 · Planejado.** Outros solos, com a velocidade de quem anda neles: estrada, 176; gelo, 150; cascalho, 136; areia e neve, 120; lama, 100; e neve funda, 75, sem poder correr.
- **M2 · Planejado.** No gelo, quem corre desliza mais 2 quadrados ao parar ou virar.
- **M3 · Planejado.** Na neve funda, quem passa abre um caminho, que serve para todos até nevar de novo.
- **M4 · Planejado.** Cada solo faz o seu ruído, e alguns guardam pegadas. O que isso muda está em [Ver, ouvir e o mapa](ver-ouvir-e-o-mapa.md).
- **M5 · Planejado.** A chuva, a neve e o fogo mudam o solo por algum tempo.
- **M6 · Planejado.** No capim alto e no juncal, quem fica parado só é visto a até 2 quadrados.
- **M7 · Planejado.** Penhascos e fendas não se atravessam. A mata fechada se abre com o machado, como explica a página [Coletar](../acoes/coletar.md).
- **M8 · Planejado.** As montanhas têm veios de minério e cavernas. Um trecho rachado se quebra com a picareta e abre um atalho para sempre.
- **M9 · Planejado.** Trilhas levam também a lugares de interesse, e estradas ligam os povoados.
- **M10 · Planejado.** O barco atravessa a água funda. É mais rápido que andar e fica onde você o deixa.
- **M11 · Planejado.** Onde uma estrada encontra um rio, há uma ponte ou um trecho raso.
- **M12 · Planejado.** Pesca-se nos pontos em que a água se mexe, e cada água tem os seus peixes.
- **M13 · Planejado.** Criaturas da água atacam quem nada ou está na margem. Uma sombra na superfície avisa antes.
- **M14 · Planejado.** Nadar treina uma perícia, que deixa a pessoa mais rápida na água.
- **M15 · Em aberto.** A faixa rasa da praia, de 3 a 4 quadrados, os 3 de largura das trilhas e das passagens e os 96 entre dois vaus são os valores certos? E as curvas dos rios e o recorte da costa e das lagoas, de até 3 quadrados, estão bons?
