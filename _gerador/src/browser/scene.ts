import grass from '@kaelor/art/chao-relva.png'
import oak from '@kaelor/art/objeto-carvalho.png'
import { grassAt, poseAt, stillPose, type Cell, type Scene } from './scene.rules'
import { SCENES } from './scenes'

// Lado de um quadrado, em pixels da arte.
const TILE = 16

// Quantas linhas de quadrados a cena mostra.
const ROWS = 6

// Lado da célula de uma criatura e a linha da folha em que ela olha para a direita (SPRITES/criaturas, seção 1).
const CREATURE = { size: 32, row: 2 } as const

// A partir de quantas colunas a cena ganha os carvalhos das pontas. Em uma tela estreita, eles cairiam por cima dos outros.
const WIDE = 18

// Os carvalhos das pontas, contados da beira esquerda ou, com um número negativo, da direita.
const EDGES = [
    { x: 1, y: 1, column: 0 },
    { x: -2, y: 2, column: 3 },
    { x: -4, y: 5, column: 1 },
] as const

// Carrega uma imagem. As folhas vêm dentro do próprio script.
async function load(url: string): Promise<HTMLImageElement> {
    // A imagem, que só serve depois de pronta.
    const image = new Image()
    image.src = url
    await image.decode()
    return image
}

// Uma camada da cena, do tamanho da tela dela, com o que não se mexe.
function layer(width: number, paint: (context: CanvasRenderingContext2D) => void): HTMLCanvasElement {
    // A imagem da camada.
    const canvas = document.createElement('canvas')
    canvas.width = width
    canvas.height = ROWS * TILE
    // Onde ela é pintada.
    const context = canvas.getContext('2d')
    if (context) paint(context)
    return canvas
}

// Mostra uma cena em uma tela, com a legenda do momento em um texto ao lado.
async function play(canvas: HTMLCanvasElement, caption: HTMLElement, scene: Scene): Promise<void> {
    // Onde a cena é pintada.
    const context = canvas.getContext('2d')
    if (!context) return
    // Todas as folhas da cena, sem repetição.
    const urls = [...new Set([grass, oak, ...scene.props.map(({ image }) => image), ...scene.steps.flatMap(({ image }) => image ?? [])])]
    // As imagens, pelo endereço.
    const images = new Map(await Promise.all(urls.map(async (url) => [url, await load(url)] as const)))
    // Se o leitor pediu menos movimento ao sistema.
    const calm = matchMedia('(prefers-reduced-motion: reduce)')
    // O que fica atrás e na frente da criatura, repintado quando a janela muda de largura.
    let [behind, ahead]: [HTMLCanvasElement | undefined, HTMLCanvasElement | undefined] = [undefined, undefined]
    // A coluna do centro da cena.
    let center = 0
    // A hora em que a cena começou.
    let began: number | undefined

    // Pinta uma coisa parada: o pé dela fica na beira de baixo do quadrado, e o meio, no meio dele.
    const stand = (target: CanvasRenderingContext2D, { image, size, column }: Cell, x: number, y: number): void => {
        // A folha, já carregada.
        const sheet = images.get(image)
        if (sheet) target.drawImage(sheet, column * size, 0, size, size, x * TILE + (TILE - size) / 2, (y + 1) * TILE - size, size, size)
    }

    // Repinta o que não se mexe, com a escala que cabe na janela.
    const fit = (): void => {
        // Quantos pixels da tela cada ponto da arte ocupa: um número inteiro, porque a folha de estilo dá à cena uma altura múltipla da dela.
        const zoom = canvas.clientHeight / (ROWS * TILE)
        // Largura da cena, em pixels da arte.
        const width = Math.ceil(canvas.clientWidth / zoom)
        // Quantas colunas cabem inteiras.
        const columns = Math.floor(width / TILE)
        canvas.width = width
        canvas.height = ROWS * TILE
        center = Math.floor(columns / 2)
        // As coisas paradas, das mais altas às mais baixas, para a de baixo cobrir a de cima.
        const props = [
            ...scene.props.map((prop) => ({ prop, x: prop.x + center })),
            ...(columns < WIDE ? [] : EDGES).map(({ x, y, column }) => ({ prop: { image: oak, size: 48, column, x, y }, x: x < 0 ? columns + x : x })),
        ].sort((a, b) => a.prop.y - b.prop.y)

        behind = layer(width, (target) => {
            // A folha da relva.
            const ground = images.get(grass)
            if (!ground) return
            // Um quadrado de relva por vez.
            for (let y = 0; y < ROWS; y++) {
                for (let x = 0; x <= columns; x++) target.drawImage(ground, grassAt(x, y) * TILE, 0, TILE, TILE, x * TILE, y * TILE, TILE, TILE)
            }
            for (const { prop, x } of props) if (prop.y <= scene.lane) stand(target, prop, x, prop.y)
        })
        ahead = layer(width, (target) => {
            for (const { prop, x } of props) if (prop.y > scene.lane) stand(target, prop, x, prop.y)
        })
    }

    // Pinta um instante e pede o próximo.
    const draw = (now: number): void => {
        began ??= now
        // O que a cena mostra agora.
        const { step, x, frame } = calm.matches ? stillPose(scene) : poseAt(scene, now - began)
        if (behind) context.drawImage(behind, 0, 0)
        // A folha da criatura, se ela aparece.
        const sheet = images.get(step.image ?? '')
        if (sheet) {
            // Lado da célula dela.
            const { size, row } = CREATURE
            // O pé dela fica dois pontos acima da beira do quadrado.
            const [left, top] = [Math.round((x + center) * TILE + (TILE - size) / 2), scene.lane * TILE - 12]
            context.drawImage(sheet, frame * size, row * size, size, size, left, top, size, size)
        }
        if (ahead) context.drawImage(ahead, 0, 0)
        if (caption.textContent !== step.caption) caption.textContent = step.caption
        if (!calm.matches) requestAnimationFrame(draw)
    }

    new ResizeObserver(() => {
        fit()
        if (calm.matches) draw(0)
    }).observe(canvas)
    // Quem liga ou desliga o movimento com a página aberta vê a mudança na hora.
    calm.addEventListener('change', () => requestAnimationFrame(draw))
    requestAnimationFrame(draw)
}

// Este script não é um módulo, e por isso não pode esperar as imagens fora de uma função.
document.addEventListener('DOMContentLoaded', () => {
    // A tela da cena e a legenda dela.
    const [canvas, caption] = [document.querySelector<HTMLCanvasElement>('canvas[data-scene]'), document.querySelector<HTMLElement>('.caption')]
    // A cena da página.
    const scene = SCENES[canvas?.dataset.scene ?? '']
    if (canvas && caption && scene) void play(canvas, caption, scene)
})
