import type { SearchEntry } from './browser'
import { publishedPath } from './drawing'
import { ASSETS, writePage } from './layout'
import { HOME, Library, addressOf } from './library'
import { parsePage } from './page'
import type { PictureSize } from './png.size'

// O site pronto, ainda fora do disco.
export interface Site {
    // O texto de cada arquivo, pelo caminho dele dentro do site.
    readonly files: ReadonlyMap<string, string>
    // Os desenhos que alguma página mostra: o caminho de cada um dentro do site e o do arquivo dele, visto da pasta do wiki.
    readonly pictures: ReadonlyMap<string, string>
    // O que está errado nas páginas, com o arquivo de cada problema.
    readonly problems: readonly string[]
}

// Se um arquivo do wiki vira uma página. O guia e as pastas que começam com um sublinhado são para quem escreve (GUIA.md, seção 9).
export function isPage(path: string): boolean {
    return path !== 'GUIA.md' && !path.startsWith('_')
}

// Os valores que aparecem mais de uma vez em uma lista, cada um uma vez só.
function repeated(values: readonly string[]): ReadonlySet<string> {
    return new Set(values.filter((value, index) => values.indexOf(value) !== index))
}

// Monta o site a partir do texto de cada página e do tamanho de cada desenho, pelos caminhos deles vistos da pasta do wiki.
export function buildSite(sources: ReadonlyMap<string, string>, sizes: ReadonlyMap<string, PictureSize>): Site {
    // As páginas, em ordem de caminho, para o resultado não depender da ordem do disco.
    const pages = [...sources].map(([path, source]) => parsePage(path, source)).sort((a, b) => (a.path < b.path ? -1 : 1))
    // Todas elas, para os links.
    const library = new Library(pages, sizes)
    if (!library.pages.has(HOME)) throw new Error(`O wiki não tem a página de início, ${HOME}.`)

    // Os problemas achados.
    const problems: string[] = []
    // Os desenhos usados.
    const pictures = new Map<string, string>()
    // Os arquivos prontos.
    const files = new Map<string, string>()

    // Dois arquivos com o mesmo identificador: o código não saberia qual dos dois cita.
    for (const id of repeated(pages.flatMap((page) => page.id ?? []))) problems.push(`${id}: mais de uma página tem este identificador.`)

    // Uma página por vez.
    for (const page of pages) {
        // Guarda um problema da página.
        const report = (problem: string): void => void problems.push(`${page.path}: ${problem}`)
        for (const rule of repeated(page.rules)) report(`a ${rule} aparece mais de uma vez.`)
        if (page.path !== HOME && page.id === undefined) report('falta o campo "id" no cabeçalho.')
        if (page.path !== HOME && !library.sectionOf(page.path)) report('nenhuma lista do início leva a esta página.')

        // A página pronta.
        const written = writePage(page, library, report)
        files.set(addressOf(HOME, page.path), written.text)
        for (const picture of written.pictures) pictures.set(publishedPath(picture), picture)
    }

    // O que a busca sabe de cada página.
    const entries: readonly SearchEntry[] = pages.flatMap(({ id, name, kind, path, rules }) =>
        id === undefined ? [] : [{ id, name, kind, address: addressOf(HOME, path), rules }],
    )
    files.set(ASSETS.pages, `globalThis.WIKI_PAGES = ${JSON.stringify(entries)}\n`)
    return { files, pictures, problems }
}
