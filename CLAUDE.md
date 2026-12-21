# Portfólio da Maria Gabriela

Tu vai trabalhar no portfólio pessoal da **Maria Gabriela** (Gabi): Product Tech Lead no CITi (antes Analista de Produto) e estudante de Sistemas de Informação no CIn/UFPE. **Product Tech Lead não é líder de produto:** ela é o apoio técnico do time de Produto, a especialista técnica. Nunca escreve que ela "lidera a área de produto". O site mostra quem ela é e o que ela fez em produto, UX/UI, desenvolvimento, jogos e design gráfico.

A frase que guia o site é **"entender antes de construir"**. Tudo deve passar a sensação de alguém que pesquisa com cuidado e entrega com capricho: direto, organizado, com personalidade e sem enfeite vazio.

## Antes de mudar qualquer coisa

1. Lê este arquivo inteiro e o `README.md`.
2. Roda `npm install` e `npm run dev`, e abre o site para ver como ele está.
3. Se o pedido não estiver claro, pergunta antes. A Gabi prefere uma pergunta curta a um retrabalho grande.
4. Depois de mudar, roda `npm run lint` e `npm run build`, e confere o resultado no navegador, no computador (1440px) e no celular (390px).

## Como o projeto está organizado

- **React 19 + Vite**, em uma página só (sem roteador).
- `src/data/projetos.js` — **o coração do site**. Tem as pastas e os projetos de cada pasta. Quase toda mudança de conteúdo é aqui.
- `src/assets/projetos/` — capas dos projetos (`nome.webp`, 1200 × 800).
- `src/assets/maria-gabriela.webp` — a foto.
- `src/data/sobre.js` — a trajetória da seção Sobre: cada etapa com o que ela fez e as metodologias, cada uma com o que ela aprendeu usando na prática. **O Sobre não lista projetos** (eles já estão na seção de projetos) e não tem frase genérica de "o que aprendi": o aprendizado fica junto de cada metodologia.
- `src/components/` — `Topo`, `Projetos` (pastas e cards), `Sobre`, `Contato`, `Rodape` e `Enfeites` (estrelas).
- `src/styles.css` — todas as cores, fontes e estilos, com variáveis no `:root`.
- `vite.config.js` usa `base: './'`, para o mesmo build funcionar nos dois endereços. **Não troca isso.**

## Identidade visual

| Nome | Cor | Uso |
| --- | --- | --- |
| Creme | `#F6F1E4` | fundo da página |
| Ameixa | `#5B1A3A` | cor principal, botões |
| Azul francês | `#3E4B8E` | tecnologia, rótulos |
| Azul pó | `#B9CBD8` | apoio claro |
| Rosa orquídea | `#E7BFD3` | destaques |
| Musgo | `#55632F` / `#DDE3CC` | apoio |
| Verde profundo | `#123528` | fundos escuros |
| Tinta | `#2A1420` | texto |

- **Fontes** (instaladas pelo npm, sem Google Fonts): Bricolage Grotesque nos títulos, DM Sans no texto e JetBrains Mono nos rótulos em caixa alta.
- **Elementos da marca:** estrela de 4 pontas, estrela-explosão, borda ondulada, listras, pastas com abas, fita adesiva em cima das capas, degradê líquido ameixa → azul no topo e no contato.
- **Não usar:** fundo preto com roxo (a identidade antiga), fontes com serifa, cards de números ("16 projetos"), moldura quadrada na foto, etiquetas em cima da foto.

## Projetos

**Ordem das pastas** (é a ordem do array `pastas`): UX/UI → Desenvolvimento & IA → Produto & Discovery → Jogos → Posters & posts → Identidade visual.

**Cada card segue a "ficha rápida"**, com uma linha de cima e três rótulos:

- `meta`: tipo · onde foi feito · ano (ex.: `UX/UI · Liga Jovem Sebrae`)
- `oque`: o projeto numa frase
- `papel`: só o que **a Gabi** fez, não o time
- `entrega`: o que saiu no fim

Cada campo tem de uma a duas frases curtas. Não existe página de case nem card que abre: tudo cabe na ficha.

**Linguagens em destaque:** nos projetos de desenvolvimento, `stack: ['C++', 'React', …]` aparece como etiquetas verdes logo abaixo do título. Só entra tecnologia que foi usada de verdade.

**Ordem dentro das pastas:** UX/UI começa com ReColabora, Atelizie e SEALog Hub, e o TourView fica por último. Desenvolvimento & IA começa com Tear e Fichas Clínicas. O Destelado aparece em Desenvolvimento & IA e em Jogos (é o mesmo objeto, `destelado`).

**Para adicionar um projeto:** coloca a capa em `src/assets/projetos/`, cria o item na pasta certa com `capa('nome')`.

## Regras de conteúdo (importantes)

- **Não inventa nada.** Número, nome de evento, papel, resultado: se a Gabi não disse, não entra. Escreve `[pendente]` no lugar e avisa ela.
- **Projetos de cliente do CITi só aparecem com nome genérico**, sem o nome do cliente, o logo nem dados reais.
- **Conecta:** o Conecta é só Conecta, sem dizer onde foi feito.
- **Não lista nomes de colegas de equipe.** Usa "em dupla", "equipe de 12".
- **Texto curto e direto**, sem adjetivo vazio ("inovador", "incrível"). Recrutador lê em segundos.
- **Português do Brasil**, com o jeito da Gabi: simples, sem formalidade excessiva.
- **Imagens sempre em `.webp`**, sem esticar imagem pequena. Capa em 3:2. Tela de celular com cantos arredondados e fundo liso claro, nunca degradê atrás do app.
- **Link é opcional.** Só entra se existir e for público.

## Acessibilidade e qualidade

- Contraste mínimo AA. Texto sobre ameixa, azul ou verde é creme.
- Toda imagem de conteúdo tem `alt` descritivo, e capa decorativa usa `alt=""`.
- As pastas são abas de verdade: `role="tab"`, setas trocam de pasta, e só a aba ativa recebe o Tab.
- Alvos de clique com pelo menos 44px. Respeita `prefers-reduced-motion`.
- Link externo abre em nova aba e avisa isso para leitor de tela.

## Publicar

- **Endereço oficial: cin.ufpe.br/~mghs.** Roda `npm run build` e copia o **conteúdo** de `dist/` para a pasta da página pessoal no CIn.
- **GitHub Pages (reserva):** automático a cada push na `main`, pelo `.github/workflows/deploy.yml`.
- Nunca faz push nem abre pull request sem a Gabi pedir. Trabalha numa branch e mostra o resultado primeiro.

## Pendências conhecidas

- Foto nova (a Gabi vai mandar) → trocar `src/assets/maria-gabriela.webp`, em 4:5.
- Syntropy em Desenvolvimento & IA está com `oculto: true` até ter a entrega definida.
- Confirmar com ela os textos das metodologias no Sobre (`src/data/sobre.js`).
