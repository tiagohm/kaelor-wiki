import { deflateSync, inflateSync } from 'node:zlib'

// Uma imagem dos testes, ponto a ponto.
export interface Pixels {
    // Largura.
    readonly width: number
    // Altura.
    readonly height: number
    // O tipo de cor do PNG: 0, 2, 3, 4 ou 6.
    readonly color: number
    // Quantos bytes tem um ponto.
    readonly point: number
    // Os bytes de todos os pontos, linha por linha.
    readonly bytes: Uint8Array
}

// Um bloco de um PNG, com o nome e o conteúdo.
export type Chunk = readonly [name: string, body: Uint8Array]

// A assinatura de um PNG.
const SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]

// Junta os blocos em um arquivo.
export function pngOf(chunks: readonly Chunk[]): Uint8Array {
    return Buffer.concat([
        Buffer.from(SIGNATURE),
        ...chunks.flatMap(([name, body]) => {
            // O nome e o conteúdo, que a conta do fim confere, e os dois números em volta deles.
            const [named, length, check] = [Buffer.concat([Buffer.from(name, 'latin1'), body]), Buffer.alloc(4), Buffer.alloc(4)]
            length.writeUInt32BE(body.length)
            check.writeUInt32BE(Bun.hash.crc32(named))
            return [length, named, check]
        }),
    ])
}

// Separa os blocos de um arquivo, e confere a conta de cada um.
export function chunksOf(file: Uint8Array): readonly Chunk[] {
    // Leitor dos números.
    const buffer = Buffer.from(file)
    // Os blocos lidos.
    const chunks: Chunk[] = []
    // Um bloco por vez.
    for (let at = SIGNATURE.length; at < buffer.length;) {
        // Onde o conteúdo acaba.
        const end = at + 8 + buffer.readUInt32BE(at)
        if (buffer.readUInt32BE(end) !== Bun.hash.crc32(buffer.subarray(at + 4, end))) throw new Error('A conta de um bloco não confere.')
        chunks.push([buffer.toString('latin1', at + 4, at + 8), buffer.subarray(at + 8, end)])
        at = end + 4
    }
    return chunks
}

// O cabeçalho de um PNG.
export function headerOf(width: number, height: number, color: number, depth = 8, interlaced = 0): Uint8Array {
    // Os dois tamanhos e as cinco opções.
    const header = Buffer.from([0, 0, 0, 0, 0, 0, 0, 0, depth, color, 0, 0, interlaced])
    header.writeUInt32BE(width)
    header.writeUInt32BE(height, 4)
    return header
}

// Os pontos de uma imagem com um filtro em cada linha, do modo mais direto: cada byte é escrito como a diferença do que o filtro prevê.
export function packed({ width, height, point, bytes }: Pixels, filterOf: (y: number) => number): Uint8Array {
    // Quantos bytes tem uma linha.
    const pace = width * point
    // Um byte da imagem, ou zero fora dela.
    const at = (x: number, y: number): number => (x < 0 || y < 0 ? 0 : bytes[y * pace + x])
    // O vizinho que o filtro 4 escolhe. No empate, vale a ordem: esquerda, cima e canto.
    const nearest = (left: number, above: number, corner: number): number =>
        [left, above, corner].toSorted((a, b) => Math.abs(left + above - corner - a) - Math.abs(left + above - corner - b))[0]
    // As linhas escritas.
    const rows: number[] = []
    for (let y = 0; y < height; y++) {
        // O filtro da linha.
        const filter = filterOf(y)
        rows.push(filter)
        for (let x = 0; x < pace; x++) {
            // Os três vizinhos.
            const [left, above, corner] = [at(x - point, y), at(x, y - 1), at(x - point, y - 1)]
            rows.push((at(x, y) - ([0, left, above, Math.floor((left + above) / 2), nearest(left, above, corner)][filter] ?? 0)) & 255)
        }
    }
    return deflateSync(Uint8Array.from(rows))
}

// Uma imagem em um arquivo PNG, sem filtro nas linhas.
export function encoded(pixels: Pixels): Uint8Array {
    return pngOf([
        ['IHDR', headerOf(pixels.width, pixels.height, pixels.color)],
        ['IDAT', packed(pixels, () => 0)],
        ['IEND', new Uint8Array()],
    ])
}

// O tamanho e os pontos de um PNG que não usa filtros, como os que o gerador escreve.
export function decoded(file: Uint8Array): Omit<Pixels, 'color' | 'point'> {
    // Os blocos dele, pelo nome.
    const chunks = new Map(chunksOf(file))
    // O cabeçalho e as linhas.
    const [header, rows] = [Buffer.from(chunks.get('IHDR') ?? []), inflateSync(chunks.get('IDAT') ?? new Uint8Array())]
    // O tamanho, e quantos bytes tem uma linha, com o filtro.
    const [width, height] = [header.readUInt32BE(0), header.readUInt32BE(4)]
    const pace = rows.length / height
    if (rows.some((byte, index) => index % pace === 0 && byte !== 0)) throw new Error('Uma linha tem filtro.')
    return { width, height, bytes: Uint8Array.from(rows.filter((_, index) => index % pace !== 0)) }
}
