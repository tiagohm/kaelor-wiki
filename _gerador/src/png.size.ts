// O tamanho de um desenho, em pixels.
export interface PictureSize {
    // Largura.
    readonly width: number
    // Altura.
    readonly height: number
}

// Os primeiros bytes de todo arquivo PNG, lidos como um número.
const SIGNATURE = 0x89504e470d0a1a0an

// Quantos bytes do arquivo é preciso ler para saber o tamanho.
export const PNG_HEADER = 24

// O tamanho de um PNG, lido do começo do arquivo: a largura e a altura ocupam 4 bytes cada, a partir do byte 16.
// Se os bytes não são de um PNG, responde indefinido.
export function pngSize(bytes: Uint8Array): PictureSize | undefined {
    if (bytes.byteLength < PNG_HEADER) return undefined
    // Leitor dos números do cabeçalho.
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength)
    return view.getBigUint64(0) === SIGNATURE ? { width: view.getUint32(16), height: view.getUint32(20) } : undefined
}
