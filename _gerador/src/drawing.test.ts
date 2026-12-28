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
    test('as folhas do jogo vão para uma pasta delas, e as imagens do wiki ficam onde estão', () => {
        expect(publishedPath(`${ART}carvalho.png`)).toBe('arte/carvalho.png')
        expect(publishedPath('imagens/bosque.png')).toBe('imagens/bosque.png')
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

    test('em uma lista, os pequenos dobram de tamanho, e um largo não vira ícone', () => {
        expect(iconScale(sized(16, 16))).toBe(2)
        expect(iconScale(sized(32, 32))).toBe(2)
        expect(iconScale(sized(35, 35))).toBe(1)
        expect(iconScale(sized(48, 20))).toBe(1)
        expect(iconScale(sized(20, 49))).toBeUndefined()
        expect(iconScale(sized(1280, 720))).toBeUndefined()
    })
})
