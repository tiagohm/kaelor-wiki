import { expect, test } from 'bun:test'
import { unaccented } from './unaccented'

test.each([
    ['Ações', 'acoes'],
    ['LÂMINA à pé', 'lamina a pe'],
    ['a\u0301gil', 'agil'],
    ['', ''],
])('"%s" sem acentos é "%s"', (text, plain) => {
    expect(unaccented(text)).toBe(plain)
})
