import { join } from 'node:path'

// A pasta do wiki.
const WIKI = join(import.meta.dir, '../..')

// A pasta da arte, ao lado da do wiki.
const ART = join(WIKI, '../art')

// A pasta do site.
const OUTPUT = join(import.meta.dir, '../dist')

// Sem a arte, o gerador nem carrega, porque as cenas a importam. Um submódulo que ainda não foi baixado é uma pasta vazia.
if (!(await Bun.file(join(ART, 'package.json')).exists())) {
    console.error(`A arte não está em ${ART}. No jogo, baixe-a com "git submodule update --init". Fora dele, clone o kaelor-art nessa pasta.`)
    process.exit(1)
}

// O gerador, carregado só depois da conferência.
const { generate } = await import('./generate')
// O que ele fez.
const { pages, problems } = await generate(WIKI, OUTPUT)

console.log(`${pages} páginas em ${join(OUTPUT, 'index.html')}`)
if (problems.length > 0) {
    console.error(`\n${problems.length} problemas nas páginas:\n${problems.map((problem) => `- ${problem}`).join('\n')}`)
    // Quem publicar o site por um comando não segue adiante.
    process.exitCode = 1
}
