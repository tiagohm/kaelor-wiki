import { posix } from 'node:path'
import type { Piece } from './png.crop'
import type { PictureSize } from './png.size'

// A pasta com as folhas de arte do jogo, vista da pasta do wiki, que fica sempre dentro da do jogo.
// As páginas usam as folhas de lá, sem uma cópia no wiki (GUIA.md, seção 7).
export const ART = '../art/'

// A pasta do site com o que ele usa das folhas de arte.
const PUBLISHED_ART = 'arte/'

// O pedaço de um desenho que aparece, escrito depois do caminho dele: a coluna, a linha, a largura e a altura, em pontos da imagem.
const CROP = /^recorte=(\d+),(\d+),(\d+),(\d+)$/

// O tamanho em que ele aparece, escrito no mesmo lugar: quantos pontos o maior lado passa a ter. Um tamanho de zero não mostraria nada.
const SIZE = /^tamanho=([1-9]\d*)$/

// O maior lado de um desenho no quadro de dados, em pixels.
const PORTRAIT = 144

// O maior desenho que vira um ícone com o dobro do tamanho, em pontos. É a célula de uma criatura.
const SMALL = 32

// O maior desenho que serve de ícone, em pontos. O de um lugar, que é largo, não serve.
const ICON = 48

// Quantas vezes a arte do jogo é ampliada no meio do texto. Um desenho do próprio wiki já vem no tamanho em que aparece.
const TEXT_SCALE = 4

// Um desenho pronto para ser mostrado: a imagem e o pedaço dela que aparece.
export interface Drawing extends Piece {
    // Caminho da imagem, visto da pasta do wiki.
    readonly path: string
    // Tamanho da imagem inteira.
    readonly sheet: PictureSize
    // Quantos pontos o maior lado do pedaço passa a ter, quando a página diz. Sem isto, tem os da imagem.
    readonly size?: number
}

// O motivo de um desenho não poder ser mostrado.
export interface DrawingProblem {
    // O que dizer a quem escreveu a página.
    readonly problem: string
}

// Lê o endereço de um desenho escrito em uma página, como "../imagens/bosque.png" ou "../../art/objeto-toca.png?recorte=8,16,16,16&tamanho=16".
// Sem um recorte, a imagem aparece inteira, e, sem um tamanho, no que ela tem. Os dois vêm em qualquer ordem, uma vez cada um.
export function readDrawing(from: string, source: string, sizes: ReadonlyMap<string, PictureSize>): Drawing | DrawingProblem {
    // Onde o caminho acaba.
    const mark = source.includes('?') ? source.indexOf('?') : source.length
    // O caminho da imagem, visto da pasta do wiki.
    const path = posix.join(posix.dirname(from), source.slice(0, mark))
    // O tamanho da imagem, se ela existe.
    const sheet = sizes.get(path)
    if (!sheet) return { problem: `o desenho "${source}" não existe ou não é um PNG.` }
    if (mark === source.length) return { path, sheet, left: 0, top: 0, ...sheet }

    // O recorte pedido, se há um.
    let crop: RegExpExecArray | null = null
    // O tamanho pedido, se há um.
    let size: RegExpExecArray | null = null

    // Um pedido por vez.
    for (const part of source.slice(mark + 1).split('&')) {
        // O que ele é, se é um dos dois.
        const [asCrop, asSize] = [CROP.exec(part), SIZE.exec(part)]
        if ((!asCrop && !asSize) || (asCrop && crop) || (asSize && size)) {
            return { problem: `o desenho "${source}" só aceita, depois do "?", um recorte=coluna,linha,largura,altura e um tamanho=pontos, juntos com "&".` }
        }
        crop ??= asCrop
        size ??= asSize
    }

    // O pedaço pedido, ou a imagem inteira.
    const [left, top, width, height] = crop ? crop.slice(1).map(Number) : [0, 0, sheet.width, sheet.height]
    if (width === 0 || height === 0 || left + width > sheet.width || top + height > sheet.height) {
        return { problem: `o recorte de "${source}" é vazio ou sai da imagem, que tem ${sheet.width} por ${sheet.height}.` }
    }
    return { path, sheet, left, top, width, height, ...(size && { size: Number(size[1]) }) }
}

// Se um desenho mostra a imagem inteira.
export function isWhole({ sheet, width, height }: Drawing): boolean {
    return width === sheet.width && height === sheet.height
}

// O caminho de um desenho dentro do site. Os da arte do jogo ficam em uma pasta só deles, e os do wiki, no mesmo lugar em que estão nele.
// O nome de um pedaço diz qual ele é, como "objeto-toca.8-16-16-16.png": cada pedaço de uma folha é um arquivo, e o resto dela não é publicado.
export function publishedPath(drawing: Drawing): string {
    // O que é do desenho.
    const { path, left, top, width, height } = drawing
    // O caminho da imagem inteira.
    const place = path.startsWith(ART) ? PUBLISHED_ART + path.slice(ART.length) : path
    return isWhole(drawing) ? place : place.replace(/\.png$/, `.${left}-${top}-${width}-${height}.png`)
}

// Quantas vezes um desenho é ampliado no quadro de dados: um número inteiro, para os pontos continuarem quadrados. Um maior que o quadro fica como é.
// Quando a página diz o tamanho, vale o mesmo do meio do texto.
export function portraitScale(drawing: Drawing): number {
    return drawing.size === undefined ? Math.max(1, Math.floor(PORTRAIT / longestSide(drawing))) : textScale(drawing)
}

// Quantas vezes um desenho é ampliado no meio do texto. Com um tamanho, ele fica como outro da mesma origem que tivesse esses pontos no maior lado:
// é assim que uma árvore, de 35, e uma toca, de 16, ficam iguais em uma lista. A ampliação pode então não ser inteira.
export function textScale(drawing: Drawing): number {
    // Quanto a origem dele é ampliada.
    const scale = drawing.path.startsWith(ART) ? TEXT_SCALE : 1
    return drawing.size === undefined ? scale : (scale * drawing.size) / longestSide(drawing)
}

// Quantas vezes um desenho é ampliado para virar um ícone. Se ele é grande demais para isso, responde indefinido.
// O tamanho escrito na página do desenho não vale aqui: o ícone aparece nas outras.
export function iconScale(drawing: Drawing): number | undefined {
    // O maior lado dele.
    const side = longestSide(drawing)
    if (side > ICON) return undefined
    return side > SMALL ? 1 : 2
}

// O maior lado do pedaço de um desenho que aparece, em pontos da imagem.
function longestSide({ width, height }: Drawing): number {
    return Math.max(width, height)
}
