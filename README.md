# Portfolio de Fernando Pinilla

[English](#english) · Español

Mi portfolio como desarrollador web en Málaga: un mural a pantalla completa de 13 paneles que giran y abren un tema, bilingüe (ES/EN), con fichas de proyectos y herramientas y demos que se prueban en el navegador.

**Ver en vivo: <https://dunlag.github.io/fernando/>**

![Portada del portfolio: mural de paneles de colores con el nombre, fotografías, «Trabajo selecto», Stack, GitHub con un código QR y «Di hola»](docs/captura.webp)

*Captura de la versión local (1280 × 800, 30/12/2026).*

## Qué encontrarás

- **Proyectos y herramientas:** índice paginado y ficha a pantalla completa con captura, problema, tecnologías, demo y código; se recorren con botones o con ← → y Esc.
- **Mural vivo:** cada panel tiene su propia animación al pasar el ratón o enfocarlo con el teclado; sin ratón se turnan hasta el primer toque.
- **Demos:** secuenciador de ocho pasos (Web Audio), forma de onda y física de un rebote.
- **Contacto y CV:** formulario que abre tu app de correo, y CV en PDF en cada idioma.
- **Direcciones:** cada panel y ficha tiene la suya (`#/trabajo`, `#/trabajo/<id>`, `#/github/<id>`); Atrás vuelve.

## Tecnologías

| Herramienta | Por qué está |
| --- | --- |
| React 18 + Vite 8 | Componentes para un mural, sus paneles y las fichas; servidor y compilación rápidos. |
| TypeScript (estricto) | El contenido está tipado: un proyecto sin texto en un idioma no compila. |
| Zustand 5 | Idioma y estado de las demos compartidos sin pasar props. |
| Web Animations y canvas | Giro de paneles, entrada y transición en ASCII (cargadas aparte; ninguna con `prefers-reduced-motion`). |
| CSS plano | Tokens como variables CSS, sin framework; la paleta cambia en cada carga (`src/data/palettes.ts`). |
| Vitest + Testing Library | Capturas existentes, textos en ambos idiomas, direcciones, teclado y ningún enlace esencial omitido en móvil. |
| playwright-core | `npm run check:layout`: desbordes, teclado y animaciones en Chrome headless sobre la compilación. |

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
| `npm run check:layout` | Tras compilar: comprobaciones en Chrome headless |

## Contenido

Todo el texto está en `src/data/index.ts`, una vez por idioma. Para añadir un proyecto: una entrada en `PROJECTS`, su `title` y `desc` en `PROJECT_COPY.es` y `.en`, y sus capturas WebP en `public/assets/<proyecto>/`. El contador, el índice (de más reciente a más antiguo) y la ficha salen solos. La guía completa está en [`CLAUDE.md`](CLAUDE.md).

## Límites

- La entrada se ve en cada carga de la portada, se salta con cualquier tecla o toque y no aparece en enlaces directos.
- No hay medición de rendimiento publicada (Lighthouse u otra).
- El repositorio no declara licencia: el código se publica para consulta, sin permiso de reutilización. Las fuentes Anton y Archivo llevan su licencia OFL en `public/fonts/`.

## Despliegue

Cada push a `main` compila y publica en GitHub Pages con [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). Los pull requests pasan por [`ci.yml`](.github/workflows/ci.yml): lint, formato, pruebas y compilación.

---

## English

[Español](#portfolio-de-fernando-pinilla) · English

My portfolio as a web developer based in Málaga, Spain: a bilingual (ES/EN) full-screen wall of 13 panels that flip to open a topic, with project and tool cards and demos you can play with in the browser.

**Live: <https://dunlag.github.io/fernando/>**

![Portfolio home: a wall of coloured panels with the name, photos, selected work, stack, GitHub with a QR code and a say-hi panel](docs/captura.webp)

*Screenshot of the local build (1280 × 800, 2026-12-30).*

### What is on the page

- **Projects and tools:** paged index and full-screen card with screenshot, problem, technologies, demo and code; browse with buttons or ← → and Esc.
- **Living wall:** every panel has its own animation on mouse hover or keyboard focus; without a mouse they take turns until the first touch.
- **Demos:** an eight-step sequencer (Web Audio), a waveform and bounce physics.
- **Contact and CV:** a form that opens your mail app, and a PDF résumé per language.
- **Addresses:** every panel and card has its own (`#/trabajo`, `#/trabajo/<id>`, `#/github/<id>`); Back works.

Built with React 18, TypeScript, Vite 8, Zustand, Web Animations, canvas and plain CSS; tested with Vitest, Testing Library and playwright-core.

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
| `npm run check:layout` | After a build: checks in headless Chrome |

### Content and limits

All copy and types live in `src/data/index.ts`. To add a project: an entry in `PROJECTS`, its `title` and `desc` in both `PROJECT_COPY.es` and `.en`, and WebP screenshots in `public/assets/<project>/`. The counter, the index (newest first) and the card follow. The entrance plays on every load of the wall and is skipped by any key or tap; the colour palette changes on every load. No performance measurement is published. The repository declares no licence; the Anton and Archivo fonts carry their OFL licence in `public/fonts/`.

### Deployment

Every push to `main` builds and publishes to GitHub Pages through [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). Pull requests run [`ci.yml`](.github/workflows/ci.yml): lint, format check, tests and build.
