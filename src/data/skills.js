// Matriz de competencias (Fase 4A). Solo datos verificados (CLAUDE.md §4).
// Niveles (sin porcentajes):
//   formal    → respaldada por título, certificado o constancia
//   uso       → aplicada en un proyecto propio
//   formacion → en estudio continuo, con aplicación inicial
// `projects` usa los ids de projects.js; `credentials` usa las claves de CREDENTIALS.

export const LEVELS = ['formal', 'uso', 'formacion']
export const AXES = ['ing', 'sw']

// Columnas del cuadro de cruce (orden = orden en projects.js).
export const PROJECT_COLUMNS = [
  { id: 'permealab', short: { es: 'PermeaLab', en: 'PermeaLab' } },
  { id: 'delfin', short: { es: 'Delfín', en: 'Delfín' } },
  { id: 'intbau', short: { es: 'INTBAU', en: 'INTBAU' } },
  { id: 'bioconstruccion', short: { es: 'Bajareque', en: 'Bajareque' } },
  { id: 'simulador', short: { es: 'Albañil Simulator', en: 'Albañil Simulator' } },
  { id: 'ingeterra', short: { es: 'IngeTerra', en: 'IngeTerra' } },
  { id: 'chatgpt', short: { es: 'Clon ChatGPT', en: 'ChatGPT clone' } },
  { id: 'airbnb', short: { es: 'Clon Airbnb', en: 'Airbnb clone' } },
  { id: 'trello', short: { es: 'API de tareas', en: 'Tasks API' } },
]

export const CREDENTIALS = {
  tecnico: { es: 'Título de Técnico en Construcción (2026)', en: 'Construction Technician degree (2026)' },
  intbau: { es: 'Constancia de participación · INTBAU Grassroots (2026)', en: 'Certificate of participation · INTBAU Grassroots (2026)' },
  delfin: { es: 'Programa Delfín · estancia en la UMSNH (2026)', en: 'Delfín Program · research stay at UMSNH (2026)' },
  devf: { es: 'Master DEV.F · beca completa por rendimiento (2025)', en: 'DEV.F Master · full merit scholarship (2025)' },
  santander: { es: 'Santander Open Academy · Fundamentos de ChatGPT', en: 'Santander Open Academy · ChatGPT Fundamentals' },
  escuela: {
    es: 'Uso frecuente en materias de Ingeniería Civil · Instituto Tecnológico de Chetumal (TecNM)',
    en: 'Frequent use in Civil Engineering courses · Instituto Tecnológico de Chetumal (TecNM)',
    academic: true,
  },
  omi: { es: 'Finalista estatal · Olimpiada Mexicana de Informática (C++, 2023)', en: 'State finalist · Mexican Informatics Olympiad (C++, 2023)' },
}

export const skills = [
  // ── Ingeniería · Geotecnia ─────────────────────────────────────────────
  {
    id: 'suelos',
    axis: 'ing',
    level: 'uso',
    name: { es: 'Mecánica de suelos', en: 'Soil mechanics' },
    detail: { es: 'Permeabilidad, granulometría, SUCS, triaxial', en: 'Permeability, sieve analysis, USCS, triaxial' },
    projects: ['permealab', 'delfin'],
    credentials: [],
  },
  {
    id: 'geohidrologia',
    axis: 'ing',
    level: 'formacion',
    name: { es: 'Geohidrología', en: 'Geohydrology' },
    detail: { es: 'Ley de Darcy, corrección K₂₀', en: 'Darcy’s law, K₂₀ correction' },
    projects: ['permealab'],
    credentials: [],
  },
  {
    id: 'tierra',
    axis: 'ing',
    level: 'formal',
    name: { es: 'Construcción con tierra y bioconstrucción', en: 'Earth building & bio-construction' },
    detail: { es: 'Tierra, cal, piedra, madera, bajareque', en: 'Earth, lime, stone, timber, bajareque' },
    projects: ['intbau', 'bioconstruccion'],
    credentials: ['intbau'],
  },
  {
    id: 'procesos',
    axis: 'ing',
    level: 'formal',
    name: { es: 'Procesos constructivos', en: 'Construction processes' },
    detail: { es: 'Secuencia de obra, albañilería', en: 'Site sequencing, masonry' },
    projects: ['simulador'],
    credentials: ['tecnico'],
  },
  {
    id: 'investigacion',
    axis: 'ing',
    level: 'formal',
    name: { es: 'Investigación y divulgación', en: 'Research & outreach' },
    detail: { es: 'Estancia, cartel científico, canal educativo', en: 'Research stay, scientific poster, educational channel' },
    projects: ['delfin', 'bioconstruccion', 'ingeterra'],
    credentials: ['delfin'],
  },
  {
    id: 'autocad',
    axis: 'ing',
    level: 'uso',
    name: { es: 'AutoCAD', en: 'AutoCAD' },
    detail: { es: 'Dibujo técnico CAD', en: 'CAD technical drawing' },
    projects: [],
    credentials: ['escuela'],
  },
  {
    id: 'civilcad',
    axis: 'ing',
    level: 'uso',
    name: { es: 'CivilCAD', en: 'CivilCAD' },
    detail: { es: 'Topografía y proyecto civil sobre CAD', en: 'Surveying & civil design on CAD' },
    projects: [],
    credentials: ['escuela'],
  },

  // ── Software · IA ──────────────────────────────────────────────────────
  {
    id: 'react',
    axis: 'sw',
    level: 'formal',
    name: { es: 'React + Vite', en: 'React + Vite' },
    detail: { es: 'SPA, rutas protegidas, Tailwind', en: 'SPAs, protected routes, Tailwind' },
    projects: ['chatgpt', 'airbnb'],
    credentials: ['devf'],
  },
  {
    id: 'node',
    axis: 'sw',
    level: 'formal',
    name: { es: 'Node.js / Express y APIs REST', en: 'Node.js / Express & REST APIs' },
    detail: { es: 'Backend, CRUD, despliegue en Render', en: 'Backend, CRUD, deployment on Render' },
    projects: ['chatgpt', 'trello'],
    credentials: ['devf'],
  },
  {
    id: 'arduino',
    axis: 'sw',
    level: 'uso',
    name: { es: 'Arduino / C++', en: 'Arduino / C++' },
    detail: { es: 'Relevadores, sensor de flujo, LCD I2C', en: 'Relays, flow sensor, I2C LCD' },
    projects: ['permealab'],
    credentials: ['omi'],
  },
  {
    id: 'three',
    axis: 'sw',
    level: 'uso',
    name: { es: 'Three.js / 3D web', en: 'Three.js / web 3D' },
    detail: { es: 'Motor propio, shaders estilo PS1', en: 'Custom engine, PS1-style shaders' },
    projects: ['simulador'],
    credentials: [],
  },
  {
    id: 'canvas',
    axis: 'sw',
    level: 'uso',
    name: { es: 'Canvas 2D', en: 'Canvas 2D' },
    detail: { es: 'Animación vectorial y texturas procedurales', en: 'Vector animation & procedural textures' },
    projects: ['simulador', 'ingeterra'],
    credentials: [],
  },
  {
    id: 'python',
    axis: 'sw',
    level: 'uso',
    name: { es: 'Python · voz neuronal (XTTS)', en: 'Python · neural voice (XTTS)' },
    detail: { es: 'Voz del personaje MUSGo', en: 'Voice for the MUSGo character' },
    projects: ['ingeterra'],
    credentials: [],
  },
  {
    id: 'gemini',
    axis: 'sw',
    level: 'formal',
    name: { es: 'IA generativa · API de Gemini', en: 'Generative AI · Gemini API' },
    detail: { es: 'Respuestas en tiempo real con Server-Sent Events, historial', en: 'Real-time responses with Server-Sent Events, chat history' },
    projects: ['chatgpt'],
    credentials: ['santander'],
  },
  {
    id: 'context',
    axis: 'sw',
    level: 'uso',
    name: { es: 'Context Engineering', en: 'Context Engineering' },
    detail: { es: 'CLAUDE.md, fases atómicas, Git', en: 'CLAUDE.md, atomic phases, Git' },
    projects: ['simulador'],
    credentials: [],
  },
]

// Fila puente: proyectos con evidencia en ambos ejes (se calcula, no se declara).
export const BRIDGE_PROJECTS = PROJECT_COLUMNS.map((c) => c.id).filter((id) =>
  AXES.every((axis) => skills.some((s) => s.axis === axis && s.projects.includes(id))),
)
