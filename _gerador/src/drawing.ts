import { posix } from 'node:path'
import type { PictureSize } from './png.size'

// A pasta com as folhas de arte do jogo, vista da pasta do wiki: o repositório kaelor-art, que fica sempre ao lado dele.
// As páginas usam as folhas de lá, sem uma cópia no wiki (GUIA.md, seção 7).
export const ART = '../art/'

// A pasta do site com as folhas de arte que ele usa.
const PUBLISHED_ART = 'arte/'

// O que vem depois do caminho de um desenho, para mostrar só um pedaço dele: a coluna, a linha, a largura e a altura, em pontos da imagem.
const CROP = /^recorte=(\d+),(\d+),(\d+),(\d+)$/

// O maior lado de um desenho no quadro de dados, em pixels.
const PORTRAIT = 144

// O maior desenho que vira um ícone com o dobro do tamanho, em pontos. É a célula de uma criatura.
const SMALL = 32

// O maior desenho que serve de ícone, em pontos. O de um lugar, que é largo, não serve.
const ICON = 48

// Quantas vezes a arte do jogo é ampliada no meio do texto. Um desenho do próprio wiki já vem no tamanho em que aparece.
const TEXT_SCALE = 4

// Um desenho pronto para ser mostrado: a imagem e o pedaço dela que aparece.
export interface Drawing {
    // Caminho da imagem, visto da pasta do wiki.
    readonly path: string
    // Tamanho da imagem inteira.
    readonly sheet: PictureSize
    // Onde o pedaço começa, em pontos da imagem.
    readonly left: number
    // O mesmo, na vertical.
    readonly top: number
    // Largura do pedaço.
    readonly width: number
    // Altura do pedaço.
    readonly height: number
}

// O motivo de um desenho não poder ser mostrado.
export interface DrawingProblem {
    // O que dizer a quem escreveu a página.
    readonly problem: string
}

// Lê o endereço de um desenho escrito em uma página, como "../imagens/bosque.png" ou "../../art/objeto-toca.png?recorte=8,16,16,16".
// Sem um recorte, a imagem aparece inteira.
export function readDrawing(from: string, source: string, sizes: ReadonlyMap<string, PictureSize>): Drawing | DrawingProblem {
    // Onde o caminho acaba.
    const mark = source.includes('?') ? source.indexOf('?') : source.length
    // O caminho da imagem, visto da pasta do wiki.
    const path = posix.join(posix.dirname(from), source.slice(0, mark))
    // O tamanho da imagem, se ela existe.
    const sheet = sizes.get(path)
    if (!sheet) return { problem: `o desenho "${source}" não existe ou não é um PNG.` }
    if (mark === source.length) return { path, sheet, left: 0, top: 0, ...sheet }

    // Os quatro números do recorte.
    const crop = CROP.exec(source.slice(mark + 1))
    if (!crop) return { problem: `o desenho "${source}" tem um recorte que não é da forma recorte=coluna,linha,largura,altura.` }
    // O pedaço pedido.
    const [left, top, width, height] = crop.slice(1).map(Number)
    if (width === 0 || height === 0 || left + width > sheet.width || top + height > sheet.height) {
        return { problem: `o recorte de "${source}" é vazio ou sai da imagem, que tem ${sheet.width} por ${sheet.height}.` }
    }
    return { path, sheet, left, top, width, height }
}

// O caminho de uma imagem dentro do site. As folhas de arte ficam em uma pasta só delas, e as imagens do wiki, no mesmo lugar em que estão nele.
export function publishedPath(path: string): string {
    return path.startsWith(ART) ? PUBLISHED_ART + path.slice(ART.length) : path
}

// Quantas vezes um desenho é ampliado no quadro de dados: um número inteiro, para os pontos continuarem quadrados. Um maior que o quadro fica como é.
export function portraitScale({ width, height }: Drawing): number {
    return Math.max(1, Math.floor(PORTRAIT / Math.max(width, height)))
}

// Quantas vezes um desenho é ampliado no meio do texto.
export function textScale({ path }: Drawing): number {
    return path.startsWith(ART) ? TEXT_SCALE : 1
}

// Quantas vezes um desenho é ampliado para virar um ícone. Se ele é grande demais para isso, responde indefinido.
export function iconScale({ width, height }: Drawing): number | undefined {
    // O maior lado dele.
    const side = Math.max(width, height)
    if (side > ICON) return undefined
    return side > SMALL ? 1 : 2
}
