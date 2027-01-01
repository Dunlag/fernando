// Bilingual content for Fernando's portfolio

export type Lang = 'es' | 'en'

interface ProjectBase {
  id: string
  year: string
  url: string
  repo?: string
  tags: readonly string[]
  shots: readonly string[]
}

interface ExperimentBase {
  id: string
  stack: string
  url: string
  thumb: string
}

export interface ItemCopy {
  title: string
  desc: string
  /** small print next to a screenshot: data/credit notices that must travel with it */
  note?: string
}

export type TopicId =
  | 'presentacion'
  | 'sobre-mi'
  | 'oficio'
  | 'pocket-tape'
  | 'onda'
  | 'trabajo'
  | 'rebote'
  | 'stack'
  | 'notas'
  | 'notas-rebote'
  | 'github'
  | 'trayectoria'
  | 'fuera'
  | 'contacto'

export interface TopicCopy {
  title: string
  /** first paragraph is the lead; "Subhead|Body" renders a bold run-in subhead */
  article: string[]
  /** labels of the internal links of the panel, in order */
  links: string[]
  facts: string[]
}

/** Everything a language must provide. DATA.es and DATA.en are both checked against it. */
export interface Copy {
  wall: {
    label: string
    /** tab title on the wall; the Spanish one matches index.html */
    pageTitle: string
    /** button that switches to the other language */
    switchTo: string
    switchLabel: string
    hint: string
    craft: string[]
    demos: string
    workKicker: string
    workBig: [string, string]
    notes: string
    noteEntries: [[string, string], [string, string]]
    years: string
    helloBig: [string, string]
    open: string
    about: string
    tape: string
    skate: string
    off: string
  }
  ui: {
    close: string
    closeLabel: string
    prev: string
    next: string
    play: string
    stop: string
    jump: string
    landings: [string, string, string]
    landingLabel: string
    tempoDown: string
    tempoUp: string
    cyclesDown: string
    cyclesUp: string
    cycles: string
    step: string
    wave: string
    board: string
    email: string
    message: string
    send: string
    status: string
    emptyMessage: string
    mailSubject: string
    replyTo: string
    demo: string
    code: string
    projects: string
    problem: string
    tech: string
    tools: string
    index: string
    prevItem: string
    navLabel: string
    keysHint: string
    newTab: string
    noDemo: string
    privateCode: string
    agency: string
    agencyNote: string
    offline: string
    soon: string
    cv: string
  }
  alt: { portrait: string; desk: string; stage: string; studio: string; shot: string }
  stackGroups: { title: string; items: string }[]
  path: {
    heading: string
    work: { role: string; place: string; when: string; desc: string }[]
    learning: { title: string; place: string; when: string }[]
  }
  noShot: string
  topics: Record<TopicId, TopicCopy>
}

const A = import.meta.env.BASE_URL + 'assets/'

/** One CV PDF per language; the download button picks the one for the active language */
export const CV_URL: Record<Lang, string> = {
  es: A + 'cv-fernando-pinilla.pdf',
  en: A + 'cv-fernando-pinilla-en.pdf',
}

/** Personal figures that go stale: change them here and nowhere else */
export const FIGURES = { year: 2026, citiesVisited: 9, spotifyMinutes: 34387 }

/** Two-digit years of the path panel: its title, its tile and the tile's accessible name */
export const PATH_YEARS = { from: 23, to: 27 }
const pathRange = `${PATH_YEARS.from}—${PATH_YEARS.to}`

export const CONTACT = {
  email: 'fernando.pinilla85@gmail.com',
  github: 'https://github.com/Dunlag',
  linkedin: 'https://linkedin.com/in/fernandopinillavalbuena',
}

const PROJECTS = [
  {
    id: 'two-black-cats',
    year: '2026.05',
    url: 'https://dunlag.github.io/Two-Black-Cats/',
    repo: 'https://github.com/Dunlag/Two-Black-Cats',
    tags: ['Canvas', 'CSS3', 'JS'],
    shots: [
      A + 'twoBlackCats/two-black-cats01.webp',
      A + 'twoBlackCats/two-black-cats00.webp',
      A + 'twoBlackCats/two-black-cats02.webp',
      A + 'twoBlackCats/two-black-cats04.webp',
      A + 'twoBlackCats/two-black-cats05.webp',
    ],
  },
  {
    id: 'toldos',
    year: '2026.05',
    url: 'https://dunlag.github.io/toldos-venecianos-landing/',
    repo: 'https://github.com/Dunlag/toldos-venecianos-landing',
    tags: ['React 18', 'Claude Design', 'GH Pages'],
    shots: [
      A + 'toldosVenecianos/toldos-venecianos00.webp',
      A + 'toldosVenecianos/toldos-venecianos01.webp',
      A + 'toldosVenecianos/toldos-venecianos02.webp',
      A + 'toldosVenecianos/toldos-venecianos03.webp',
      A + 'toldosVenecianos/toldos-venecianos04.webp',
    ],
  },
  {
    id: 'marathon',
    year: '2026.02',
    url: import.meta.env.BASE_URL + 'projects/marathon-concept/',
    repo: 'https://github.com/Dunlag/fernando/tree/main/public/projects/marathon-concept',
    tags: ['HTML5', 'CSS3', 'JS'],
    shots: [
      A + 'marathon/marathon01.webp',
      A + 'marathon/marathon02.webp',
      A + 'marathon/marathon03.webp',
      A + 'marathon/marathon04.webp',
      A + 'marathon/marathon05.webp',
    ],
  },
  {
    id: 'obras-elena',
    year: '2026',
    url: 'https://dunlag.github.io/Obras-helen/',
    repo: 'https://github.com/Dunlag/Obras-helen',
    tags: ['HTML5', 'CSS3', 'JS'],
    shots: [
      A + 'obrasHelen/obras-helen01.webp',
      A + 'obrasHelen/obras-helen02.webp',
      A + 'obrasHelen/obras-helen03.webp',
      A + 'obrasHelen/obras-helen04.webp',
      A + 'obrasHelen/obras-helen02.webp',
    ],
  },
  {
    id: 'sol-y-sombra',
    year: '2026.12',
    url: 'https://dunlag.github.io/SolYSombra-codigo/',
    repo: 'https://github.com/Dunlag/SolYSombra-codigo',
    tags: ['Astro', 'React', 'TypeScript', 'MapLibre'],
    shots: [A + 'solYSombra/sol-y-sombra01.webp'],
  },
  {
    id: 'hue-to-ui',
    year: '2026.12',
    url: 'https://dunlag.github.io/hue-to-ui/',
    repo: 'https://github.com/Dunlag/hue-to-ui',
    tags: ['HTML5', 'CSS3', 'JS', 'WCAG 2.2'],
    shots: [A + 'hueToUi/hue-to-ui01.webp'],
  },
] as const satisfies readonly ProjectBase[]

export type ProjectId = (typeof PROJECTS)[number]['id']
export interface Project extends ProjectBase {
  id: ProjectId
}
/** Newest first by `year` ('2026.05', or just '2026', which goes after its dated months); ties keep the data order */
export const newestFirst = <T extends { year: string }>(items: readonly T[]) =>
  [...items].sort((a, b) => b.year.localeCompare(a.year))

export const PROJECTS_COMMON: readonly Project[] = newestFirst<Project>(PROJECTS)

/** Agency work without a public repo: shown as one compact row, not as cards. Names are proper nouns, so no per-language copy.
 *  url is omitted when the client site is no longer reachable: the row stays, as plain text. */
export const AGENCY: readonly { name: string; year?: string; url?: string; tags: readonly string[] }[] = [
  { name: 'Pacífico Residences', year: '2025.08', url: 'https://pacificoresidences.com/', tags: ['PHP', 'CSS3', 'JS'] },
  // gardenhomes.puertonarixa.com stopped resolving (DNS) on 2026-12-22; the root domain now hosts another promotion
  { name: 'Puerto Narixa', year: '2025.06', tags: ['PHP', 'HTML5', 'CSS3'] },
  { name: 'Finca Avignon', year: '2025.07', url: 'https://fincaavignon.es/', tags: ['PHP', 'HTML5', 'CSS3'] },
  { name: 'Mipuf', year: '2025+', url: 'https://www.mipuf.es/', tags: ['PrestaShop', 'E-com'] },
  { name: 'Cenep', year: '2026.10', url: 'https://cenep.kodoo.es/', tags: ['Odoo', 'E-com'] },
  { name: 'Umbro Iberia', year: '2025', url: 'https://umbro.es/', tags: ['PrestaShop', 'Elementor', 'E-com'] },
  {
    name: 'Serenity Hills',
    year: '2026',
    url: 'https://serenityhills.proyectosavanza.com/',
    tags: ['PHP', 'HTML5', 'CSS3'],
  },
]

interface ToolBase {
  id: string
  stack: string
  /** repo URL, kept ready while the repo is private; only rendered when repoPublic */
  repo?: string
  repoPublic: boolean
  /** public page for the tool (e.g. a marketplace listing); makes the whole card a link, labelled by TOOL_COPY[lang][id].link */
  url?: string
  /** no repo yet at all */
  soon?: boolean
  /** screenshot under public/assets/tools/; a placeholder is drawn while missing */
  shot?: string
}

const TOOLS = [
  {
    id: 'escrow',
    shot: A + 'tools/escrow.webp',
    stack: 'Go · Bubble Tea',
    repo: 'https://github.com/Dunlag/escrow',
    repoPublic: false,
  },
  { id: 'tesla', stack: 'GJS · GNOME Shell 50', repoPublic: false, soon: true },
  {
    id: 'spotify-cli',
    shot: A + 'tools/spotify-cli.webp',
    stack: 'Ink · React · TypeScript',
    repo: 'https://github.com/Dunlag/spotify-cli',
    repoPublic: true,
  },
  {
    id: 'colmena',
    shot: A + 'tools/colmena.webp',
    stack: 'TypeScript · Orca plugin',
    repo: 'https://github.com/Dunlag/colmena',
    repoPublic: true,
  },
  {
    id: 'conversor-de-imagen',
    shot: A + 'tools/conversor-de-imagen.webp',
    stack: 'Rust · Tauri 2 · JS',
    repo: 'https://github.com/Dunlag/conversor-de-imagen',
    repoPublic: true,
  },
  {
    id: 'sitio',
    shot: A + 'tools/sitio.webp',
    stack: 'Electron · Node',
    repo: 'https://github.com/Dunlag/sitio-cli',
    repoPublic: false,
  },
  {
    id: 'creador-de-videos',
    shot: A + 'tools/creador-de-videos.webp',
    stack: 'Node · Canvas · Kokoro',
    url: 'https://www.youtube.com/@AskPloc',
    repo: 'https://github.com/Dunlag/creador-de-videos',
    repoPublic: false,
  },
  {
    id: 'autostart-workspaces',
    shot: A + 'tools/autostart-workspaces.webp',
    stack: 'QML · Bash · Hyprland',
    url: 'https://plugins.omarchy.org/plugin.html?id=io.github.dunlag.autostart-workspaces',
    repoPublic: false,
  },
  {
    id: 'poplienzo',
    shot: A + 'tools/poplienzo.webp',
    stack: 'WordPress',
    url: 'https://wordpress.org/plugins/poplienzo/',
    repoPublic: false,
  },
  {
    id: 'plugins-opencode',
    stack: 'JavaScript · OpenCode 2',
    repo: 'https://github.com/Dunlag/plugins-opencode',
    repoPublic: true,
  },
] as const satisfies readonly ToolBase[]

export type ToolId = (typeof TOOLS)[number]['id']
export interface Tool extends ToolBase {
  id: ToolId
}
export const TOOLS_COMMON: readonly Tool[] = TOOLS

// Typed by id: a tool missing its copy in either language does not compile
export const TOOL_COPY: Record<
  Lang,
  Record<ToolId, { title: string; problem: string; link?: string; note?: string }>
> = {
  es: {
    escrow: {
      title: 'ESCROW',
      problem: 'Estrategia espacial cyberpunk para jugar sin salir de la terminal.',
    },
    tesla: {
      title: 'Tesla para GNOME',
      problem:
        'El estado de mi coche en la barra de GNOME. Es un port de omarchy-tesla (MIT, de Jankees van Woezik) que acabo de empezar.',
    },
    'spotify-cli': {
      title: 'spotify-cli',
      problem:
        'Mando de Spotify para la terminal, con carátula, letra y todo desde el teclado. No reproduce audio: controla un dispositivo abierto (Premium).',
      note: 'Captura con datos de ejemplo: canción, letra y API simuladas.',
    },
    colmena: {
      title: 'Colmena',
      problem:
        'Plugin de Orca: grafo en vivo de mi montaje de agentes (bots, workers y automatizaciones) en varias máquinas.',
      note: 'Captura con datos de ejemplo del repositorio (nombres ficticios), no de una instalación real.',
    },
    'conversor-de-imagen': {
      title: 'Conversor de imagen',
      problem: 'App de escritorio y CLI para comprimir, convertir y redimensionar imágenes por lotes en Linux.',
      note: 'Captura de la interfaz con el motor simulado: imágenes, pesos y ahorro inventados.',
    },
    sitio: {
      title: 'sitio',
      problem:
        'App de escritorio para abrir de golpe todo lo de un cliente (web, admin, staging, repo…) y auditar su web de paso.',
    },
    'creador-de-videos': {
      title: 'Creador de vídeos',
      problem: 'Mi estudio para hacer vídeos animados con código. Con él monto los del canal AskPloc.',
      link: 'Ver canal',
    },
    'autostart-workspaces': {
      title: 'Autostart Workspaces',
      problem:
        'Elige qué apps arrancan al iniciar sesión y en qué workspace de Hyprland se colocan. Plugin para Omarchy.',
      link: 'Ver plugin',
    },
    poplienzo: {
      title: 'Poplienzo',
      problem:
        'Plugin de WordPress que enseña una imagen de la biblioteca de medios en una ventana emergente centrada en la portada y la página de entradas, solo entre las fechas que elijas. No guarda cookies ni datos de visitantes.',
      link: 'Ver plugin',
      note: 'Captura de su página en WordPress.org.',
    },
    'plugins-opencode': {
      title: 'Plugins de OpenCode',
      problem:
        'Plugins propios para OpenCode 2. escudo-web trata todo lo que llega de internet como datos no fiables: bloquea direcciones locales o sospechosas y quita las líneas que parecen órdenes para la IA.',
    },
  },
  en: {
    escrow: {
      title: 'ESCROW',
      problem: 'Cyberpunk space strategy you play without leaving the terminal.',
    },
    tesla: {
      title: 'Tesla for GNOME',
      problem:
        "My car's status in the GNOME bar. It's a port of omarchy-tesla (MIT, by Jankees van Woezik) that I've just started.",
    },
    'spotify-cli': {
      title: 'spotify-cli',
      problem:
        "Spotify remote for the terminal, with cover art, lyrics and everything on the keyboard. It doesn't play audio: it drives an open device (Premium).",
      note: 'Screenshot with sample data: song, lyrics and API are simulated.',
    },
    colmena: {
      title: 'Colmena',
      problem: 'Orca plugin: a live graph of my agent setup (bots, workers and automations) across several machines.',
      note: 'Screenshot drawn from the repo sample data (made-up names), not a real install.',
    },
    'conversor-de-imagen': {
      title: 'Image converter',
      problem: 'Desktop app and CLI to compress, convert and resize images in batches on Linux.',
      note: 'Screenshot of the UI running the simulated engine: images, sizes and savings are made up.',
    },
    sitio: {
      title: 'sitio',
      problem:
        "Desktop app to open everything for a client (site, admin, staging, repo…) and audit their site while you're at it.",
    },
    'creador-de-videos': {
      title: 'Video maker',
      problem: 'My studio for making animated videos with code. I use it for the AskPloc channel.',
      link: 'View channel',
    },
    'autostart-workspaces': {
      title: 'Autostart Workspaces',
      problem: 'Pick which apps launch at login and on which Hyprland workspace each one lands. A plugin for Omarchy.',
      link: 'View plugin',
    },
    poplienzo: {
      title: 'Poplienzo',
      problem:
        'WordPress plugin that shows one Media Library image in a centered popup on the homepage and posts page, only between the dates you choose. It stores no cookies or visitor data.',
      link: 'View plugin',
      note: 'Screenshot of its WordPress.org page.',
    },
    'plugins-opencode': {
      title: 'OpenCode plugins',
      problem:
        'Custom plugins for OpenCode 2. escudo-web treats everything from the web as untrusted data: it blocks local or suspicious URLs and strips lines that look like instructions to the AI.',
    },
  },
}

const EXPERIMENTS = [
  {
    id: 'hover-dock',
    stack: 'CSS · JS',
    url: 'https://codepen.io/Fernando-Pinilla/pen/wBoayWM',
    thumb: A + 'labs/hover-dock.webp',
  },
  {
    id: 'navbar-anim',
    stack: 'CSS · JS',
    url: 'https://codepen.io/Fernando-Pinilla/pen/YPXOoPO',
    thumb: A + 'labs/navbar-anim.webp',
  },
  {
    id: 'error404-pen',
    stack: 'CSS · JS',
    url: 'https://codepen.io/Fernando-Pinilla/pen/raLXxZG',
    thumb: A + 'labs/error404-pen.webp',
  },
] as const satisfies readonly ExperimentBase[]

export type ExperimentId = (typeof EXPERIMENTS)[number]['id']
export interface Experiment extends ExperimentBase {
  id: ExperimentId
}
export const EXP_COMMON: readonly Experiment[] = EXPERIMENTS

// Typed by id: a project or experiment missing its copy in either language does not compile
export const PROJECT_COPY: Record<Lang, Record<ProjectId | ExperimentId, ItemCopy>> = {
  es: {
    'two-black-cats': {
      title: 'Two Black Cats',
      desc: 'Sitio personal para dos gatos bombay. Hero oscuro estilo editorial, revelado tipográfico y atmósfera con Canvas.',
    },
    toldos: {
      title: 'Toldos Venecianos',
      desc: 'De prompt a producción: diseño con Claude Design, implementación en React 18. Flujo AI-to-code completo.',
    },
    marathon: {
      title: 'Marathon Concept',
      desc: 'Recreación fiel del site oficial de Bungie. Paleta neón, efectos avanzados y responsive.',
    },
    'obras-elena': {
      title: 'Obras de Elena',
      desc: 'Web personal para que Elena publique y muestre sus obras. Proyecto real, en producción.',
    },
    'sol-y-sombra': {
      title: 'Sol y Sombra',
      desc: 'Mapa de terrazas de Málaga: al sol o a la sombra según la hora y hasta cuándo. Prototipo con 110 pruebas, modelo aún sin validar en la calle.',
      note: 'Mapa © colaboradores de OpenStreetMap (ODbL) · OpenFreeMap © OpenMapTiles · Terrazas: Ayuntamiento de Málaga',
    },
    'hue-to-ui': {
      title: 'Hue to UI',
      desc: 'Comprueba el contraste WCAG 2.2 de un par de colores, propone uno que cumpla AA y simula tres tipos de daltonismo.',
    },
    'hover-dock': {
      title: 'Dock Hover',
      desc: 'Dock estilo macOS con animación de hover. Pure CSS + JS, sin frameworks.',
    },
    'navbar-anim': {
      title: 'Navbar Animado',
      desc: 'Menú de navegación con animación de apertura y cierre.',
    },
    'error404-pen': {
      title: 'Error 404',
      desc: 'Página 404 animada, experimento en CodePen.',
    },
  },
  en: {
    'two-black-cats': {
      title: 'Two Black Cats',
      desc: 'Personal site for two Bombay cats. Dark editorial hero, typographic reveal and Canvas atmosphere.',
    },
    toldos: {
      title: 'Venetian Blinds',
      desc: 'Prompt to production: designed with Claude Design, built in React 18. Full AI-to-code flow.',
    },
    marathon: {
      title: 'Marathon Concept',
      desc: "Faithful recreation of Bungie's official site. Neon palette, advanced effects, responsive.",
    },
    'obras-elena': {
      title: "Elena's Art",
      desc: 'Personal site where Elena publishes and showcases her artwork. Real project, in production.',
    },
    'sol-y-sombra': {
      title: 'Sol y Sombra',
      desc: 'Map of Málaga terraces: sun or shade by time of day, and until when. A prototype with 110 tests; the model is not yet validated on the street.',
      note: 'Map © OpenStreetMap contributors (ODbL) · OpenFreeMap © OpenMapTiles · Terraces: Málaga City Council',
    },
    'hue-to-ui': {
      title: 'Hue to UI',
      desc: 'Checks the WCAG 2.2 contrast of a colour pair, suggests one that passes AA and simulates three kinds of colour blindness.',
    },
    'hover-dock': {
      title: 'Dock Hover',
      desc: 'macOS-style dock with hover animation. Pure CSS + JS, no frameworks.',
    },
    'navbar-anim': {
      title: 'Animated Navbar',
      desc: 'Navigation menu with open/close animation.',
    },
    'error404-pen': {
      title: 'Error 404',
      desc: 'Animated 404 page, CodePen experiment.',
    },
  },
}

const spotify = (locale: string) => FIGURES.spotifyMinutes.toLocaleString(locale)

export const DATA: Record<Lang, Copy> = {
  es: {
    wall: {
      label: 'Portfolio de Fernando Pinilla. Pulsa cualquier panel para girarlo.',
      pageTitle: 'Fernando Pinilla — Desarrollador web en Málaga · React, TypeScript y PHP',
      switchTo: 'EN',
      switchLabel: 'EN: switch to English',
      hint: 'Pulsa cualquier panel para girarlo',
      craft: ['Frontend,', 'herramientas', 'y agentes', 'con IA.', 'Del directo', 'al código.'],
      demos: 'Demos vivas',
      workKicker: 'Proyectos',
      workBig: ['TRABAJO', 'SELECTO'],
      notes: 'Notas',
      noteEntries: [
        ['Ritmo estable', 'en el navegador'],
        ['¿Cuándo se', 'siente firme un rebote?'],
      ],
      years: 'Trayectoria',
      helloBig: ['DI', 'HOLA.'],
      open: 'Abierto a nuevos proyectos',
      about: 'Sobre Fernando',
      tape: 'Probar Pocket Tape, secuenciador de ocho pasos',
      skate: 'Probar demo de física y amortiguación',
      off: 'De los escenarios y platós al navegador',
    },
    ui: {
      close: 'Cerrar',
      closeLabel: 'Cerrar y volver al portfolio',
      prev: 'Atrás',
      next: 'Siguiente',
      play: 'Reproducir',
      stop: 'Parar',
      jump: 'Saltar',
      landings: ['Suave', 'Medio', 'Firme'],
      landingLabel: 'Amortiguación al aterrizar',
      tempoDown: 'Bajar tempo',
      tempoUp: 'Subir tempo',
      cyclesDown: 'Reducir ciclos',
      cyclesUp: 'Aumentar ciclos',
      cycles: 'ciclos',
      step: 'Paso',
      wave: 'Forma de onda',
      board: 'Estudio de movimiento y rebote',
      email: 'Tu correo',
      message: 'Tu proyecto',
      send: 'Transmitir mensaje',
      status: 'Revísalo en tu app de correo antes de enviar.',
      emptyMessage: 'Cuéntame brevemente tu proyecto.',
      mailSubject: 'Contacto desde portfolio',
      replyTo: 'Responder a',
      demo: 'Demo',
      code: 'Código',
      projects: 'proyectos',
      problem: 'El problema',
      tech: 'Tecnologías',
      tools: 'Herramientas',
      index: 'Índice',
      prevItem: 'Anterior',
      navLabel: 'Recorrer las fichas',
      keysHint: 'Teclado: ← → para pasar de ficha, Esc para cerrar',
      newTab: 'Abre en una pestaña nueva',
      noDemo: 'Sin demo pública',
      privateCode: 'Código privado',
      agency: 'Trabajo de agencia',
      agencyNote:
        'Webs de cliente en PHP, WordPress y PrestaShop. Las desarrollo primero en local con Docker y luego las subo.',
      offline: 'web ya no disponible',
      soon: 'Próximamente',
      cv: 'Ver CV (PDF)',
    },
    alt: {
      portrait: 'Retrato de Fernando Pinilla',
      desk: 'Mesa de sonido digital SD Ten en concierto',
      stage: 'Escenario durante el montaje antes del directo',
      studio: 'Plató de televisión antes del directo',
      shot: 'Captura de',
    },
    stackGroups: [
      { title: 'Frontend', items: 'React · TypeScript · JavaScript · HTML5 · CSS moderno · GSAP · Canvas' },
      { title: 'Backend', items: 'Node.js · PHP · MySQL · REST APIs' },
      { title: 'Herramientas', items: 'Git · Docker · Vite · Figma' },
      { title: 'Terminal / IA', items: 'Go · Bubble Tea · Ink · GJS · Claude Code · Agentes' },
    ],
    path: {
      heading: 'EXPERIENCIA Y FORMACIÓN',
      work: [
        {
          role: 'Desarrollador web',
          place: 'NetSolutions · agencia web, Málaga',
          when: 'Desde marzo de 2024',
          desc: 'Landings maquetadas desde Figma, sitios WordPress y tiendas PrestaShop para clientes, con atención al rendimiento, el SEO técnico y la accesibilidad.',
        },
      ],
      learning: [
        {
          title: 'FP Técnico Superior en Desarrollo de Aplicaciones Web (DAW)',
          place: 'Cesur Málaga Este',
          when: '2023–2025',
        },
        {
          title: 'AI Engineering from Scratch',
          place: 'aiengineeringfromscratch.com',
          when: 'En curso, desde nov. 2026',
        },
      ],
    },
    noShot: 'Sin captura',
    topics: {
      presentacion: {
        title: 'Hola, soy Fernando.',
        article: [
          'Diseño webs imposibles de ignorar.',
          'Frontend que también construye herramientas, TUIs y flujos con IA. React, CSS y JavaScript en la web; Go y Node en la terminal. Código que se sigue entendiendo seis meses después.',
          'Para recorrer este portfolio, abre Trabajo selecto para ver los proyectos, prueba el secuenciador en la mesa de sonido o salta a GitHub para revisar las herramientas de terminal y agentes.',
        ],
        links: ['Mis proyectos', 'Trayectoria', 'Di hola'],
        facts: ['Málaga · Remoto', 'Del directo al código'],
      },
      'sobre-mi': {
        title: 'Del directo',
        article: [
          'Antes dirigía el sonido de conciertos, cine y publicidad en Londres. Hoy aplico esa misma precisión a cada interfaz que construyo.',
          'Me gusta el desarrollo web casi tanto como discutir el orden correcto de ver Star Wars: coger una idea suelta y convertirla en una página que carga rápido y se entiende a la primera. Vengo del directo —conciertos, rodajes—, donde no hay segundas tomas, y esa costumbre de hacer las cosas bien al momento se me quedó pegada.',
          'Del directo me quedé con la manía de no fiarme de «ya saldrá bien». En el escenario no hay segundas tomas; en código lo equivalente son los tests. Por eso, además de webs, ahora hago herramientas de terminal, juegos y agentes con IA, y los que importan llevan tests.',
          'Hago frontend con HTML, CSS y JavaScript, cuidando el rendimiento, la accesibilidad y el SEO sin dármelas de gurú de nada. Lo que me importa: que la web vaya fina y que el código siga teniendo sentido cuando vuelvo a él meses después. Desde Málaga y casi siempre en remoto.',
        ],
        links: ['Pocket Tape', 'Fuera del reloj'],
        facts: [
          'Londres → Málaga',
          `${spotify('es-ES')} min Spotify en ${FIGURES.year}`,
          'Star Wars 6→11',
          'Sin segundas tomas',
        ],
      },
      oficio: {
        title: 'Qué hago',
        article: [
          'Llevo años creando experiencias — antes en directo, ahora en el navegador. La web es solo otro escenario donde montar el espectáculo.',
          'Frontend|React y TypeScript, o HTML, CSS y JS a pelo, según pida el proyecto. Mira Trabajo selecto.',
          'Diseño|UI/UX con carácter y animación (GSAP, Canvas): Two Black Cats, y el flujo de Claude Design a React de Toldos.',
          'Web de agencia|PHP, WordPress y PrestaShop en proyectos reales de cliente, montados primero en local con Docker.',
          'Herramientas|CLIs y TUIs en Go y Node, y un motor de vídeo propio. Mira Herramientas.',
        ],
        links: ['Probar ritmo', 'Notas técnicas', 'Mi stack'],
        facts: ['10+ proyectos', 'Hecho a mano'],
      },
      'pocket-tape': {
        title: 'Pocket Tape',
        article: [
          'Un pequeño guiño a mi etapa tras la mesa de sonido: un secuenciador de ocho pasos que corre directamente en el navegador.',
          'Usa tonos senoidales puros de la Web Audio API, así que arranca al instante sin descargar muestras. Activa o silencia pasos para desplazar el pulso mientras suena y ajusta el tempo sobre la marcha.',
          'Si el sonido dependiera del repintado visual, cualquier tirón del navegador rompería el ritmo. Por eso dos relojes distintos se encargan del trabajo: el reloj de audio agenda cada nota con antelación y la interfaz simplemente se actualiza en el siguiente fotograma libre.',
          'La misma filosofía que en un concierto: la señal de audio manda y la pantalla acompaña.',
        ],
        links: ['Cómo funciona', 'Proyectos'],
        facts: ['Web Audio API'],
      },
      onda: {
        title: 'Señal',
        article: [
          'A veces una señal compleja cabe mejor en 52 barras limpias que en una gráfica saturada.',
          'Esta demo combina dos ondas —un seno rápido multiplicado por un coseno lento— y aplica valor absoluto para dibujar una envolvente simétrica en SVG.',
          'Sube o baja el número de ciclos para ver cómo las crestas se compactan mientras la envolvente mantiene el ritmo general. Es el tipo de experimentación visual directa que también disfruto en Canvas, SVG y CSS puro.',
          'Si te interesan mis pruebas de contraste y color, echa un vistazo a Hue to UI en la sección de proyectos.',
        ],
        links: ['Proyectos', 'Física / Rebote', 'Pocket Tape'],
        facts: ['52 barras', 'SVG en vivo'],
      },
      trabajo: {
        title: 'Trabajo selecto',
        article: ['Lo que he construido, lo último primero.'],
        links: ['Contacto'],
        facts: [],
      },
      rebote: {
        title: 'Rebote',
        article: [
          'Una animación no solo se mide en milisegundos: importa cuánta energía sobrevive tras el impacto.',
          'En esta demo interactiva cada salto dura exactamente 480 ms en el aire. Lo único que cambia entre Suave, Medio y Firme es la amortiguación exponencial que frena los rebotes al tocar la línea.',
          'Pruébalo lado a lado. En directo o en interfaz, quitar la vibración sobrante sin recortar el gesto da una sensación mucho más limpia y precisa.',
          'Cuando una transición parece lenta, muchas veces no hace falta acelerarla — basta con afinar el aterrizaje.',
        ],
        links: ['Leer la nota', 'Proyectos'],
        facts: ['480 ms'],
      },
      stack: {
        title: 'Mi stack',
        article: [
          'Las herramientas con las que construyo. Elijo lo que hace el trabajo rápido, accesible y fácil de mantener — no por moda.',
          'Frontend|React, TypeScript, JavaScript, HTML5, CSS moderno, GSAP, Canvas.',
          'Backend|Node.js, PHP, MySQL, REST APIs.',
          'Herramientas|Git, Docker, Vite, Figma.',
          'Herramientas e IA|Go, Bubble Tea, Ink, GJS, Claude Code, Agentes.',
        ],
        links: ['GitHub', 'Proyectos'],
        facts: ['Web + CLI'],
      },
      notas: {
        title: 'Ritmo estable',
        article: [
          'Ritmo estable en el navegador',
          'A 120 pulsaciones por minuto, una corchea dura 125 ms. Si disparas las notas con un temporizador corriente del hilo principal, cualquier renderizado pesado retrasa el pulso.',
          'Pocket Tape consulta cada 25 ms el reloj de hardware de Web Audio y agenda las notas que caen en los próximos 110 ms. El sonido sale clavado y el resaltado visual se dibuja en el siguiente fotograma disponible.',
          '¿Por qué 110 ms de margen? Una ventana más grande aguantaría bloqueos mayores, pero dejaría menos margen de respuesta cuando tocas un paso en directo.',
          'Es el mismo criterio que aplico a mis proyectos: separar la lógica crítica de la capa visual y probar los casos límite con tests.',
        ],
        links: ['Probarlo', 'Siguiente nota', 'Proyectos'],
        facts: ['125 ms', '120 bpm', '01 / 02'],
      },
      'notas-rebote': {
        title: 'Buen aterrizaje',
        article: [
          '¿Cuándo se siente firme un rebote?',
          'Si mides una transición desde que empieza hasta que muere el último píxel de temblor, el ojo humano percibe el final mucho antes: justo cuando aterriza el movimiento principal.',
          'En la demo separamos la curva en el impacto. Medio arco de seno lleva el salto en el aire; al tocar la línea arranca un decaimiento exponencial que regula la altura de los rebotes.',
          'Los modos Suave, Medio y Firme comparten el mismo ritmo entre rebotes: solo cambia cuánto se atenúa la energía. Un buen ajuste da peso real sin tener que recortar el vuelo.',
        ],
        links: ['Probarlo', 'Primera nota', 'Proyectos'],
        facts: ['480 ms', '02 / 02'],
      },
      github: {
        title: 'GitHub',
        article: [
          'Además de webs, construyo herramientas de terminal, juegos, plugins y automatizaciones. Cada enlace abre el código o la página pública.',
        ],
        links: ['Mi stack', 'Proyectos'],
        facts: [],
      },
      trayectoria: {
        title: pathRange,
        article: ['Experiencia en agencia web, formación DAW y aprendizaje continuo en ingeniería de IA.'],
        links: ['Proyectos', 'Hablemos', 'Mi stack'],
        facts: ['NetSolutions', 'DAW · Cesur', 'Málaga, ES'],
      },
      fuera: {
        title: 'Fuera del reloj',
        article: [
          'Llevo años creando experiencias — antes en directo entre mesas de sonido, escenarios y platós de televisión en Londres; ahora desde el navegador en Málaga.',
          'Mesa de sonido en directo|Años trabajando con directo, cine y publicidad donde una sola caída no tenía repetición.',
          'Patio de pruebas (Labs)|Tres experimentos sueltos: un dock con hover, una 404 con Canvas y un menú que se abre y se cierra. Sin frameworks, solo HTML, CSS y JS.',
          `Otros intereses|${FIGURES.citiesVisited} ciudades visitadas en ${FIGURES.year}, ${spotify('es-ES')} minutos de música en Spotify en ${FIGURES.year}, vídeos animados hechos con código en el canal AskPloc y mi orden sagrado de Star Wars: 6, 7, 8, 1, 2, 3, 9, 10, 11.`,
        ],
        links: [],
        facts: [`${FIGURES.citiesVisited} ciudades en ${FIGURES.year}`],
      },
      contacto: {
        title: 'Di hola',
        article: [
          '¿Tienes una idea entre manos o quieres comentar algo? Escríbeme directamente.',
          'Estoy basado en Málaga (España) y trabajo también en remoto en proyectos de frontend, webs de producto, aterrizajes desde Figma o herramientas a medida.',
          'Si prefieres escribirme fuera del formulario, puedes usar mi correo o conectar por LinkedIn y GitHub.',
          'Cuéntame qué necesitas construir, para cuándo y cualquier contexto útil — respondo sin rodeos.',
        ],
        links: [],
        facts: ['Málaga · Remoto'],
      },
    },
  },
  en: {
    wall: {
      label: "Fernando Pinilla's portfolio. Press any panel to flip it.",
      pageTitle: 'Fernando Pinilla — Web developer in Málaga · React, TypeScript and PHP',
      switchTo: 'ES',
      switchLabel: 'ES: cambiar a español',
      hint: 'Press any panel to flip it',
      craft: ['Frontend,', 'tools', 'and AI', 'agents.', 'From stage', 'to code.'],
      demos: 'Live demos',
      workKicker: 'Projects',
      workBig: ['SELECTED', 'WORK'],
      notes: 'Notes',
      noteEntries: [
        ['Steady tempo', 'in the browser'],
        ['When does a', 'bounce feel firm?'],
      ],
      years: 'Path',
      helloBig: ['SAY', 'HI.'],
      open: 'Open to new projects',
      about: 'About Fernando',
      tape: 'Try Pocket Tape, an eight-step sequencer',
      skate: 'Try the physics and damping demo',
      off: 'From stages and studios to the browser',
    },
    ui: {
      close: 'Close',
      closeLabel: 'Close and return to the portfolio',
      prev: 'Back',
      next: 'Next',
      play: 'Play',
      stop: 'Stop',
      jump: 'Jump',
      landings: ['Soft', 'Medium', 'Firm'],
      landingLabel: 'Landing damping',
      tempoDown: 'Lower tempo',
      tempoUp: 'Raise tempo',
      cyclesDown: 'Fewer cycles',
      cyclesUp: 'More cycles',
      cycles: 'cycles',
      step: 'Step',
      wave: 'Waveform',
      board: 'Motion and bounce study',
      email: 'Your email',
      message: 'Your project',
      send: 'Transmit message',
      status: 'Check it in your mail app before sending.',
      emptyMessage: 'Tell me briefly about your project.',
      mailSubject: 'Contact from portfolio',
      replyTo: 'Reply to',
      demo: 'Demo',
      code: 'Code',
      projects: 'projects',
      problem: 'The problem',
      tech: 'Technologies',
      tools: 'Tools',
      index: 'Index',
      prevItem: 'Previous',
      navLabel: 'Browse the cards',
      keysHint: 'Keyboard: ← → to move between cards, Esc to close',
      newTab: 'Opens in a new tab',
      noDemo: 'No public demo',
      privateCode: 'Private code',
      agency: 'Agency work',
      agencyNote:
        'Client sites in PHP, WordPress and PrestaShop. I build them locally with Docker first, then ship them.',
      offline: 'site no longer online',
      soon: 'Coming soon',
      cv: 'View CV (PDF)',
    },
    alt: {
      portrait: 'Portrait of Fernando Pinilla',
      desk: 'SD Ten digital mixing desk at a concert',
      stage: 'Stage during load-in before a show',
      studio: 'TV studio set before going live',
      shot: 'Screenshot of',
    },
    stackGroups: [
      { title: 'Frontend', items: 'React · TypeScript · JavaScript · HTML5 · Modern CSS · GSAP · Canvas' },
      { title: 'Backend', items: 'Node.js · PHP · MySQL · REST APIs' },
      { title: 'Tooling', items: 'Git · Docker · Vite · Figma' },
      { title: 'Terminal / AI', items: 'Go · Bubble Tea · Ink · GJS · Claude Code · Agents' },
    ],
    path: {
      heading: 'EXPERIENCE & EDUCATION',
      work: [
        {
          role: 'Web developer',
          place: 'NetSolutions · web agency, Málaga',
          when: 'Since March 2024',
          desc: 'Landing pages built from Figma, WordPress sites and PrestaShop stores for clients, with attention to performance, technical SEO and accessibility.',
        },
      ],
      learning: [
        {
          title: 'Higher Technician in Web Application Development (Spanish vocational degree, DAW)',
          place: 'Cesur Málaga Este',
          when: '2023–2025',
        },
        {
          title: 'AI Engineering from Scratch',
          place: 'aiengineeringfromscratch.com',
          when: 'In progress, since Nov 2026',
        },
      ],
    },
    noShot: 'No screenshot',
    topics: {
      presentacion: {
        title: "Hi, I'm Fernando.",
        article: [
          'I build sites impossible to ignore.',
          'Frontend that also builds tools, TUIs and AI workflows. React, CSS and JavaScript on the web; Go and Node in the terminal. Code that still reads clean six months later.',
          'To explore this portfolio, open Selected work to see the projects, try the sequencer on the mixing desk or jump to GitHub to browse the terminal and agent tools.',
        ],
        links: ['My projects', 'Path', 'Say hi'],
        facts: ['Málaga · Remote', 'From stage to code'],
      },
      'sobre-mi': {
        title: 'From stage',
        article: [
          'I used to run sound for concerts, film and ad shoots in London. Today I bring that same precision to every interface I build.',
          'I like web development almost as much as arguing about the right order to watch Star Wars: taking a loose idea and turning it into a page that loads fast and makes sense the first time. I come from live work —concerts, shoots— where there are no second takes, and that habit of getting things right on the spot stuck with me.',
          "Live work left me with a distrust of 'it'll be fine'. On stage there are no second takes; in code the equivalent is tests. That's why, besides websites, I now build terminal tools, games and AI agents, and the ones that matter come with tests.",
          'I build frontend with HTML, CSS and JavaScript, keeping an eye on performance, accessibility and SEO without acting like some kind of guru. What matters to me: the site runs smooth and the code still makes sense when I come back to it months later. From Málaga, mostly remote.',
        ],
        links: ['Pocket Tape', 'Off the clock'],
        facts: [
          'London → Málaga',
          `${spotify('en-US')} Spotify min in ${FIGURES.year}`,
          'Star Wars 6→11',
          'No second takes',
        ],
      },
      oficio: {
        title: 'What I do',
        article: [
          "I've spent years crafting experiences — first live, now in the browser. The web is just another stage to put on the show.",
          'Frontend|React and TypeScript, or bare HTML, CSS and JS, whatever the project asks for. See Selected work.',
          'Design|UI/UX with character and motion (GSAP, Canvas): Two Black Cats, and the Claude Design to React flow behind Toldos.',
          'Agency web|PHP, WordPress and PrestaShop on real client projects, built locally with Docker first.',
          'Tools|CLIs and TUIs in Go and Node, plus a home-made video engine. See Tools.',
        ],
        links: ['Try the beat', 'Tech notes', 'My stack'],
        facts: ['10+ projects', 'Hand-built'],
      },
      'pocket-tape': {
        title: 'Pocket Tape',
        article: [
          'A small nod to my years behind the mixing desk: an eight-step sequencer running right in the browser.',
          'It uses pure sine tones from the Web Audio API, so it starts instantly with no samples to download. Toggle steps to shift the pulse while it plays and change the tempo on the fly.',
          'If sound depended on visual repaints, any browser hiccup would break the rhythm. So two clocks share the work: the audio clock schedules every note ahead of time and the interface simply catches up on the next free frame.',
          'Same philosophy as a concert: the audio signal leads and the screen follows.',
        ],
        links: ['How it works', 'Projects'],
        facts: ['Web Audio API'],
      },
      onda: {
        title: 'Signal',
        article: [
          'Sometimes a complex signal fits better into 52 clean bars than into a crowded chart.',
          'This demo combines two waves —a fast sine multiplied by a slow cosine— and takes the absolute value to draw a symmetric envelope in SVG.',
          'Raise or lower the number of cycles to watch the crests tighten while the envelope keeps the overall rhythm. It is the kind of direct visual experiment I also enjoy in Canvas, SVG and plain CSS.',
          'If you care about my contrast and colour tests, have a look at Hue to UI in the projects section.',
        ],
        links: ['Projects', 'Physics / Bounce', 'Pocket Tape'],
        facts: ['52 bars', 'Live SVG'],
      },
      trabajo: {
        title: 'Selected work',
        article: ["What I've built, latest first."],
        links: ['Contact'],
        facts: [],
      },
      rebote: {
        title: 'Bounce',
        article: [
          'An animation is not measured in milliseconds alone: how much energy survives the impact matters.',
          'In this demo every jump spends exactly 480 ms in the air. The only difference between Soft, Medium and Firm is the exponential damping that calms the bounces after touchdown.',
          'Try them side by side. Live or on screen, removing leftover wobble without clipping the gesture feels much cleaner and more precise.',
          'When a transition feels slow, often it does not need speeding up — just a better landing.',
        ],
        links: ['Read the note', 'Projects'],
        facts: ['480 ms'],
      },
      stack: {
        title: 'My stack',
        article: [
          "The tools I build with. I pick whatever makes the work fast, accessible and easy to maintain — not whatever's trending.",
          'Frontend|React, TypeScript, JavaScript, HTML5, Modern CSS, GSAP, Canvas.',
          'Backend|Node.js, PHP, MySQL, REST APIs.',
          'Tooling|Git, Docker, Vite, Figma.',
          'Tools and AI|Go, Bubble Tea, Ink, GJS, Claude Code, Agents.',
        ],
        links: ['GitHub', 'Projects'],
        facts: ['Web + CLI'],
      },
      notas: {
        title: 'Steady tempo',
        article: [
          'Steady tempo in the browser',
          'At 120 beats per minute an eighth note lasts 125 ms. Fire notes from an ordinary main-thread timer and any heavy render delays the pulse.',
          'Pocket Tape checks the Web Audio hardware clock every 25 ms and schedules the notes falling within the next 110 ms. The sound lands on time and the visual highlight is drawn on the next available frame.',
          'Why a 110 ms window? A wider one would survive longer stalls, but would respond more slowly when you toggle a step live.',
          'It is the same rule I apply to my projects: keep critical logic apart from the visual layer and test the edge cases.',
        ],
        links: ['Try it', 'Next note', 'Projects'],
        facts: ['125 ms', '120 bpm', '01 / 02'],
      },
      'notas-rebote': {
        title: 'Good landing',
        article: [
          'When does a bounce feel firm?',
          'If you time a transition from its start to the last pixel of wobble, the eye perceives the end much earlier: right when the main movement lands.',
          'The demo splits the curve at impact. Half a sine arc carries the jump; on touchdown an exponential decay takes over and sets the height of the bounces.',
          'Soft, Medium and Firm share the same rhythm between bounces: only the damping changes. A good setting gives real weight without cutting the flight short.',
        ],
        links: ['Try it', 'First note', 'Projects'],
        facts: ['480 ms', '02 / 02'],
      },
      github: {
        title: 'GitHub',
        article: [
          'Besides websites, I build terminal tools, games, plugins and automations. Each link opens the code or the public page.',
        ],
        links: ['My stack', 'Projects'],
        facts: [],
      },
      trayectoria: {
        title: pathRange,
        article: ['Web agency experience, a DAW degree and continuous learning in AI engineering.'],
        links: ['Projects', "Let's talk", 'My stack'],
        facts: ['NetSolutions', 'DAW · Cesur', 'Málaga, ES'],
      },
      fuera: {
        title: 'Off the clock',
        article: [
          "I've spent years crafting experiences — first live among mixing desks, stages and TV studios in London; now from the browser in Málaga.",
          'Live sound|Years of live, film and advertising work where a single dropout had no retake.',
          'Playground (Labs)|Three loose experiments: a hover dock, a Canvas 404 and a menu that opens and closes. No frameworks, just HTML, CSS and JS.',
          `Other interests|${FIGURES.citiesVisited} cities visited in ${FIGURES.year}, ${spotify('en-US')} minutes of music on Spotify in ${FIGURES.year}, code-animated videos on the AskPloc channel and my sacred Star Wars order: 6, 7, 8, 1, 2, 3, 9, 10, 11.`,
        ],
        links: [],
        facts: [`${FIGURES.citiesVisited} cities in ${FIGURES.year}`],
      },
      contacto: {
        title: 'Say hi',
        article: [
          'Got something you want to build, or just want to say hi? Write to me directly.',
          "I'm based in Málaga (Spain) and also work remotely on frontend projects, product sites, Figma builds or custom tools.",
          'If you would rather skip the form, use my email or connect on LinkedIn and GitHub.',
          'Tell me what you need to build, by when and any useful context — I answer straight.',
        ],
        links: [],
        facts: ['Málaga · Remote'],
      },
    },
  },
}

/** Public repos picked by hand for the GitHub panel: no call to the GitHub API */
export const GITHUB_PICKS: readonly ToolId[] = ['spotify-cli', 'colmena', 'conversor-de-imagen']
