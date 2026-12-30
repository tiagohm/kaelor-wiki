import { CREATURE, EDGES, GRASS, SCENES, type Cell } from './browser'
import type { Piece } from './png.crop'

// Uma célula que uma cena mostra, com a linha dela na folha.
export interface ShownCell extends Cell {
    // Linha dela na folha.
    readonly row: number
}

// O pedaço de cada folha que tem as células mostradas, pelo endereço da folha: a linha delas, da primeira coluna até a última usada.
// Começa sempre na primeira coluna, e por isso as cenas acham cada coluna no mesmo lugar em que ela está na folha inteira.
export function piecesOf(cells: readonly ShownCell[]): ReadonlyMap<string, Piece> {
    // Os pedaços já vistos.
    const pieces = new Map<string, Piece>()
    // Uma célula por vez.
    for (const { image, size, row, column } of cells) {
        // O que já se sabia da folha.
        const known = pieces.get(image)
        if (known && (known.height !== size || known.top !== row * size)) {
            throw new Error(`As cenas usam duas linhas ou dois tamanhos de célula de ${image}, e o pedaço de uma folha é uma linha só.`)
        }
        pieces.set(image, { left: 0, top: row * size, width: Math.max(known?.width ?? 0, (column + 1) * size), height: size })
    }
    return pieces
}

// O pedaço de cada folha que as cenas do site usam. O resto delas não vai para o site.
export const SCENE_PIECES = piecesOf([
    { ...GRASS, row: 0 },
    // As coisas paradas ficam em folhas de uma linha só.
    ...[...EDGES, ...Object.values(SCENES).flatMap(({ props }) => props)].map(({ image, size, column }) => ({ image, size, column, row: 0 })),
    // Os quadros da animação de uma criatura ocupam as primeiras colunas da linha dela.
    ...Object.values(SCENES).flatMap(({ steps }) =>
        steps.flatMap(({ image, frames }) => (image === undefined ? [] : [{ image, ...CREATURE, column: frames - 1 }])),
    ),
])
