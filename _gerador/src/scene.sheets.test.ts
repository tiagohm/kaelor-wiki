import { describe, expect, test } from 'bun:test'
import { pngSize } from './png.size'
import { SCENE_PIECES, piecesOf, type ShownCell } from './scene.sheets'

// Uma célula da folha "a", com o que o teste mudar.
const cell = (changes: Partial<ShownCell>): ShownCell => ({ image: 'a', size: 16, row: 0, column: 0, ...changes })

describe('pedaço de cada folha que as cenas usam', () => {
    test('vai da primeira coluna até a última usada, na linha das células, em qualquer ordem', () => {
        // As células de duas folhas.
        const cells = [cell({ column: 1 }), cell({ column: 3 }), cell({ column: 0 }), cell({ image: 'b', size: 32, row: 2, column: 1 })]
        // Os pedaços delas.
        const pieces = new Map([
            ['a', { left: 0, top: 0, width: 64, height: 16 }],
            ['b', { left: 0, top: 64, width: 64, height: 32 }],
        ])
        expect(piecesOf(cells)).toEqual(pieces)
        expect(piecesOf(cells.toReversed())).toEqual(pieces)
        expect(piecesOf([])).toEqual(new Map())
    })

    test('recusa duas linhas ou dois tamanhos de célula na mesma folha', () => {
        expect(() => piecesOf([cell({}), cell({ row: 1 })])).toThrow('duas linhas ou dois tamanhos')
        expect(() => piecesOf([cell({}), cell({ size: 32 })])).toThrow('duas linhas ou dois tamanhos')
    })

    test.each([...SCENE_PIECES])('o de %s existe na folha', async (path, { left, top, width, height }) => {
        // O tamanho da folha.
        const sheet = pngSize(await Bun.file(path).bytes())
        expect(left + width).toBeLessThanOrEqual(sheet?.width ?? 0)
        expect(top + height).toBeLessThanOrEqual(sheet?.height ?? 0)
    })
})
