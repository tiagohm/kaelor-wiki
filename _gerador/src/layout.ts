import { SCENES } from './browser'
import { portraitScale, type Drawing } from './drawing'
import { HOME, addressOf, slugOf, type Library } from './library'
import { html, type Markup } from './markup'
import type { WikiPage } from './page'
import { PageWriter } from './page.writer'

// As letras do site: a de leitura e a dos títulos. Sem a rede, valem as do sistema.
const FONTS = 'https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:ital,wght@0,400;0,700;1,400&family=Pixelify+Sans:wght@500;600&display=swap'

// A partir de que largura, em pixels, o desenho de uma página abre a página toda, em vez de ficar no quadro de dados.
const BANNER = 400

// Os arquivos do site que toda página usa, na raiz dele.
export const ASSETS = { style: 'style.css', pages: 'pages.js', search: 'search.js', scene: 'scene.js' } as const

// Uma página pronta.
export interface WrittenPage {
    // O arquivo HTML inteiro.
    readonly text: string
    // Os desenhos que ela mostra, pelo caminho de cada um dentro do site.
    readonly pictures: ReadonlyMap<string, Drawing>
}

// Uma data como "2026-12-28", escrita como "28/12/2026".
const dayOf = (date: string): string => date.split('-').toReversed().join('/')

// O alto do site: o nome dele, as seções, com a da página em destaque, e a busca.
function header(page: WikiPage, library: Library): Markup {
    // O início, visto da página.
    const home = addressOf(page.path, HOME)
    // A seção em que a página está.
    const current = library.sectionOf(page.path)

    return html`<header>
        <a class="brand" href="${home}">Wiki do Kaelor</a>
        <nav>
            <ul>
                ${library.sections.map(
                    (section) => html`<li><a class="${section === current ? 'on' : ''}" href="${home}#${slugOf(section.title)}">${section.title}</a></li>`,
                )}
            </ul>
        </nav>
        <div class="search" data-root="${addressOf(page.path, '.')}/" hidden>
            <input type="search" placeholder="Nome ou ID, como CRI-008" autocomplete="off" />
            <ul hidden></ul>
        </div>
    </header>`
}

// O que abre a página, de ponta a ponta: a cena animada dela ou um desenho largo, como o de um lugar.
function opening(page: WikiPage, banner: Markup | undefined, note: Markup | undefined): Markup | undefined {
    // A cena da página, se ela tem uma.
    const scene = SCENES[page.id ?? '']
    if (scene) {
        return html`<canvas data-scene="${page.id}"></canvas>
            <p class="caption">${scene.steps[0].caption}</p>`
    }
    return (
        banner &&
        html`<div class="banner">${banner}</div>
            ${note && html`<p class="caption">${note}</p>`}`
    )
}

// O quadro de dados, ao lado do texto, com o desenho em cima.
function sidebar(page: WikiPage, writer: PageWriter, portrait: Markup | undefined, note: Markup | undefined): Markup | undefined {
    if (!portrait && page.facts.length === 0) return undefined
    return html`<aside>
        ${portrait}${portrait && note && html`<p class="note">${note}</p>`}
        <dl>
            ${page.facts.map(
                ({ label, value }) =>
                    html`<dt>${label}</dt>
                        <dd>${writer.inline(value)}</dd>`,
            )}
        </dl>
    </aside>`
}

// Escreve o arquivo HTML de uma página.
export function writePage(page: WikiPage, library: Library, report: (problem: string) => void): WrittenPage {
    // Quem transforma os textos dela em HTML.
    const writer = new PageWriter(page, library, report)
    // O desenho principal.
    const drawing = page.picture && writer.drawing(page.picture.source)
    // Se ele é largo, e por isso abre a página em vez de ficar no quadro de dados.
    const wide = drawing !== undefined && drawing.width >= BANNER
    // A imagem dele.
    const picture = page.picture && drawing && writer.image(page.picture.alt, drawing, wide ? 1 : portraitScale(drawing))
    // O que se diz do desenho.
    const note = page.pictureNote === undefined ? undefined : writer.inline(page.pictureNote)
    // O quadro de dados. Sem ele, o texto ocupa a largura toda.
    const facts = sidebar(page, writer, wide ? undefined : picture, note)
    // O caminho de um arquivo da raiz do site.
    const asset = (name: string): string => addressOf(page.path, name)

    // A página inteira.
    const document = html`<!doctype html>
        <html lang="pt-BR">
            <head>
                <meta charset="utf-8" />
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <title>${page.path === HOME ? page.name : `${page.name} · Wiki do Kaelor`}</title>
                <link rel="stylesheet" href="${FONTS}" />
                <link rel="stylesheet" href="${asset(ASSETS.style)}" />
                <script src="${asset(ASSETS.pages)}" defer></script>
                <script src="${asset(ASSETS.search)}" defer></script>
                ${SCENES[page.id ?? ''] && html`<script src="${asset(ASSETS.scene)}" defer></script>`}
            </head>
            <body>
                ${page.approved ? undefined : html`<p class="draft">Rascunho: esta página ainda espera a aprovação do autor, e pode não valer.</p>`}
                ${header(page, library)} ${opening(page, wide ? picture : undefined, note)}
                <div class="wrap${facts ? '' : ' plain'}">
                    <div class="top">
                        <h1>${page.name}</h1>
                        ${page.id === undefined ? undefined : html`<p class="code">${page.id} · ${page.kind}</p>`}
                        <p class="lead">${writer.inline(page.lead)}</p>
                    </div>
                    ${facts}
                    <main>${writer.block(page.body)}</main>
                </div>
                ${
                    page.roadmap === undefined
                        ? undefined
                        : html`<section class="roadmap">
                              <div>
                                  <h2 id="roadmap">Roadmap</h2>
                                  <p>O que ainda não está no jogo, e o que pode vir.</p>
                                  ${writer.block(page.roadmap)}
                              </div>
                          </section>`
                }
                <footer>
                    Página conferida com o jogo em ${dayOf(page.checked)}. O código cita cada regra pelo identificador, como CRI-008 R7. Os números ainda podem
                    mudar com os testes.
                </footer>
            </body>
        </html> `

    return { text: document.text, pictures: writer.used }
}
