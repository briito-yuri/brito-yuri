# Yuri Henrique — Personal Portfolio (Quadros Web)

**English** | [Português](README.pt.md) | [Deutsch](README.de.md) | [Français](README.fr.md)

Personal portfolio website built with pure HTML5, CSS3, and JavaScript, presenting my career path from operational analysis to back-end development, projects with clear problem/decision writeups, and trilingual support (PT, EN, DE).

**Live site:** [https://briito-yuri.github.io/brito-yuri/](https://briito-yuri.github.io/brito-yuri/)

## Preview

![Portfolio home and career section in Quadros Web layout](docs/images/portfolio-desktop.png)
*Home window and career timeline in the retro Quadros Web layout.*

![Interactive technologies grid and education section](docs/images/portfolio-tech-flags.png)
*Clickable technologies grid linked to projects, plus education and courses.*

## Why I built this

Instead of picking a generic template or setting up a heavy framework for a static personal page, I wanted to build my portfolio (`Quadros Web`) from scratch with an aesthetic inspired by classic personal web pages.

The goal was to put everything in one straightforward place: my trajectory from operational and logistics analysis to back-end engineering, projects explained through the real problem and technical decisions behind each one, clickable technologies linked to real work, and full support in Portuguese, English, and German.

## Technical decisions

- **Pure HTML5, CSS3, and vanilla JavaScript:** Zero external dependencies and zero bundler, served directly via GitHub Pages (with `.nojekyll`) so the page loads immediately.
- **Centralized trilingual translation in `i18n.js`:** Single dictionary driving Portuguese, English, and German across all sections and modals, switchable via the top bar buttons, clickable language flags, or the `?lang=` query parameter (and persisted in `localStorage`).
- **HiDPI `<canvas>` flags and 60fps icon animations:** Three animated cloth flags (`BR`, `UK`, `DE`) rendered on HiDPI `<canvas>` and 8 animated technology icons (`java`, `sql`, `git`, `html`, `css`, `spring`, `docker`, `ia`) running on `requestAnimationFrame`, with a manual pause toggle and automatic support for `prefers-reduced-motion`.
- **Native accessible modals (`<dialog>`):** Career timeline entries and technology cards open native `<dialog>` elements with keyboard focus restoration and safe fallback handling.
- **100% vector brand identity:** The Octagonal Calligraphic Seal `YH` (`logo-yh.svg`, `logo-yh-escura.svg`, and `favicon.svg`) is authored in pure SVG so it stays sharp at any resolution.

## Project structure

```text
brito-yuri/
├── index.html           # Semantic layout, sections, SVG icons, and <dialog> modals
├── styles.css           # Quadros Web visual system, responsive grid, and print/motion rules
├── i18n.js              # Centralized PT / EN / DE translations and modal datasets
├── app.js               # Language switching, modals, HiDPI cloth flags, and 60fps icon loop
├── logo-yh.svg          # Calligraphic YH seal (light context)
├── logo-yh-escura.svg   # Calligraphic YH seal (dark titlebar context)
├── favicon.svg          # Vector favicon
├── favicon-32.png       # PNG favicon fallback
├── apple-touch-icon.png # iOS home screen icon
└── .nojekyll            # Serves static files directly on GitHub Pages
```

## Access online and run locally

- **Online:** [https://briito-yuri.github.io/brito-yuri/](https://briito-yuri.github.io/brito-yuri/)
- **Locally:** Open `index.html` directly in your browser, or run a local HTTP server (recommended so `?lang=` URL updates work cleanly):

```bash
git clone https://github.com/briito-yuri/brito-yuri.git
cd brito-yuri
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.
