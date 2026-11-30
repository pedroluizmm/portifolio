# Pedro Mariano · Portfólio profissional

Portfólio bilíngue em Next.js App Router, React e TypeScript. A versão em português abre na raiz e a versão em inglês em `/en/`. O projeto usa CSS com tokens, fontes hospedadas junto ao site e animações nativas que respeitam a preferência de movimento reduzido.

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

## Atualizar conteúdo

Edite [src/content/portfolio.ts](src/content/portfolio.ts) para manter os dados profissionais e os textos nos dois idiomas.

- **Foto profissional** — a abertura usa três versões WebP em `public/assets/`. Para trocar o retrato, atualize `profile.portrait` com o caminho, as dimensões, as variantes de tamanho e a descrição nos dois idiomas.
- **Currículo** — as rotas `/curriculo/` e `/en/resume/` exibem versões imprimíveis. Preencha `profile.resume` para apontar os links a PDFs oficiais, se disponíveis.
- **Trajetória profissional** — edite `experiences` para atualizar empresas, cargos, projetos e contribuições nos dois idiomas. Preencha `technologies` quando houver ferramentas confirmadas para a experiência.
- **Contatos** — revise e confirme LinkedIn, GitHub e e-mail antes da publicação definitiva.

## Publicação

O comando `npm run build` exporta o site estático em `out/`. Na Vercel, use a configuração de Next.js e selecione `out` como diretório de saída. Em outro host estático, sirva `out/` com resolução de `index.html` em cada rota. Configure `NEXT_PUBLIC_SITE_URL` com o endereço público antes do build para gerar URLs canônicas, alternâncias de idioma e Open Graph com o domínio definitivo.

## Direção de arte

A prévia usa Fig & Glacier na [página inicial](http://127.0.0.1:3000/). Compare a mesma composição em [Espresso Club](http://127.0.0.1:3000/espresso-club/) e [Olive Theory](http://127.0.0.1:3000/olive-theory/). O menu **Paletas** permite trocar de direção na seção em que você está. As cinco seções aparecem lado a lado no [comparativo visual](preview/direcao-de-arte/comparativo.webp). Os tokens semânticos ficam em [src/app/palettes.css](src/app/palettes.css).

A composição usa tipografia serifada em contraste com o grid, tons claros de papel e camadas planas ao redor do retrato. Entre as referências estão a sobreposição da coleção Prada de outono/inverno 2026 e a relação entre cor e tipografia no trabalho do estúdio suíço Raffinerie. [Prada](https://www.prada.com/ch/en/pradasphere/fashion-shows/2026/fw-womenswear.html) · [Raffinerie](https://www.typographicposters.com/raffinerie)

A navegação e a linha do tempo, com cargos de um lado e detalhes de cada experiência do outro, partem do portfólio de José Guilherme. [Portfólio de José Guilherme](https://jgbpedro.github.io/#resume)

A abertura usa o retrato fornecido por Pedro, com o fundo original, recorte em CSS e entrada suave. O grid responsivo e o enquadramento com `object-fit` tiveram como referência a versão publicada do portfólio de Joey Alan. [Portfólio de Joey Alan](https://joey-alan-portfolio.vercel.app/)

A imagem de compartilhamento em `public/assets/social-cover.jpg` apresenta o retrato e a composição Fig & Glacier.
