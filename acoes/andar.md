---
id: ACO-001
nome: Andar
tipo: Ação
texto: em vigor
conferido: 2026-12-31
---

# Andar

Todos andam de quadrado em quadrado, em quatro direções, e a velocidade se mede em pontos. Correr é mais rápido e dá mais fome. Ir em silêncio é lento, e deixa chegar perto de um animal arisco.

| Dado           | Valor                                           |
| -------------- | ----------------------------------------------- |
| Andar          | W, A, S e D, as setas, ou um clique no quadrado |
| Correr         | Segurar Shift                                   |
| Ir em silêncio | Segurar a barra de espaço                       |

## Velocidade

- **R1.** Um ponto de velocidade é **um quadrado por minuto**, na terra. O dobro de pontos é o dobro da velocidade. Há três ritmos, e mudar de um para outro é imediato:

| Ritmo       | Velocidade | Tempo por quadrado | Fome    |
| ----------- | ---------- | ------------------ | ------- |
| Em silêncio | 100        | 0,6 segundo        | Normal  |
| Andando     | 150        | 0,4 segundo        | Normal  |
| Correndo    | 200        | 0,3 segundo        | O dobro |

Para passar de um número ao outro, divida 60 pelos pontos, ou pelos segundos.

As criaturas usam as mesmas velocidades. Quem anda a 150 acompanha uma pessoa que anda, e fica para trás de uma que corre.

## O que muda a velocidade

- **R2.** O solo muda o tempo de cada passo. Terra, relva e rocha não atrasam ninguém. Na água rasa, o passo leva uma vez e meia o tempo: quem anda vai a 100.
- **R3.** Na água média, só se nada, e os ritmos não valem: todos vão a 60.
- **R4.** Cada ponto de Destreza acima de 5 deixa a pessoa 0,5% mais rápida, em todos os ritmos e a nado. Com 15 de Destreza, quem anda vai a 157.

## Como se anda

- **R14.** Anda-se em quatro direções: para cima, para baixo, para a esquerda e para a direita. Não há passo na diagonal: o quadrado que toca o seu só pelo canto fica a dois passos.
- **R5.** Dois seres não ocupam o mesmo quadrado, nem trocam de lugar.
- **R13.** Se dois querem o mesmo quadrado, entra quem começou o passo antes. No empate, você.
- **R6.** Um passo iniciado vai até o fim, e o quadrado de destino já é de quem o começou.
- **R7.** Com o personagem parado, um toque em outra direção só o vira. Segurar a tecla por 0,12 segundo o faz andar. A roda do mouse também o vira, e nunca o faz andar ([Teclas e tela](../tela/teclas-e-tela.md)).
- **R8.** Segurar a direção faz andar sem parar. Uma nova direção vale a partir do próximo quadrado.
- **R9.** Dá para comer, beber e trocar de arma andando, mas não correndo. Quem corre passa a andar até terminar.
- **R10.** Um clique com o botão esquerdo leva o personagem até o quadrado, pelo caminho mais rápido. Se há um obstáculo ou alguém nele, o personagem para ao lado. Ele só nada se o clique é na água média, ou se já está nela.
- **R11.** O caminho do clique desvia dos obstáculos e de quem aparece no meio, e prefere o terreno que você já viu. Sem passagem, o personagem vai até onde der. Ele também para se só vai e volta, como diante de uma criatura que se mexe com ele e fecha sempre a frente. As teclas de correr e de ir em silêncio também valem nele.
- **R12.** Uma tecla de direção, a roda do mouse, a tecla E, um golpe, um bloqueio, a [Investida](../habilidades/investida.md) ou a pausa encerram o caminho do clique, e outro clique troca o destino. Sofrer dano ou abrir a mochila não o encerra.

## Roadmap

- **M1 · Planejado.** O personagem troca de lugar com moradores e aliados que estejam no caminho.
- **M2 · Planejado.** Criaturas muito grandes ocupam dois por dois quadrados, e só passam por onde cabem.
