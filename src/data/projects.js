// Proyectos verificados (ver CLAUDE.md §4). Textos bilingües { es, en }.
// `categories` usa los ids de FILTERS. Un proyecto puede estar en varias.

import { links } from './profile.js'

// Slugs en español: aparecen en la URL (?filtro=...)
export const FILTERS = ['todos', 'geotecnia', 'simulacion', 'web']

// Capturas de pantalla / banner usadas como portada (WebP sin metadatos, 1400 px y 640 px).
// `pos`: encuadre de la portada recortada en la tarjeta (clase object-position de Tailwind).
const shot = (name, w, h, pos, es, en) => ({
  src: `/img/proyectos/${name}.webp`,
  thumb: `/img/proyectos/${name}-sm.webp`,
  w,
  h,
  pos,
  alt: { es, en },
})

// Fotos de la intervención INTBAU Grassroots (Jardines de la Mintsïta, 2026).
// WebP sin metadatos: `src` (1400 px) para la galería, `thumb` (640 px) para miniaturas.
const intbauPhoto = (n, w, h, es, en) => ({
  src: `/img/intbau/intbau-0${n}.webp`,
  thumb: `/img/intbau/intbau-0${n}-sm.webp`,
  w,
  h,
  alt: { es, en },
})

const intbauGallery = [
  intbauPhoto(1, 1400, 1050,
    'Wilberth (gorra rosa) y otros participantes sobre andamios de madera aplicando revoque de tierra a un muro de adobe.',
    'Wilberth (pink cap) and other participants on timber scaffolding applying an earth render to an adobe wall.'),
  intbauPhoto(2, 1400, 1050,
    'Taller al aire libre: preparación de la mezcla de tierra y corte de paja para el revoque.',
    'Outdoor workshop: preparing the earth mix and cutting straw for the render.'),
  intbauPhoto(3, 1050, 1400,
    'Wilberth (gorra rosa) y la Arq. Lorena Preciado alisan con llana el revoque de tierra con fibras de paja.',
    'Wilberth (pink cap) and architect Lorena Preciado smoothing a straw-fibre earth render with trowels.'),
  intbauPhoto(4, 1400, 1050,
    'Muro de adobe sobre cimiento de piedra, con andamio y escalera de madera durante la intervención.',
    'Adobe wall on a stone foundation, with timber scaffolding and a ladder during the intervention.'),
  intbauPhoto(5, 1050, 1400,
    'Wilberth (gorra rosa), sentado en el andamio junto a una cubeta de mezcla, con el equipo a media aplicación del revoque.',
    'Wilberth (pink cap) sitting on the scaffolding next to a bucket of mix, with the crew halfway through applying the render.'),
  intbauPhoto(6, 1400, 1050,
    'Muro terminado con revoque de tierra sobre zócalo de piedra.',
    'Finished wall with earth render over a stone plinth.'),
  intbauPhoto(7, 1400, 1050,
    'Wilberth (gorra rosa) con la Dra. Ingrid, la Arq. Marta y miembros de la comunidad dentro de una vivienda de adobe.',
    'Wilberth (pink cap) with Dr. Ingrid, architect Marta and community members inside an adobe house.'),
  intbauPhoto(8, 1400, 788,
    'Foto grupal de los participantes frente al muro intervenido en Jardines de la Mintsïta.',
    'Group photo of the participants in front of the restored wall at Jardines de la Mintsïta.'),
]

// Fotos de la estancia de investigación (Programa Delfín, UMSNH 2026).
const delfinPhoto = (n, w, h, es, en) => ({
  src: `/img/delfin/delfin-${String(n).padStart(2, '0')}.webp`,
  thumb: `/img/delfin/delfin-${String(n).padStart(2, '0')}-sm.webp`,
  w,
  h,
  alt: { es, en },
})

const delfinGallery = [
  delfinPhoto(1, 788, 1400,
    'Probeta de suelo dentro de la cámara de un equipo triaxial.',
    'Soil specimen inside the cell of a triaxial apparatus.'),
  delfinPhoto(2, 1400, 787,
    'Explicación de la carta de plasticidad en el laboratorio de mecánica de suelos.',
    'Plasticity chart explained in the soil mechanics laboratory.'),
  delfinPhoto(3, 1050, 1400,
    'Test Carazas: muestras de tierra ordenadas en una cuadrícula según su composición.',
    'Carazas test: earth samples arranged on a grid by composition.'),
  delfinPhoto(4, 787, 1400,
    'Test Carazas: pastillas y montones de suelo preparados sobre la cuadrícula del laboratorio.',
    'Carazas test: soil pats and piles prepared on the laboratory grid.'),
  delfinPhoto(5, 1400, 1050,
    'Muestras de revoque de tierra aplicadas sobre un muro para observar su comportamiento.',
    'Earth render samples applied to a wall to observe their behaviour.'),
  delfinPhoto(6, 1050, 1400,
    'Bloques de tierra comprimida con perforaciones, preparados para ensayo.',
    'Perforated compressed earth blocks prepared for testing.'),
  delfinPhoto(7, 1050, 1400,
    'Prensa hidráulica para el ensayo de compresión.',
    'Hydraulic press for the compression test.'),
  delfinPhoto(8, 972, 1296,
    'Nave del laboratorio con cimbras y acero de refuerzo.',
    'Laboratory hall with formwork and reinforcing steel.'),
  delfinPhoto(9, 1050, 1400,
    'Ensayo de permeabilidad sobre una carpeta asfáltica.',
    'Permeability test on an asphalt pavement.'),
  delfinPhoto(10, 1050, 1400,
    'Extractora de núcleos montada sobre el pavimento asfáltico.',
    'Core drill set up on the asphalt pavement.'),
  delfinPhoto(11, 1050, 1400,
    'Grupo de estudiantes observando la extracción de núcleos asfálticos.',
    'Students watching the extraction of asphalt cores.'),
  delfinPhoto(12, 1400, 1050,
    'Stand en el Tianguis de la Ciencia con la app interactiva en pantalla.',
    'Stand at the Tianguis de la Ciencia with the interactive app on screen.'),
  delfinPhoto(13, 1050, 1400,
    'Patio de la universidad con un ajedrez gigante.',
    'University courtyard with a giant chess set.'),
]

// Portada atenuada de la tarjeta del cartel (el cartel completo se abre en PDF).
const cartelCover = { thumb: '/img/bioconstruccion/bajareque-cartel-sm.webp', w: 426, h: 640 }

export const projects = [
  {
    id: 'permealab',
    cover: shot('permealab', 1366, 642, 'object-left-top',
      'Captura de PermeaLab: simulador del ensayo de permeabilidad de carga constante con flujo ascendente y el asistente MUSGo.',
      'PermeaLab screenshot: constant-head permeability test simulator with upward flow and the MUSGo assistant.'),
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
    interactive: 'darcy',
    links: [
      { type: 'demo', href: links.permealabApp, label: { es: 'Abrir app', en: 'Open app' } },
      { type: 'repo', href: links.permealabRepo, label: { es: 'Código', en: 'Code' } },
    ],
  },
  {
    id: 'delfin',
    featured: true,
    categories: ['geotecnia'],
    code: 'PRJ-02',
    title: { es: 'Estancia de investigación · Programa Delfín 2026', en: 'Research stay · Delfín Program 2026' },
    kind: { es: 'UMSNH · Morelia, Michoacán', en: 'UMSNH · Morelia, Michoacán' },
    summary: {
      es: 'Estancia de verano en la Universidad Michoacana de San Nicolás de Hidalgo bajo la asesoría del Dr. José Alberto Guzmán Torres. Participé en ensayos de laboratorio y campo: triaxial, test Carazas, extracción de núcleos asfálticos, permeabilidad del asfalto y compresión. Presenté una app interactiva en el Tianguis de la Ciencia.',
      en: 'Summer research stay at the Universidad Michoacana de San Nicolás de Hidalgo, advised by Dr. José Alberto Guzmán Torres. I took part in laboratory and field tests: triaxial, Carazas test, asphalt core extraction, asphalt permeability and compression. I presented an interactive app at the Tianguis de la Ciencia science fair.',
    },
    status: { es: 'Verano 2026', en: 'Summer 2026' },
    stack: ['Triaxial', 'Test Carazas', 'Núcleos asfálticos', 'Permeabilidad', 'Compresión'],
    gallery: delfinGallery,
    links: [],
  },
  {
    id: 'intbau',
    featured: true,
    categories: ['geotecnia'],
    code: 'PRJ-03',
    title: { es: 'INTBAU Grassroots · Construcción tradicional', en: 'INTBAU Grassroots · Traditional construction' },
    kind: { es: 'Talleres internacionales + intervención comunitaria', en: 'International workshops + community intervention' },
    summary: {
      es: 'Participación en los talleres del proyecto INTBAU Grassroots, coordinado desde la Facultad de Ingeniería Civil de la UMSNH, para aprender y recuperar técnicas tradicionales con tierra, cal, piedra y madera. Incluyó una intervención periurbana con materiales naturales en la Comunidad Ecológica Jardines de la Mintsïta.',
      en: 'Took part in the INTBAU Grassroots workshops, coordinated by the UMSNH School of Civil Engineering, to learn and recover traditional techniques with earth, lime, stone and timber. It included a peri-urban intervention with natural materials in the Jardines de la Mintsïta ecological community.',
    },
    status: { es: 'Constancia de participación · 2026', en: 'Certificate of participation · 2026' },
    stack: ['Tierra', 'Cal', 'Piedra', 'Madera'],
    gallery: intbauGallery,
    cover: intbauGallery[7], // portada de la tarjeta: foto grupal
    links: [{ type: 'video', href: links.intbauVideo, label: { es: 'Video del proyecto', en: 'Project video' } }],
  },
  {
    id: 'bioconstruccion',
    categories: ['geotecnia'],
    code: 'PRJ-04',
    title: { es: 'Bajareque tecnificado vs. block', en: 'Engineered bajareque vs. concrete block' },
    kind: { es: 'Investigación en bioconstrucción', en: 'Bio-construction research' },
    summary: {
      es: 'Evaluación comparativa del desempeño termofísico, mecánico, económico y ambiental del bajareque tecnificado frente a la mampostería de block de concreto en clima cálido-húmedo. Presentada en un cartel científico de 60 × 90 cm, en coautoría con Jhemner Jesús Guerrero Bazán y Héctor Enrique Yah Gómez; asesor: Dr. Ricardo E. Vega Azamar.',
      en: 'Comparative assessment of the thermophysical, mechanical, economic and environmental performance of engineered wattle-and-daub (bajareque) versus concrete block masonry in a hot-humid climate. Presented on a 60 × 90 cm scientific poster, co-authored with Jhemner Jesús Guerrero Bazán and Héctor Enrique Yah Gómez; advisor: Dr. Ricardo E. Vega Azamar.',
    },
    status: { es: 'Cartel · Taller de Investigación I (ITCH)', en: 'Poster · Research Workshop I (ITCH)' },
    stack: ['Bioconstrucción', 'Clima cálido-húmedo'],
    cover: cartelCover,
    links: [{ type: 'pdf', href: links.bajarequeCartel, label: { es: 'Ver cartel (PDF)', en: 'View poster (PDF)' } }],
  },
  {
    id: 'simulador',
    featured: true,
    categories: ['simulacion'],
    code: 'PRJ-05',
    title: { es: 'Simulador de Albañilería 3D', en: '3D Masonry Simulator' },
    kind: { es: 'Videojuego 3D para navegador · motor propio', en: 'Browser 3D game · custom engine' },
    summary: {
      es: 'Simulador de albañilería en primera persona con estética retro de PlayStation 1: empiezas como ayudante y llegas a Maestro Albañil en una colonia mexicana. Motor propio en JavaScript sobre Three.js; texturas, sonidos y música se generan 100 % con código, sin archivos externos. Desarrollado con Context Engineering (CLAUDE.md), fases atómicas y Git.',
      en: 'First-person masonry simulator with a retro PlayStation 1 look: you start as a helper and work your way up to Master Mason in a Mexican neighborhood. Custom JavaScript engine on top of Three.js; textures, sounds and music are 100% generated by code, with no external assets. Developed with Context Engineering (CLAUDE.md), atomic phases and Git.',
    },
    status: { es: 'En pulido · próximamente en Steam', en: 'In polish · coming soon to Steam' },
    stack: ['Three.js', 'React', 'Zustand', 'Web Audio API', 'CLAUDE.md'],
    // Video promocional: mientras sea null no se muestra nada. Acepta URL de YouTube
    // o ruta a un archivo en public/ (p. ej. '/video/simulador.mp4'). Se edita en profile.js.
    video: links.simuladorVideo,
    links: [],
  },
  {
    id: 'ingeterra',
    cover: shot('ingeterra', 1400, 788, 'object-center',
      'Banner del canal IngeTerra: ingeniería civil, bioconstrucción y datos reales.',
      'IngeTerra channel banner: civil engineering, bio-construction and real data.'),
    categories: ['simulacion'],
    code: 'PRJ-06',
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
    cover: shot('chatgpt', 1366, 639, 'object-center',
      'Pantalla de inicio del clon de ChatGPT desplegado en Vercel.',
      'Home screen of the ChatGPT clone deployed on Vercel.'),
    categories: ['web'],
    code: 'PRJ-07',
    title: { es: 'Clon de ChatGPT', en: 'ChatGPT clone' },
    kind: { es: 'Fullstack + API de OpenAI', en: 'Fullstack + OpenAI API' },
    summary: {
      es: 'Respuestas en tiempo real con la API de OpenAI, historial de chats, almacenamiento local, backend en Express y modo oscuro global.',
      en: 'Real-time responses with the OpenAI API, chat history, local storage, an Express backend and a global dark mode.',
    },
    stack: ['React', 'Vite', 'Express', 'OpenAI API'],
    links: [
      { type: 'demo', href: links.chatgptApp, label: { es: 'Abrir app', en: 'Open app' } },
      { type: 'repo', href: links.chatgptFront, label: { es: 'Frontend', en: 'Frontend' } },
      { type: 'repo', href: links.chatgptBack, label: { es: 'Backend', en: 'Backend' } },
    ],
  },
  {
    id: 'airbnb',
    categories: ['web'],
    code: 'PRJ-08',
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
    code: 'PRJ-09',
    title: { es: 'Gestor de tareas tipo Trello', en: 'Trello-style task manager' },
    kind: { es: 'JavaScript + API REST', en: 'JavaScript + REST API' },
    summary: {
      es: 'CRUD completo con drag & drop por estado, contador de tareas, selección de avatar y API backend persistente desplegada en Render.',
      en: 'Full CRUD with drag & drop by status, task counter, avatar selection and a persistent backend API deployed on Render.',
    },
    stack: ['JavaScript ES6+', 'Express', 'Render'],
    links: [
      { type: 'repo', href: links.trelloApi, label: { es: 'API', en: 'API' } },
    ],
  },
]

export function countByFilter(filter) {
  return filter === 'todos'
    ? projects.length
    : projects.filter((p) => p.categories.includes(filter)).length
}
