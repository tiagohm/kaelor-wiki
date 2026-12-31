// Uma célula de uma folha de arte do jogo.
export interface Cell {
    // Endereço da folha.
    readonly image: string
    // Lado da célula, em pixels da arte.
    readonly size: number
    // Coluna dela na folha.
    readonly column: number
}

// Lado da célula de uma criatura e a linha da folha em que ela olha para a direita (seção 6 de docs/DESIGN.md, no repositório do jogo).
export const CREATURE = { size: 32, row: 2 } as const

// Quantas variações a relva tem.
export const GRASS_KINDS = 6

// Uma coisa parada na cena.
export interface Prop extends Cell {
    // Coluna do quadrado, contada do centro da cena.
    readonly x: number
    // Linha do quadrado, contada do alto.
    readonly y: number
}

// Um momento da cena.
export interface Step {
    // Quanto dura, em milissegundos.
    readonly lasts: number
    // A folha da criatura neste momento. Sem ela, a criatura não aparece.
    readonly image?: string
    // Quantos quadros a animação tem.
    readonly frames: number
    // Quanto dura cada quadro, em milissegundos.
    readonly each: number
    // A coluna em que a criatura começa, contada do centro da cena.
    readonly from: number
    // A coluna em que ela termina.
    readonly to: number
    // O que a legenda diz.
    readonly caption: string
}

// Uma cena que se repete, com uma criatura que anda em uma linha.
export interface Scene {
    // As coisas paradas.
    readonly props: readonly Prop[]
    // A linha de quadrados em que a criatura anda.
    readonly lane: number
    // Os momentos, na ordem.
    readonly steps: readonly Step[]
    // O momento mostrado a quem pediu menos movimento ao sistema.
    readonly still: number
}

// O que a cena mostra em um instante.
export interface Pose {
    // O momento em andamento.
    readonly step: Step
    // A coluna em que a criatura está, contada do centro. Entre dois quadrados, é um número quebrado.
    readonly x: number
    // O quadro da animação.
    readonly frame: number
}

// O que a cena mostra depois de tanto tempo, em milissegundos. Depois do último momento, ela recomeça.
export function poseAt({ steps }: Scene, elapsed: number): Pose {
    // Quanto a cena toda dura.
    let whole = 0
    for (const { lasts } of steps) whole += lasts
    // Quanto já passou desde o começo do momento em andamento.
    let since = Math.max(0, elapsed) % whole
    // O número do momento.
    let index = 0

    // Pula os momentos que já acabaram.
    while (since >= steps[index].lasts) since -= steps[index++].lasts

    // O momento em andamento.
    const step = steps[index]
    return { step, x: step.from + ((step.to - step.from) * since) / step.lasts, frame: Math.floor(since / step.each) % step.frames }
}

// O que mostrar a quem pediu menos movimento: o começo do momento escolhido pela cena.
export function stillPose({ steps, still }: Scene): Pose {
    return { step: steps[still], x: steps[still].from, frame: 0 }
}

// A variação da relva de um quadrado, a partir de zero. As que têm flores e pedras são mais raras que as lisas.
export function grassAt(x: number, y: number): number {
    // Um número que parece solto, mas é sempre o mesmo para o quadrado.
    const mixed = (x * 37 + y * 91 + x * y * 13) % 23
    return mixed < GRASS_KINDS ? mixed : mixed % 2
}
