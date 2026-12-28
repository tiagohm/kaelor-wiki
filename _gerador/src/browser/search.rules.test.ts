import { describe, expect, test } from 'bun:test'
import { search, type SearchEntry } from './search.rules'

// Uma página do wiki dos testes.
const entry = (id: string, name: string, rules: readonly string[] = []): SearchEntry => ({ id, name, kind: 'Item', address: `${id}.html`, rules })

// As páginas em que os testes procuram.
const ENTRIES = [
    entry('CRI-008', 'Carrapicho', ['R1', 'R7', 'R12']),
    entry('ITE-012', 'Carne', ['R1']),
    entry('ITE-026', 'Carne com frutas'),
    entry('ACO-006', 'Carregar e vestir'),
    entry('HAB-008', 'Lâmina quente'),
    entry('REG-01', 'Bosque', ['R7']),
    entry('PLA-004', 'Sálvia'),
]

// Os endereços do que se acha, na ordem.
const found = (text: string): readonly string[] => search(ENTRIES, text).map(({ address }) => address)

describe('busca por nome e por identificador (GUIA.md, seção 9)', () => {
    test('sem nada digitado, não mostra nada', () => {
        expect(found('')).toEqual([])
        expect(found(' - ')).toEqual([])
    })

    test('acha pelo nome, sem ligar para acentos e maiúsculas', () => {
        expect(found('lamina')).toEqual(['HAB-008.html'])
        expect(found('SÁLVIA')).toEqual(['PLA-004.html'])
    })

    test('o nome exato vem primeiro, e depois o que começa igual, em ordem alfabética', () => {
        expect(found('carne')).toEqual(['ITE-012.html', 'ITE-026.html'])
        expect(found('car')).toEqual(['ITE-012.html', 'ITE-026.html', 'CRI-008.html', 'ACO-006.html'])
    })

    test('acha pelo começo de uma palavra do meio e por um pedaço do nome', () => {
        expect(found('frutas')).toEqual(['ITE-026.html'])
        expect(found('picho')).toEqual(['CRI-008.html'])
    })

    test.each(['CRI-008', 'cri-008', 'cri 008', 'cri-8', 'cri 8'])('acha pelo identificador escrito como "%s"', (text) => {
        expect(found(text)[0]).toBe('CRI-008.html')
    })

    test('o começo de um identificador traz todos os que começam assim', () => {
        expect(found('ite')).toEqual(['ITE-012.html', 'ITE-026.html'])
    })

    test.each(['CRI-008 R7', 'cri 8 r7', 'carrapicho r7'])('"%s" leva direto à regra', (text) => {
        expect(search(ENTRIES, text)).toEqual([{ title: 'Carrapicho, R7', note: 'CRI-008 · Item', address: 'CRI-008.html#r7' }])
    })

    test('uma regra que a página não tem não aparece', () => {
        expect(found('CRI-008 R8')).toEqual([])
        expect(found('CRI-008 R1')).toEqual(['CRI-008.html#r1'])
    })

    test('só o número de uma regra não é uma busca: quase toda página teria uma', () => {
        expect(found('r7')).toEqual([])
    })

    test('o que não existe não traz nada, nem com sinais de expressão regular', () => {
        expect(found('dragão')).toEqual([])
        expect(found('.*')).toEqual([])
        expect(found('(')).toEqual([])
    })

    test('mostra no máximo oito', () => {
        // Vinte páginas com nomes parecidos.
        const many = Array.from({ length: 20 }, (_, index) => entry(`ITE-1${index}`, `Pedra ${index}`))
        expect(search(many, 'pedra')).toHaveLength(8)
    })
})
