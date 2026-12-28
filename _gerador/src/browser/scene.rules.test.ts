import { describe, expect, test } from 'bun:test'
import { grassAt, poseAt, stillPose, type Scene, type Step } from './scene.rules'
import { SCENES } from './scenes'

// Um momento parado, com o que o teste mudar.
const step = (changes: Partial<Step>): Step => ({ frames: 1, each: 100, lasts: 1000, from: 0, to: 0, caption: '', ...changes })

// Uma cena com uma espera e uma corrida de quatro quadrados.
const SCENE: Scene = {
    props: [],
    lane: 3,
    still: 1,
    steps: [step({ caption: 'espera' }), step({ caption: 'corre', lasts: 2000, from: -1, to: 3, frames: 4 })],
}

describe('momento da cena', () => {
    test('cada um começa no instante em que o anterior acaba', () => {
        expect(poseAt(SCENE, 0)).toMatchObject({ step: { caption: 'espera' }, x: 0, frame: 0 })
        expect(poseAt(SCENE, 999).step.caption).toBe('espera')
        expect(poseAt(SCENE, 1000)).toMatchObject({ step: { caption: 'corre' }, x: -1, frame: 0 })
    })

    test('a criatura anda em ritmo constante, e a animação se repete', () => {
        expect(poseAt(SCENE, 2000)).toMatchObject({ x: 1, frame: 2 })
        expect(poseAt(SCENE, 1250)).toMatchObject({ x: -0.5, frame: 2 })
        expect(poseAt(SCENE, 1400).frame).toBe(0)
    })

    test('recomeça depois do último, por mais tempo que passe', () => {
        expect(poseAt(SCENE, 3000)).toEqual(poseAt(SCENE, 0))
        expect(poseAt(SCENE, 3000 * 100_000 + 1500)).toEqual(poseAt(SCENE, 1500))
    })

    test('uma hora antes do começo vale como o começo', () => {
        expect(poseAt(SCENE, -50)).toEqual(poseAt(SCENE, 0))
    })

    test('quem pediu menos movimento vê o momento que a cena escolheu', () => {
        expect(stillPose(SCENE)).toMatchObject({ step: { caption: 'corre' }, x: -1, frame: 0 })
    })
})

describe('relva', () => {
    test('usa só as seis variações da folha, e sempre a mesma em cada quadrado', () => {
        // As variações usadas em uma cena larga.
        const used = new Set<number>()
        for (let x = 0; x < 200; x++) for (let y = 0; y < 6; y++) used.add(grassAt(x, y))
        expect([...used].toSorted((a, b) => a - b)).toEqual([0, 1, 2, 3, 4, 5])
        expect(grassAt(17, 4)).toBe(grassAt(17, 4))
    })
})

describe.each(Object.entries(SCENES))('cena de %s', (_, { steps, still, props, lane }) => {
    test('cada momento começa onde o anterior deixou a criatura', () => {
        for (const [index, { from }] of steps.entries()) if (index > 0) expect(from).toBe(steps[index - 1].to)
    })

    test('o momento parado existe e mostra a criatura', () => {
        expect(steps[still]?.image).toBeString()
    })

    test('ninguém passa por cima de um tronco, e nenhuma legenda fica vazia', () => {
        // As colunas dos carvalhos na linha da criatura.
        const trunks = props.filter(({ y, size }) => y === lane && size === 48).map(({ x }) => x)
        for (const { from, to, caption } of steps) {
            expect(caption).not.toBe('')
            for (const x of trunks) expect(x >= Math.min(from, to) && x <= Math.max(from, to)).toBe(false)
        }
    })
})
