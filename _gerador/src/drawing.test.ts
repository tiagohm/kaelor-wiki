import { describe, expect, test } from 'bun:test'
import { ART, iconScale, portraitScale, publishedPath, readDrawing, textScale, type Drawing } from './drawing'

// As imagens dos testes: uma do wiki e uma folha do jogo.
const SIZES = new Map([
    ['imagens/bosque.png', { width: 1280, height: 720 }],
    [`${ART}carvalho.png`, { width: 96, height: 64 }],
])

// Lê um desenho escrito em uma página de uma pasta do wiki.
const read = (source: string): ReturnType<typeof readDrawing> => readDrawing('plantas/carvalho.md', source, SIZES)

// Um desenho de certo tamanho, inteiro.
const sized = (width: number, height: number, path = 'a.png'): Drawing => ({ path, sheet: { width, height }, left: 0, top: 0, width, height })

describe('endereço de um desenho (GUIA.md, seção 7)', () => {
    test('sem recorte, a imagem aparece inteira', () => {
        expect(read('../imagens/bosque.png')).toEqual(sized(1280, 720, 'imagens/bosque.png'))
        expect(read('../../art/carvalho.png')).toEqual(sized(96, 64, `${ART}carvalho.png`))
    })

    test('o início, que fica na raiz do wiki, chega às mesmas imagens', () => {
        expect(readDrawing('index.md', '../art/carvalho.png', SIZES)).toEqual(sized(96, 64, `${ART}carvalho.png`))
    })

    test('com um recorte, só o pedaço dele aparece', () => {
        expect(read('../../art/carvalho.png?recorte=7,13,35,30')).toEqual({
            path: `${ART}carvalho.png`,
            sheet: { width: 96, height: 64 },
            left: 7,
            top: 13,
            width: 35,
            height: 30,
        })
    })

    test('um recorte pode ir até a última beira, e nem um ponto além', () => {
        // O endereço da folha, com um recorte.
        const crop = (numbers: string): ReturnType<typeof readDrawing> => read(`../../art/carvalho.png?recorte=${numbers}`)
        expect(crop('0,0,96,64')).toMatchObject({ width: 96, height: 64 })
        expect(crop('95,63,1,1')).toMatchObject({ left: 95, top: 63 })
        for (const numbers of ['0,0,97,64', '0,0,96,65', '95,0,2,1', '0,63,1,2', '96,0,1,1', '0,0,0,1', '0,0,1,0']) {
            expect(crop(numbers)).toEqual({
                problem: `o recorte de "../../art/carvalho.png?recorte=${numbers}" é vazio ou sai da imagem, que tem 96 por 64.`,
            })
        }
    })

    test('com um tamanho, o desenho leva quantos pontos o maior lado passa a ter, com ou sem um recorte, em qualquer ordem', () => {
        expect(read('../../art/carvalho.png?tamanho=16')).toEqual({ ...sized(96, 64, `${ART}carvalho.png`), size: 16 })
        // O pedaço, com o tamanho.
        const expected = { path: `${ART}carvalho.png`, sheet: { width: 96, height: 64 }, left: 7, top: 13, width: 35, height: 30, size: 16 }
        expect(read('../../art/carvalho.png?recorte=7,13,35,30&tamanho=16')).toEqual(expected)
        expect(read('../../art/carvalho.png?tamanho=16&recorte=7,13,35,30')).toEqual(expected)
    })

    test('o recorte continua conferido quando há um tamanho', () => {
        expect(read('../../art/carvalho.png?tamanho=16&recorte=0,0,97,64')).toMatchObject({ problem: expect.stringContaining('sai da imagem') })
    })

    test.each([
        '?tamanho',
        '?tamanho=',
        '?tamanho=0',
        '?tamanho=016',
        '?tamanho=-4',
        '?tamanho=1.5',
        '?tamanho=16px',
        '?Tamanho=16',
        '?tamanho=16&tamanho=16',
        '?tamanho=16&',
        '?tamanho=16&recorte',
        '?recorte=0,0,4,4,tamanho=16',
        '?recorte=0,0,4,4&recorte=0,0,4,4',
    ])('recusa "%s", em que o tamanho ou o que vem com ele não serve', (query) => {
        expect(read(`../imagens/bosque.png${query}`)).toMatchObject({ problem: expect.stringContaining('tamanho=pontos') })
    })

    test.each([
        '?',
        '?recorte',
        '?recorte=',
        '?recorte=1,2,3',
        '?recorte=1,2,3,4,5',
        '?recorte=-1,0,4,4',
        '?recorte=1.5,0,4,4',
        '?corte=0,0,4,4',
        '?recorte=0,0,4,4&x=1',
    ])('recusa "%s", que não é um recorte', (query) => {
        expect(read(`../imagens/bosque.png${query}`)).toMatchObject({ problem: expect.stringContaining('recorte=coluna,linha,largura,altura') })
    })

    test('recusa uma imagem que não existe, com ou sem recorte', () => {
        for (const source of ['../imagens/nada.png', '../imagens/nada.png?recorte=0,0,1,1', 'bosque.png', '']) {
            expect(read(source)).toEqual({ problem: `o desenho "${source}" não existe ou não é um PNG.` })
        }
    })
})

describe('lugar de um desenho no site', () => {
    // O caminho no site de um desenho escrito em uma página.
    const placed = (source: string): string => {
        // O desenho lido.
        const drawing = read(source)
        if ('problem' in drawing) throw new Error(drawing.problem)
        return publishedPath(drawing)
    }

    test('os da arte do jogo vão para uma pasta deles, e as imagens do wiki ficam onde estão', () => {
        expect(placed('../../art/carvalho.png')).toBe('arte/carvalho.png')
        expect(placed('../imagens/bosque.png')).toBe('imagens/bosque.png')
    })

    test('cada pedaço tem o próprio arquivo, e o tamanho em que ele aparece não faz outro', () => {
        expect(placed('../../art/carvalho.png?recorte=7,13,35,30')).toBe('arte/carvalho.7-13-35-30.png')
        expect(placed('../../art/carvalho.png?recorte=7,13,35,30&tamanho=16')).toBe('arte/carvalho.7-13-35-30.png')
        expect(placed('../../art/carvalho.png?recorte=0,0,96,63')).toBe('arte/carvalho.0-0-96-63.png')
        expect(placed('../../art/carvalho.png?recorte=0,0,95,64')).toBe('arte/carvalho.0-0-95-64.png')
        expect(placed('../imagens/bosque.png?recorte=0,0,8,8')).toBe('imagens/bosque.0-0-8-8.png')
    })

    test('um recorte do tamanho da imagem é a imagem inteira', () => {
        expect(placed('../../art/carvalho.png?recorte=0,0,96,64')).toBe('arte/carvalho.png')
    })
})

describe('tamanho de um desenho', () => {
    test.each([
        [16, 16, 9],
        [18, 18, 8],
        [32, 32, 4],
        [35, 35, 4],
        [32, 48, 3],
        [144, 10, 1],
        [1280, 720, 1],
    ])('no quadro de dados, o de %i por %i é ampliado %i vezes', (width, height, scale) => {
        expect(portraitScale(sized(width, height))).toBe(scale)
    })

    test('no meio do texto, só a arte do jogo é ampliada', () => {
        expect(textScale(sized(16, 16, `${ART}toco.png`))).toBe(4)
        expect(textScale(sized(320, 180, 'imagens/bosque.png'))).toBe(1)
    })

    test('com um tamanho, desenhos diferentes da arte do jogo ficam com o mesmo lado, e o mesmo de um que já tivesse esses pontos', () => {
        // Um lado de cada: a toca, uma planta, uma criatura, um carvalho, e um que é mais alto que largo.
        for (const [width, height] of [
            [16, 16],
            [18, 18],
            [32, 32],
            [35, 35],
            [20, 40],
        ] as const) {
            // O desenho, com o tamanho pedido.
            const drawing = { ...sized(width, height, `${ART}toco.png`), size: 16 }
            expect(Math.max(width, height) * textScale(drawing)).toBeCloseTo(64, 9)
            expect(portraitScale(drawing)).toBe(textScale(drawing))
        }

        // Uma imagem do wiki não é ampliada: o tamanho são os pixels dela.
        expect(1280 * textScale({ ...sized(1280, 720, 'imagens/bosque.png'), size: 320 })).toBe(320)
    })

    test('o tamanho escrito na página de um desenho não muda o ícone dele nas outras', () => {
        expect(iconScale({ ...sized(32, 32), size: 8 })).toBe(2)
        expect(iconScale({ ...sized(1280, 720), size: 16 })).toBeUndefined()
    })

    test('em uma lista, os pequenos dobram de tamanho, e um largo não vira ícone', () => {
        expect(iconScale(sized(16, 16))).toBe(2)
        expect(iconScale(sized(32, 32))).toBe(2)
        expect(iconScale(sized(35, 35))).toBe(1)
        expect(iconScale(sized(48, 20))).toBe(1)
        expect(iconScale(sized(20, 49))).toBeUndefined()
        expect(iconScale(sized(1280, 720))).toBeUndefined()
    })
})
