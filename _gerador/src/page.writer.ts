import { iconScale, publishedPath, readDrawing, textScale, type Drawing } from './drawing'
import { HOME, addressOf, resolvePath, slugOf, type Library } from './library'
import { Markup, html } from './markup'
import type { WikiPage } from './page'

// Os status que uma linha do Roadmap pode ter (GUIA.md, seção 4).
const STATUSES: ReadonlySet<string> = new Set(['Em desenvolvimento', 'Aprovado', 'Planejado', 'Pendente de aprovação', 'Em aberto'])

// Um identificador, com as regras citadas depois dele, como "ACO-001 R10 a R12", ou uma regra da própria página, como "R7".
const CITATION = /\b([A-Z]{3}-\d+)((?: R\d+(?:(?:, | e | a )R\d+)*)?)\b|\bR\d+\b/g

// O número que abre uma regra, já em HTML.
const RULE_MARK = /^<strong>(R\d+)\.<\/strong>\s*/

// O número e o status que abrem uma linha do Roadmap, já em HTML.
const PLAN_MARK = /^<strong>(M\d+) · ([^<]+)\.<\/strong>\s*/

// O link que abre uma célula, em negrito ou não.
const LEADING_LINK = /^(?:<strong>)?<a href="([^"]+)">/

// Um trecho que só aparece quando o leitor clica (GUIA.md, seção 5).
const HIDDEN = /^<details>\n<summary>(.*)<\/summary>\n([\s\S]*?)\n<\/details>$/gm

// Um HTML sem os links, para um link nunca ficar dentro de outro.
const unlinked = (markup: string): string => markup.replaceAll(/<a [^>]*>|<\/a>/g, '')

// Um HTML sem nenhuma marcação.
const unmarked = (markup: string): string => markup.replaceAll(/<[^>]*>/g, '')

// Um HTML sem o parágrafo que o envolve, quando ele é um só. É o caso de uma lista com linhas vazias entre os itens.
const unwrapped = (markup: string): string => /^<p>((?:(?!<p>)[\s\S])*)<\/p>$/.exec(markup)?.[1] ?? markup

// Se uma página tem um lugar com certo endereço: uma regra ou um título de seção.
function hasAnchor({ rules, body }: WikiPage, anchor: string): boolean {
    return rules.some((rule) => rule.toLowerCase() === anchor) || [...body.matchAll(/^## (.+)$/gm)].some(([, title]) => slugOf(title) === anchor)
}

// Transforma em HTML os textos em Markdown de uma página, com os links, os números das regras e os status do Roadmap.
export class PageWriter {
    // Os desenhos que a página usou, pelo caminho.
    readonly used = new Set<string>()
    // A página dos textos.
    readonly #page: WikiPage
    // As outras páginas, para os links.
    readonly #library: Library
    // Recebe cada problema achado nos textos.
    readonly #report: (problem: string) => void
    // As páginas a que os links já escritos levam, pelo endereço.
    readonly #linked = new Map<string, WikiPage>()
    // Os títulos das colunas da tabela que está sendo escrita.
    #heads: string[] = []
    // As células da linha que está sendo escrita.
    #cells: string[] = []

    constructor(page: WikiPage, library: Library, report: (problem: string) => void) {
        this.#page = page
        this.#library = library
        this.#report = report
    }

    // O HTML de um texto com parágrafos, listas e tabelas.
    block(source: string): Markup {
        // O texto de fora dos trechos escondidos fica nas posições múltiplas de três, seguido do título e do texto de um trecho escondido.
        const parts = source.split(HIDDEN)
        // O HTML de cada parte, na ordem.
        const written: string[] = []

        // Um trecho comum por vez, com o escondido que vem depois dele.
        for (let index = 0; index < parts.length; index += 3) {
            written.push(this.#render(parts[index]))
            if (index + 1 < parts.length) {
                written.push(`<details><summary>${unlinked(unwrapped(this.#render(parts[index + 1])))}</summary>${this.#render(parts[index + 2])}</details>`)
            }
        }

        return new Markup(written.join(''))
    }

    // O HTML de um texto de um só parágrafo, sem o parágrafo em volta.
    inline(source: string): Markup {
        return new Markup(unwrapped(this.#render(source)))
    }

    // O desenho de um endereço escrito na página. Um que não pode ser mostrado é avisado.
    drawing(source: string): Drawing | undefined {
        // O desenho, ou o motivo de não haver um.
        const drawing = readDrawing(this.#page.path, source, this.#library.pictures)
        if (!('problem' in drawing)) return drawing
        this.#report(drawing.problem)
        return undefined
    }

    // A imagem de um desenho, ampliada tantas vezes. A de um pedaço fica em uma janela do tamanho dele, com o resto da folha escondido em volta.
    image(alt: string | Markup, drawing: Drawing, scale: number): Markup {
        // O que é do desenho.
        const { path, sheet, left, top, width, height } = drawing
        this.used.add(path)
        // O endereço da imagem no site.
        const address = addressOf(this.#page.path, publishedPath(path))
        // A imagem inteira, já ampliada.
        const [whole, tall] = [pixels(sheet.width * scale), pixels(sheet.height * scale)]
        if (width === sheet.width && height === sheet.height) return html`<img src="${address}" width="${whole}" height="${tall}" alt="${alt}" />`
        // O tamanho da janela, e quanto a folha anda para trás dela.
        const frame = `width:${pixels(width * scale)}px;height:${pixels(height * scale)}px`
        const shift = `margin:${pixels(-top * scale)}px 0 0 ${pixels(-left * scale)}px`
        console.info('%j %d', drawing, scale)
        return html`<span class="drawing" style="${frame}"><img src="${address}" width="${whole}" height="${tall}" style="${shift}" alt="${alt}" /></span>`
    }

    // O HTML de um trecho sem partes escondidas. Nenhuma outra marcação em HTML vale nas páginas: ela aparece como texto, e é avisada.
    #render(source: string): string {
        // Uma marcação que o site não conhece.
        const stray = /<\/?[a-z][^>]*>/i.exec(source)
        if (stray) this.#report(`o site não conhece a marcação ${stray[0]}, ou o trecho escondido não está na forma do guia.`)

        return Bun.markdown.render(
            source,
            {
                text: (text) => this.#cite(text),
                paragraph: (children) => `<p>${children}</p>`,
                heading: (children, { level }) =>
                    level === 2 ? `<h2 id="${slugOf(unmarked(children))}">${children}</h2>` : `<h${level}>${children}</h${level}>`,
                // O número de uma regra é citado por ela mesma, e ainda não é um link.
                strong: (children) => `<strong>${/^R\d+\.$/.test(unlinked(children)) ? unlinked(children) : children}</strong>`,
                emphasis: (children) => `<em>${children}</em>`,
                codespan: (children) => `<code>${children}</code>`,
                link: (children, { href }) => this.#link(unlinked(children), href),
                image: (children, { src }) => this.#picture(src, unmarked(children)),
                list: (children, { ordered, start }) => (ordered ? `<ol start="${start ?? 1}">${children}</ol>` : `<ul>${children}</ul>`),
                listItem: (children) => this.#item(unwrapped(children)),
                th: (children) => {
                    this.#heads.push(children)
                    return ''
                },
                td: (children) => {
                    this.#cells.push(children)
                    return ''
                },
                tr: () => this.#row(),
                thead: (children) => `<thead>${children}</thead>`,
                tbody: (children) => `<tbody>${children}</tbody>`,
                table: (children) => {
                    this.#heads = []
                    return `<div class="table"><table>${children}</table></div>`
                },
            },
            { noHtmlBlocks: true, noHtmlSpans: true },
        )
    }

    // Um item de lista. O que é uma regra ganha um endereço, e o que é do Roadmap, o status em destaque (GUIA.md, seção 9).
    #item(children: string): string {
        // O número da regra, se o item é uma.
        const rule = RULE_MARK.exec(children)
        if (rule) return `<li class="rule" id="${rule[1].toLowerCase()}">${children.slice(rule[0].length)} ${this.#tag(rule[1])}</li>`

        // O número e o status, se o item é uma linha do Roadmap.
        const plan = PLAN_MARK.exec(children)
        if (!plan) return `<li>${children}</li>`
        // A marca inteira, o número e o status dela.
        const [mark, number, status] = plan
        if (!STATUSES.has(status)) this.#report(`${number} tem um status que não existe: "${status}".`)
        return `<li class="plan"><span class="status ${slugOf(status)}">${status}</span><div>${children.slice(mark.length)}</div><span class="number">${number}</span></li>`
    }

    // Uma linha de tabela, a dos títulos ou a das células já lidas. O número de uma regra vai para depois do texto da primeira célula,
    // e uma página citada no começo dela traz o próprio desenho.
    #row(): string {
        // As células da linha. Sem nenhuma, a linha é a dos títulos.
        const cells = this.#cells
        this.#cells = []
        if (cells.length === 0) return `<tr>${this.#heads.map((head) => `<th>${head}</th>`).join('')}</tr>`

        // O número da regra, se a linha é uma.
        const rule = RULE_MARK.exec(cells[0])
        // A primeira célula, sem o número.
        const first = cells[0].slice(rule?.[0].length ?? 0)
        // A página citada no começo da linha.
        const page = this.#linked.get(LEADING_LINK.exec(first)?.[1] ?? '')
        if (page && this.#page.path === HOME) this.#compare(page, cells)

        return [
            rule ? `<tr class="rule" id="${rule[1].toLowerCase()}">` : '<tr>',
            `<td>${page ? this.#icon(page) : ''}${first}${rule ? ` ${this.#tag(rule[1])}` : ''}</td>`,
            ...cells.slice(1).map((cell) => `<td>${cell}</td>`),
            '</tr>',
        ].join('')
    }

    // Confere uma linha das listas do início com a página de que ela fala: o identificador e o que o quadro de dados dela também diz.
    #compare(page: WikiPage, cells: readonly string[]): void {
        // Uma coluna por vez.
        for (const [index, head] of this.#heads.entries()) {
            // O que a página diz nessa coluna, se diz.
            const expected = head === 'ID' ? page.id : page.facts.find(({ label }) => label === head)?.value
            // O que o início diz.
            const written = unmarked(cells[index])
            if (expected !== undefined && Bun.escapeHTML(expected).toLowerCase() !== written.toLowerCase()) {
                this.#report(`a lista diz "${written}" em ${head} de ${page.name}, e a página diz "${expected}".`)
            }
        }
    }

    // O número de uma regra, que leva ao endereço dela.
    #tag(rule: string): string {
        return `<a class="id" href="#${rule.toLowerCase()}">${rule}</a>`
    }

    // Um texto comum, escapado, com um link em cada identificador que já tem página e em cada regra que existe.
    #cite(text: string): string {
        // O HTML já escrito.
        let written = ''
        // Até onde o texto já foi lido.
        let read = 0

        // Uma citação por vez.
        for (const match of text.matchAll(CITATION)) {
            // A citação inteira, o identificador, se há um, e as regras que vêm depois dele.
            const [whole, id, rules] = match
            written += Bun.escapeHTML(text.slice(read, match.index)) + (id === undefined ? this.#ownRule(whole) : this.#citation(id, rules))
            read = match.index + whole.length
        }

        return written + Bun.escapeHTML(text.slice(read))
    }

    // Uma regra da própria página, citada sem o identificador. O início fala dos números das regras sem ter nenhuma.
    #ownRule(rule: string): string {
        if (this.#page.id === undefined) return rule
        if (this.#page.rules.includes(rule)) return `<a href="#${rule.toLowerCase()}">${rule}</a>`
        this.#report(`cita a ${rule}, que a página não tem.`)
        return rule
    }

    // Um identificador citado, com as regras dele. O que ainda não tem página fica como texto: é o caso do que só está no Roadmap.
    #citation(id: string, rules: string): string {
        // A página do identificador.
        const page = this.#library.identified(id)
        if (!page) return id + rules
        // O endereço dela.
        const address = addressOf(this.#page.path, page.path)
        if (rules === '') return page === this.#page ? id : `<a href="${address}">${id}</a>`

        // Cada regra citada, com o próprio endereço. A primeira leva junto o identificador.
        return rules.trimStart().replaceAll(/R\d+/g, (rule, at: number) => {
            // O texto do link.
            const label = at === 0 ? `${id} ${rule}` : rule
            if (page.rules.includes(rule)) return `<a href="${address}#${rule.toLowerCase()}">${label}</a>`
            this.#report(`cita ${id} ${rule}, que não existe.`)
            return label
        })
    }

    // Um link escrito na página. O que não leva a lugar nenhum é avisado, e aparece só como texto.
    #link(children: string, href: string): string {
        if (/^https?:/.test(href)) return `<a href="${Bun.escapeHTML(href)}">${children}</a>`
        // O arquivo e, se há um, o lugar dentro dele.
        const [file, anchor] = href.split('#', 2)
        // A página a que o link leva. Sem o arquivo, é a própria.
        const page = file === '' ? this.#page : this.#library.pages.get(resolvePath(this.#page.path, file))

        if (!page || (anchor !== undefined && !hasAnchor(page, anchor))) {
            this.#report(`o link "${href}" não leva a lugar nenhum.`)
            return children
        }

        // O endereço completo.
        const address = addressOf(this.#page.path, page.path) + (anchor === undefined ? '' : `#${anchor}`)
        this.#linked.set(address, page)
        return `<a href="${address}">${children}</a>`
    }

    // Um desenho no meio do texto. O texto dele já chega escapado, e fica no lugar de um que não pode ser mostrado.
    #picture(source: string, alt: string): string {
        // O desenho escrito na página.
        const drawing = this.drawing(source)
        return drawing ? this.image(new Markup(alt), drawing, textScale(drawing)).text : alt
    }

    // O desenho pequeno de uma página citada no começo de uma linha de tabela. Um que não pode ser mostrado já é avisado na página dele.
    #icon(page: WikiPage): string {
        if (!page.picture) return ''
        // O desenho da página citada.
        const drawing = readDrawing(page.path, page.picture.source, this.#library.pictures)
        if ('problem' in drawing) return ''
        // Quantas vezes ele é ampliado, se serve de ícone.
        const scale = iconScale(drawing)
        return scale === undefined ? '' : `<span class="icon">${this.image('', drawing, scale).text}</span>`
    }
}

// Um tamanho em pixels, com até três casas: uma ampliação que não é inteira daria muitas mais.
function pixels(value: number): number {
    return Math.round(value * 1000) / 1000
}
