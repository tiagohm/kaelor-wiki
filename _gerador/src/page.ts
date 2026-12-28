// Um desenho citado por uma página.
export interface Picture {
    // O que o desenho mostra.
    readonly alt: string
    // Caminho dele, como está escrito na página.
    readonly source: string
}

// Uma linha do quadro de dados.
export interface Fact {
    // O que a linha diz, como "Vida".
    readonly label: string
    // O valor, em Markdown.
    readonly value: string
}

// Uma página do wiki, separada nas partes que o site mostra em lugares diferentes (GUIA.md, seção 2). Os textos continuam em Markdown.
export interface WikiPage {
    // Caminho do arquivo dentro do wiki, como "criaturas/carrapicho.md".
    readonly path: string
    // Identificador, como "CRI-008". Só o início não tem um.
    readonly id: string | undefined
    // Nome da coisa.
    readonly name: string
    // O tipo dela, como "Criatura".
    readonly kind: string
    // Se o texto já está em vigor, e não é mais um rascunho.
    readonly approved: boolean
    // O dia em que a página foi comparada com o jogo, como "2026-12-28".
    readonly checked: string
    // A frase que diz o que a coisa é.
    readonly lead: string
    // O desenho do alto da página.
    readonly picture: Picture | undefined
    // O que se diz do desenho, logo abaixo dele.
    readonly pictureNote: string | undefined
    // O quadro de dados.
    readonly facts: readonly Fact[]
    // As seções, sem o Roadmap.
    readonly body: string
    // As linhas do Roadmap, se há um.
    readonly roadmap: string | undefined
    // Os números das regras, como "R7", na ordem em que aparecem. Um número repetido aparece duas vezes.
    readonly rules: readonly string[]
}

// O cabeçalho entre as duas linhas de traços, e o resto do arquivo.
const FILE = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/

// Um desenho sozinho em um parágrafo.
const PICTURE = /^!\[([^\]]*)\]\(([^)]+)\)$/

// O número que abre uma regra, em uma lista ou na primeira célula de uma tabela (GUIA.md, seção 3).
const RULE = /^(?:- |\d+\. |\| *)\*\*(R\d+)\.\*\*/gm

// O título que abre o Roadmap.
const ROADMAP = '\n## Roadmap\n'

// Os campos do cabeçalho de uma página, pelo nome.
function readFields(source: string): ReadonlyMap<string, string> {
    // Os campos já lidos.
    const fields = new Map<string, string>()

    // Um campo por linha.
    for (const line of source.split('\n')) {
        // Onde acaba o nome do campo.
        const colon = line.indexOf(':')
        if (colon > 0) fields.set(line.slice(0, colon).trim(), line.slice(colon + 1).trim())
    }

    return fields
}

// As linhas de um quadro de dados, sem o título e o traço que o abrem.
function readFacts(table: string): readonly Fact[] {
    return table
        .split('\n')
        .slice(2)
        .map((row) => {
            // As células da linha, sem as barras das pontas. Uma barra escapada faz parte do texto.
            const [label, value] = row
                .replace(/^\|/, '')
                .replace(/\|$/, '')
                .split(/(?<!\\)\|/)
            return { label: label.trim(), value: (value ?? '').trim() }
        })
}

// Lê uma página do wiki. Um arquivo sem o cabeçalho, ou sem um campo que o site mostra, é recusado com erro.
export function parsePage(path: string, source: string): WikiPage {
    // O cabeçalho e o resto, com a quebra de linha do Windows trocada pela comum.
    const parts = FILE.exec(source.replaceAll('\r\n', '\n'))
    if (!parts) throw new Error(`${path}: falta o cabeçalho entre as duas linhas ---.`)
    // Os campos do cabeçalho.
    const fields = readFields(parts[1])
    // O valor de um campo que toda página tem.
    const field = (name: string): string => {
        // O valor escrito na página.
        const value = fields.get(name)
        if (!value) throw new Error(`${path}: falta o campo "${name}" no cabeçalho.`)
        return value
    }

    // Tudo o que vem depois do cabeçalho, com uma linha vazia no fim, para um título na última linha também valer.
    const text = `\n${parts[2].trim()}\n`
    // Onde o Roadmap começa, ou o fim do texto.
    const end = text.includes(ROADMAP) ? text.indexOf(ROADMAP) : text.length
    // O texto sem o Roadmap.
    const main = text.slice(0, end)
    // Onde a primeira seção começa, ou o fim do texto.
    const start = main.includes('\n## ') ? main.indexOf('\n## ') : main.length

    // O que se acha antes da primeira seção.
    let [lead, picture, pictureNote, facts]: [string | undefined, Picture | undefined, string | undefined, readonly Fact[]] = [
        undefined,
        undefined,
        undefined,
        [],
    ]
    // O que vem antes da primeira seção e não tem lugar próprio na página.
    const rest: string[] = []

    // Um bloco por vez, separado do outro por uma linha vazia.
    for (const block of main
        .slice(0, start)
        .trim()
        .split(/\n\s*\n/)) {
        // O desenho do bloco, se ele é só isso.
        const drawing = PICTURE.exec(block)

        // O nome da página já vem do cabeçalho.
        if (block.startsWith('# ')) continue
        if (drawing && !picture) picture = { alt: drawing[1], source: drawing[2] }
        else if (picture && lead === undefined && /^_[^_]+_$/.test(block)) pictureNote = block.slice(1, -1)
        else if (/^\| *Dado *\|/.test(block)) facts = readFacts(block)
        else if (lead === undefined) lead = block
        else rest.push(block)
    }

    return {
        path,
        id: fields.get('id'),
        name: field('nome'),
        kind: field('tipo'),
        approved: field('texto') === 'em vigor',
        checked: field('conferido'),
        lead: lead ?? '',
        picture,
        pictureNote,
        facts,
        body: [...rest, main.slice(start).trim()].join('\n\n').trim(),
        roadmap: end < text.length ? text.slice(end + ROADMAP.length).trim() : undefined,
        rules: [...main.matchAll(RULE)].map(([, rule]) => rule),
    }
}
