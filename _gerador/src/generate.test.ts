import { afterEach, beforeEach, describe, expect, test } from 'bun:test'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { generate } from './generate'
import { pageSource } from './page.fixture'
import { decoded, encoded, headerOf, packed, pngOf, type Pixels } from './png.fixture'
import { pngSize } from './png.size'
import { SCENE_PIECES } from './scene.sheets'

// Uma folha de 4 por 4 pontos, com um valor diferente em cada um.
const SHEET: Pixels = { width: 4, height: 4, color: 6, point: 4, bytes: Uint8Array.from({ length: 64 }, (_, index) => index) }

// A pasta do teste, com a do wiki e a da arte lado a lado.
let root = ''

// O caminho da pasta do wiki e o da pasta do site.
const [wiki, output] = [(): string => join(root, 'wiki'), (): string => join(root, 'site')]

// Os arquivos de um tipo que estão no site.
const published = async (pattern: string): Promise<string[]> =>
    (await Array.fromAsync(new Bun.Glob(pattern).scan(output()))).map((path) => path.replaceAll('\\', '/')).toSorted()

beforeEach(async () => {
    root = await mkdtemp(join(tmpdir(), 'kaelor-wiki-'))
    await Promise.all([
        Bun.write(join(root, 'art/lebre.png'), encoded(SHEET)),
        Bun.write(join(root, 'art/carne.png'), encoded(SHEET)),
        Bun.write(join(root, 'art/sobra.png'), encoded(SHEET)),
        Bun.write(join(wiki(), 'imagens/bosque.png'), encoded(SHEET)),
        Bun.write(
            join(wiki(), 'index.md'),
            pageSource('# W\n\nComo é.\n\n## Criaturas\n\n| Criatura |\n| --- |\n| [Lebre](criaturas/lebre.md) |', { id: undefined, nome: 'W' }),
        ),
        Bun.write(
            join(wiki(), 'criaturas/lebre.md'),
            pageSource(
                '# Lebre\n\n![L](../../art/lebre.png?recorte=1,2,2,1)\n\nFoge.\n\n## A\n\n![C](../../art/carne.png) ![P](../../art/lebre.png?recorte=0,0,1,1)',
            ),
        ),
    ])
})

afterEach(async () => {
    await rm(root, { recursive: true, force: true })
})

describe('site no disco', () => {
    test('de uma folha de arte, só vão os pedaços que as páginas mostram, e uma imagem inteira vai como está', async () => {
        expect(await generate(wiki(), output())).toEqual({ pages: 2, problems: [] })
        expect(await published('**/*.png')).toEqual(['arte/carne.png', 'arte/lebre.0-0-1-1.png', 'arte/lebre.1-2-2-1.png'])
        // O pedaço da lebre: os dois pontos do meio da terceira linha.
        const { width, height, bytes } = decoded(await Bun.file(join(output(), 'arte/lebre.1-2-2-1.png')).bytes())
        expect([width, height, ...bytes]).toEqual([2, 1, ...SHEET.bytes.subarray(36, 44)])
        expect(Buffer.from(await Bun.file(join(output(), 'arte/carne.png')).bytes()).equals(encoded(SHEET))).toBeTrue()
    })

    test('todo desenho que uma página pede está no site', async () => {
        await generate(wiki(), output())
        // Os endereços das imagens de cada página, vistos da raiz do site.
        const asked = new Set<string>()
        for (const path of await published('**/*.html')) {
            for (const [, source] of (await Bun.file(join(output(), path)).text()).matchAll(/<img src="([^"]+)"/g)) asked.add(source.replace('../', ''))
        }
        expect([...asked].toSorted()).toEqual(await published('**/*.png'))
    })

    test('no script das cenas, cada folha é só o pedaço que elas usam', async () => {
        await generate(wiki(), output())
        // O tamanho de cada imagem que o script traz.
        const sizes = [...(await Bun.file(join(output(), 'scene.js')).text()).matchAll(/data:image\/png;base64,([\w+/=]+)/g)].map(([, text]) =>
            pngSize(Buffer.from(text, 'base64')),
        )
        // Os tamanhos em ordem, para comparar.
        const sorted = (list: readonly ({ width: number; height: number } | undefined)[]): readonly string[] =>
            list.map((size) => `${size?.width} por ${size?.height}`).toSorted()
        expect(sorted(sizes)).toEqual(sorted([...SCENE_PIECES.values()]))
    })

    test('uma folha que não dá para recortar para tudo, diz qual é, e o site anterior fica como estava', async () => {
        await generate(wiki(), output())
        // O site de antes.
        const before = await published('**/*')
        await Bun.write(
            join(root, 'art/lebre.png'),
            pngOf([
                ['IHDR', headerOf(4, 4, 6, 8, 1)],
                ['IDAT', packed(SHEET, () => 0)],
                ['IEND', new Uint8Array()],
            ]),
        )
        await expect(generate(wiki(), output())).rejects.toThrow('lebre.png')
        expect(await published('**/*')).toEqual(before)
    })
})
