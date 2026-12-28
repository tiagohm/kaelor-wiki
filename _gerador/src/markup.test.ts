import { describe, expect, test } from 'bun:test'
import { html } from './markup'

describe('modelo de HTML', () => {
    test('escapa todo texto posto nele, também dentro de um atributo', () => {
        // Um texto que mudaria a página, se entrasse como está.
        const text = '"><script>&'
        expect(html`<p title="${text}">${text}</p>`.text).toBe('<p title="&quot;&gt;&lt;script&gt;&amp;">&quot;&gt;&lt;script&gt;&amp;</p>')
    })

    test('põe outro trecho pronto como está, sozinho ou em lista', () => {
        // Um trecho com um texto já escapado.
        const item = html`<li>${'a & b'}</li>`
        expect(html`${[item, item]}${item}`.text).toBe('<li>a &amp; b</li>'.repeat(3))
    })

    test('o indefinido e a lista vazia não deixam nada, e o zero aparece', () => {
        expect(html`[${undefined}${[]}${0}${''}]`.text).toBe('[0]')
    })
})
