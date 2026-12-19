import type { Localized } from '../i18n/ui';

export type CategoryId = 'games' | 'graphics';

export const CATEGORIES: { id: CategoryId; name: Localized }[] = [
  { id: 'games', name: { es: 'Juegos', en: 'Games' } },
  { id: 'graphics', name: { es: 'Gráficos y simulación', en: 'Graphics & simulation' } },
];

export interface Project {
  id: string;
  category: CategoryId;
  title: Localized;
  /** Short label shown under the card in the project browser. */
  kind: Localized;
  accent: string;
  /** Thumbnail path inside /public, or null to show a typographic tile. */
  thumbnail: string | null;
  /** Text shown on the typographic tile when there is no thumbnail. */
  tileLabel?: string;
  summary: Localized;
  context?: Localized;
  year?: string;
  status?: Localized;
  stack: string[];
  features?: Localized[];
  controls?: { keys: Localized; action: Localized }[];
  /** Live web build that can be embedded in the Game view. */
  playUrl?: string;
  repoUrl?: string;
  needsKeyboard?: boolean;
}

export const PROJECTS: Project[] = [
  {
    id: 'space-invaders',
    category: 'games',
    title: { es: 'Space Invaders', en: 'Space Invaders' },
    kind: { es: 'Juego web · JavaScript', en: 'Web game · JavaScript' },
    accent: '#4ade80',
    thumbnail: 'projects/space-invaders.webp',
    summary: {
      es: 'Recreación del arcade clásico en el navegador, dibujada con HTML Canvas: formaciones enemigas, disparos, colisiones y estados de juego completos.',
      en: 'A browser recreation of the classic arcade game drawn with HTML Canvas: enemy formations, projectiles, collisions and full game states.',
    },
    context: {
      es: 'Fundamentos de Tecnología de Videojuegos, URJC',
      en: 'Video Game Technology Fundamentals, URJC',
    },
    year: '2025',
    stack: ['JavaScript', 'HTML Canvas', 'CSS'],
    features: [
      { es: 'Bucle de actualización y render por frame', en: 'Frame-based update and render loop' },
      { es: 'Detección de colisiones entre entidades', en: 'Collision detection between entities' },
      { es: 'Pantalla de título, partida y game over', en: 'Title, gameplay and game-over states' },
      { es: 'Puntuación, pausa y efectos de sonido', en: 'Score, pause and sound effects' },
    ],
    controls: [
      { keys: { es: '← →', en: '← →' }, action: { es: 'Mover', en: 'Move' } },
      { keys: { es: 'Espacio', en: 'Space' }, action: { es: 'Disparar', en: 'Shoot' } },
      { keys: { es: 'Enter', en: 'Enter' }, action: { es: 'Empezar', en: 'Start' } },
      { keys: { es: 'Esc', en: 'Esc' }, action: { es: 'Pausa', en: 'Pause' } },
      { keys: { es: 'M', en: 'M' }, action: { es: 'Silenciar', en: 'Mute' } },
    ],
    playUrl: 'https://diegopalenciamartinez.github.io/space-invaders-web-game/',
    repoUrl: 'https://github.com/DiegoPalenciaMartinez/space-invaders-web-game',
    needsKeyboard: true,
  },
  {
    id: 'vulkan-fluids',
    category: 'graphics',
    title: { es: 'Fluidos en Vulkan', en: 'Vulkan fluids' },
    kind: { es: 'Simulación · C++ / Vulkan', en: 'Simulation · C++ / Vulkan' },
    accent: '#00bfff',
    thumbnail: null,
    tileLabel: 'VK',
    summary: {
      es: 'Simulación de fluidos 2D en tiempo real con el método Stable Fluids de Jos Stam, sobre una rejilla de 300 × 300 celdas y dibujada con Vulkan. Con el ratón añades o quitas tinta y la barra espaciadora lanza un impulso de velocidad.',
      en: "Real-time 2D fluid simulation using Jos Stam's Stable Fluids method on a 300 × 300 grid, drawn with Vulkan. The mouse adds or removes ink and the space bar fires a velocity impulse.",
    },
    status: { es: 'En desarrollo', en: 'In progress' },
    stack: ['C++', 'Vulkan', 'SDL3', 'GLM', 'VMA'],
    features: [
      {
        es: 'Solver Stable Fluids: difusión, advección y proyección con Gauss-Seidel',
        en: 'Stable Fluids solver: diffusion, advection and Gauss-Seidel projection',
      },
      {
        es: 'Vulkan con dynamic rendering y synchronization2, sin render passes',
        en: 'Vulkan with dynamic rendering and synchronization2, no render passes',
      },
      {
        es: 'Dos frames en vuelo sincronizados con un timeline semaphore',
        en: 'Two frames in flight synchronised with a timeline semaphore',
      },
      {
        es: 'Memoria con VMA, funciones con volk y shaders GLSL compilados en ejecución con shaderc',
        en: 'Memory via VMA, function loading via volk, GLSL compiled at runtime with shaderc',
      },
    ],
    controls: [
      { keys: { es: 'Clic', en: 'Click' }, action: { es: 'Añadir tinta', en: 'Add ink' } },
      { keys: { es: 'Clic derecho', en: 'Right-click' }, action: { es: 'Quitar tinta', en: 'Remove ink' } },
      { keys: { es: 'Espacio', en: 'Space' }, action: { es: 'Impulso de velocidad', en: 'Velocity impulse' } },
    ],
  },
  {
    id: 'game-of-life',
    category: 'graphics',
    title: { es: 'Juego de la Vida', en: 'Game of Life' },
    kind: { es: 'Simulación · JavaScript', en: 'Simulation · JavaScript' },
    accent: '#da70d6',
    thumbnail: 'projects/game-of-life.webp',
    summary: {
      es: 'El autómata celular de Conway: reglas simples que generan patrones complejos. Se pueden colocar patrones clásicos y ajustar la velocidad y el tamaño del mundo.',
      en: "Conway's cellular automaton: simple rules that produce complex patterns. Place classic patterns and tune the speed and world size.",
    },
    context: {
      es: 'Práctica 2, Fundamentos de Tecnología de Videojuegos, URJC',
      en: 'Assignment 2, Video Game Technology Fundamentals, URJC',
    },
    stack: ['JavaScript', 'HTML', 'CSS'],
    features: [
      { es: 'Lógica de simulación separada de la interfaz', en: 'Simulation logic separate from the UI' },
      { es: 'Velocidad (1–60 FPS) y tamaño (10–100) configurables', en: 'Adjustable speed (1–60 FPS) and size (10–100)' },
      { es: 'Patrones: glider, pulsar, cañón de Gosper y más', en: 'Patterns: glider, pulsar, Gosper glider gun and more' },
    ],
    controls: [
      { keys: { es: 'Clic', en: 'Click' }, action: { es: 'Activar celda', en: 'Toggle a cell' } },
      { keys: { es: 'Clic derecho', en: 'Right-click' }, action: { es: 'Colocar patrón', en: 'Place a pattern' } },
    ],
    playUrl: 'https://diegopalenciamartinez.github.io/game-of-life-simulation/',
    repoUrl: 'https://github.com/DiegoPalenciaMartinez/game-of-life-simulation',
  },
  {
    id: 'memory',
    category: 'games',
    title: { es: 'Memory', en: 'Memory' },
    kind: { es: 'Juego de escritorio · Java', en: 'Desktop game · Java' },
    accent: '#ff8c00',
    thumbnail: null,
    tileLabel: '.java',
    summary: {
      es: 'El clásico juego de encontrar parejas de cartas, hecho en Java con programación orientada a objetos y gestión del estado de la partida.',
      en: 'The classic card-matching game, built in Java with object-oriented design and game-state management.',
    },
    context: { es: 'Proyecto académico, URJC', en: 'Academic project, URJC' },
    stack: ['Java', 'NetBeans'],
    repoUrl: 'https://github.com/DiegoPalenciaMartinez/java-memory-card-game',
  },
];
