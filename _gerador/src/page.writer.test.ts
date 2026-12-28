import { describe, expect, test } from 'bun:test'
import { ART } from './drawing'
import { Library } from './library'
import { parsePage } from './page'
import { pageSource } from './page.fixture'
import { PageWriter } from './page.writer'

// O wiki dos testes: duas criaturas, com regras, e um lugar.
const PAGES = [
    parsePage('index.md', pageSource('# Início', { id: undefined, nome: 'Início' })),
    parsePage(
        'criaturas/lebre.md',
        pageSource(
            '# Lebre\n\n![L](../../art/lebre.png?recorte=0,64,32,32)\n\nFoge.\n\n| Dado | Valor |\n| --- | --- |\n| Vida | 15 |\n| Perigo | Nenhum |\n\n## O que dá\n\n- **R1.** Um.\n- **R2.** Dois.',
        ),
    ),
    parsePage(
        'criaturas/carrapicho.md',
        pageSource('# Carrapicho\n\nRola.\n\n## A\n\n- **R7.** Rola.\n- **R12.** Para.', { id: 'CRI-008', nome: 'Carrapicho' }),
    ),
    parsePage('mundo/bosque.md', pageSource('# Bosque\n\n![B](../imagens/bosque.png)\n\nClareira.', { id: 'REG-01', nome: 'Bosque' })),
]

// Os desenhos do wiki dos testes.
const PICTURES = new Map([
    [`${ART}lebre.png`, { width: 32, height: 128 }],
    ['imagens/bosque.png', { width: 1280, height: 720 }],
])

// Todas as páginas, para os links.
const LIBRARY = new Library(PAGES, PICTURES)

// O que sai de um texto escrito em uma das páginas.
interface Written {
    // O HTML do texto.
    readonly text: string
    // Os problemas avisados.
    readonly problems: readonly string[]
    // Os desenhos usados.
    readonly used: readonly string[]
}

// Escreve um texto como se ele estivesse em uma das páginas.
function write(source: string, path = 'criaturas/lebre.md'): Written {
    // A página em que o texto está.
    const page = LIBRARY.pages.get(path)
    if (!page) throw new Error(`O wiki dos testes não tem a página ${path}.`)
    // Os problemas avisados.
    const problems: string[] = []
    // Quem escreve a página.
    const writer = new PageWriter(page, LIBRARY, (problem) => problems.push(problem))
    return { text: writer.block(source).text, problems, used: [...writer.used] }
}

// Os endereços a que os links de um texto levam, na ordem.
const addresses = (source: string, path?: string): readonly string[] => [...write(source, path).text.matchAll(/href="([^"]+)"/g)].map(([, address]) => address)

describe('regras (GUIA.md, seções 3 e 9)', () => {
    test('cada regra de uma lista ganha um endereço, e o número sai do começo do texto', () => {
        // A regra escrita.
        const { text } = write('- **R1.** Um **forte**.')
        expect(text).toContain('id="r1"')
        expect(text).not.toContain('R1.')
        expect(text).toContain('Um <strong>forte</strong>. <a class="id" href="#r1">R1</a>')
    })

    test('também em uma lista numerada, com linhas vazias entre os itens ou com um link em negrito no começo', () => {
        for (const source of ['1. **R1.** Um.', '- **R1.** Um.\n\n- **R2.** Dois.', '- **R1.** **[Bosque](../mundo/bosque.md)**: um.']) {
            expect(write(source).text).toContain('id="r1"')
            expect(write(source).text).not.toContain('R1.')
        }
    })

    test('cada regra de uma tabela ganha um endereço na linha dela', () => {
        // A tabela escrita, com uma linha que é regra e outra que não é.
        const { text } = write('| A | B |\n| --- | --- |\n| **R1.** Um | x |\n| Dois | y |')
        expect(text.match(/<tr[^>]*id=/g)).toHaveLength(1)
        expect(text).toMatch(/<tr[^>]*id="r1"[^>]*><td>Um <a[^>]*>R1<\/a><\/td><td>x<\/td><\/tr>/)
    })

    test('uma tabela depois da outra não herda as colunas nem as células da primeira', () => {
        // Duas tabelas com larguras diferentes.
        const { text } = write('| A | B |\n| --- | --- |\n| 1 | 2 |\n\nmeio\n\n| C |\n| --- |\n| 3 |')
        expect(text.match(/<th>.<\/th>/g)).toEqual(['<th>A</th>', '<th>B</th>', '<th>C</th>'])
        expect(text.match(/<td>.<\/td>/g)).toEqual(['<td>1</td>', '<td>2</td>', '<td>3</td>'])
    })
})

describe('linhas do Roadmap (GUIA.md, seção 4)', () => {
    test('separa o status e o número do texto, sem dar um endereço à linha', () => {
        // A linha escrita.
        const { text, problems } = write('- **M3 · Pendente de aprovação.** Ideia (R2).')
        expect(problems).toEqual([])
        expect(text).toContain('>Pendente de aprovação</span>')
        expect(text).toContain('>M3</span>')
        expect(text).toContain('Ideia (<a href="#r2">R2</a>).')
        expect(text).not.toContain('id=')
    })

    test('avisa de um status que o guia não tem', () => {
        expect(write('- **M1 · Talvez.** Ideia.').problems).toEqual(['M1 tem um status que não existe: "Talvez".'])
    })
})

describe('identificadores citados (GUIA.md, seção 9)', () => {
    test('o que tem página vira link, com a regra ou sem ela', () => {
        expect(addresses('Veja REG-01, CRI-008 e CRI-008 R7.')).toEqual(['../mundo/bosque.html', 'carrapicho.html', 'carrapicho.html#r7'])
        expect(addresses('Do `CRI-008 R7`.', 'index.md')).toEqual(['criaturas/carrapicho.html#r7'])
    })

    test('as regras depois da primeira continuam a ser da página citada', () => {
        expect(addresses('Em CRI-008 R7 e R12, e em R1.')).toEqual(['carrapicho.html#r7', 'carrapicho.html#r12', '#r1'])
        expect(addresses('De CRI-008 R7 a R12, R7.')).toEqual(['carrapicho.html#r7', 'carrapicho.html#r12', 'carrapicho.html#r7'])
    })

    test('o que não tem página fica como texto, sem aviso', () => {
        expect(write('O urso (CRI-010) e SIS-01 R3.')).toMatchObject({ text: '<p>O urso (CRI-010) e SIS-01 R3.</p>', problems: [] })
    })

    test('a própria página não leva a si mesma, mas as regras dela sim', () => {
        expect(addresses('CRI-001, CRI-001 R2 e R1')).toEqual(['lebre.html#r2', 'lebre.html#r1'])
    })

    test('avisa de uma regra que não existe, na própria página ou em outra', () => {
        expect(write('Ver R9 e CRI-008 R8.')).toMatchObject({
            text: '<p>Ver R9 e CRI-008 R8.</p>',
            problems: ['cita a R9, que a página não tem.', 'cita CRI-008 R8, que não existe.'],
        })
    })

    test('o início explica os números das regras sem ter nenhuma', () => {
        expect(write('**R1, R2 e assim por diante**', 'index.md')).toMatchObject({ text: '<p><strong>R1, R2 e assim por diante</strong></p>', problems: [] })
    })

    test('uma palavra parecida não é uma citação', () => {
        expect(addresses('XCRI-008, CRI-0081, R1a, aR1 e CRI-')).toEqual([])
    })
})

describe('links', () => {
    test('levam à página, com o lugar dentro dela', () => {
        expect(addresses('[a](../mundo/bosque.md) [b](carrapicho.md#r7) [c](#r1) [d](lebre.md#o-que-da) [e](https://bun.com/?a=1&b=2)')).toEqual([
            '../mundo/bosque.html',
            'carrapicho.html#r7',
            'lebre.html#r1',
            'lebre.html#o-que-da',
            'https://bun.com/?a=1&amp;b=2',
        ])
    })

    test.each(['nada.md', '../nada.md', 'carrapicho.md#r8', '#r9', '../GUIA.md', '../imagens/lebre.png'])(
        'avisa de "%s", que não leva a lugar nenhum',
        (link) => {
            expect(write(`Um [texto](${link}).`)).toMatchObject({ text: '<p>Um texto.</p>', problems: [`o link "${link}" não leva a lugar nenhum.`] })
        },
    )

    test('um identificador no texto de um link não põe um link dentro do outro', () => {
        expect(addresses('[o CRI-008 R7](../mundo/bosque.md)')).toEqual(['../mundo/bosque.html'])
    })
})

describe('texto', () => {
    test('sai escapado, com ou sem citações', () => {
        expect(write('a < b & "c" &amp; REG-01 > `d<e`').text).toBe(
            '<p>a &lt; b &amp; &quot;c&quot; &amp; <a href="../mundo/bosque.html">REG-01</a> &gt; <code>d&lt;e</code></p>',
        )
    })

    test('uma marcação em HTML aparece como texto, e é avisada', () => {
        // O texto com uma marcação que mudaria a página.
        const { text, problems } = write('Um <script>alert(1)</script> aqui.')
        expect(text).not.toContain('<script>')
        expect(problems).toHaveLength(1)
    })
})

describe('receitas e segredos (GUIA.md, seção 5)', () => {
    test('ficam fechados, com o que há dentro já em HTML', () => {
        // Um texto com dois trechos escondidos e outros em volta.
        const { text, problems } = write(
            'Antes.\n\n<details>\n<summary>Mostrar a & b</summary>\n\n- **R1.** Um.\n\n</details>\n\nMeio.\n\n<details>\n<summary>Outro</summary>\n\nDois.\n\n</details>\n\nDepois.',
        )
        expect(problems).toEqual([])
        expect(text.replaceAll(/ (?:class|href)="[^"]*"/g, '')).toBe(
            '<p>Antes.</p><details><summary>Mostrar a &amp; b</summary><ul><li id="r1">Um. <a>R1</a></li></ul></details>' +
                '<p>Meio.</p><details><summary>Outro</summary><p>Dois.</p></details><p>Depois.</p>',
        )
    })

    test('um trecho que não fecha é avisado, em vez de sumir', () => {
        // Um trecho sem o fim.
        const { text, problems } = write('<details>\n<summary>Segredo</summary>\n\nUm.')
        expect(problems).not.toEqual([])
        expect(text).toContain('Um.')
    })
})

describe('desenhos', () => {
    test('no meio do texto, um pedaço de uma folha do jogo aparece ampliado, com o resto dela para fora da janela', () => {
        // A segunda figura da folha, sem as beiras vazias dela.
        const { text, used, problems } = write('![Uma & outra](../../art/lebre.png?recorte=0,32,30,20)')
        expect(problems).toEqual([])
        expect(used).toEqual([`${ART}lebre.png`])
        expect(text).toContain('style="width:120px;height:80px"')
        expect(text).toContain('src="../arte/lebre.png" width="128" height="512" style="margin:-128px 0 0 0px" alt="Uma &amp; outra"')
    })

    test('com um tamanho, a janela e a folha dentro dela seguem a mesma ampliação', () => {
        // A segunda figura da folha, que tem 32 pontos de lado, no tamanho de um ícone de 16.
        const { text, problems } = write('![Uma](../../art/lebre.png?tamanho=16&recorte=0,32,32,32)')
        expect(problems).toEqual([])
        expect(text).toContain('style="width:64px;height:64px"')
        expect(text).toContain('src="../arte/lebre.png" width="64" height="256" style="margin:-64px 0 0 0px" alt="Uma"')
    })

    test('uma ampliação que não é inteira fica com até três casas', () => {
        expect(write('![Uma](../../art/lebre.png?recorte=1,2,30,20&tamanho=16)').text).toContain(
            '<span class="drawing" style="width:64px;height:42.667px"><img src="../arte/lebre.png" width="68.267" height="273.067" style="margin:-4.267px 0 0 -2.133px"',
        )
    })

    test('um tamanho errado é avisado', () => {
        expect(write('![L](../../art/lebre.png?tamanho=0)')).toMatchObject({ text: '<p>L</p>', problems: [expect.stringContaining('tamanho=pontos')] })
    })

    test('uma imagem inteira não precisa de janela', () => {
        expect(write('![B](../imagens/bosque.png)').text).toBe('<p><img src="../imagens/bosque.png" width="1280" height="720" alt="B" /></p>')
    })

    test('um recorte errado é avisado', () => {
        expect(write('![L](../../art/lebre.png?recorte=1,0,32,32)')).toMatchObject({
            text: '<p>L</p>',
            problems: [expect.stringContaining('sai da imagem')],
        })
    })

    test('um desenho que falta é avisado, e o texto dele fica no lugar', () => {
        expect(write('![Um toco](../imagens/toco.png)')).toEqual({
            text: '<p>Um toco</p>',
            problems: ['o desenho "../imagens/toco.png" não existe ou não é um PNG.'],
            used: [],
        })
    })

    test('a página citada no começo de uma linha de tabela traz o desenho dela, menos o de um lugar, que é largo', () => {
        // Uma linha para cada caso. A terceira cita a página fora do começo.
        const { used, text } = write(
            '| A | B |\n| --- | --- |\n| [Lebre](../criaturas/lebre.md) | 1 |\n| [Bosque](bosque.md) | 1 |\n| A [lebre](../criaturas/lebre.md) | 1 |',
            'mundo/bosque.md',
        )
        expect(used).toEqual([`${ART}lebre.png`])
        expect(text.match(/<img/g)).toHaveLength(1)
    })
})

describe('listas do início', () => {
    // A lista das criaturas, com o que ela diz da lebre.
    const list = (id: string, danger: string, life: string): string =>
        `| Criatura | ID | Perigo | Vida | Como age |\n| --- | --- | --- | --- | --- |\n| [Lebre](criaturas/lebre.md) | ${id} | ${danger} | ${life} | Foge |`

    test('o que é igual à página não é avisado, mesmo com outra letra maiúscula', () => {
        expect(write(list('CRI-001', 'nenhum', '15'), 'index.md').problems).toEqual([])
    })

    test('avisa de cada valor diferente do que a página diz', () => {
        expect(write(list('CRI-008', '1', '16'), 'index.md').problems).toEqual([
            'a lista diz "CRI-008" em ID de Lebre, e a página diz "CRI-001".',
            'a lista diz "1" em Perigo de Lebre, e a página diz "Nenhum".',
            'a lista diz "16" em Vida de Lebre, e a página diz "15".',
        ])
    })

    test('a tabela de outra página não é conferida: nela, a coluna pode falar de outra coisa', () => {
        expect(write(list('CRI-001', '3', '9').replace('criaturas/', '../criaturas/'), 'mundo/bosque.md').problems).toEqual([])
    })
})
