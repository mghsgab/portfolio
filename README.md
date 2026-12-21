# Portfólio · Maria Gabriela

Site pessoal feito com React + Vite. Endereço oficial: **cin.ufpe.br/~mghs**. O GitHub Pages fica como cópia de reserva.

## Rodar no computador

```bash
npm install
npm run dev
```

## Onde mexer

| O que | Arquivo |
| --- | --- |
| Projetos, textos dos cards e pastas | `src/data/projetos.js` |
| Capas dos projetos (1200 × 800, `.webp`) | `src/assets/projetos/` |
| Foto | `src/assets/maria-gabriela.webp` |
| Trajetória do Sobre | `src/data/sobre.js` |
| Topo, sobre e contato | `src/components/` |
| Cores, fontes e estilos | `src/styles.css` |

Para adicionar um projeto, coloque a capa em `src/assets/projetos/nome.webp` e um item novo na pasta certa em `projetos.js`, usando `capa('nome')`. Cada card segue a ficha rápida: **o quê**, **meu papel** e **entrega**. Nos projetos de desenvolvimento, `stack` mostra as linguagens em destaque. Para esconder um projeto sem apagar, use `oculto: true`.

As regras completas (identidade, conteúdo, acessibilidade) estão no `CLAUDE.md`.

## Publicar

```bash
npm run build
```

O build usa caminhos relativos (`base: './'`), então a mesma pasta `dist/` funciona nos dois endereços:

- **GitHub Pages:** automático. Todo push na `main` roda `.github/workflows/deploy.yml`.
- **cin.ufpe.br/~mghs:** copie o **conteúdo** de `dist/` para a pasta da sua página pessoal no CIn (a que responde por `~mghs`, normalmente `public_html`).

O site é uma página só, então não precisa de configuração de rotas no servidor.
