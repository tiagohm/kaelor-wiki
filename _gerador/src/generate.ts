import { rm } from 'node:fs/promises'
import { join } from 'node:path'
import { ART, isWhole } from './drawing'
import { ASSETS } from './layout'
import { cropPng, type Piece } from './png.crop'
import { PNG_HEADER, pngSize, type PictureSize } from './png.size'
import { SCENE_PIECES } from './scene.sheets'
import { buildSite, isPage } from './site'

// O que o gerador fez.
export interface Generated {
    // Quantas páginas o site tem.
    readonly pages: number
    // O que está errado nas páginas, com o arquivo de cada problema.
    readonly problems: readonly string[]
}

// Os caminhos dos arquivos de um tipo em uma pasta vista da do wiki, com a barra comum também no Windows.
async function list(wiki: string, pattern: string, folder = ''): Promise<readonly string[]> {
    return (await Array.fromAsync(new Bun.Glob(pattern).scan(join(wiki, folder)))).map((path) => folder + path.replaceAll('\\', '/'))
}

// O pedaço de uma imagem do disco. O erro de uma que não dá para recortar diz qual ela é.
async function cropped(path: string, piece: Piece): Promise<Uint8Array> {
    // A imagem inteira.
    const file = await Bun.file(path).bytes()
    try {
        return cropPng(file, piece)
    } catch (cause) {
        throw new Error(`Não foi possível recortar ${path}.`, { cause })
    }
}

// Põe dentro de um script o pedaço que as cenas usam de cada folha, no lugar da folha inteira.
const PIECES_ONLY: Bun.BunPlugin = {
    name: 'só o pedaço usado de cada folha',
    setup: (build) => {
        build.onLoad({ filter: /\.png$/ }, async ({ path }) => {
            // O pedaço dela. Sem um, ela iria inteira para o site.
            const piece = SCENE_PIECES.get(path)
            if (!piece) throw new Error(`Nenhuma cena diz que pedaço usa de ${path} (scene.sheets.ts).`)
            // O endereço que traz a imagem dentro dele.
            const url = `data:image/png;base64,${Buffer.from(await cropped(path, piece)).toString('base64')}`
            return { contents: `export default ${JSON.stringify(url)}`, loader: 'js' }
        })
    },
}

// Um script do site, com tudo o que ele usa dentro, até as imagens: assim, funciona também com o site aberto direto do disco.
async function bundle(name: string): Promise<string> {
    // O resultado do empacotador, que falha com erro.
    const { outputs } = await Bun.build({
        entrypoints: [join(import.meta.dir, 'browser', name)],
        target: 'browser',
        // Uma função em volta de tudo, para os nomes de um script não se misturarem com os do outro. Um módulo não abriria direto do disco.
        format: 'iife',
        plugins: [PIECES_ONLY],
        minify: true,
    })
    return outputs[0].text()
}

// Gera o site de um wiki em uma pasta, que é apagada e refeita. O site sai mesmo com problemas nas páginas, para eles serem vistos.
export async function generate(wiki: string, output: string): Promise<Generated> {
    // Os caminhos das páginas.
    const paths = (await list(wiki, '**/*.md')).filter(isPage)
    // O texto de cada uma.
    const sources = new Map(await Promise.all(paths.map(async (path) => [path, await Bun.file(join(wiki, path)).text()] as const)))

    // O tamanho de cada desenho: os do próprio wiki e as folhas de arte do jogo.
    const sizes = new Map<string, PictureSize>()
    // Lê só o começo de cada arquivo.
    for (const path of [...(await list(wiki, '*.png', 'imagens/')), ...(await list(wiki, '*.png', ART))]) {
        // O tamanho, se o arquivo é mesmo um PNG.
        const size = pngSize(await Bun.file(join(wiki, path)).slice(0, PNG_HEADER).bytes())
        if (size) sizes.set(path, size)
    }

    // O site e os scripts, prontos antes de a versão anterior ser apagada.
    const [site, search, scene] = [buildSite(sources, sizes), await bundle('search.ts'), await bundle('scene.ts')]
    // Os desenhos das páginas, prontos também. Uma imagem que aparece inteira vai como está.
    const pictures = await Promise.all(
        [...site.pictures].map(async ([path, drawing]) => {
            // O arquivo dela.
            const source = join(wiki, drawing.path)
            return [path, isWhole(drawing) ? Bun.file(source) : await cropped(source, drawing)] as const
        }),
    )

    await rm(output, { recursive: true, force: true })
    await Promise.all([
        ...[...site.files].map(([path, text]) => Bun.write(join(output, path), text)),
        ...pictures.map(([path, picture]) => Bun.write(join(output, path), picture)),
        Bun.write(join(output, ASSETS.search), search),
        Bun.write(join(output, ASSETS.scene), scene),
        Bun.write(join(output, ASSETS.style), Bun.file(join(import.meta.dir, 'style.css'))),
    ])
    return { pages: sources.size, problems: site.problems }
}
