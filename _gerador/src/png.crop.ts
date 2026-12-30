import { deflateSync, inflateSync } from 'node:zlib'
import { pngSize, type PictureSize } from './png.size'

// Um pedaço de uma imagem, em pontos dela.
export interface Piece extends PictureSize {
    // Onde ele começa.
    readonly left: number
    // O mesmo, na vertical.
    readonly top: number
}

// Quantos bytes tem um ponto, pelo tipo de cor que o cabeçalho diz: tons de cinza, cores, paleta, e os dois primeiros com transparência.
const POINT_BYTES: Readonly<Record<number, number>> = { 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 }

// Os blocos de que as cores dependem, que o pedaço também leva. Os outros falam do arquivo inteiro, como quem o fez, e não valem para ele.
const COLOR_CHUNKS: ReadonlySet<string> = new Set(['PLTE', 'tRNS', 'gAMA', 'cHRM', 'sRGB', 'iCCP'])

// Quantos bytes a assinatura do arquivo ocupa.
const SIGNATURE_BYTES = 8

// Onde o conteúdo do cabeçalho começa e acaba no arquivo.
const HEADER = { start: 16, end: 29 } as const

// Quantos bytes um bloco tem além do conteúdo: o tamanho e o nome, antes dele, e a conta que o confere, depois.
const CHUNK_EXTRA = 12

// Um bloco do arquivo, com o tamanho, o nome e a conta que confere os dois últimos.
function chunk(name: string, body: Uint8Array): Uint8Array {
    // O bloco inteiro.
    const bytes = new Uint8Array(body.length + CHUNK_EXTRA)
    // Quem escreve os números, com o byte maior primeiro.
    const view = new DataView(bytes.buffer)
    view.setUint32(0, body.length)
    bytes.set(Buffer.from(name, 'latin1'), 4)
    bytes.set(body, 8)
    view.setUint32(body.length + 8, Bun.hash.crc32(bytes.subarray(4, body.length + 8)))
    return bytes
}

// O que somar a um byte para ter o valor dele, pelo filtro da linha: nada, o ponto da esquerda, o de cima, a média dos dois,
// ou o vizinho mais perto de "esquerda + cima - canto", que é o filtro Paeth.
function predicted(filter: number, left: number, above: number, corner: number): number {
    if (filter === 0) return 0
    if (filter === 1) return left
    if (filter === 2) return above
    if (filter === 3) return (left + above) >> 1
    if (filter !== 4) throw new Error(`o PNG tem uma linha com o filtro ${filter}, que não existe.`)
    // A distância de cada vizinho.
    const [toLeft, toAbove, toCorner] = [Math.abs(above - corner), Math.abs(left - corner), Math.abs(left + above - 2 * corner)]
    if (toLeft <= toAbove && toLeft <= toCorner) return left
    return toAbove <= toCorner ? above : corner
}

// Recorta um PNG, sem mudar nenhum ponto do pedaço. Assim, o resto de uma folha de arte não vai para o site.
// O Bun não sabe recortar, e só esta função não vale uma dependência.
export function cropPng(file: Uint8Array, { left, top, width, height }: Piece): Uint8Array {
    // O tamanho da imagem inteira.
    const whole = pngSize(file)
    if (!whole) throw new Error('o arquivo não é um PNG.')
    if (width < 1 || height < 1 || left < 0 || top < 0 || left + width > whole.width || top + height > whole.height) {
        throw new Error(`o pedaço é vazio ou sai da imagem, que tem ${whole.width} por ${whole.height}.`)
    }
    // Quantos bits cada cor tem, o tipo de cor e se as linhas vêm fora de ordem.
    const [depth, color, , , interlaced] = file.subarray(HEADER.start + 8, HEADER.end)
    // Quantos bytes tem um ponto.
    const point = POINT_BYTES[color]
    if (depth !== 8 || interlaced !== 0 || point === undefined) throw new Error('só dá para recortar um PNG de 8 bits por cor e sem entrelaçamento.')

    // Os blocos das cores, já prontos, e os pontos ainda comprimidos.
    const [colors, packed]: [Uint8Array[], Uint8Array[]] = [[], []]
    // Leitor do tamanho de cada bloco.
    const view = new DataView(file.buffer, file.byteOffset, file.byteLength)
    // Um bloco por vez.
    for (let at = SIGNATURE_BYTES; at + CHUNK_EXTRA <= file.length; at += view.getUint32(at) + CHUNK_EXTRA) {
        // O nome e o conteúdo dele.
        const [name, body] = [Buffer.from(file.subarray(at + 4, at + 8)).toString('latin1'), file.subarray(at + 8, at + 8 + view.getUint32(at))]
        if (name === 'IDAT') packed.push(body)
        else if (COLOR_CHUNKS.has(name)) colors.push(chunk(name, body))
    }

    // As linhas da imagem, cada uma com o filtro dela no primeiro byte.
    const rows = inflateSync(Buffer.concat(packed))
    // Quantos bytes uma linha ocupa, com o filtro.
    const pace = whole.width * point + 1
    if (rows.length !== pace * whole.height) throw new Error('o PNG não tem todos os pontos que o tamanho dele pede.')
    // As linhas do pedaço. Ficam sem filtro, que em uma imagem de poucas cores só aumentaria o arquivo.
    const cut = new Uint8Array((width * point + 1) * height)

    // Cada linha depende da de cima, e por isso são lidas desde a primeira. As de baixo do pedaço não importam.
    for (let y = 0; y < top + height; y++) {
        // Onde os pontos da linha começam.
        const start = y * pace + 1
        // O filtro dela.
        const filter = rows[start - 1]
        // Cada byte volta ao valor de verdade, no mesmo lugar. A soma dá a volta em 256 sozinha. Fora da imagem, os vizinhos valem zero.
        for (let x = 0; x < pace - 1; x++) {
            // O ponto da esquerda e o de cima, e o que fica entre os dois.
            const before = x < point ? 0 : rows[start + x - point]
            const above = y === 0 ? 0 : rows[start + x - pace]
            const corner = x < point || y === 0 ? 0 : rows[start + x - pace - point]
            rows[start + x] += predicted(filter, before, above, corner)
        }
        if (y >= top) cut.set(rows.subarray(start + left * point, start + (left + width) * point), (y - top) * (width * point + 1) + 1)
    }

    // O cabeçalho da imagem inteira, com o tamanho do pedaço. É uma cópia mesmo de um Buffer, em que "slice" daria a memória da própria imagem.
    const header = Uint8Array.from(file.subarray(HEADER.start, HEADER.end))
    // Quem escreve o tamanho nele.
    const size = new DataView(header.buffer)
    size.setUint32(0, width)
    size.setUint32(4, height)

    return Buffer.concat([
        file.subarray(0, SIGNATURE_BYTES),
        chunk('IHDR', header),
        ...colors,
        chunk('IDAT', deflateSync(cut, { level: 9 })),
        chunk('IEND', new Uint8Array()),
    ])
}
