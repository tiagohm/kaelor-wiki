# Gerador do site

Transforma as páginas do wiki em um site, que abre direto do disco e é publicado no GitHub Pages. Os requisitos estão na seção 9 do [guia](../GUIA.md).

## Como usar

As folhas de arte são as da pasta `art/` do jogo, e a pasta do wiki precisa estar ao lado dela, dentro da do jogo.

| Comando          | Para que serve                                                |
| ---------------- | ------------------------------------------------------------- |
| `bun install`    | Instala as dependências, que são só para o desenvolvimento    |
| `bun run site`   | Gera o site em `dist/` e avisa do que está errado             |
| `bun run verify` | Confere formato, lint e testes. Roda antes de cada publicação |

Na pasta do jogo, `bun run wiki` faz o mesmo que `bun run site`.

## Como publicar

A publicação é sempre à mão, por `.github/workflows/site.yml`: o botão **Run workflow**, na aba Actions, ou `gh workflow run site.yml --repo tiagohm/kaelor-wiki`. Ela usa o que já está na `main` dos dois repositórios, o do wiki e o do jogo.

O repositório do jogo é privado, e o workflow baixa dele só a pasta `art/`, com uma chave que só lê. A parte pública dela é uma _deploy key_ do jogo, e a privada, o secret `KAELOR_DEPLOY_KEY` deste repositório.

## Como funciona

- **Leitura.** `page.ts` separa as partes de uma página, e `page.writer.ts` as transforma em HTML com o leitor de Markdown do próprio Bun. Só o trecho escondido, `<details>`, vale como HTML nas páginas.
- **Avisos.** O comando lista os links que não levam a lugar nenhum, as regras repetidas ou citadas sem existir, os identificadores repetidos, os desenhos que faltam, os recortes que saem da imagem, os tamanhos que não servem, os status desconhecidos, as páginas que o início não cita e os valores do início diferentes dos da página. Com algum aviso, o site sai assim mesmo, e o comando termina com erro.
- **Desenhos.** `drawing.ts` lê o caminho, o recorte e o tamanho de cada um e escolhe a ampliação. Cada pedaço vira um arquivo próprio, como `objeto-toca.8-16-16-16.png`, recortado por `png.crop.ts`, e o resto da folha não vai para o site. Uma imagem que aparece inteira vai como está. Quem amplia é o navegador: o arquivo fica no tamanho da arte.
- **Seções.** O menu sai dos títulos de `index.md`, e não das pastas.
- **No navegador.** `browser/` tem a busca e as cenas. São scripts comuns, e não módulos, porque o navegador recusa um módulo aberto do disco.
- **Uma cena no alto de uma página.** Fica em `SCENES`, em `browser/scenes.ts`, pelo identificador da página: as coisas paradas, a linha em que a criatura anda e os momentos, com a legenda de cada um. A legenda não diz números, porque eles são das regras da página. O script leva só o pedaço de cada folha que as cenas usam, e `scene.sheets.ts` o descobre a partir delas.
