import { describe, expect, test } from 'bun:test'
import { Library, addressOf, resolvePath, slugOf } from './library'
import { parsePage } from './page'
import { pageSource } from './page.fixture'

describe('endereços', () => {
    test.each([
        ['O que dá', 'o-que-da'],
        ['Ações', 'acoes'],
        ['Plantas e recursos', 'plantas-e-recursos'],
        ['  Ver, ouvir… e o mapa? ', 'ver-ouvir-e-o-mapa'],
        ['', ''],
    ])('o título "%s" vira "%s"', (title, slug) => {
        expect(slugOf(title)).toBe(slug)
    })

    test.each([
        ['criaturas/lebre.md', '../mundo/bosque.md', 'mundo/bosque.md'],
        ['criaturas/lebre.md', 'carrapicho.md', 'criaturas/carrapicho.md'],
        ['index.md', 'mundo/bosque.md', 'mundo/bosque.md'],
        ['criaturas/lebre.md', '../../fora.md', '../fora.md'],
    ])('de %s, o link %s leva a %s', (from, link, path) => {
        expect(resolvePath(from, link)).toBe(path)
    })

    test.each([
        ['criaturas/lebre.md', 'mundo/bosque.md', '../mundo/bosque.html'],
        ['criaturas/lebre.md', 'criaturas/carrapicho.md', 'carrapicho.html'],
        ['criaturas/lebre.md', 'criaturas/lebre.md', 'lebre.html'],
        ['criaturas/lebre.md', 'index.md', '../index.html'],
        ['index.md', 'imagens/lebre.png', 'imagens/lebre.png'],
        ['a/b/c.md', 'style.css', '../../style.css'],
    ])('de %s, o endereço de %s é %s', (from, to, address) => {
        expect(addressOf(from, to)).toBe(address)
    })
})

describe('seções do site', () => {
    // Um wiki só com o início, que é de onde as seções saem.
    const library = new Library(
        [
            parsePage(
                'index.md',
                pageSource(
                    '# W\n\nComo é. [Solta](solta.md)\n\n## Mundo\n\n- [Bosque](mundo/bosque.md) e [de novo](mundo/bosque.md#r1)\n\n' +
                        '## Personagem\n\n- [Guerreiro](classes/guerreiro.md)\n- [Bosque](mundo/bosque.md)\n\n## Como ler\n\nVeja o [Bosque](mundo/bosque.md).',
                    { id: undefined },
                ),
            ),
        ],
        new Map(),
    )

    test('são os títulos do início que levam a alguma página pela primeira vez, na ordem', () => {
        expect(library.sections.map(({ title }) => title)).toEqual(['Mundo', 'Personagem'])
    })

    test('uma página fica na primeira seção que leva a ela, e não na pasta em que está', () => {
        expect(library.sectionOf('mundo/bosque.md')?.title).toBe('Mundo')
        expect(library.sectionOf('classes/guerreiro.md')?.title).toBe('Personagem')
        expect(library.sectionOf('solta.md')).toBeUndefined()
    })

    test('sem o início, não há seções', () => {
        expect(new Library([], new Map()).sections).toEqual([])
    })
})
