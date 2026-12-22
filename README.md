# Portfolio de Fernando Pinilla

[English](#english) · Español

Mi portfolio como desarrollador frontend en Málaga: una sola página, bilingüe (ES/EN), con estética editorial (bordes gruesos, tipografía condensada y un color de acento que cambia en cada visita). Reúne proyectos web, herramientas de terminal y experimentos de interfaz, con el código de cada pieza enlazado cuando es público.

**Ver en vivo: <https://dunlag.github.io/fernando/>**

![Portada del portfolio: titular «Diseño webs imposibles de ignorar» en grande sobre fondo amarillo, menú superior con selector ES/EN y una vista previa de un proyecto abajo a la derecha](docs/captura.png)

*Captura de la web publicada (viewport de 1280 × 800, 22/12/2026).*

## Qué encontrarás

- **Proyectos:** trabajos web con capturas, año, etiquetas de tecnología y enlace a la demo y al repositorio.
- **Herramientas:** TUIs, extensiones y utilidades de escritorio y terminal (por ejemplo, [spotify-cli](https://github.com/Dunlag/spotify-cli)).
- **Experimentos:** piezas pequeñas de CSS y animación.
- **CV:** panel con el currículum descargable en PDF.
- **Idioma:** ES/EN con un conmutador; la elección se guarda en el navegador.

## Tecnologías

| Herramienta | Por qué está |
| --- | --- |
| React 18 + Vite 8 | Página hecha de secciones independientes; servidor de desarrollo y compilación rápidos. |
| TypeScript (estricto) | El contenido está tipado: un proyecto al que le falte su texto en un idioma no compila. |
| Zustand 5 | Hay dos estados compartidos en toda la página (idioma y panel del CV); un store pequeño evita pasarlos por una docena de componentes. |
| GSAP 3 | Precarga, entrada del hero, cursor propio y animaciones del menú. Respeta `prefers-reduced-motion`. |
| CSS plano | Tokens de diseño como variables CSS y sin framework. Tras la compilación la hoja de estilos pesa 8,5 kB comprimida (gzip). |
| Vitest + Testing Library | Comprueban lo que los tipos no ven: que existan los archivos de las capturas, que el store guarde y valide el idioma y que los componentes pinten los enlaces correctos. |
| ESLint + Prettier | Se exigen en CI en cada pull request, junto con las pruebas y la compilación (que incluye el chequeo de tipos). |

No hay router, librería de datos ni framework CSS: la web es una página, sin API y con un solo tema visual, así que ninguno resolvería un problema real.

## Ejecutarlo en local

Requiere la versión de Node de [`.nvmrc`](.nvmrc) (24).

```bash
npm install
npm run dev        # http://localhost:5173/fernando/
```

| Script | Qué hace |
| --- | --- |
| `npm run build` | Comprueba tipos y compila en `dist/` |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint |
| `npm run format` | Prettier (`format:check` solo verifica) |
| `npm test` | Vitest, una pasada |

## Estructura

```
src/
  data/index.ts     todo el contenido y sus tipos: única fuente de verdad
  store.ts          store de Zustand: idioma (persistido) y estado del panel del CV
  App.tsx           orden de secciones y efectos de página
  components/       un archivo por sección
  hooks/            useFitText, useScrollHide
  lib/              animaciones GSAP fuera de React
  styles/           tokens de diseño y estilos por sección
public/assets/      capturas (WebP), CV e imagen de portada
```

## Cómo se gestiona el contenido

Ningún texto está escrito dentro de los componentes: cada cadena vive en `src/data/index.ts`, una vez por idioma, y el tipo `Copy` garantiza que ambos idiomas tengan la misma forma.

Para añadir un proyecto:

1. Añade una entrada a `PROJECTS` con su `id`, enlaces, etiquetas y capturas.
2. Añade su `title` y `desc` con ese `id` en `PROJECT_COPY.es` y `PROJECT_COPY.en`. La compilación falla hasta que existan los dos.
3. Pon las capturas en `public/assets/<proyecto>/` en formato WebP. Una prueba comprueba que cada archivo referenciado exista.

## Decisiones y límites

- La precarga se reproduce una vez por sesión (se recuerda con `sessionStorage`) y dura alrededor de un segundo.
- Las rutas de los recursos se construyen con el `BASE_URL` de Vite: cambiar de dominio es cambiar una línea.
- Las capturas de los proyectos son WebP de 1200 px.
- No hay medición de rendimiento publicada (Lighthouse u otra); este README no da cifras de carga porque no se han medido.
- El repositorio no declara licencia: el código se publica para consulta, pero no se concede permiso de reutilización.

## Despliegue

Cada push a `main` compila y publica en GitHub Pages con [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). Los pull requests pasan por [`ci.yml`](.github/workflows/ci.yml): lint, formato, pruebas y compilación.

---

## English

[Español](#portfolio-de-fernando-pinilla) · English

My portfolio as a frontend developer based in Málaga, Spain: a single-page, bilingual (ES/EN) site with a bold editorial look (thick borders, condensed display type and an accent colour that changes on every visit). It collects web projects, terminal tools and interface experiments, each linked to its code when the repository is public.

**Live: <https://dunlag.github.io/fernando/>**

![Portfolio home: the headline "Diseño webs imposibles de ignorar" (Spanish for "Designing impossible-to-ignore websites") in large type on a yellow background, a top menu with an ES/EN switch and a project preview at the bottom right](docs/captura.png)

*Screenshot of the published site (1280 × 800 viewport, 2026-12-22).*

### What is on the page

- **Projects:** web work with screenshots, year, technology tags and links to the demo and the repository.
- **Tools:** terminal UIs, extensions and desktop utilities (for example [spotify-cli](https://github.com/Dunlag/spotify-cli)).
- **Experiments:** small CSS and animation pieces.
- **CV:** a panel with a downloadable PDF résumé.
- **Language:** ES/EN switch; the choice is saved in the browser.

### Stack

| Tool | Why it is here |
| --- | --- |
| React 18 + Vite 8 | Component model for a page made of independent sections; fast dev server and build. |
| TypeScript (strict) | The content model is typed: a project missing its copy in either language does not compile. |
| Zustand 5 | Two pieces of state are shared across the page (active language, CV panel). A small store replaces passing them through a dozen components. |
| GSAP 3 | Preloader, hero entrance, custom cursor and menu text animations. All respect `prefers-reduced-motion`. |
| Plain CSS | Design tokens as custom properties, no framework. The built stylesheet is 8.5 kB gzipped. |
| Vitest + Testing Library | Checks what types cannot: screenshot files exist, the store persists and validates the language, components render the right links. |
| ESLint + Prettier | Enforced in CI on every pull request, together with the tests and the build (which includes the typecheck). |

There is no router, data-fetching library or CSS framework: the site has one page, no API and one visual theme, so none of them would solve a problem here.

### Run it

Requires the Node version in [`.nvmrc`](.nvmrc) (24).

```bash
npm install
npm run dev        # http://localhost:5173/fernando/
```

| Script | What it does |
| --- | --- |
| `npm run build` | Typecheck, then production build into `dist/` |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint |
| `npm run format` | Prettier (`format:check` to verify only) |
| `npm test` | Vitest, single run |

### Structure and content

All copy and its types live in `src/data/index.ts`, once per language; the `Copy` type guarantees both languages have the same shape. To add a project: add an entry to `PROJECTS`, add its `title` and `desc` under that `id` in both `PROJECT_COPY.es` and `PROJECT_COPY.en` (the build fails until both exist), and put its WebP screenshots in `public/assets/<project>/` (a test checks that every referenced file exists).

```
src/
  data/index.ts     all content and its types, the single source of truth
  store.ts          Zustand store: language (persisted) and CV panel state
  App.tsx           section order and page-level effects
  components/       one file per section
  hooks/            useFitText, useScrollHide
  lib/              GSAP animations that live outside React
  styles/           design tokens and section styles
public/assets/      screenshots (WebP), CV, cover image
```

### Decisions and limits

- The preloader plays once per session (remembered with `sessionStorage`) and lasts about a second.
- Asset paths are built from Vite's `BASE_URL`, so moving to another domain is a one-line change.
- Project screenshots are WebP at 1200 px.
- No performance measurement (Lighthouse or similar) is published, so this README gives no load figures.
- The repository declares no licence: the code is public to read, but no permission to reuse it is granted.

### Deployment

Every push to `main` builds and publishes to GitHub Pages through [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). Pull requests run [`ci.yml`](.github/workflows/ci.yml): lint, format check, tests and build.
