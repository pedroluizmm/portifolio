# Pedro Mariano · Portfólio profissional

Portfólio bilíngue em Next.js (App Router), React e TypeScript, exportado como site estático. O português abre na raiz e o inglês em `/en/`. O currículo imprimível fica em `/curriculo/` e `/en/resume/`.

## Executar localmente

Use Node.js 20.9 ou superior.

```sh
npm ci
npm run dev
```

Abra [o portfólio local](http://localhost:3000/). No Windows, use `npm.cmd` se o PowerShell bloquear `npm.ps1`.

```sh
npm run lint
npm run typecheck
npm run format:check
npm run build
```

## Estrutura

| Caminho                    | Conteúdo                                                     |
| -------------------------- | ------------------------------------------------------------ |
| `src/content/portfolio.ts` | Dados profissionais, contatos e textos nos dois idiomas      |
| `src/app/tokens.css`       | Paleta Espresso Club e papéis de cor por seção               |
| `src/app/globals.css`      | Layout, tipografia, componentes e responsividade             |
| `src/components/`          | Página principal, navegação, currículo e documento           |
| `public/assets/`           | Retrato em três larguras, ícone e imagem de compartilhamento |

## Atualizar conteúdo

Edite `src/content/portfolio.ts`.

- **Trajetória profissional**: `experiences` reúne empresas, cargos, projetos e contribuições. Preencha `technologies` só com ferramentas confirmadas.
- **Formação**: `degree` e `educationStatus` descrevem o bacharelado em andamento. `educationProgress` (de 0 a 1) controla a barra do card. Para exibir a conclusão prevista, defina `educationExpected` com o ano.
- **Contatos**: `contact` reúne e-mail, LinkedIn e GitHub.
- **Retrato**: `profile.portrait` aponta para as versões WebP em `public/assets/`. O fundo da foto é aquecido só por CSS, com multiplicação sobre um branco quente; o arquivo original não é alterado.
- **Currículo**: preencha `profile.resume` para apontar os links a PDFs oficiais. Sem eles, os links levam à versão imprimível.

## Identidade visual: Espresso Club

| Token              | Cor       | Papel                                                     |
| ------------------ | --------- | --------------------------------------------------------- |
| `--espresso`       | `#30221F` | Texto principal e seção de trajetória                     |
| `--cream`          | `#F0E5D5` | Abertura e seção Sobre                                    |
| `--caramel`        | `#E9BA76` | Passe-partout do retrato e destaques sobre fundos escuros |
| `--powder`         | `#C2D4E8` | Campo atrás do retrato, competências e tecnologias        |
| `--terracotta`     | `#BE6048` | Acento gráfico (não usado em texto)                       |
| `--roasted`        | `#62382D` | Seção de contato                                          |
| `--terracotta-ink` | `#843D30` | Terracota para texto sobre creme (contraste 6,3:1)        |

As propostas Fig & Glacier e Olive Theory estão preservadas no histórico, na tag `paletas-auditadas`.

## Tipografia

Duas famílias, desenhadas como par e hospedadas junto ao site via `next/font/local` (sem serviços externos), em [src/app/fonts.ts](src/app/fonts.ts):

- **Instrument Sans** (400–600, largura 92% no nome da abertura): estrutura, títulos, navegação, corpo e rótulos.
- **Instrument Serif** (regular e itálico): voz editorial, em "Mariano.", na frase do Sobre, nos projetos e no fechamento do contato.

Tamanhos, pesos, entrelinhas e tracking são tokens em `:root`, em [src/app/globals.css](src/app/globals.css) (`--text-*`, `--weight-*`, `--leading-*`, `--tracking-*`). O ícone do cabeçalho reutiliza o favicon `public/assets/icon.svg`.

### Referências

- A navegação e a linha do tempo, com cargos de um lado e detalhes do outro, partem do [portfólio de José Guilherme](https://jgbpedro.github.io/#resume).
- O grid responsivo e o enquadramento do retrato com `object-fit` tiveram como referência o [portfólio de Joey Alan](https://joey-alan-portfolio.vercel.app/).
- A relação entre cor e tipografia dialoga com o trabalho do estúdio suíço [Raffinerie](https://www.typographicposters.com/raffinerie) e com a sobreposição de planos da [coleção Prada FW 2026](https://www.prada.com/ch/en/pradasphere/fashion-shows/2026/fw-womenswear.html).

## Publicação no GitHub Pages

O site é um export estático (`output: "export"`): `npm run build` gera tudo em `out/`. O workflow [.github/workflows/deploy-pages.yml](.github/workflows/deploy-pages.yml) verifica (lint, tipos e formatação), gera o build e publica `out/` no GitHub Pages a cada push na `main`. Também pode ser disparado manualmente em **Actions**.

Endereço previsto: `https://pedroluizmm.github.io/portifolio/`

### Primeira publicação

1. Envie o repositório local para o GitHub (já existe o repositório vazio `pedroluizmm/portifolio`):

   ```sh
   git remote add origin https://github.com/pedroluizmm/portifolio.git
   git push -u origin main
   git push origin paletas-auditadas   # opcional: preserva as paletas alternativas
   ```

2. No GitHub, abra **Settings → Pages** e, em **Source**, escolha **GitHub Actions**.
3. Em **Actions**, rode novamente o workflow **Deploy GitHub Pages**, ou faça um novo push. O primeiro push falha de propósito no passo `configure-pages` enquanto o Pages não estiver ativado; nada é publicado antes disso.

### Como o caminho base funciona

O workflow lê do próprio GitHub Pages o caminho base (`/portifolio`) e a origem (`https://pedroluizmm.github.io`) e os passa ao build como `NEXT_PUBLIC_BASE_PATH` e `NEXT_PUBLIC_SITE_URL`. Esses valores prefixam rotas, fontes, retrato, favicon, ícone do cabeçalho, URLs canônicas, alternância de idioma e Open Graph. O arquivo `public/.nojekyll` impede que o GitHub Pages ignore a pasta `_next/`.

Para simular localmente o build publicado:

```sh
NEXT_PUBLIC_SITE_URL=https://pedroluizmm.github.io NEXT_PUBLIC_BASE_PATH=/portifolio npm run build
```

### Domínio próprio

Configure o domínio em **Settings → Pages → Custom domain**. O workflow passa a receber caminho base vazio e a origem do domínio, sem nenhuma alteração no código.
