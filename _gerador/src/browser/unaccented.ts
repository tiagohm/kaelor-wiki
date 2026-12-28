// Um texto em minúsculas e sem acentos, para comparar nomes e para formar endereços.
export function unaccented(text: string): string {
    return text.normalize('NFD').replaceAll(/\p{M}/gu, '').toLowerCase()
}
