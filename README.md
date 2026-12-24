# caio-site

Site pessoal de **Caio de Araujo Morais**, Engenheiro de Software.
Estética de galeria / portfólio de fotografia: monocromático, tipografia Garamond, filetes em vez de caixas, muito respiro.

- **Stack:** [Astro](https://astro.build) (site estático, quase sem JavaScript) + CSS puro com variáveis.
- **Fontes:** Cormorant Garamond e EB Garamond, self-hosted via `@fontsource` (só os pesos usados, subset latino).
- **Idiomas:** PT-BR em `/` e inglês em `/en/`.
- **Deploy:** Vercel, automático a cada push na `main`.

## Rodar localmente

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # gera dist/
npm run preview  # serve o build
```

## Onde fica cada coisa

| Caminho | O quê |
|---|---|
| `src/styles/global.css` | Tokens (cores dos dois temas, fontes, medidas) e estilos base |
| `src/i18n/ui.ts` | Rotas PT/EN, textos de interface, links externos |
| `src/content/{pt,en}/*.json` | **Todo o conteúdo**: front page, pessoal, profissional, projetos |
| `src/views/` | Uma view por página, compartilhada entre os idiomas |
| `src/pages/` | Rotas finas (`/pessoal`, `/en/personal` …) que chamam as views |
| `src/components/Photo.astro` | Foto P&B ou bloco cinza no espaço exato |
| `src/assets/photos/` | Fotos do site — ver o [README da pasta](src/assets/photos/README.md) |
| `public/cv/` | Currículos em PDF (PT e EN) |
| `scripts/og.*` | Gerador das imagens Open Graph (`npm run og`) |

### Tarefas comuns

- **Colocar uma foto:** salve o arquivo em `src/assets/photos/` com o nome do espaço (`home-portrait.jpg`, `personal-wide.jpg` …). Nada mais muda.
- **Adicionar um projeto:** edite `src/content/pt/projects.json` e `src/content/en/projects.json`. Campos: `title`, `description`, `stack` (lista), `status` (`building`, `active`, `done`, `archived`), `links` (`repo`, `demo`, `post`). Campos vazios não aparecem.
- **Favoritos de games/livros:** preencha `favorites` em cada hobby de `personal.json`.
- **Link de verificação de certificado:** preencha `url` em `professional.json`.
- **Atualizar o currículo:** substitua os PDFs em `public/cv/` mantendo os nomes.

## Tema

Claro/escuro com botão-texto no topo. Na primeira visita segue `prefers-color-scheme`; depois, a escolha fica no `localStorage`. Um script inline no `<head>` aplica o tema antes do primeiro paint (sem flash).

## Deploy na Vercel e domínio próprio

1. Importe o repositório na Vercel (framework detectado: Astro; nenhuma configuração extra).
2. Cada push na `main` publica automaticamente.
3. **Domínio próprio:** adicione o domínio em *Project → Settings → Domains*. O endereço canônico, o sitemap e as tags Open Graph usam `VERCEL_PROJECT_PRODUCTION_URL`, que a Vercel passa a apontar para o domínio de produção — não é preciso mudar código. Para forçar outro endereço, defina a variável `SITE_URL`.

## Nota sobre Windows

Nesta máquina, o Smart App Control do Windows bloqueia o binário nativo do compilador do Astro
(`@astrojs/compiler-binding-win32-x64-msvc`). O projeto declara como dependência opcional o fallback
WebAssembly (`@astrojs/compiler-binding-wasm32-wasi`), que o npm não instala automaticamente em x64.
Se `npm run dev` falhar com *"Cannot find native binding"*, instale-o à parte e copie para `node_modules`:

```bash
mkdir /tmp/wasi && cd /tmp/wasi && npm init -y
npm i @astrojs/compiler-binding-wasm32-wasi --cpu=wasm32 --os=wasi --force
cp -r node_modules/@astrojs/compiler-binding-wasm32-wasi node_modules/@emnapi node_modules/@napi-rs node_modules/@tybys node_modules/tslib <projeto>/node_modules/
```

Na Vercel (Linux) o binário nativo é usado normalmente.
