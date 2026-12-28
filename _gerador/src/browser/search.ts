import { search, type SearchEntry } from './search.rules'

declare global {
    // As páginas do site. Vêm de pages.js, que o gerador escreve: assim, a busca funciona também com o site aberto direto do disco.
    // oxlint-disable-next-line no-var
    var WIKI_PAGES: readonly SearchEntry[]
}

// A caixa da busca, que fica escondida até este script chegar.
const box = document.querySelector<HTMLElement>('.search')
// O campo em que se digita.
const field = box?.querySelector('input')
// A lista dos resultados.
const list = box?.querySelector('ul')

if (box && field && list) {
    // O caminho da página até a raiz do site.
    const root = box.dataset.root ?? ''

    // Mostra o que responde ao que está digitado.
    const show = (): void => {
        // As páginas achadas.
        const results = search(globalThis.WIKI_PAGES, field.value)
        list.replaceChildren(
            ...results.map(({ title, note, address }) => {
                // O link de um resultado, com o identificador em outra linha.
                const [item, link, small] = [document.createElement('li'), document.createElement('a'), document.createElement('small')]
                link.href = root + address
                small.textContent = note
                link.append(title, small)
                item.append(link)
                return item
            }),
        )

        // Uma busca sem resposta diz isso, em vez de não mostrar nada.
        if (results.length === 0 && field.value.trim() !== '') {
            // A linha do aviso.
            const nothing = document.createElement('li')
            nothing.textContent = 'Nenhuma página com esse nome ou ID.'
            list.append(nothing)
        }

        list.hidden = list.childElementCount === 0
    }

    box.hidden = false
    field.addEventListener('input', show)
    field.addEventListener('focus', show)
    box.addEventListener('keydown', ({ key }) => {
        // O primeiro resultado.
        const first = list.querySelector('a')
        if (key === 'Enter' && document.activeElement === field && first) first.click()
        if (key === 'Escape') {
            list.hidden = true
            field.blur()
        }
    })
    // Um clique ou o Tab para fora da busca a fecha. O clique em uma regra da própria página também.
    document.addEventListener('click', ({ target }) => {
        if (target !== field) list.hidden = true
    })
    box.addEventListener('focusout', ({ relatedTarget }) => {
        if (relatedTarget instanceof Node && !box.contains(relatedTarget)) list.hidden = true
    })
}
