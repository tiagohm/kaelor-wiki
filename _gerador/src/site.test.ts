import { describe, expect, test } from 'bun:test'
import { ART } from './drawing'
import { pageSource } from './page.fixture'
import { buildSite, isPage } from './site'

// O início do wiki dos testes, que leva à lebre.
const HOME = pageSource('# W\n\nComo é.\n\n## Criaturas\n\n- [Lebre](criaturas/lebre.md)', { id: undefined, nome: 'W' })

// A página da lebre.
const HARE = pageSource('# Lebre\n\n![L](../../art/lebre.png?recorte=0,0,32,32)\n\nFoge.\n\n## A\n\n- **R1.** Um.')

// O tamanho do desenho dela, e o de um que ninguém usa.
const SIZES = new Map([
    [`${ART}lebre.png`, { width: 32, height: 128 }],
    ['imagens/sobra.png', { width: 16, height: 16 }],
])

describe('site do wiki (GUIA.md, seção 9)', () => {
    test('cada arquivo vira uma página no mesmo lugar, com os desenhos que ela usa', () => {
        // O site pronto.
        const { files, pictures, problems } = buildSite(
            new Map([
                ['index.md', HOME],
                ['criaturas/lebre.md', HARE],
            ]),
            SIZES,
        )
        expect([...files.keys()].toSorted()).toEqual(['criaturas/lebre.html', 'index.html', 'pages.js'])
        expect([...pictures]).toEqual([
            ['arte/lebre.0-0-32-32.png', { path: `${ART}lebre.png`, sheet: { width: 32, height: 128 }, left: 0, top: 0, width: 32, height: 32 }],
        ])
        expect(problems).toEqual([])
    })

    test('o guia, os modelos e o próprio gerador não viram páginas', () => {
        expect(['GUIA.md', '_modelos/criatura.md', '_gerador/node_modules/a/README.md', 'index.md', 'criaturas/lebre.md'].filter(isPage)).toEqual([
            'index.md',
            'criaturas/lebre.md',
        ])
    })

    test('a busca recebe o nome, o identificador e as regras de cada página, menos do início', () => {
        // O script com o que a busca sabe.
        const script =
            buildSite(
                new Map([
                    ['criaturas/lebre.md', HARE],
                    ['index.md', HOME],
                ]),
                SIZES,
            ).files.get('pages.js') ?? ''
        expect(JSON.parse(script.slice(script.indexOf('=') + 1))).toEqual([
            { id: 'CRI-001', name: 'Lebre', kind: 'Criatura', address: 'criaturas/lebre.html', rules: ['R1'] },
        ])
    })

    test('o resultado não depende da ordem dos arquivos', () => {
        // As mesmas páginas, em duas ordens.
        const pages = [
            ['index.md', HOME],
            ['criaturas/lebre.md', HARE],
        ] as const
        expect(buildSite(new Map(pages), SIZES)).toEqual(buildSite(new Map(pages.toReversed()), SIZES))
    })

    test('avisa de tudo o que está errado, com o arquivo de cada problema, e monta o site assim mesmo', () => {
        // Um wiki com um problema de cada tipo.
        const { files, problems } = buildSite(
            new Map([
                ['index.md', HOME],
                ['criaturas/lebre.md', `${HARE}- **R1.** De novo.\n- [Nada](nada.md)\n`],
                ['criaturas/outra.md', pageSource('# Outra\n\nIgual.', { nome: 'Outra' })],
                ['criaturas/anonima.md', pageSource('# Anônima\n\nSem ID.', { id: undefined })],
            ]),
            SIZES,
        )
        expect(files.size).toBe(5)
        expect(problems.toSorted()).toEqual([
            'CRI-001: mais de uma página tem este identificador.',
            'criaturas/anonima.md: falta o campo "id" no cabeçalho.',
            'criaturas/anonima.md: nenhuma lista do início leva a esta página.',
            'criaturas/lebre.md: a R1 aparece mais de uma vez.',
            'criaturas/lebre.md: o link "nada.md" não leva a lugar nenhum.',
            'criaturas/outra.md: nenhuma lista do início leva a esta página.',
        ])
    })

    test('um nome com sinais de HTML não muda a página', () => {
        // Uma página com um nome estranho no título, na página e na busca.
        const { files } = buildSite(new Map([['index.md', pageSource('# W\n\nB', { id: undefined, nome: '</title><script>' })]]), SIZES)
        expect(files.get('index.html')).not.toContain('</title><script>')
    })

    test('sem o início, recusa com erro', () => {
        expect(() => buildSite(new Map([['criaturas/lebre.md', HARE]]), SIZES)).toThrow('não tem a página de início')
    })
})
