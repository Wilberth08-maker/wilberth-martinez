// Proyectos verificados (ver CLAUDE.md §4). Textos bilingües { es, en }.
// `categories` usa los ids de FILTERS. Un proyecto puede estar en varias.

import { links } from './profile.js'

// Slugs en español: aparecen en la URL (?filtro=...)
export const FILTERS = ['todos', 'geotecnia', 'simulacion', 'web']

export const projects = [
  {
    id: 'permealab',
    featured: true,
    categories: ['geotecnia', 'web'],
    code: 'PRJ-01',
    title: { es: 'PermeaLab', en: 'PermeaLab' },
    kind: { es: 'Hardware IoT + software geotécnico', en: 'IoT hardware + geotechnical software' },
    summary: {
      es: 'Permeámetro automatizado de carga constante con Arduino Uno, módulo de 4 relevadores, sensor de flujo y pantalla LCD I2C, para ensayos con flujo ascendente y descendente. Su app web calcula k por Ley de Darcy, la corrección K₂₀, la granulometría por tamizado y la clasificación SUCS.',
      en: 'Automated constant-head permeameter built with an Arduino Uno, a 4-relay module, a flow sensor and an I2C LCD, for upward and downward flow tests. Its web app computes k with Darcy’s law, the K₂₀ correction, sieve analysis and USCS classification.',
    },
    status: { es: 'Prototipo físico + app en Vercel', en: 'Physical prototype + app on Vercel' },
    stack: ['Arduino', 'C++', 'JavaScript', 'Vercel'],
    soilTags: ['SUCS', 'k · Darcy', 'K₂₀'],
    links: [
      { type: 'demo', href: links.permealabApp, label: { es: 'Abrir app', en: 'Open app' } },
      { type: 'repo', href: links.permealabRepo, label: { es: 'Código', en: 'Code' } },
    ],
  },
  {
    id: 'bioconstruccion',
    categories: ['geotecnia'],
    code: 'PRJ-02',
    title: { es: 'Bioconstrucción y Programa Delfín', en: 'Bio-construction & Delfín Program' },
    kind: { es: 'Investigación', en: 'Research' },
    summary: {
      es: 'Evaluación comparativa del desempeño termofísico, mecánico, económico y ambiental del bajareque tecnificado frente a la mampostería de block de concreto en clima cálido-húmedo. Estancia de verano del Programa Delfín 2026 en la UMSNH (Morelia) con el Dr. José Alberto Guzmán Torres.',
      en: 'Comparative assessment of the thermophysical, mechanical, economic and environmental performance of engineered wattle-and-daub (bajareque) versus concrete block masonry in a hot-humid climate. Delfín Program 2026 summer research stay at UMSNH (Morelia) with Dr. José Alberto Guzmán Torres.',
    },
    status: { es: 'Taller de Investigación I · calificación 96', en: 'Research Workshop I · grade 96' },
    stack: ['Bajareque', 'INTBAU', 'UMSNH'],
    links: [],
  },
  {
    id: 'simulador',
    featured: true,
    categories: ['simulacion'],
    code: 'PRJ-03',
    title: { es: 'Simulador de Albañilería 3D', en: '3D Masonry Simulator' },
    kind: { es: 'Videojuego técnico para PC', en: 'Technical PC game' },
    summary: {
      es: 'Simulador 3D con estética retro / low-poly hecho con tecnologías web. Modela secuencias reales de obra: cimentación, albañilería en obra negra y acabados. Desarrollado con Context Engineering (CLAUDE.md), fases atómicas y Git.',
      en: '3D simulator with a retro / low-poly look, built with web technologies. It models real construction sequences: foundations, rough masonry and finishes. Developed with Context Engineering (CLAUDE.md), atomic phases and Git.',
    },
    status: { es: 'En pulido · próximamente en Steam', en: 'In polish · coming soon to Steam' },
    stack: ['JavaScript', '3D web', 'CLAUDE.md', 'Git'],
    links: [],
  },
  {
    id: 'ingeterra',
    categories: ['simulacion'],
    code: 'PRJ-04',
    title: { es: 'IngeTerra', en: 'IngeTerra' },
    kind: { es: 'Divulgación técnica', en: 'Technical outreach' },
    summary: {
      es: 'Canal educativo sobre ingeniería civil, mecánica de suelos y bioconstrucción. Animaciones vectoriales 2D en HTML5 Canvas y voz neuronal con Python (XTTS) para MUSGo, el asistente de laboratorio.',
      en: 'Educational channel on civil engineering, soil mechanics and bio-construction. 2D vector animations in HTML5 Canvas and neural voice with Python (XTTS) for MUSGo, the lab assistant character.',
    },
    status: { es: 'YouTube · TikTok · Instagram', en: 'YouTube · TikTok · Instagram' },
    stack: ['HTML5 Canvas', 'Python', 'XTTS'],
    links: [
      { type: 'video', href: links.ingeterra.youtube, label: { es: 'YouTube', en: 'YouTube' } },
      { type: 'music', href: links.ingeterra.tiktok, label: { es: 'TikTok', en: 'TikTok' } },
      { type: 'photo', href: links.ingeterra.instagram, label: { es: 'Instagram', en: 'Instagram' } },
    ],
  },
  {
    id: 'chatgpt',
    categories: ['web'],
    code: 'PRJ-05',
    title: { es: 'Clon de ChatGPT', en: 'ChatGPT clone' },
    kind: { es: 'Fullstack + API de OpenAI', en: 'Fullstack + OpenAI API' },
    summary: {
      es: 'Respuestas en tiempo real con la API de OpenAI, historial de chats, almacenamiento local, backend en Express y modo oscuro global.',
      en: 'Real-time responses with the OpenAI API, chat history, local storage, an Express backend and a global dark mode.',
    },
    stack: ['React', 'Vite', 'Express', 'OpenAI API'],
    links: [
      { type: 'repo', href: links.chatgptFront, label: { es: 'Frontend', en: 'Frontend' } },
      { type: 'repo', href: links.chatgptBack, label: { es: 'Backend', en: 'Backend' } },
    ],
  },
  {
    id: 'airbnb',
    categories: ['web'],
    code: 'PRJ-06',
    title: { es: 'Clon de Airbnb', en: 'Airbnb clone' },
    kind: { es: 'Frontend SPA', en: 'Frontend SPA' },
    summary: {
      es: 'Réplica funcional con autenticación de usuarios, rutas protegidas, gestión de navegación y tema oscuro.',
      en: 'Functional replica with user authentication, protected routes, navigation management and a dark theme.',
    },
    stack: ['React', 'Vite', 'Tailwind CSS', 'React Router'],
    links: [{ type: 'repo', href: links.airbnb, label: { es: 'Código', en: 'Code' } }],
  },
  {
    id: 'trello',
    categories: ['web'],
    code: 'PRJ-07',
    title: { es: 'Gestor de tareas tipo Trello', en: 'Trello-style task manager' },
    kind: { es: 'JavaScript + API REST', en: 'JavaScript + REST API' },
    summary: {
      es: 'CRUD completo con drag & drop por estado, contador de tareas, selección de avatar y API backend persistente desplegada en Render.',
      en: 'Full CRUD with drag & drop by status, task counter, avatar selection and a persistent backend API deployed on Render.',
    },
    stack: ['JavaScript ES6+', 'Express', 'Render'],
    links: [
      { type: 'repo', href: links.trelloFront, label: { es: 'Frontend', en: 'Frontend' } },
      { type: 'repo', href: links.trelloApi, label: { es: 'API', en: 'API' } },
    ],
  },
]

export function countByFilter(filter) {
  return filter === 'todos'
    ? projects.length
    : projects.filter((p) => p.categories.includes(filter)).length
}
