# Agustín Martínez — Personal Portfolio

Personal portfolio of **Agustín Martínez**, Backend & Full Stack Developer from Argentina.
A single-page static site presenting my professional profile, experience, projects and
technical skills, in English and Spanish.

**Live site:** https://agustinmartinezsm.github.io/AgustinMartinez.github.io/

> **Note on the URL.** This repository is named `AgustinMartinez.github.io`, while the GitHub
> account is `AgustinMartinezSM`. Because those don't match, GitHub Pages publishes it as a
> *project site* under `/AgustinMartinez.github.io/` rather than as a user site at
> `https://agustinmartinezsm.github.io/`, which returns 404. To serve it from the root domain,
> the repository would have to be renamed to `AgustinMartinezSM.github.io` — after which the
> canonical URL in `index.html` and the links in this file need updating.

*[Versión en español más abajo.](#español)*

---

## Features

- **Bilingual (EN/ES)** — every string, including `aria-label`s, `alt` text, the page `<title>`
  and the meta description, driven by a single translation dictionary. The choice persists in
  `localStorage`.
- **Light and dark themes** — follows the operating system preference until the visitor picks
  one explicitly; applied before first paint so there is no flash of the wrong theme.
- **Responsive** — verified with no horizontal overflow at 320, 375, 768, 1024 and 1440 px.
- **Accessible** — semantic landmarks, one `<h1>`, no skipped heading levels, a skip link,
  visible focus rings, keyboard-operable menu with `Escape` to close, and `prefers-reduced-motion`
  support.
- **Zero third-party requests** — no icon fonts, no web fonts, no JS libraries. Icons are an
  inline SVG sprite; typography uses the system font stack.
- **No build step** — plain HTML, CSS and JavaScript, served exactly as committed.

## Tech stack

| Area | Choice |
| --- | --- |
| Markup | HTML5, semantic sections, JSON-LD `Person` structured data |
| Styling | CSS3 — custom properties, Grid, Flexbox, `color-mix()`, container-less design tokens |
| Behaviour | Vanilla JavaScript (ES5-compatible syntax, IIFE-scoped) |
| Icons | Inline SVG sprite (`<symbol>` + `<use>`) |
| Hosting | GitHub Pages |

No frameworks, bundlers, package manager or dependencies are used.

## Project structure

```
.
├── css/
│   └── style.css                  Design tokens, layout, components, responsive rules
├── documents/
│   ├── Agustin-Martinez-CV.pdf    Resume in English
│   └── Agustin-Martinez-CV-ES.pdf Resume in Spanish
├── images/
│   ├── agustin-martinez.jpg       Portrait (640×640)
│   ├── apple-touch-icon.png       180×180 home-screen icon
│   └── og-card.png                1200×630 social preview card
├── js/
│   └── script.js                  Translations + theme, language, menu, scrollspy, copy-email
├── favicon.ico                    32×32 fallback icon
├── favicon.svg                    AM monogram
├── index.html                     Entire page
└── README.md
```

## Running locally

The site is fully static, so opening the file directly works for a quick look:

```bash
start index.html
```

Some features behave correctly only over HTTP — the clipboard API requires a secure context
(`localhost` counts) — so prefer a local server:

```bash
npx --yes serve . -l 4173
```

Then open `http://localhost:4173`.

## Deployment

GitHub Pages serves the repository directly; there is nothing to build.

- **Source:** branch `master`, folder `/` (root)
- Pushing to `master` publishes the change.
- Asset paths are **relative** (`css/style.css`, not `/css/style.css`) because the site is served
  from a subpath. Keep them relative or the published site will break.

## Accessibility

Verified in-browser during development:

- One `<h1>`; 36 headings with no skipped levels.
- `header` / `nav` / `main` / `footer` landmarks, and every section labelled via
  `aria-labelledby`.
- Skip link is the first item in the tab order.
- All 26 decorative icons carry `aria-hidden="true"`; every image has an `alt`.
- Every link and button has an accessible name; duplicated labels ("View code") are
  disambiguated with an `aria-label` that still begins with the visible text (WCAG 2.5.3).
- The mobile menu exposes `aria-expanded`, closes on `Escape`, on outside click and on
  navigation, and returns focus to its trigger.
- Text contrast measured at 6.3:1 to 17.9:1 across both themes — above the WCAG AA 4.5:1
  threshold, most of it above AAA.
- `prefers-reduced-motion: reduce` disables transitions, reveal animations and smooth scrolling.
- Content is visible without JavaScript; reveal animations are opt-in via a `js` class on
  `<html>`.

## SEO

- Descriptive `<title>` and meta description, both translated with the interface.
- Canonical URL, Open Graph and Twitter card tags with a real 1200×630 preview image.
- JSON-LD `Person` structured data (job title, education, profiles, skills).
- `lang` attribute updated when the language changes; `og:locale:alternate` declared.
- Favicon (SVG) and Apple touch icon.

## Contact

- **Email:** agustinsm2000@gmail.com
- **LinkedIn:** [in/AgustinSM2000](https://www.linkedin.com/in/AgustinSM2000)
- **GitHub:** [AgustinMartinezSM](https://github.com/AgustinMartinezSM)

## Status

Active. The site reflects my current profile; project entries state their real stage
(in production or in development) and are updated as those projects progress.

---

<a id="español"></a>

## 🇪🇸 Español

Portfolio personal de **Agustín Martínez**, Desarrollador Backend y Full Stack de Argentina.
Es un sitio estático de una sola página que presenta mi perfil profesional, experiencia,
proyectos y tecnologías, en inglés y español.

**Sitio publicado:** https://agustinmartinezsm.github.io/AgustinMartinez.github.io/

> **Sobre la URL.** El repositorio se llama `AgustinMartinez.github.io` pero la cuenta de GitHub
> es `AgustinMartinezSM`. Como no coinciden, GitHub Pages lo publica como *sitio de proyecto*
> bajo `/AgustinMartinez.github.io/` y no como sitio de usuario en
> `https://agustinmartinezsm.github.io/`, que devuelve 404. Para servirlo desde la raíz habría
> que renombrar el repositorio a `AgustinMartinezSM.github.io` y luego actualizar la URL
> canónica en `index.html` y los enlaces de este archivo.

### Características

- **Bilingüe (EN/ES)**, incluyendo `aria-label`, textos `alt`, `<title>` y meta description.
  La preferencia se guarda en `localStorage`.
- **Tema claro y oscuro**, que sigue la preferencia del sistema hasta que se elige uno
  explícitamente y se aplica antes del primer render.
- **Responsive**, verificado sin scroll horizontal en 320, 375, 768, 1024 y 1440 px.
- **Accesible**: HTML semántico, un solo `<h1>`, enlace para saltar al contenido, foco visible,
  menú operable por teclado y soporte de `prefers-reduced-motion`.
- **Sin dependencias externas**: sin librerías JS, sin fuentes web ni de íconos.
- **Sin proceso de build**: HTML, CSS y JavaScript servidos tal como están en el repositorio.

### Ejecución local

```bash
npx --yes serve . -l 4173
```

Después abrir `http://localhost:4173`.

### Despliegue

GitHub Pages publica el repositorio directamente desde la rama `master`, carpeta raíz. No hay
nada que compilar. Las rutas a los recursos son **relativas** porque el sitio se sirve desde un
subdirectorio: si se cambian a rutas absolutas, el sitio publicado deja de funcionar.

### Contacto

- **Correo:** agustinsm2000@gmail.com
- **LinkedIn:** [in/AgustinSM2000](https://www.linkedin.com/in/AgustinSM2000)
- **GitHub:** [AgustinMartinezSM](https://github.com/AgustinMartinezSM)
