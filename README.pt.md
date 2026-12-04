# Yuri Henrique — Portfólio Pessoal (Quadros Web)

[English](README.md) | **Português** | [Deutsch](README.de.md) | [Français](README.fr.md)

Meu portfólio pessoal em HTML5, CSS3 e JavaScript puro, reunindo minha trajetória da análise operacional ao desenvolvimento back-end, projetos com contexto claro de problema e decisão técnica, e suporte trilíngue (PT, EN e DE).

**Acesse online:** [https://briito-yuri.github.io/brito-yuri/](https://briito-yuri.github.io/brito-yuri/)

## Prévia

![Página inicial e seção de trajetória do portfólio no layout Quadros Web](docs/images/portfolio-desktop.png)
*Janela principal e linha do tempo profissional no layout retrô Quadros Web.*

![Grade interativa de tecnologias e seção de formação](docs/images/portfolio-tech-flags.png)
*Grade clicável de tecnologias ligada aos projetos, além de formação e cursos.*

## Por que eu fiz este projeto

Em vez de usar um template genérico ou montar um framework pesado para uma página pessoal estática, quis construir o meu portfólio (`Quadros Web`) do zero, inspirado na estética de páginas pessoais clássicas da web antiga.

A ideia foi reunir tudo de forma direta em um só lugar: minha trajetória da análise operacional e logística até o desenvolvimento back-end, projetos explicando claramente qual problema cada um resolve e por que tomei cada decisão, tecnologias clicáveis ligadas a projetos reais e suporte completo em português, inglês e alemão.

## Decisões técnicas

- **HTML5, CSS3 e JavaScript puro:** Zero dependências externas e zero bundler, servido direto no GitHub Pages (com `.nojekyll`) para carregar instantaneamente.
- **Tradução centralizada em `i18n.js`:** Dicionário único para português, inglês e alemão cobrindo todas as seções e modais, com troca pelos botões do topo, pelas bandeiras clicáveis ou via parâmetro `?lang=` na URL (com persistência no `localStorage`).
- **Bandeiras em `<canvas>` HiDPI e ícones a 60fps:** Três bandeiras de tecido (`BR`, `UK`, `DE`) desenhadas em `<canvas>` com suporte a HiDPI e 8 ícones de tecnologia animados (`java`, `sql`, `git`, `html`, `css`, `spring`, `docker`, `ia`) rodando em `requestAnimationFrame`, com botão para pausar e respeito automático a `prefers-reduced-motion`.
- **Modais nativos acessíveis (`<dialog>`):** Os itens da trajetória e os cards de tecnologia abrem elementos `<dialog>` nativos com retorno de foco no teclado e fallback seguro.
- **Identidade visual 100% vetorial:** A marca Sinete Octogonal Caligráfico `YH` (`logo-yh.svg`, `logo-yh-escura.svg` e `favicon.svg`) é toda em SVG vetorial, mantendo nitidez em qualquer resolução.

## Estrutura do projeto

```text
brito-yuri/
├── index.html           # Estrutura semântica, seções, ícones SVG e modais <dialog>
├── styles.css           # Sistema visual Quadros Web, grid responsivo e regras de movimento
├── i18n.js              # Traduções centralizadas (PT / EN / DE) e dados dos modais
├── app.js               # Troca de idioma, modais, bandeiras em canvas HiDPI e loop 60fps
├── logo-yh.svg          # Sinete caligráfico YH (fundo claro)
├── logo-yh-escura.svg   # Sinete caligráfico YH (barra escura)
├── favicon.svg          # Favicon vetorial
├── favicon-32.png       # Fallback PNG do favicon
├── apple-touch-icon.png # Ícone para tela inicial no iOS
└── .nojekyll            # Desativa o Jekyll no GitHub Pages
```

## Acessar online e rodar localmente

- **Online:** [https://briito-yuri.github.io/brito-yuri/](https://briito-yuri.github.io/brito-yuri/)
- **Localmente:** Você pode abrir o `index.html` direto no navegador ou subir um servidor HTTP local (recomendado para que a atualização de `?lang=` na URL funcione sem restrições):

```bash
git clone https://github.com/briito-yuri/brito-yuri.git
cd brito-yuri
python3 -m http.server 8000
```

Depois abra `http://localhost:8000` no navegador.
