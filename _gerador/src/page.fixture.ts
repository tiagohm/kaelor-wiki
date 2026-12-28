// O texto de um arquivo do wiki, com o cabeçalho que toda página tem. Um campo dado como indefinido sai do cabeçalho.
export function pageSource(body: string, fields: Readonly<Record<string, string | undefined>> = {}): string {
    // Os campos comuns, com os do teste por cima.
    const all = { id: 'CRI-001', nome: 'Lebre', tipo: 'Criatura', texto: 'em vigor', conferido: '2026-12-28', ...fields }
    // Uma linha para cada campo que ficou.
    const header = Object.entries(all).flatMap(([name, value]) => (value === undefined ? [] : `${name}: ${value}`))
    return `---\n${header.join('\n')}\n---\n\n${body}\n`
}
