<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## ALLM4 · Home publicada em allm4.com

- Esta pasta contém a versão Horizonte. Edite a estrutura da home em `sites/studio-home/render.mjs`, os controles em `controls.mjs`, o tema em `theme.mjs` e os textos nos três idiomas em `i18n.mjs` dentro dessa mesma pasta.
- A paisagem, os estilos e as interações ficam em `public/horizonte/`. O Dock, a galeria, a lista e o rodapé seguem a ordem de `lib/products.ts`, com LUM4 em destaque. As extensões vêm de `lib/extensions.ts`.
- `app/page.tsx` fornece a página base e as artes usadas na exportação. O servidor de desenvolvimento mostra essa base. Para conferir a home final, rode `npm run build:static` e sirva a pasta `out/` por HTTP local. O passo final da exportação é `scripts/build-studio-home.mjs`.
- Faça as alterações nos arquivos de origem. Tanto `out/` quanto `.sites-runtime/` contêm arquivos gerados ou de trabalho local.
- O código fica na branch `main`. O GitHub Pages usa o site já gerado na branch `codex/pages-published`. Valide localmente e use o workflow manual `deploy-pages.yml` apenas para uma publicação solicitada pelo usuário.
