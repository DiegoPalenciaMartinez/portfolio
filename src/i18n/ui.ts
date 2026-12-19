export type Lang = 'es' | 'en';
export type Localized = Record<Lang, string>;

export const LANGS: Lang[] = ['es', 'en'];

export const ui = {
  menuProfile: { es: 'Perfil', en: 'Profile' },
  menuProjects: { es: 'Proyectos', en: 'Projects' },
  menuContact: { es: 'Contacto', en: 'Contact' },
  langLabel: { es: 'Idioma', en: 'Language' },

  hierarchy: { es: 'Jerarquía', en: 'Hierarchy' },
  scene: { es: 'Escena', en: 'Scene' },
  game: { es: 'Juego', en: 'Game' },
  models: { es: 'Modelos', en: 'Models' },
  projects: { es: 'Proyectos', en: 'Projects' },
  inspector: { es: 'Inspector', en: 'Inspector' },
  assets: { es: 'Recursos', en: 'Assets' },

  play: { es: 'Jugar aquí', en: 'Play here' },
  stop: { es: 'Detener', en: 'Stop' },
  playUnavailable: {
    es: 'Este proyecto no se ejecuta en el navegador',
    en: 'This project does not run in the browser',
  },
  openNewTab: { es: 'Abrir en otra pestaña', en: 'Open in a new tab' },
  needsKeyboard: {
    es: 'Se juega con teclado. En móvil, mejor ábrelo en un ordenador.',
    en: 'Keyboard controls. On a phone, open it on a computer instead.',
  },
  gameFrameTitle: { es: 'Juego jugable', en: 'Playable game' },
  previousModel: { es: 'Modelo anterior', en: 'Previous model' },
  nextModel: { es: 'Modelo siguiente', en: 'Next model' },
  wireframe: { es: 'Alambre', en: 'Wireframe' },
  solid: { es: 'Sólido', en: 'Solid' },
  shading: { es: 'Sombreado', en: 'Shading' },
  dragToOrbit: { es: 'Arrastra para girar · rueda para acercar', en: 'Drag to orbit · scroll to zoom' },
  loadingModel: { es: 'Cargando modelo…', en: 'Loading model…' },

  tagline: {
    es: 'Estudiante de Diseño y Desarrollo de Videojuegos. Programo juegos y gráficos.',
    en: 'Video Game Design and Development student. I program games and graphics.',
  },
  clickToFocus: { es: 'Haz clic en el juego para usar el teclado', en: 'Click the game to use the keyboard' },
  profile: { es: 'Perfil', en: 'Profile' },
  name: { es: 'Nombre', en: 'Name' },
  studies: { es: 'Estudios', en: 'Studies' },
  studiesValue: {
    es: '3.º de Diseño y Desarrollo de Videojuegos, URJC',
    en: '3rd year, Video Game Design and Development, URJC',
  },
  exchange: { es: 'Erasmus+', en: 'Erasmus+' },
  exchangeValue: { es: 'University of Skövde, Suecia', en: 'University of Skövde, Sweden' },
  lookingFor: { es: 'Busco', en: 'Looking for' },
  lookingForValue: { es: 'Prácticas en 2027', en: 'An internship in 2027' },
  about: {
    es: 'Me interesan la programación de videojuegos, los gráficos por ordenador y la ingeniería de software.',
    en: "I'm into game programming, computer graphics and software engineering.",
  },
  languages: { es: 'Lenguajes', en: 'Languages' },
  tools: { es: 'Herramientas', en: 'Tools' },
  links: { es: 'Enlaces', en: 'Links' },

  mesh: { es: 'Malla', en: 'Mesh' },
  file: { es: 'Archivo', en: 'File' },
  vertices: { es: 'Vértices', en: 'Vertices' },
  triangles: { es: 'Triángulos', en: 'Triangles' },
  origin: { es: 'Origen', en: 'Origin' },

  project: { es: 'Proyecto', en: 'Project' },
  context: { es: 'Contexto', en: 'Context' },
  year: { es: 'Año', en: 'Year' },
  status: { es: 'Estado', en: 'Status' },
  stack: { es: 'Tecnologías', en: 'Tech' },
  features: { es: 'Qué hace', en: 'What it does' },
  controls: { es: 'Controles', en: 'Controls' },
  sourceCode: { es: 'Código', en: 'Source' },
  playOnline: { es: 'Jugar online', en: 'Play online' },

  ready: { es: 'Listo', en: 'Ready' },
  location: { es: 'Skövde, Suecia', en: 'Skövde, Sweden' },
  available: { es: 'Disponible para prácticas 2027', en: 'Open to 2027 internships' },
  contact: { es: 'Contacto', en: 'Contact' },
  contactIntro: {
    es: 'Busco prácticas para 2027. La forma más rápida de hablar conmigo es LinkedIn.',
    en: "I'm looking for an internship in 2027. LinkedIn is the fastest way to reach me.",
  },
  localTime: { es: 'Mi hora ahora', en: 'My local time' },
  timeZone: { es: 'Zona horaria', en: 'Time zone' },
  timeZoneValue: { es: 'Hora de Europa Central (CET)', en: 'Central European Time (CET)' },
  availability: { es: 'Disponibilidad', en: 'Availability' },
  basedIn: { es: 'Ubicación', en: 'Based in' },
  channels: { es: 'Canales', en: 'Channels' },
  copy: { es: 'Copiar', en: 'Copy' },
  copied: { es: 'Copiado', en: 'Copied' },
  goToContact: { es: 'Contactar', en: 'Get in touch' },
  activeModel: { es: 'Modelo activo', en: 'Active model' },
  folders: { es: 'Carpetas', en: 'Folders' },
  models3d: { es: 'Modelos 3D', en: '3D models' },
  search: { es: 'Buscar', en: 'Search' },
  searchPlaceholder: { es: 'Nombre o tecnología', en: 'Name or tech' },
  noResults: { es: 'Nada coincide con', en: 'Nothing matches' },
  clearSearch: { es: 'Borrar búsqueda', en: 'Clear search' },
  items: { es: 'elementos', en: 'items' },
  tileSize: { es: 'Tamaño de las miniaturas', en: 'Thumbnail size' },
  skipToContent: { es: 'Saltar al contenido', en: 'Skip to content' },
} satisfies Record<string, Localized>;

export type UiKey = keyof typeof ui;
