import grass from '@kaelor/art/chao-relva.png'
import hareFlee from '@kaelor/art/CRI-001-lebre-correndo.png'
import hareWary from '@kaelor/art/CRI-001-lebre-orelhas-baixas.png'
import hareIdle from '@kaelor/art/CRI-001-lebre-parado.png'
import burrClosed from '@kaelor/art/CRI-008-carrapicho-fechado.png'
import burrIdle from '@kaelor/art/CRI-008-carrapicho-parado.png'
import burrStuck from '@kaelor/art/CRI-008-carrapicho-preso.png'
import burrRoll from '@kaelor/art/CRI-008-carrapicho-rolando.png'
import bush from '@kaelor/art/objeto-amoreira.png'
import oak from '@kaelor/art/objeto-carvalho.png'
import burrow from '@kaelor/art/objeto-toca.png'
import { GRASS_KINDS, type Cell, type Prop, type Scene } from './scene.rules'

// Quanto leva um quadrado a 200 de velocidade, em milissegundos: é o ritmo da rolada e o da lebre que corre (ACO-001 R1).
const FAST_TILE = 300

// Um carvalho, em uma das seis variações.
const oakAt = (x: number, y: number, column: number): Prop => ({ image: oak, size: 48, column, x, y })

// Uma amoreira com frutos.
const bushAt = (x: number, y: number): Prop => ({ image: bush, size: 32, column: 0, x, y })

// A relva do chão de todas as cenas, com a última variação dela.
export const GRASS: Cell = { image: grass, size: 16, column: GRASS_KINDS - 1 }

// Os carvalhos das pontas de todas as cenas, contados da beira esquerda ou, com um número negativo, da direita.
export const EDGES: readonly Prop[] = [oakAt(1, 1, 0), oakAt(-2, 2, 3), oakAt(-4, 5, 1)]

// As cenas que abrem as páginas, pelo identificador. Uma página que não está aqui fica sem cena.
// As legendas não dizem números: eles são das regras da página, que mudam sem a cena saber.
export const SCENES: Readonly<Record<string, Scene>> = {
    // A lebre fica imóvel, foge e some na toca (CRI-001 R4 a R7).
    'CRI-001': {
        lane: 3,
        still: 1,
        props: [{ image: burrow, size: 32, column: 0, x: 3, y: 3 }, bushAt(-5, 2), oakAt(-1, 1, 4), oakAt(6, 2, 2), oakAt(0, 5, 0)],
        steps: [
            { image: hareIdle, frames: 1, each: 1000, lasts: 1800, from: -3, to: -3, caption: 'Parada na relva, perto da toca.' },
            { image: hareWary, frames: 1, each: 1000, lasts: 2200, from: -3, to: -3, caption: 'Viu alguém: abaixa as orelhas e não se mexe.' },
            {
                image: hareFlee,
                frames: 4,
                each: FAST_TILE / 4,
                lasts: 6 * FAST_TILE,
                from: -3,
                to: 3,
                caption: 'Chegaram perto demais, e ela corre para a toca.',
            },
            { frames: 1, each: 1000, lasts: 1800, from: 3, to: 3, caption: 'Dentro da toca, ninguém a alcança.' },
        ],
    },
    // O carrapicho se fecha, rola, bate no carvalho e fica preso (CRI-008 R4, R7, R9 e R10).
    'CRI-008': {
        lane: 3,
        still: 3,
        props: [oakAt(3, 3, 1), oakAt(0, 1, 4), oakAt(7, 1, 2), bushAt(-5, 2), bushAt(5, 3), oakAt(-8, 5, 5), oakAt(1, 6, 0)],
        steps: [
            { image: burrIdle, frames: 1, each: 1000, lasts: 1000, from: -4, to: -4, caption: 'Viu alguém, e se vira para a pessoa.' },
            { image: burrClosed, frames: 1, each: 1000, lasts: 1000, from: -4, to: -4, caption: 'Fechou-se: é a hora de sair da linha dele.' },
            { image: burrRoll, frames: 4, each: 100, lasts: 6 * FAST_TILE, from: -4, to: 2, caption: 'Rola em linha reta sobre quem está nela.' },
            { image: burrStuck, frames: 2, each: 200, lasts: 3000, from: 2, to: 2, caption: 'Preso na árvore: a melhor hora de atacar.' },
            { image: burrIdle, frames: 1, each: 1000, lasts: 1600, from: 2, to: 2, caption: 'Soltou-se, e a luta continua.' },
        ],
    },
}
