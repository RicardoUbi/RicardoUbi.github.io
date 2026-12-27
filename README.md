# ricardoubi.github.io

Site pessoal em React + Vite + Mantine e hub de apps publicados em `/apps/`.

## Apps

- `https://ricardoubi.github.io/apps` — catálogo de apps (aba **Apps** no menu).
- `https://ricardoubi.github.io/apps/<slug>/` — app estático vindo de outro repositório.
- `https://ricardoubi.github.io/apps/<appId>` — app interno da SPA (ex.: `logica-computacao`).

Cada app externo é copiado para `dist/apps/<slug>/` durante o deploy. O build do app deve usar caminhos relativos (`base: './'` no Vite) ou `base: '/apps/<slug>/'`, para que os assets funcionem dentro da subpasta.

## Deploy (GitHub Actions)

O workflow `.github/workflows/deploy.yml` roda em push para `main`/`main-react` e também manualmente (`workflow_dispatch`). Ele:

1. builda o site para `dist/`;
2. clona `RicardoUbi/CIC-UFRGS` (`main`), instala as dependências de `apps/analise-curso`, roda o build do frontend e copia `frontend/dist` para `dist/apps/analise-curso/`;
3. publica `dist/` no GitHub Pages.

Configuração necessária no repositório `RicardoUbi.github.io`:

- **Settings → Secrets and variables → Actions → Variables**: crie `VITE_API_URL` com a URL da API (um secret de mesmo nome também funciona).

O repositório `CIC-UFRGS` é público, então o checkout usa o token padrão do Actions. A secret `CIC_UFRGS_TOKEN` é opcional, caso o repositório vire privado.

> Alerta: o workflow busca o código do app no branch `main` de `CIC-UFRGS`. As alterações do app precisam estar commitadas e enviadas para lá antes do deploy.
>
> Alterações feitas apenas no `CIC-UFRGS` não disparam este workflow. Depois de atualizar o app, rode o deploy manualmente em **Actions → Deploy to GitHub Pages → Run workflow** (ou faça um push neste repositório).

## Adicionar outro app externo

Exemplo para publicar um app em `/apps/pybusiness/`:

1. No `.github/workflows/deploy.yml`, adicione um bloco que clone o repositório do app, rode o build e copie o resultado para `dist/apps/pybusiness/`.
2. Cadastre o app em `src/constants/apps-data.tsx`:

```tsx
{
  id: 'pybusiness',
  date: '01/01/2027',
  category: 'util',
  href: '/apps/pybusiness/',
  external: true,
}
```

3. Adicione título e descrição em `src/locales/pt.json` e `src/locales/en.json` em `apps-data.pybusiness`.

Apps internos da SPA continuam usando `href: '/apps/<id>'` e `index: <Componente />`, sem `external`.

## Desenvolvimento

```bash
npm install
npm start
npm run build
```
