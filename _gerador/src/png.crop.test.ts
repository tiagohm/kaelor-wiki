import { describe, expect, test } from 'bun:test'
import { cropPng, type Piece } from './png.crop'
import { chunksOf, decoded, encoded, headerOf, packed, pngOf, type Pixels } from './png.fixture'

// Um sorteio que se repete igual: dá um inteiro de zero até antes do limite.
function drawer(seed: number): (limit: number) => number {
    // O estado do sorteio.
    let state = seed
    return (limit) => {
        state = (Math.imul(state, 1_103_515_245) + 12_345) >>> 0
        return (state >>> 8) % limit
    }
}

// Quantos bytes tem um ponto de cada tipo de cor.
const POINTS = [
    [0, 1],
    [2, 3],
    [3, 1],
    [4, 2],
    [6, 4],
] as const

// O pedaço de uma imagem, copiado ponto a ponto.
function slowCrop({ width: whole, point, bytes }: Pixels, { left, top, width, height }: Piece): ReturnType<typeof decoded> {
    // Os bytes copiados.
    const copied: number[] = []
    for (let y = top; y < top + height; y++)
        for (let x = left; x < left + width; x++) for (let i = 0; i < point; i++) copied.push(bytes[(y * whole + x) * point + i])
    return { width, height, bytes: Uint8Array.from(copied) }
}

// Uma imagem de 4 por 3, com um valor diferente em cada byte.
const SMALL: Pixels = { width: 4, height: 3, color: 6, point: 4, bytes: Uint8Array.from({ length: 48 }, (_, index) => index * 5) }

// O começo e o fim comuns de um arquivo com os pontos dela.
const HEADER = ['IHDR', headerOf(4, 3, 6)] as const
const END = ['IEND', new Uint8Array()] as const

describe('recorte de um PNG', () => {
    test.each(POINTS)('no tipo de cor %i, é igual ao pedaço copiado ponto a ponto, com qualquer filtro nas linhas', (color, point) => {
        // O sorteio deste tipo.
        const draw = drawer(color + 1)
        for (let round = 0; round < 600; round++) {
            // O tamanho da imagem.
            const [width, height] = [1 + draw(12), 1 + draw(12)]
            // Poucos valores fazem os vizinhos empatarem, e muitos fazem a soma passar de 255.
            const values = draw(2) === 0 ? 3 : 256
            const pixels: Pixels = { width, height, color, point, bytes: Uint8Array.from({ length: width * height * point }, () => draw(values)) }
            // Um pedaço qualquer dela.
            const [left, top] = [draw(width), draw(height)]
            const piece = { left, top, width: 1 + draw(width - left), height: 1 + draw(height - top) }
            // O arquivo, com os pontos divididos em dois blocos.
            const body = packed(pixels, () => draw(5))
            const half = draw(body.length)
            const file = pngOf([['IHDR', headerOf(width, height, color)], ['IDAT', body.subarray(0, half)], ['IDAT', body.subarray(half)], END])

            expect(decoded(cropPng(file, piece))).toEqual(slowCrop(pixels, piece))
        }
    })

    test('leva só o que muda as cores, e não o que fala do arquivo inteiro', () => {
        // Uma imagem de paleta, com um texto, a origem e a transparência.
        const pixels: Pixels = { width: 2, height: 1, color: 3, point: 1, bytes: Uint8Array.of(0, 1) }
        const [palette, clear] = [Uint8Array.of(9, 8, 7, 6, 5, 4), Uint8Array.of(255, 0)]
        const file = pngOf([
            ['IHDR', headerOf(2, 1, 3)],
            ['caBX', new Uint8Array(500)],
            ['PLTE', palette],
            ['tRNS', clear],
            ['tEXt', new Uint8Array(20)],
            ['IDAT', packed(pixels, () => 0)],
            END,
        ])
        // Os blocos do pedaço.
        const chunks = chunksOf(cropPng(file, { left: 1, top: 0, width: 1, height: 1 }))
        expect(chunks.map(([name]) => name)).toEqual(['IHDR', 'PLTE', 'tRNS', 'IDAT', 'IEND'])
        expect(chunks.slice(1, 3).map(([, body]) => Uint8Array.from(body))).toEqual([palette, clear])
    })

    test('não muda o arquivo de que o pedaço saiu, e lê um que está no meio de uma memória maior', () => {
        // O arquivo depois de sete bytes de outra coisa.
        const memory = new Uint8Array([1, 2, 3, 4, 5, 6, 7, ...encoded(SMALL)])
        const before = memory.slice()
        // O canto de baixo, à direita.
        const piece = { left: 3, top: 2, width: 1, height: 1 }
        expect(decoded(cropPng(memory.subarray(7), piece))).toEqual(slowCrop(SMALL, piece))
        expect(memory).toEqual(before)
    })

    test('o Bun abre o pedaço, que é um PNG comum', async () => {
        expect(await new Bun.Image(cropPng(encoded(SMALL), { left: 1, top: 0, width: 3, height: 2 })).metadata()).toEqual({
            width: 3,
            height: 2,
            format: 'png',
        })
    })

    test.each([
        { left: 0, top: 0, width: 5, height: 3 },
        { left: 0, top: 0, width: 4, height: 4 },
        { left: 1, top: 0, width: 4, height: 1 },
        { left: 0, top: 1, width: 1, height: 3 },
        { left: -1, top: 0, width: 1, height: 1 },
        { left: 0, top: -1, width: 1, height: 1 },
        { left: 0, top: 0, width: 0, height: 1 },
        { left: 0, top: 0, width: 1, height: 0 },
    ])('recusa um pedaço vazio ou que sai da imagem: %o', (piece) => {
        expect(() => cropPng(encoded(SMALL), piece)).toThrow('que tem 4 por 3')
    })

    test('aceita a imagem inteira', () => {
        // O pedaço que é a imagem toda.
        const piece = { left: 0, top: 0, width: 4, height: 3 }
        expect(decoded(cropPng(encoded(SMALL), piece))).toEqual(slowCrop(SMALL, piece))
    })

    test('recusa o que não sabe ler, em vez de publicar outra coisa', () => {
        // Recorta o primeiro ponto de um arquivo.
        const crop = (file: Uint8Array) => (): Uint8Array => cropPng(file, { left: 0, top: 0, width: 1, height: 1 })
        // Os pontos da imagem pequena.
        const body = packed(SMALL, () => 0)
        expect(crop(new Uint8Array(100))).toThrow('não é um PNG')
        for (const header of [headerOf(4, 3, 6, 16), headerOf(4, 3, 3, 4), headerOf(4, 3, 6, 8, 1), headerOf(4, 3, 5)]) {
            expect(crop(pngOf([['IHDR', header], ['IDAT', body], END]))).toThrow('8 bits por cor e sem entrelaçamento')
        }
        expect(crop(pngOf([HEADER, ['IDAT', packed({ ...SMALL, height: 2 }, () => 0)], END]))).toThrow('não tem todos os pontos')
        expect(crop(pngOf([HEADER, ['IDAT', packed(SMALL, () => 5)], END]))).toThrow('filtro 5')
        expect(crop(encoded(SMALL).subarray(0, 60))).toThrow()
    })
})
