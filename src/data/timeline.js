// Línea de tiempo como perfil estratigráfico (Fase 4B). Solo datos verificados.
// Cada estrato es un año (arriba = lo más reciente, como un sondeo: la superficie es hoy).
// `soil` es decorativo: patrón y etiqueta SUCS del estrato (la caliza de la base es
// un guiño al subsuelo de Chetumal). `type` usa los ids de TIMELINE_TYPES.

export const TIMELINE_TYPES = ['todos', 'concursos', 'investigacion', 'formacion']

export const strata = [
  {
    id: 'e2026',
    year: '2026',
    soil: { code: 'SM', pattern: 'arena', name: { es: 'Arena limosa', en: 'Silty sand' } },
    events: [
      {
        type: 'investigacion',
        date: { es: 'Agosto – diciembre', en: 'August – December' },
        title: { es: 'Cartel: bajareque tecnificado vs. block', en: 'Poster: engineered bajareque vs. block' },
        detail: { es: 'Taller de Investigación I, Instituto Tecnológico de Chetumal.', en: 'Research Workshop I, Instituto Tecnológico de Chetumal.' },
        project: 'bioconstruccion',
      },
      {
        type: 'investigacion',
        date: { es: 'Verano', en: 'Summer' },
        title: { es: 'Programa Delfín · estancia en la UMSNH', en: 'Delfín Program · research stay at UMSNH' },
        detail: {
          es: 'Con el Dr. José Alberto Guzmán Torres: triaxial, test Carazas, núcleos asfálticos y compresión. App en el Tianguis de la Ciencia.',
          en: 'With Dr. José Alberto Guzmán Torres: triaxial, Carazas test, asphalt cores and compression. App at the Tianguis de la Ciencia.',
        },
        project: 'delfin',
      },
      {
        type: 'investigacion',
        date: { es: 'Verano', en: 'Summer' },
        title: { es: 'INTBAU Grassroots · construcción tradicional', en: 'INTBAU Grassroots · traditional building' },
        detail: {
          es: 'Talleres con tierra, cal, piedra y madera e intervención en Jardines de la Mintsïta. Constancia de participación.',
          en: 'Workshops with earth, lime, stone and timber, and an intervention at Jardines de la Mintsïta. Certificate of participation.',
        },
        project: 'intbau',
      },
      {
        type: 'formacion',
        date: { es: 'Marzo', en: 'March' },
        title: { es: 'Técnico en Construcción titulado', en: 'Construction Technician degree' },
        detail: { es: 'Título técnico.', en: 'Technical degree.' },
      },
    ],
  },
  {
    id: 'e2025',
    year: '2025',
    soil: { code: 'ML', pattern: 'limo', name: { es: 'Limo', en: 'Silt' } },
    events: [
      {
        type: 'concursos',
        date: { es: 'Noviembre', en: 'November' },
        title: { es: 'Representante del ITCH en el ENECB del TecNM', en: 'ITCH representative at the TecNM ENECB' },
        detail: { es: 'Evento Nacional Estudiantil de Ciencias Básicas.', en: 'National Student Basic Sciences Event.' },
      },
      {
        type: 'formacion',
        date: { es: 'Junio – julio', en: 'June – July' },
        title: { es: 'Santander Open Academy · Fundamentos de ChatGPT', en: 'Santander Open Academy · ChatGPT Fundamentals' },
        detail: { es: 'Uso práctico y ético de la IA generativa.', en: 'Practical and ethical use of generative AI.' },
      },
      {
        type: 'formacion',
        date: { es: 'Febrero', en: 'February' },
        title: { es: 'Master DEV.F · beca completa por rendimiento', en: 'DEV.F Master · full merit scholarship' },
        detail: { es: 'Desarrollo Frontend asistido con IA: React, Vite, Tailwind y APIs REST.', en: 'AI-assisted frontend development: React, Vite, Tailwind and REST APIs.' },
      },
    ],
  },
  {
    id: 'e2024',
    year: '2024',
    soil: { code: 'CL', pattern: 'arcilla', name: { es: 'Arcilla de baja plasticidad', en: 'Lean clay' } },
    events: [
      {
        type: 'formacion',
        date: { es: 'Noviembre – diciembre', en: 'November – December' },
        title: { es: 'DEV.F · curso de Frontend asistido con IA', en: 'DEV.F · AI-assisted frontend course' },
        detail: { es: 'HTML, CSS y diseño responsivo.', en: 'HTML, CSS and responsive design.' },
      },
      {
        type: 'formacion',
        date: { es: 'Agosto', en: 'August' },
        title: { es: 'Ingreso a Ingeniería Civil', en: 'Started Civil Engineering' },
        detail: { es: 'Instituto Tecnológico de Chetumal (TecNM).', en: 'Instituto Tecnológico de Chetumal (TecNM).' },
      },
      {
        type: 'concursos',
        date: { es: 'Querétaro', en: 'Querétaro' },
        title: { es: 'Festival Académico Nacional DGETI · Matemáticas', en: 'DGETI National Academic Festival · Mathematics' },
        detail: { es: 'Representante de Quintana Roo.', en: 'Representing Quintana Roo.' },
      },
    ],
  },
  {
    id: 'e2023',
    year: '2023',
    soil: { code: 'GP', pattern: 'grava', name: { es: 'Grava mal graduada', en: 'Poorly graded gravel' } },
    events: [
      {
        type: 'concursos',
        date: { es: 'Estatal', en: 'State level' },
        title: { es: 'Finalista estatal · Olimpiada Mexicana de Informática', en: 'State finalist · Mexican Informatics Olympiad' },
        detail: { es: 'Programación competitiva en C++.', en: 'Competitive programming in C++.' },
      },
      {
        type: 'concursos',
        date: { es: 'Estatal', en: 'State level' },
        title: { es: 'Mención Honorífica · Olimpiada Mexicana de Física', en: 'Honorable Mention · Mexican Physics Olympiad' },
        detail: { es: 'Etapa estatal.', en: 'State stage.' },
      },
    ],
  },
  {
    id: 'e2021',
    year: '2021–2022',
    soil: { code: 'Caliza', pattern: 'caliza', name: { es: 'Roca caliza', en: 'Limestone bedrock' } },
    events: [
      {
        type: 'concursos',
        date: { es: 'Participación', en: 'Participant' },
        title: { es: 'Olimpiada Mexicana de Matemáticas', en: 'Mexican Mathematical Olympiad' },
        detail: { es: 'Participación.', en: 'Participant.' },
      },
    ],
  },
]
