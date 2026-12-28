import { describe, expect, test } from 'bun:test'
import { parsePage } from './page'
import { pageSource } from './page.fixture'

// Uma página com todas as partes que o guia descreve.
const WHOLE = pageSource(`# Lebre

![Lebre parada](../imagens/lebre.png)

_Desenho de estudo._

Fica imóvel e corre para a toca.

| Dado | Valor                      |
| ---- | -------------------------- |
| Vida | 15                         |
| Onde | [Bosque](../mundo/x.md) \\| perto |

Um parágrafo solto.

## O que ela faz

- **R1.** Come.
- **R3.** Foge.

| Quando          | O quê |
| --------------- | ----- |
| **R2.** À noite | Dorme |

1. **R4.** Um passo.

## Roadmap

- **M1 · Planejado.** Ouve (R3).`)

describe('leitura de uma página', () => {
    test('separa cada parte da página', () => {
        // A página lida.
        const page = parsePage('criaturas/lebre.md', WHOLE)
        expect(page).toMatchObject({
            path: 'criaturas/lebre.md',
            id: 'CRI-001',
            name: 'Lebre',
            kind: 'Criatura',
            approved: true,
            checked: '2026-12-28',
            lead: 'Fica imóvel e corre para a toca.',
            picture: { alt: 'Lebre parada', source: '../imagens/lebre.png' },
            pictureNote: 'Desenho de estudo.',
            facts: [
                { label: 'Vida', value: '15' },
                { label: 'Onde', value: '[Bosque](../mundo/x.md) \\| perto' },
            ],
            roadmap: '- **M1 · Planejado.** Ouve (R3).',
        })
        expect(page.body).toStartWith('Um parágrafo solto.\n\n## O que ela faz\n')
        expect(page.body).toEndWith('1. **R4.** Um passo.')
    })

    test('acha as regras das listas e das tabelas, na ordem em que aparecem, e não as que o texto só cita', () => {
        expect(parsePage('a.md', WHOLE).rules).toEqual(['R1', 'R3', 'R2', 'R4'])
    })

    test('uma regra repetida aparece duas vezes, para quem monta o site poder avisar', () => {
        expect(parsePage('a.md', pageSource('# A\n\nB\n\n## C\n\n- **R1.** D\n- **R1.** E')).rules).toEqual(['R1', 'R1'])
    })

    test('dá o mesmo resultado com a quebra de linha do Windows', () => {
        expect(parsePage('a.md', WHOLE.replaceAll('\n', '\r\n'))).toEqual(parsePage('a.md', WHOLE))
    })

    test('uma página só com o nome e a frase não tem quadro, desenho, seções nem Roadmap', () => {
        expect(parsePage('a.md', pageSource('# A\n\nUma frase.'))).toMatchObject({
            lead: 'Uma frase.',
            picture: undefined,
            pictureNote: undefined,
            facts: [],
            body: '',
            roadmap: undefined,
            rules: [],
        })
    })

    test('uma página sem nada depois do cabeçalho também é lida', () => {
        expect(parsePage('a.md', pageSource(''))).toMatchObject({ lead: '', body: '', roadmap: undefined })
    })

    test('o Roadmap pode vir logo depois da frase, e ficar vazio', () => {
        expect(parsePage('a.md', pageSource('# A\n\nB\n\n## Roadmap'))).toMatchObject({ lead: 'B', body: '', roadmap: '' })
    })

    test('um segundo desenho do alto da página fica no texto', () => {
        expect(parsePage('a.md', pageSource('# A\n\n![1](1.png)\n\nB\n\n![2](2.png)'))).toMatchObject({
            picture: { source: '1.png' },
            body: '![2](2.png)',
        })
    })

    test('um rascunho não está em vigor', () => {
        expect(parsePage('a.md', pageSource('# A', { texto: 'rascunho' })).approved).toBe(false)
    })

    test('um valor do cabeçalho pode ter dois-pontos', () => {
        expect(parsePage('a.md', pageSource('# A', { nome: 'A: o começo' })).name).toBe('A: o começo')
    })

    test('só o identificador pode faltar no cabeçalho', () => {
        expect(parsePage('index.md', pageSource('# A', { id: undefined })).id).toBeUndefined()
        for (const name of ['nome', 'tipo', 'texto', 'conferido']) {
            expect(() => parsePage('a/b.md', pageSource('# A', { [name]: undefined }))).toThrow(`a/b.md: falta o campo "${name}"`)
        }
    })

    test('recusa um arquivo sem cabeçalho, dizendo qual é', () => {
        expect(() => parsePage('a/b.md', '# A\n')).toThrow('a/b.md: falta o cabeçalho')
        expect(() => parsePage('a/b.md', '')).toThrow('a/b.md: falta o cabeçalho')
    })
})
