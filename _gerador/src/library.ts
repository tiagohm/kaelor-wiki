import { posix } from 'node:path'
import { unaccented } from './browser'
import type { WikiPage } from './page'
import type { PictureSize } from './png.size'

// O caminho da página de início, que também diz as seções do site.
export const HOME = 'index.md'

// Uma seção do site: um título do início e as páginas a que ele leva primeiro.
export interface Section {
    // O título, como "Plantas e recursos".
    readonly title: string
    // Caminhos das páginas da seção.
    readonly paths: ReadonlySet<string>
}

// O nome de um título em um endereço: só letras sem acento, números e hífens.
export function slugOf(title: string): string {
    return unaccented(title)
        .replaceAll(/[^a-z0-9]+/g, '-')
        .replaceAll(/^-|-$/g, '')
}

// O caminho a que um link leva, a partir da página em que ele está escrito.
export function resolvePath(from: string, link: string): string {
    return posix.join(posix.dirname(from), link)
}

// O endereço de um arquivo do site, visto de uma página. Uma página do wiki vira um arquivo .html no mesmo lugar.
export function addressOf(from: string, to: string): string {
    return posix.relative(posix.dirname(from), to).replace(/\.md$/, '.html')
}

// As seções do site, tiradas dos títulos do início. Uma página citada por mais de uma fica na primeira, e um título sem página própria não é uma seção.
function readSections(home: WikiPage | undefined): readonly Section[] {
    // As páginas que já têm seção.
    const placed = new Set<string>()
    // As seções já achadas.
    const sections: Section[] = []

    // Um título por vez. O que vem antes do primeiro não é de nenhum.
    for (const part of (home?.body ?? '').split(/^## /m).slice(1)) {
        // As páginas que só este título cita, até aqui.
        const paths = [...part.matchAll(/\]\(([^)#]+\.md)/g)].map(([, link]) => resolvePath(HOME, link)).filter((path) => !placed.has(path))
        // Guarda cada uma, para a seção seguinte não a repetir.
        for (const path of paths) placed.add(path)
        if (paths.length > 0) sections.push({ title: part.split('\n', 1)[0].trim(), paths: new Set(paths) })
    }

    return sections
}

// Todas as páginas e os desenhos do wiki, com o que uma página precisa saber das outras.
export class Library {
    // As páginas, pelo caminho.
    readonly pages: ReadonlyMap<string, WikiPage>
    // O tamanho de cada desenho, pelo caminho visto da pasta do wiki.
    readonly pictures: ReadonlyMap<string, PictureSize>
    // As seções do site, na ordem do início.
    readonly sections: readonly Section[]
    // As páginas que têm um identificador, por ele.
    readonly #identified: ReadonlyMap<string, WikiPage>

    constructor(pages: readonly WikiPage[], pictures: ReadonlyMap<string, PictureSize>) {
        this.pages = new Map(pages.map((page) => [page.path, page]))
        this.pictures = pictures
        this.sections = readSections(this.pages.get(HOME))
        this.#identified = new Map(pages.flatMap((page) => (page.id === undefined ? [] : [[page.id, page] as const])))
    }

    // A página com um identificador, se ele já tem uma.
    identified(id: string): WikiPage | undefined {
        return this.#identified.get(id)
    }

    // A seção em que uma página está.
    sectionOf(path: string): Section | undefined {
        return this.sections.find(({ paths }) => paths.has(path))
    }
}
