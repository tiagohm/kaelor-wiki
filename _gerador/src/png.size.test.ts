import { describe, expect, test } from 'bun:test'
import { PNG_HEADER, pngSize } from './png.size'

// O começo de um PNG de certo tamanho.
function header(width: number, height: number): Uint8Array {
    // A assinatura, o tamanho e o nome do primeiro bloco, e o lugar da largura e da altura.
    const bytes = new Uint8Array([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a, 0, 0, 0, 13, 0x49, 0x48, 0x44, 0x52, 0, 0, 0, 0, 0, 0, 0, 0])
    // Quem escreve os números, com o byte maior primeiro.
    const view = new DataView(bytes.buffer)
    view.setUint32(16, width)
    view.setUint32(20, height)
    return bytes
}

describe('tamanho de um PNG', () => {
    test.each([
        [1, 1],
        [128, 64],
        [70_000, 300],
    ])('lê %i por %i', (width, height) => {
        expect(header(width, height)).toHaveLength(PNG_HEADER)
        expect(pngSize(header(width, height))).toEqual({ width, height })
    })

    test('lê certo uma parte do meio de uma memória maior', () => {
        // O arquivo depois de sete bytes de outra coisa.
        const memory = new Uint8Array([1, 2, 3, 4, 5, 6, 7, ...header(32, 48)])
        expect(pngSize(memory.subarray(7))).toEqual({ width: 32, height: 48 })
    })

    test('recusa um arquivo vazio, cortado ou de outro tipo', () => {
        expect(pngSize(new Uint8Array())).toBeUndefined()
        expect(pngSize(header(1, 1).subarray(0, PNG_HEADER - 1))).toBeUndefined()
        expect(pngSize(new Uint8Array(PNG_HEADER))).toBeUndefined()
    })
})
