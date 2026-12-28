import { rm } from 'node:fs/promises'
import { join } from 'node:path'
import { ART } from './drawing'
import { ASSETS } from './layout'
import { PNG_HEADER, pngSize, type PictureSize } from './png.size'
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

// Um script do site, com tudo o que ele usa dentro, até as imagens: assim, funciona também com o site aberto direto do disco.
async function bundle(name: string): Promise<string> {
    // O resultado do empacotador, que falha com erro.
    const { outputs } = await Bun.build({
        entrypoints: [join(import.meta.dir, 'browser', name)],
        target: 'browser',
        // Uma função em volta de tudo, para os nomes de um script não se misturarem com os do outro. Um módulo não abriria direto do disco.
        format: 'iife',
        loader: { '.png': 'dataurl' },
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

    await rm(output, { recursive: true, force: true })
    await Promise.all([
        ...[...site.files].map(([path, text]) => Bun.write(join(output, path), text)),
        ...[...site.pictures].map(([path, source]) => Bun.write(join(output, path), Bun.file(join(wiki, source)))),
        Bun.write(join(output, ASSETS.search), search),
        Bun.write(join(output, ASSETS.scene), scene),
        Bun.write(join(output, ASSETS.style), Bun.file(join(import.meta.dir, 'style.css'))),
    ])
    return { pages: sources.size, problems: site.problems }
}
