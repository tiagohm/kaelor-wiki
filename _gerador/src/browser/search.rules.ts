import { unaccented } from './unaccented'

// O que a busca sabe de uma página.
export interface SearchEntry {
    // Identificador, como "CRI-008".
    readonly id: string
    // Nome da coisa.
    readonly name: string
    // O tipo dela, como "Criatura".
    readonly kind: string
    // Endereço da página, a partir da raiz do site.
    readonly address: string
    // Os números das regras dela, como "R7".
    readonly rules: readonly string[]
}

// Uma página achada.
export interface SearchResult {
    // O que o resultado diz: o nome da página e, se a busca a pediu, a regra.
    readonly title: string
    // O identificador e o tipo.
    readonly note: string
    // Endereço da página ou da regra, a partir da raiz do site.
    readonly address: string
}

// Quantos resultados aparecem de uma vez.
const LIMIT = 8

// Uma regra pedida pelo identificador da página, como "CRI-008 R7" ou "cri 8 r7". Os zeros do número podem faltar.
const RULE = /^(.+?)\s*\b(r\d+)$/

// Um texto sem acentos, em minúsculas, com um só espaço no lugar de hífens e espaços repetidos.
const plain = (text: string): string =>
    unaccented(text)
        .replaceAll(/[\s-]+/g, ' ')
        .trim()

// Quanto uma página responde ao que foi procurado: quanto menor, melhor. Indefinido se ela não responde.
function rankOf({ id, name }: SearchEntry, wanted: string): number | undefined {
    // O nome e o identificador, na forma em que são comparados.
    const [title, code] = [plain(name), plain(id)]
    // O identificador sem os zeros do começo do número, como "cri 8".
    const short = code.replace(/ 0+/, ' ')
    if (wanted === code || wanted === short || wanted === title) return 0
    if (title.startsWith(wanted)) return 1
    if (title.includes(` ${wanted}`)) return 2
    if (code.startsWith(wanted) || short.startsWith(wanted)) return 3
    return title.includes(wanted) || code.includes(wanted) ? 4 : undefined
}

// As páginas que respondem ao que foi procurado, por nome ou por identificador, da que melhor responde à pior.
export function search(entries: readonly SearchEntry[], text: string): readonly SearchResult[] {
    // O que foi digitado, na forma em que é comparado.
    const typed = plain(text)
    if (typed === '') return []
    // A regra pedida, se há uma, com o que veio antes dela.
    const [, before, rule] = RULE.exec(typed) ?? []
    // O número da regra, como as páginas o escrevem.
    const number = rule?.toUpperCase()

    return entries
        .flatMap((entry) => {
            // Uma regra só vale na página que a tem.
            const found = number !== undefined && entry.rules.includes(number) ? number : undefined
            // Quanto a página responde, com a regra ou sem ela.
            const rank = found === undefined ? rankOf(entry, typed) : rankOf(entry, before)
            return rank === undefined ? [] : [{ entry, rank, rule: found }]
        })
        .sort((a, b) => a.rank - b.rank || a.entry.name.localeCompare(b.entry.name, 'pt-BR'))
        .slice(0, LIMIT)
        .map(({ entry: { id, name, kind, address }, rule: found }) => ({
            title: found === undefined ? name : `${name}, ${found}`,
            note: `${id} · ${kind}`,
            address: found === undefined ? address : `${address}#${found.toLowerCase()}`,
        }))
}
