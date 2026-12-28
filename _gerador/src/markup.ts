// Um trecho de HTML pronto. O que não é um destes é texto comum, e sai escapado.
export class Markup {
    constructor(
        // O HTML do trecho.
        readonly text: string,
    ) {}
}

// O que pode entrar em um modelo de HTML. O indefinido não deixa nada no lugar.
type Value = string | number | Markup | readonly Markup[] | undefined

// O HTML de um valor posto em um modelo.
function textOf(value: Value): string {
    if (value === undefined) return ''
    if (value instanceof Markup) return value.text
    return typeof value === 'object' ? value.map(({ text }) => text).join('') : Bun.escapeHTML(value)
}

// Monta um trecho de HTML a partir de um modelo. Todo texto posto nele é escapado, e só outro trecho pronto entra como está.
export function html(parts: TemplateStringsArray, ...values: readonly Value[]): Markup {
    return new Markup(parts.map((part, index) => part + textOf(values[index])).join(''))
}
