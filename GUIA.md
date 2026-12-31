# Guia do wiki

Como as páginas são escritas. Este arquivo e as pastas que começam com um sublinhado, `_modelos/` e `_gerador/`, são para quem escreve, e não viram páginas do site.

As decisões por trás dele são DEC-214, DEC-215, DEC-218 a DEC-221, DEC-223 e DEC-240, na documentação antiga do jogo, que está arquivada. O que está marcado com [APROVADO] só muda com o autor. O resto é a forma de trabalhar, e pode ser ajustado.

## 1. Para que serve

**[APROVADO]** O wiki descreve o mundo para quem joga e é a referência do código para tudo o que é do mundo. O repositório do jogo guarda, em `docs/`, só a arquitetura, o design que ainda não foi feito e as regras futuras.

**[APROVADO]** Enquanto uma página diz `texto: rascunho`, ainda vale o que está em `docs/`. Quando o autor a aprova, ela passa a `texto: em vigor`, e a regra sai de lá. Assim, cada regra tem sempre um só dono.

## 2. A página

**[APROVADO]** Em cima, só o que já está no jogo. No fim, o **Roadmap**, com o que pode vir.

1. **Cabeçalho,** entre as duas linhas `---`: `id`, `nome`, `tipo`, `texto` (rascunho ou em vigor) e `conferido`, o dia em que a página foi comparada com o jogo.
2. **Uma frase** que diz o que é a coisa e o que mais importa saber dela.
3. **Quadro de dados.** Só entra a linha que tem o que dizer. O código cita o quadro pelo ID da página.
4. **As seções do modelo,** na ordem. O comportamento vem antes dos números. Uma seção vazia sai.
5. **Roadmap.**

Se a coisa ainda não existe, a página abre com **Ainda não está no jogo**, e a ficha toda fica no Roadmap.

**[APROVADO]** O quadro de um material diz o **tipo** e, logo abaixo, a **família**: a carne é alimento, o couro comum é couro, e o osso ou espinho é osso. As famílias estão em [Materiais e qualidade](mundo/materiais-e-qualidade.md).

**[APROVADO]** Em uma ferramenta, arma ou armadura, essa linha é o **subtipo**, com as divisões que o jogo já faz:

| Tipo       | Subtipos                 |
| ---------- | ------------------------ |
| Ferramenta | Machado, picareta e faca |
| Arma       | Leve e pesada            |
| Armadura   | Leve                     |

A roupa, que é o que se veste e não protege, a refeição e a poção não têm família nem subtipo, e a linha sai do quadro.

Os modelos: [criatura](_modelos/criatura.md), [item](_modelos/item.md), [planta ou recurso](_modelos/planta.md), [objeto do mapa](_modelos/objeto.md), [lugar](_modelos/lugar.md), [classe](_modelos/classe.md), [habilidade](_modelos/habilidade.md) e [ação](_modelos/acao.md).

## 3. Identificadores

**[APROVADO]** Cada item tem um identificador:

| O que identifica                                    | Prefixo                              | Exemplo    |
| --------------------------------------------------- | ------------------------------------ | ---------- |
| Criatura, item, habilidade, classe e lugar          | CRI, ITE, HAB, CLA e REG, os de hoje | CRI-008    |
| Ação                                                | ACO, novo, um por página             | ACO-001    |
| Regra do personagem, como o nível e as perícias     | PER, novo                            | PER-001    |
| Regra do mundo que não é ação, como o dia e a noite | MUN, novo                            | MUN-001    |
| Teclas e o que a tela mostra                        | TEL, novo                            | TEL-001    |
| Planta ou recurso do mapa                           | PLA, novo                            | PLA-001    |
| Posto ou outro objeto do mapa                       | OBJ, novo                            | OBJ-001    |
| Regra dentro de uma página                          | O ID da página, R e o número         | CRI-008 R7 |
| Linha do Roadmap                                    | M e o número, só dentro da página    | M3         |

- Toda frase que o jogo precisa cumprir é uma regra, e começa pelo número: `- **R7.** Texto`. Em uma tabela, o número abre a linha.
- **[APROVADO]** Depois que a página entra em vigor, o número de uma regra não muda nem é reaproveitado, nem o de uma que saiu do jogo. Uma regra nova recebe o próximo número livre. No meio da página, ela pode ficar fora de ordem, como uma R41 depois da R12.
- **[APROVADO]** O Roadmap tem contagem própria, M1, M2 e assim por diante, sempre em ordem. Quando a lista muda, ela é renumerada.
- Por isso, só a própria página cita uma linha do Roadmap pelo número. O código não a cita. `docs/` e este guia dizem a página e a palavra Roadmap.
- Ao citar algo que ainda não tem página, escreva o nome e o ID, como carne com frutas (ITE-026).

Identificadores criados com o wiki. Os próximos livres estão em `docs/RULES.md`, na seção 1:

| ID      | Nome                        | ID      | Nome                   |
| ------- | --------------------------- | ------- | ---------------------- |
| ACO-001 | Andar                       | MUN-006 | Materiais e qualidade  |
| ACO-002 | Coletar                     | TEL-001 | Teclas e tela          |
| ACO-003 | Fabricar                    | PLA-001 | Carvalho               |
| ACO-004 | Lutar                       | PLA-002 | Amoreira               |
| ACO-005 | Comer, beber e descansar    | PLA-003 | Urtiga                 |
| ACO-006 | Carregar e vestir           | PLA-004 | Sálvia                 |
| ACO-007 | Morrer                      | PLA-005 | Pedregulho             |
| ACO-008 | Fila de pedidos e pausa     | OBJ-001 | Bancada                |
| PER-001 | Atributos, nível e perícias | OBJ-002 | Fogueira com caldeirão |
| PER-002 | Habilidades e mana          | OBJ-003 | Toca de lebre          |
| MUN-001 | O dia e a noite             | ITE-344 | Roupa simples          |
| MUN-002 | Ver, ouvir e o mapa         | ITE-345 | Machado simples        |
| MUN-003 | Solos e água                | ITE-346 | Picareta simples       |
| MUN-004 | O mundo guardado            | ITE-347 | Faca simples           |
| MUN-005 | Como as criaturas agem      | ITE-348 | Roupa de couro         |

### Números antigos das ações

**[APROVADO]** As regras de uma ação começam do R1, mesmo as que já tinham número em `docs/`. Esta tabela liga um ao outro. O código continua a citar o número antigo até a página entrar em vigor, e só então troca. Onde ela diz Roadmap, a regra ainda não está no jogo, e o código fica com o número antigo até ela entrar.

| Regra                                               | Número antigo                | Número novo                               |
| --------------------------------------------------- | ---------------------------- | ----------------------------------------- |
| Os três ritmos e o ponto de velocidade              | SIS-01 R11                   | ACO-001 R1                                |
| O que o solo muda no passo                          | SIS-01 R6                    | ACO-001 R2                                |
| A nado, os ritmos não valem                         | SIS-01 R12                   | ACO-001 R3                                |
| A Destreza muda a velocidade                        | SIS-01 R13                   | ACO-001 R4                                |
| Dois seres não ocupam o mesmo quadrado              | SIS-01 R3                    | ACO-001 R5                                |
| Um passo iniciado vai até o fim                     | SIS-01 R7                    | ACO-001 R6                                |
| Virar sem andar                                     | SIS-01 R8                    | ACO-001 R7                                |
| Segurar a direção                                   | SIS-01 R9                    | ACO-001 R8                                |
| Comer, beber e trocar de arma andando               | SIS-01 R23                   | ACO-001 R9                                |
| Andar com um clique                                 | SIS-01 R25                   | ACO-001 R10 a R12                         |
| Trocar de lugar com aliados                         | SIS-01 R4                    | Roadmap de ACO-001                        |
| Criaturas muito grandes                             | SIS-01 R5                    | Roadmap de ACO-001                        |
| O que se coleta e com o quê                         | SIS-07 R1                    | ACO-002 R1                                |
| A ferramenta da mão ou do cinto é usada sozinha     | SIS-06 R12                   | ACO-002 R1                                |
| A coleta interrompida e o trabalho guardado         | SIS-01 R19                   | ACO-002 R2                                |
| A Força e a Destreza no trabalho                    | SIS-02 R1 a R3               | ACO-002 R3 e R4, ACO-003 R8               |
| A perícia apressa a ação dela                       | SIS-01 R17                   | ACO-002 R5, ACO-003 R9                    |
| Coletar não falha, e a unidade a mais               | SIS-07 R4                    | ACO-002 R5 e R6                           |
| Pegar                                               | SIS-06 R41                   | ACO-002 R7                                |
| Largar                                              | SIS-06 R42                   | ACO-002 R8 e R11                          |
| O que não cabe ao coletar                           | SIS-07 R42                   | ACO-002 R9 e R12                          |
| Pescar                                              | SIS-07 R6                    | Roadmap de ACO-002                        |
| A qualidade mínima da ferramenta                    | SIS-07 R3                    | Roadmap de ACO-002                        |
| O que é preciso para fabricar                       | SIS-07 R8                    | ACO-003 R1                                |
| A receita pede famílias e tipos                     | SIS-07 R9                    | ACO-003 R2                                |
| Nada fabricado pesa mais que os materiais           | SIS-06 R3                    | ACO-003 R17                               |
| Quanto leva, várias unidades e como parar           | SIS-07 R14                   | ACO-003 R3 e R4                           |
| O que todos já sabem fazer e os modos de aprender   | SIS-07 R17                   | ACO-003 R5, R6 e Roadmap                  |
| A receita aprendida é para sempre                   | SIS-07 R22                   | ACO-003 R7                                |
| A cozinha apressa e poupa material                  | SIS-07 R12                   | ACO-003 R9 e R10                          |
| O material principal define a qualidade             | SIS-07 R10                   | ACO-003 R11                               |
| A perícia limita a qualidade                        | SIS-07 R11                   | Roadmap de ACO-003                        |
| Materiais ao alcance                                | SIS-07 R13                   | Roadmap de ACO-003                        |
| Derreter                                            | SIS-07 R25                   | Roadmap de ACO-003                        |
| Um golpe por toque                                  | SIS-03 R1                    | ACO-004 R1                                |
| Só o quadrado à frente                              | SIS-03 R2                    | ACO-004 R2                                |
| O preparo do golpe                                  | SIS-03 R7                    | ACO-004 R3 e R8                           |
| A chance de acertar                                 | SIS-03 R8 e R9               | ACO-004 R5 e R6                           |
| Ninguém erra três seguidos                          | SIS-03 R10                   | ACO-004 R7                                |
| O ataque forte e a marca no chão                    | SIS-03 R6 e R13              | ACO-004 R8                                |
| Abertura                                            | SIS-03 R11, R16 e R17        | ACO-004 R9 a R13                          |
| Bloquear                                            | SIS-03 R25                   | ACO-004 R14 a R16 e R27                   |
| A conta do dano                                     | SIS-03 R18                   | ACO-004 R17 a R19                         |
| A armadura e o máximo dela                          | SIS-03 R21, R22 e R24        | ACO-004 R20                               |
| Sem sorteio no dano                                 | SIS-03 R20                   | ACO-004 R21                               |
| Afastar-se é sempre possível                        | SIS-03 R34                   | ACO-004 R22                               |
| Quando se está em luta                              | SIS-02 R19                   | ACO-004 R23                               |
| O corpo do derrotado                                | SIS-03 R36                   | ACO-004 R26                               |
| Escudo                                              | SIS-03 R23 e R26             | Roadmap de ACO-004                        |
| À distância                                         | SIS-03 R3 a R5 e R12         | Roadmap de ACO-004                        |
| Efeitos de luta                                     | SIS-03 R29 a R32             | Roadmap de ACO-004                        |
| A alimentação                                       | SIS-08 R1                    | ACO-005 R1                                |
| Quanto ela dura                                     | SIS-08 R2 e R3               | ACO-005 R2 e R3                           |
| Com fome                                            | SIS-08 R4 e R5, SIS-02 R23   | ACO-005 R4                                |
| Quando a fome para, e o que não existe              | SIS-08 R6 e R7               | ACO-005 R5                                |
| Comer e beber nadando ou montado                    | SIS-01 R24                   | ACO-005 R6                                |
| O que passa de 100, e a comida não cura nem estraga | SIS-08 R8, R12 e R13         | ACO-005 R7                                |
| Uso rápido                                          | SIS-06 R28                   | ACO-005 R8, TEL-001 R41                   |
| A volta da vida e da mana                           | SIS-02 R20                   | ACO-005 R9 a R11, OBJ-002 R1              |
| Repouso                                             | SIS-02 R21                   | ACO-005 R12                               |
| O Vigor e a Inteligência na volta                   | SIS-02 R22                   | ACO-005 R13                               |
| Alimentos venenosos                                 | SIS-08 R14                   | Roadmap de ACO-005                        |
| Benefício da refeição                               | SIS-08 R15 a R17             | Roadmap de ACO-005                        |
| Frio e calor                                        | SIS-08 R19 a R25             | Roadmap de ACO-005                        |
| O peso que se carrega                               | SIS-06 R1 e R2               | ACO-006 R1                                |
| O limite é firme                                    | SIS-06 R4                    | ACO-006 R2 e R12                          |
| O que não pesa                                      | SIS-06 R5                    | ACO-006 R3                                |
| Itens iguais se juntam                              | SIS-06 R6                    | ACO-006 R4                                |
| Qualquer um usa qualquer coisa                      | SIS-06 R13                   | ACO-006 R6                                |
| Os lugares do corpo e o cinto                       | SIS-06 R10                   | ACO-006 R5, R7 e Roadmap                  |
| Quanto protege cada peça                            | SIS-06 R16                   | ACO-006 R8                                |
| Com o que se começa                                 | SIS-06 R40                   | ACO-006 R9 e ITE-347 R1                   |
| O tempo de cada troca                               | SIS-06 R14                   | ACO-006, quadro, R10 e R11                |
| Tipos de armadura                                   | SIS-06 R15                   | Roadmap de ACO-006                        |
| Duas mãos e lanterna                                | SIS-06 R11                   | Roadmap de ACO-006                        |
| Levar mais                                          | SIS-06 R7                    | Roadmap de ACO-006                        |
| Marcar itens                                        | SIS-06 R29                   | Roadmap de ACO-006                        |
| Quando se morre                                     | SIS-11 R1                    | ACO-007, quadro                           |
| A tela da morte                                     | SIS-11 R2                    | ACO-007 R10                               |
| A mesma hora do mundo                               | SIS-11 R3                    | ACO-007 R1                                |
| Nada desfaz a morte                                 | SIS-11 R4                    | ACO-007 R4                                |
| Onde se acorda                                      | SIS-11 R6 a R8               | ACO-007, quadro e Roadmap                 |
| O que se mantém                                     | SIS-11 R9 e R10, SIS-06 R32  | ACO-007 R5 e R6                           |
| Como se acorda                                      | SIS-11 R11                   | ACO-007, quadro, e R8                     |
| O desgaste ao morrer                                | SIS-11 R12                   | Roadmap de ACO-007                        |
| Refeição no povoado                                 | SIS-11 R13                   | Roadmap de ACO-007                        |
| A mochila que fica                                  | SIS-11 R15 a R20, SIS-06 R33 | ACO-007 R7 e R11 a R14                    |
| A segunda morte                                     | SIS-11 R21                   | ACO-007 R15 e R16                         |
| Os viajantes                                        | SIS-11 R22 e R23             | Roadmap de ACO-007                        |
| O animal que espera                                 | SIS-11 R24                   | Roadmap de ACO-007                        |
| Só uma ação por vez                                 | SIS-01 R14                   | ACO-008 R1                                |
| O que interrompe cada ação                          | SIS-01 R18 e R22             | ACO-008 R2 e R3                           |
| O interrompido não gasta nada                       | SIS-01 R19                   | ACO-008 R4                                |
| A fila de pedidos                                   | SIS-01 R26                   | ACO-008 R5, R6 e R17                      |
| A tecla de agir não espera na fila                  | SIS-01 R27                   | ACO-008 R7                                |
| O que sai da fila                                   | SIS-01 R28                   | ACO-008 R8                                |
| A reserva                                           | SIS-01 R29                   | ACO-008 R9 e R10                          |
| O pedido conferido na vez dele                      | SIS-01 R30                   | ACO-008 R11                               |
| A pausa                                             | SIS-01 R20                   | ACO-008 R12 a R15                         |
| Nenhum desafio exige a pausa                        | SIS-01 R21                   | Roadmap de ACO-008                        |
| Cada ser ocupa um quadrado                          | SIS-01 R2                    | ACO-001 R5 e Roadmap                      |
| Agir no quadrado à frente                           | SIS-01 R15                   | TEL-001 R17, ACO-004 R2                   |
| Ações na hora e ações que demoram                   | SIS-01 R16                   | TEL-001 R26, ACO-008 R2 e R3              |
| Morre quem fica sem vida                            | SIS-02 R15                   | ACO-007, quadro                           |
| Armas leves e pesadas                               | SIS-06 R19                   | ACO-004 R17 e Roadmap, Roadmap de ACO-006 |
| Experimentar no posto                               | SIS-07 R18 e R19             | OBJ-001 R3 a R6 e Roadmap                 |
| O que cada posto faz                                | SIS-07 R26                   | OBJ-001, OBJ-002                          |
| A espera entre poções                               | SIS-07 R37                   | ITE-033 R2 e Roadmap                      |
| Uma cura não passa do máximo                        | SIS-02 R24                   | ITE-033 R3                                |
| Quanto cada comida sacia                            | SIS-08 R9 e R10              | ITE-013 R1, ITE-012 R1, ITE-026 R1        |
| A qualidade do que se fabrica                       | SIS-27 R4                    | ACO-003 R11                               |
| A ferramenta de cada qualidade                      | SIS-27 R3                    | Roadmap de ACO-002                        |
| Dois querem o mesmo quadrado                        | SIS-01, casos-limite         | ACO-001 R13                               |
| Os golpes comuns são rápidos                        | SIS-03 R15                   | ACO-004 R30                               |
| O equipamento aparece no personagem                 | SIS-06 R30                   | ACO-006 R15                               |
| Experimentar o que já se conhece                    | SIS-07, casos-limite         | OBJ-001 R4                                |
| Qualquer material do grupo serve                    | SIS-27 R27                   | ACO-003 R2                                |

### Números antigos do personagem

**[APROVADO]** Vale o mesmo para as regras do personagem, com o prefixo PER. As habilidades e o Guerreiro não tinham regras numeradas.

| Regra                                   | Número antigo                         | Número novo                                    |
| --------------------------------------- | ------------------------------------- | ---------------------------------------------- |
| Os cinco atributos                      | SIS-02 R1                             | PER-001 R2 a R6                                |
| O valor 5 e o que cada ponto muda       | SIS-02 R2                             | PER-001 R1, e a página de cada ação            |
| O limite de 25 e o que passa dele       | SIS-02 R4 e R5                        | PER-001 R8 e Roadmap                           |
| Os 25 pontos iniciais                   | SIS-02 R8                             | PER-001 R7, CLA-01 R1                          |
| Vida e mana por nível                   | SIS-02 R9 e R14, SIS-04 R8            | PER-001 R11                                    |
| O ponto de cada nível                   | SIS-02 R10 a R12                      | PER-001 R11 e R13                              |
| Corrigir pontos                         | SIS-02 R13, SIS-04 R29                | Roadmap de PER-001                             |
| De onde vem a experiência               | SIS-04 R2 a R5                        | PER-001 R15 a R20 e Roadmap                    |
| Os níveis e a experiência de cada um    | SIS-04 R6, R7 e R11                   | PER-001 R9 e R10                               |
| Habilidades que chegam com o nível      | SIS-04 R9                             | PER-001 R12                                    |
| As perícias                             | SIS-04 R12 e R13                      | PER-001 R21 e Roadmap                          |
| O que treina uma perícia                | SIS-04 R19                            | PER-001 R22 a R24                              |
| O custo de um grau                      | SIS-04 R21                            | PER-001 R25                                    |
| O que é fácil ensina pouco              | SIS-04 R22                            | PER-001 R26                                    |
| Perícias favoritas                      | SIS-04 R25                            | CLA-01 R5 e Roadmap                            |
| Perícias não diminuem                   | SIS-04 R26                            | PER-001 R21                                    |
| Marcos                                  | SIS-04 R27                            | Roadmap de PER-001                             |
| Primeira aula                           | SIS-04 R32                            | Roadmap de PER-001                             |
| O que cada grau melhora                 | SIS-04 R14                            | ACO-002 R5 e R6, ACO-003 R9 e R10, ACO-004 R18 |
| A perícia apressa até a metade do tempo | SIS-04 R17                            | ACO-002 R5, ACO-003 R9                         |
| O que é a mana, e o que a gasta         | SIS-02 R17, SIS-05 R8, SIS-24 R7 e R9 | PER-002 R4                                     |
| Ficar sem mana                          | SIS-02 R18                            | PER-002 R5                                     |
| Os tipos de habilidade                  | SIS-05 R1                             | PER-002 R1 e Roadmap                           |
| As naturezas da magia                   | SIS-05 R2, SIS-24 R11 a R13           | PER-002 R2 e Roadmap                           |
| Magias de criação                       | SIS-05 R4 a R6                        | Roadmap de PER-002                             |
| Na hora ou com preparo                  | SIS-05 R7                             | PER-002 R6 e Roadmap                           |
| A recarga de cada uma                   | SIS-05 R9                             | PER-002 R7 e R8                                |
| Onde não se usam                        | SIS-05 R10                            | PER-002 R9 e Roadmap                           |
| Os alcances                             | SIS-05 R11                            | Roadmap de PER-002                             |
| As que ficam prontas                    | SIS-05 R14 e R15                      | PER-002 R12 e Roadmap                          |
| Como se aprendem                        | SIS-05 R17, R19, R20 e R22            | PER-002 R11 e Roadmap                          |
| Como melhoram                           | SIS-05 R24 e R25                      | PER-002 R13 e Roadmap                          |
| O traço e as habilidades de cada classe | SIS-05 R29                            | PER-002 R3 e Roadmap                           |
| Onde a magia é mais forte               | SIS-24 R3                             | Roadmap de PER-002                             |

### Números antigos do mundo e da tela

**[APROVADO]** Vale o mesmo para as regras do mundo e da tela, com os prefixos MUN e TEL.

| Regra                                      | Número antigo               | Número novo                                                |
| ------------------------------------------ | --------------------------- | ---------------------------------------------------------- |
| Os quatro períodos do dia                  | SIS-16 R1                   | MUN-001 R1                                                 |
| Iguais em todo lugar e em todos os dias    | SIS-16 R2                   | MUN-001 R2                                                 |
| O tempo para na pausa e com o jogo fechado | SIS-16 R3                   | MUN-001 R4                                                 |
| A mudança da luz                           | SIS-16 R4                   | Roadmap de MUN-001                                         |
| Criaturas diurnas e noturnas               | SIS-16 R5 e R6              | MUN-001 R6 e Roadmap                                       |
| A noite não muda a força de ninguém        | SIS-16 R7                   | MUN-001 R8                                                 |
| A magia e a hora                           | SIS-16 R8                   | Roadmap de MUN-001                                         |
| Dormir                                     | SIS-16 R9 a R14             | Roadmap de MUN-001                                         |
| O calendário                               | SIS-16 R15 e R16            | MUN-001 R3                                                 |
| A hora em que um mundo começa              | SIS-16 R18                  | MUN-001, quadro                                            |
| Quem enxerga melhor de dia ou à noite      | SIS-20 R22                  | MUN-001 R7                                                 |
| A melhor hora para pescar                  | SIS-18 R19                  | Roadmap de MUN-001                                         |
| Os modos de ver e o que se lembra          | SIS-20 R1, R6 e R7          | MUN-002 R5, R6 e Roadmap                                   |
| Até onde se vê, e para que lados           | SIS-20 R2 e R4              | MUN-002 R1 e Roadmap                                       |
| O que foi visto fica no mapa               | SIS-20 R8                   | MUN-002 R6 e R14                                           |
| O terreno nunca visto                      | SIS-20 R9                   | Roadmap de MUN-002                                         |
| Fontes de luz                              | SIS-20 R10 e R11            | Roadmap de MUN-002                                         |
| O que brilha                               | SIS-20 R14                  | Roadmap de MUN-002                                         |
| O que esconde e o que não esconde          | SIS-20 R17 e R18            | MUN-002 R2, R3 e Roadmap                                   |
| O que é alto fica translúcido              | SIS-20 R19 e R20            | MUN-002 R7                                                 |
| A mesma regra para as criaturas            | SIS-20 R21                  | MUN-002 R4                                                 |
| O mapa                                     | SIS-28 R1 e R2              | MUN-002 R13 e R14                                          |
| O destino                                  | SIS-28 R3                   | MUN-002 R15 a R17                                          |
| O que o mapa marca                         | SIS-28 R4 e R5              | MUN-002 R18 e Roadmap                                      |
| Mapas de cavernas e ruínas                 | SIS-28 R6                   | Roadmap de MUN-002                                         |
| Placas                                     | SIS-28 R7                   | Roadmap de MUN-002                                         |
| De que distância se ouve                   | SIS-28 R9 e R10             | MUN-002 R9                                                 |
| O sinal de um som                          | SIS-28 R11 e R12            | MUN-002 R10 e Roadmap                                      |
| Jogar sem áudio                            | SIS-28 R13                  | Roadmap de MUN-002                                         |
| A chuva abafa os sons                      | SIS-28 R14                  | Roadmap de MUN-002                                         |
| Pegadas                                    | SIS-28 R15 a R17, SIS-18 R2 | Roadmap de MUN-002                                         |
| Notar o que está escondido                 | SIS-28 R19 a R22            | Roadmap de MUN-002                                         |
| O perigo de uma região                     | SIS-28 R25 e R27            | Roadmap de MUN-002                                         |
| Seguir com viajantes                       | SIS-28 R29 e R31            | Roadmap de MUN-002                                         |
| Um solo por quadrado                       | SIS-17 R1                   | MUN-003 R1                                                 |
| O que cada solo muda                       | SIS-17 R2                   | ACO-001 R2, Roadmap de MUN-003                             |
| A relva não vira terra                     | SIS-17 R5                   | MUN-003 R2                                                 |
| Estradas e trilhas                         | SIS-17 R6 e R7              | Roadmap de MUN-003                                         |
| O solo molhado, nevado ou queimado         | SIS-17 R8 e R9              | Roadmap de MUN-003                                         |
| Obstáculos                                 | SIS-17 R11 e R13            | MUN-003 R3 e R4                                            |
| Dois obstáculos que se tocam pelo canto    | SIS-17 R12                  | MUN-003 R5                                                 |
| Penhascos e fendas                         | SIS-17 R14 e R15            | Roadmap de MUN-003                                         |
| Montanhas, veios e pontos frágeis          | SIS-17 R16 a R18 e R20      | Roadmap de MUN-003                                         |
| Capim alto e juncal                        | SIS-17 R28, R29 e R44       | Roadmap de MUN-003                                         |
| Gelo                                       | SIS-17 R34                  | Roadmap de MUN-003                                         |
| Neve funda                                 | SIS-17 R39 e R40            | Roadmap de MUN-003                                         |
| Água rasa, média e funda                   | SIS-18 R1                   | MUN-003 R6 e Roadmap                                       |
| O que se faz nadando                       | SIS-18 R3                   | MUN-003 R7, R8 e Roadmap                                   |
| Nadar é mais lento                         | SIS-18 R4                   | ACO-001 R2 e R3                                            |
| A água não muda                            | SIS-18 R6 e R25             | MUN-003 R11                                                |
| Barco                                      | SIS-18 R7 e R8              | Roadmap de MUN-003                                         |
| Rios                                       | SIS-18 R13 e R16            | Roadmap de MUN-003                                         |
| Pontos de pesca                            | SIS-18 R17 e R18            | Roadmap de MUN-003                                         |
| Criaturas da água                          | SIS-18 R23                  | Roadmap de MUN-003                                         |
| Quem não sabe nadar                        | SIS-18 R24                  | MUN-003 R9                                                 |
| O mundo ocupa a janela inteira             | SIS-30 R1 e casos-limite    | TEL-001 R52                                                |
| Cada coisa tem um só lugar                 | SIS-30 R2                   | TEL-001 R53 e Roadmap                                      |
| A cor nunca é o único sinal                | SIS-30 R5                   | TEL-001 R54                                                |
| O mesmo nome em todas as telas             | SIS-30 R6                   | TEL-001 R57                                                |
| Onde as teclas aparecem                    | SIS-30 R15                  | TEL-001 R56                                                |
| O que o dourado mostra                     | SIS-30 R25                  | TEL-001 R55                                                |
| Muitas etiquetas ao mesmo tempo            | SIS-30, casos-limite        | TEL-001 R24                                                |
| Um painel aberto do lado do som            | SIS-30, casos-limite        | MUN-002 R10                                                |
| A ficha do personagem                      | SIS-02 e SIS-04, seção 7    | TEL-001 R58 e Roadmap                                      |
| O peso na mochila                          | SIS-06, seção 7             | TEL-001 R59                                                |
| O que o recurso dá, no aviso               | SIS-07, seção 7             | TEL-001 R18                                                |
| Comparar antes de fabricar                 | SIS-07, seção 7             | TEL-001 R60                                                |
| Cada coisa aparece onde acontece           | SIS-30 R4                   | TEL-001 R26 a R29                                          |
| Explicar cada símbolo                      | SIS-30 R7                   | TEL-001 R15, R58 e Roadmap                                 |
| O que cada lugar da barra mostra           | SIS-30 R8 e R9              | TEL-001 R21                                                |
| Os pontos que faltam distribuir            | SIS-30 R10                  | TEL-001 R20                                                |
| O lugar dos companheiros                   | SIS-30 R11                  | Roadmap de TEL-001                                         |
| Avisos curtos                              | SIS-30 R12                  | TEL-001 R31                                                |
| Nível novo                                 | SIS-30 R13                  | TEL-001 R30 e Roadmap                                      |
| O lado de cada painel                      | SIS-30 R16                  | TEL-001 R36                                                |
| A mesma tecla abre e fecha, e o Esc        | SIS-30 R17                  | TEL-001 R8 a R12 e Roadmap                                 |
| O teclado e o mouse                        | SIS-30 R22                  | TEL-001 R13 a R16                                          |
| O tamanho da interface                     | SIS-30 R23                  | Roadmap de TEL-001                                         |
| A menor janela                             | SIS-30 R24                  | TEL-001, quadro e Roadmap                                  |
| A tecla de agir                            | SIS-30 R29                  | TEL-001 R17 a R19                                          |
| A caixa do ponteiro                        | SIS-30 R30                  | TEL-001 R33                                                |
| As telas que pausam                        | SIS-30 R31                  | ACO-008 R12 e R13, TEL-001 R39                             |
| A tela do posto                            | SIS-30 R32                  | TEL-001 R37                                                |
| Fixar um painel                            | SIS-30 R33                  | TEL-001 R38                                                |
| A fila na tela                             | SIS-30 R34                  | TEL-001 R32                                                |
| O que a fila reservou                      | SIS-30 R35                  | ACO-008 R9                                                 |
| Criar um mundo                             | SIS-10 R1                   | Roadmap de MUN-004, Roadmap de MUN-002                     |
| A mesma seed dá o mesmo mundo              | SIS-10 R2                   | Roadmap de MUN-004                                         |
| Um mundo criado não muda                   | SIS-10 R3                   | MUN-004 R4                                                 |
| Vários personagens no mesmo mundo          | SIS-10 R4 a R6              | MUN-004 R3 e Roadmap                                       |
| O que dura e o que se refaz                | SIS-10 R7                   | MUN-004 R7, R8 e Roadmap                                   |
| O jogo salva sozinho                       | SIS-10 R9                   | MUN-004 R1 e R2                                            |
| O que é salvo na hora                      | SIS-10 R10                  | MUN-004 R16 e Roadmap                                      |
| O que pede confirmação                     | SIS-10 R11                  | PER-001 R13, Roadmap de MUN-004                            |
| O sinal de que o jogo está salvando        | SIS-10 R12                  | Roadmap de MUN-004                                         |
| O que se encontra ao voltar                | SIS-10 R13                  | MUN-004 R5 a R9                                            |
| Lugares avistados e visitados              | SIS-10 R14 a R16            | Roadmap de MUN-004, Roadmap de MUN-002                     |
| O livro de descobertas                     | SIS-10 R17 a R20            | Roadmap de MUN-004                                         |
| A árvore com o nome do personagem          | SIS-10 R21                  | Roadmap de MUN-004                                         |
| Perto e longe                              | SIS-25 R1 e R2              | MUN-004 R10                                                |
| O que acontece longe                       | SIS-25 R3                   | MUN-004 R11, R12 e Roadmap                                 |
| Os prazos são os mesmos, perto ou longe    | SIS-25 R4                   | MUN-004 R12, R17 e Roadmap                                 |
| Nada surge nem desaparece diante de você   | SIS-25 R5                   | MUN-004 R19, R20 e R22                                     |
| Quem perde você de vista volta para casa   | SIS-25 R6                   | MUN-005 R15, CRI-008 R14                                   |
| Plantas e animais voltam                   | SIS-25 R7 e R8              | MUN-004 R17                                                |
| A área que ficou vazia                     | SIS-25 R9, SIS-21 R13       | MUN-004 R18                                                |
| Pedras não voltam                          | SIS-25 R10                  | PLA-005 R5                                                 |
| O que é seu fica como estava               | SIS-25 R11                  | Roadmap de MUN-004                                         |
| Acontecimentos                             | SIS-25 R12 a R17 e R22      | Roadmap de MUN-004                                         |
| Cidades longe de você                      | SIS-25 R18 e R19            | Roadmap de MUN-004                                         |
| Nada muda em pausa nem com o jogo fechado  | SIS-25 R20                  | MUN-001 R4                                                 |
| Dormir conta como estar longe              | SIS-25 R21                  | Roadmap de MUN-004                                         |
| O que você larga fica no chão              | SIS-27 R13                  | MUN-004 R8                                                 |
| Criaturas não têm atributos nem mana       | SIS-02 R25                  | MUN-005 R24                                                |
| Animal e monstro                           | SIS-09 R1                   | MUN-005 R1                                                 |
| O temperamento                             | SIS-09 R3                   | MUN-005 R2 e Roadmap                                       |
| A fome muda o predador                     | SIS-09 R4                   | Roadmap de MUN-005                                         |
| O animal encurralado                       | SIS-09 R5                   | MUN-005 R22 e Roadmap                                      |
| Até onde uma criatura vê                   | SIS-09 R6                   | MUN-005 R5, MUN-001 R7                                     |
| O que uma criatura ouve                    | SIS-09 R7                   | Roadmap de MUN-005, MUN-002 R9 e Roadmap                   |
| O cheiro                                   | SIS-09 R8                   | Roadmap de MUN-005                                         |
| A luz e o fogo                             | SIS-09 R9 e R21             | Roadmap de MUN-005, Roadmap de MUN-002                     |
| A criatura distraída ou dormindo           | SIS-09 R10                  | MUN-005 R6, R7 e Roadmap                                   |
| Perceber não depende de sorte              | SIS-09 R11                  | MUN-005 R9                                                 |
| Os estados de uma criatura                 | SIS-09 R12                  | MUN-005 R10                                                |
| O aviso antes de atacar                    | SIS-09 R13, SIS-03 R33      | MUN-005 R11                                                |
| O preparo do ataque forte                  | SIS-09 R14                  | MUN-005 R12, ACO-004 R8                                    |
| Como as criaturas andam                    | SIS-09 R15 e R18            | MUN-005 R13 e Roadmap, MUN-003 R9                          |
| Quando ela desiste                         | SIS-09 R16, SIS-03 R35      | MUN-005 R14                                                |
| Depois de desistir ou de fugir             | SIS-09 R17                  | MUN-005 R15 a R17                                          |
| Quem não alcança quem a ataca              | SIS-09 R19                  | MUN-005 R23 e Roadmap                                      |
| Quando um animal ferido foge               | SIS-09 R20                  | Roadmap de MUN-005                                         |
| Em bando                                   | SIS-09 R22 a R24            | Roadmap de MUN-005                                         |
| Entre criaturas                            | SIS-09 R25 a R27            | MUN-005 R20 e Roadmap                                      |
| Amansar                                    | SIS-09 R28 a R37            | Roadmap de MUN-005                                         |
| Comportamentos que se repetem              | SIS-09 R39 a R42            | Roadmap de MUN-005                                         |
| O perigo de uma espécie                    | SIS-04 R1, SIS-22 R4        | MUN-005 R3                                                 |
| Território                                 | SIS-22 R5                   | MUN-005 R18                                                |
| Abrigo                                     | SIS-22 R6                   | MUN-005 R19 e Roadmap                                      |
| Onde não há territórios                    | SIS-22 R8                   | Roadmap de MUN-005                                         |
| A rotina de cada uma                       | SIS-22 R9                   | MUN-001 R6 e Roadmap                                       |
| Predadores e presas                        | SIS-22 R11 a R18            | Roadmap de MUN-005                                         |
| A volta das criaturas                      | SIS-22 R20 e R21            | MUN-004 R17 a R20, CRI-001 R13, CRI-008 R18                |
| Sinais de presença                         | SIS-22 R25 a R27            | Roadmap de MUN-005                                         |
| O corpo que fica                           | SIS-22 R28                  | MUN-004 R22, ACO-002 R13, CRI-001 R11, CRI-008 R16         |
| Carniceiros e ossos                        | SIS-22 R29 e R30            | Roadmap de MUN-005                                         |
| As criaturas lutam pelas mesmas regras     | SIS-03 R38                  | MUN-005 R12, ACO-004 R8 a R13                              |
| Os segundos e as horas do mundo            | SIS-01 R1                   | MUN-001, quadro                                            |
| Os solos                                   | SIS-17 R4 e R10             | ACO-001 R2, MUN-003 R1 e Roadmap                           |
| As formas das plantas                      | SIS-21 R1                   | PLA-001 R4, PLA-002 R4, PLA-003 R4                         |
| A árvore de corte                          | SIS-21 R2                   | PLA-001, quadro                                            |
| A pedra não volta                          | SIS-21 R22                  | PLA-005 R5                                                 |
| Uma planta nasce no lugar da outra         | SIS-21 R8, R10 e R11        | MUN-004 R17 e R19, PLA-001 R6 e R7, PLA-003 R5, PLA-004 R5 |
| A planta sem lugar onde nascer             | SIS-21, casos-limite        | MUN-004 R26                                                |
| Os frutos voltam                           | SIS-21 R9                   | PLA-002 R6                                                 |
| As barras ficam à vista                    | SIS-30 R18                  | TEL-001 R20 a R23 e R36                                    |
| Itens de mesmo nome e qualidade são iguais | SIS-06 R23                  | MUN-006 R7                                                 |
| As famílias de material                    | SIS-27 R1                   | MUN-006 R1 e Roadmap                                       |
| A qualidade                                | SIS-27 R2                   | MUN-006 R3, R4 e Roadmap                                   |
| Materiais que contam como um só            | SIS-27 R26 e R28            | Roadmap de MUN-006                                         |
| O que o fogo faz                           | SIS-27 R6, R7, R9 e R11     | Roadmap de MUN-006                                         |
| Molhado                                    | SIS-27 R8                   | Roadmap de MUN-006                                         |
| Materiais e magia                          | SIS-27 R5                   | Roadmap de MUN-006                                         |
| Nada estraga com o tempo                   | SIS-27 R16 e R22            | MUN-006 R5                                                 |
| O desgaste e o conserto                    | SIS-27 R17 a R21 e R24      | MUN-006 R6 e Roadmap                                       |
| A ficha de um item                         | SIS-30 R19                  | TEL-001 R40                                                |
| O lugar de cada coisa, e o que não aparece | SIS-30 R2                   | TEL-001 R53                                                |
| O que fica sempre na tela, e o que não     | SIS-30 R3 e R4              | TEL-001 R70 e R71                                          |
| O sinal de mana                            | SIS-30 R8                   | TEL-001 R21                                                |
| O tamanho dos painéis                      | SIS-30 R16                  | TEL-001 R36                                                |
| O tamanho da interface e a aparência       | SIS-30 R24 a R27            | TEL-001 R63 a R66                                          |
| O botão de fixar                           | SIS-30 R33                  | TEL-001 R38                                                |
| O ícone fala primeiro                      | SIS-30 R36                  | TEL-001 R24 e R72                                          |
| Uma ficha só em cada painel                | SIS-30 R37                  | TEL-001 R73                                                |
| A lista em uma fileira de ícones           | SIS-30 R38                  | TEL-001 R46                                                |
| Os gestos e o uso rápido                   | SIS-30 R39                  | TEL-001 R41 e R67                                          |
| A mochila                                  | SIS-30 R40                  | TEL-001 R40, R68 e Roadmap                                 |
| O posto de trabalho                        | SIS-30 R41                  | TEL-001 R42, R60 e R69                                     |
| A ficha do personagem, sem as barras       | SIS-30 R42                  | TEL-001 R58                                                |

## 4. Roadmap

**[APROVADO]** Cada linha tem um número, começado por M, e um status: `- **M3 · Planejado.** Texto`.

| Status                | O que significa                                           | O código pode seguir?   |
| --------------------- | --------------------------------------------------------- | ----------------------- |
| Em desenvolvimento    | Já está sendo feito                                       | Sim                     |
| Aprovado              | Deve entrar na próxima versão. Hoje, é o que falta do MVP | Sim                     |
| Planejado             | Aprovado no design, ainda sem versão marcada              | Só se o autor antecipar |
| Pendente de aprovação | Ideia escrita, à espera do autor                          | Não                     |
| Em aberto             | Pergunta sem resposta, que termina em interrogação        | Não                     |

- A ordem das linhas é a da tabela.
- Uma mudança já decidida em uma regra fica aqui até o jogo a ter. O texto continua a dizer como o jogo é hoje.
- Uma linha que fica pronta sai daqui e vira uma regra, com o próximo número R livre, ou muda o texto da regra de que ela trata.
- Só o autor muda uma linha para Aprovado ou Planejado.
- O que é recusado sai da página, e a mensagem do commit diz o motivo.
- Um valor que o jogo usa sem o design ter dito fica no texto, porque é verdade, e ganha uma linha Em aberto.

## 5. Receitas e segredos

**[APROVADO]** Ficam escondidos até o leitor clicar. Em Markdown, é um bloco `<details>`, com uma linha vazia depois do `<summary>` e outra antes do fim. O título diz o que há dentro sem o revelar.

É segredo o que o jogador sente prazer em descobrir sozinho: uma receita, um lugar escondido, um comportamento raro. **Não é segredo** o que ele precisa para não ser pego de surpresa pela primeira página, como a vida e os ataques comuns de uma criatura.

## 6. Como escrever

- Fale do mundo, e não do código. Nada de nomes de arquivo, números de decisão, alternativas recusadas ou contas de balanceamento.
- Frases curtas, com os termos do glossário.
- Diga em que tipo de lugar, a que hora e com que sinais se acha algo. Não há coordenadas, porque cada mundo é diferente.
- **[APROVADO]** Velocidade se diz só em pontos, na forma mais curta: `200 ao correr; 150 ao andar`. O que é um ponto e quantos segundos leva cada passo estão em [Andar](acoes/andar.md), e em nenhuma outra página.
- Diga quantidades, e não chances: o corpo de uma criatura dá sempre o mesmo.
- O que os moradores contam fica em **O que se diz**, separado do que é verdade.
- Cada valor mora em uma só página. As outras levam até ela por um link. A lista geral de criaturas e de itens é a exceção, e o site deve montá-la a partir das páginas.

## 7. Desenhos

São as folhas de arte do próprio jogo, da pasta `art/` dele, sem uma cópia aqui: quando o desenho do jogo muda, a página muda junto na publicação seguinte. Para o caminho funcionar, a pasta do wiki fica sempre dentro da do jogo, ao lado de `art/`. Só vai para o site o pedaço que ele mostra, e não o resto da folha.

| O que mostrar      | Como escrever                                                       |
| ------------------ | ------------------------------------------------------------------- |
| A imagem inteira   | `![Texto](../../art/icone-carne.png)`                               |
| Um pedaço da folha | `![Texto](../../art/objeto-toca.png?recorte=8,16,16,16)`            |
| Em outro tamanho   | `![Texto](../../art/objeto-toca.png?tamanho=16&recorte=8,16,16,16)` |

- Os números do recorte são a coluna e a linha em que ele começa, a largura e a altura, em pontos da folha e a partir do canto de cima, à esquerda. Em uma folha com células de 32 por 32, a primeira é `recorte=0,0,32,32`, e a de baixo dela, `recorte=0,32,32,32`.
- O site amplia o desenho sozinho, sem suavizar.
- O `tamanho` diz quantos pontos o maior lado passa a ter, antes de o site o ampliar. Com `tamanho=16`, um carvalho e uma lebre ficam do tamanho de um ícone de item, que já tem 16. Serve para os desenhos de uma lista ficarem iguais. Ele pode vir sozinho ou com o recorte, em qualquer ordem.
- Em `imagens/` fica só o que não é arte do jogo, como o desenho de estudo do bosque.
- No GitHub, as páginas aparecem sem os desenhos, porque a arte está no repositório do jogo, que é privado. No site, eles aparecem.

## 8. Quando o jogo muda

1. O texto muda na mesma entrega, e a linha sai do Roadmap, se havia uma. A seção 5 diz o que fazer com o número.
2. A página é relida ao lado do jogo, e `conferido` recebe a data.
3. As páginas que levam até ela são conferidas.

## 9. O que o site precisa fazer

Requisitos do gerador, que está em [_gerador/](_gerador/README.md):

- Transformar cada arquivo em uma página, menos este guia e o que está em uma pasta que começa com um sublinhado.
- Dar a cada regra um endereço próprio, como `criaturas/carrapicho#r7`, com o número pequeno ao lado do texto. As linhas do Roadmap não precisam de um, porque o número delas muda.
- Transformar em link todo ID citado que já tenha página.
- Mostrar o quadro de dados ao lado do desenho, e o status de cada linha do Roadmap com destaque.
- Ter busca por nome e por ID.
- Avisar quando um link não leva a lugar nenhum ou um número de regra se repete.

O site só é publicado à mão, pelo botão **Run workflow**, na aba Actions, tenha mudado uma página ou só a arte. O que sobe para a `main` espera por ele. Se a página usa uma folha de arte nova, o commit do jogo que a traz sobe antes.
