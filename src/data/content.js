// Diccionario ES/EN de la ruta "/" (y la 404).
// La ruta /asesorias NO usa este archivo: es exclusivamente en español.

export const SECTION_IDS = ['inicio', 'proyectos', 'trayectoria', 'contacto']

export const content = {
  es: {
    meta: {
      title: 'Wilberth Martínez · Ingeniería Civil, Geotecnia & Software',
    },
    hud: {
      role: 'Ing. Civil · Geotecnia · Software & IA',
      brandLabel: 'Ir al inicio',
      sectionNav: 'Secciones de la página',
      goTo: 'Ir a',
      coordsTitle:
        'Coordenadas UTM zona 16Q con origen aproximado en Chetumal. Referenciales: se calculan a partir del cursor y el scroll.',
      ref: 'ref.',
      langGroup: 'Idioma',
    },
    sections: {
      inicio: 'Inicio',
      proyectos: 'Proyectos',
      trayectoria: 'Trayectoria',
      contacto: 'Contacto',
    },
    hero: {
      eyebrow: 'Ingeniería Civil · Geotecnia · Software & IA',
      role: 'Estudiante de Ingeniería Civil enfocado en geotecnia, mecánica de suelos y geohidrología, con desarrollo de software asistido por IA.',
      intro:
        'Estudio en el Instituto Tecnológico de Chetumal (TecNM) y soy Técnico en Construcción titulado. Construyo herramientas que llevan el laboratorio y la obra al código: desde un permeámetro automatizado con Arduino hasta aplicaciones web y simulaciones 3D.',
      ctaProjects: 'Ver proyectos',
      ctaEmail: 'Escríbeme',
      asesorias: 'Asesorías de Matemáticas y Física',
      scroll: 'Desplázate',
    },
    sheet: {
      title: 'FICHA TÉCNICA',
      rev: 'REV. 2026',
      rows: {
        formacion: ['Formación', 'Ing. Civil · Instituto Tecnológico de Chetumal (TecNM)'],
        avance: ['Avance', '5.º semestre concluido'],
        promedio: ['Promedio', '9.8 / 10'],
        distincion: ['Distinción', '1.er lugar de generación'],
        titulo: ['Título técnico', 'Técnico en Construcción (2026)'],
        enfoque: ['Enfoque', 'Geotecnia · Suelos · Geohidrología'],
        software: ['Software', 'React · Node.js · Python · Arduino'],
        ubicacion: ['Ubicación', 'Chetumal, Q. Roo, México'],
      },
      sheetNo: 'HOJA 01',
      scale: 'ESC 1:1',
    },
    projects: {
      title: 'Proyectos',
      subtitle:
        'Ingeniería, hardware y software: del ensayo de laboratorio a la aplicación desplegada.',
      filterGroup: 'Filtrar proyectos',
      filters: {
        todos: 'Todos',
        geotecnia: 'Geotecnia & Lab',
        simulacion: 'Simulación 3D & Divulgación',
        web: 'Desarrollo Web & APIs',
      },
      copyLink: 'Copiar enlace de este filtro',
      copied: 'Enlace copiado',
      showing: (n) => `${n} ${n === 1 ? 'proyecto' : 'proyectos'}`,
      featured: 'Destacado',
      stack: 'Stack',
      noLinks: 'Sin enlace público por ahora',
    },
    placeholder: {
      building: 'En construcción',
      phase: { trayectoria: 'Fase 4A–4B', contacto: 'Fase 4B' },
    },
    notFound: {
      tag: 'ERR 404 · PUNTO NO REGISTRADO',
      title: 'Cota fuera de levantamiento',
      body: 'La ruta que buscas no aparece en el plano topográfico de este sitio.',
      route: 'RUTA',
      status: 'ESTADO',
      statusValue: 'Sin coincidencia en el levantamiento',
      home: 'Volver al portafolio',
      asesorias: 'Ver asesorías',
    },
  },

  en: {
    meta: {
      title: 'Wilberth Martínez · Civil Engineering, Geotechnics & Software',
    },
    hud: {
      role: 'Civil Eng. · Geotechnics · Software & AI',
      brandLabel: 'Go to top',
      sectionNav: 'Page sections',
      goTo: 'Go to',
      coordsTitle:
        'UTM zone 16Q coordinates with an approximate origin in Chetumal. Reference only: computed from the cursor and scroll.',
      ref: 'ref.',
      langGroup: 'Language',
    },
    sections: {
      inicio: 'Home',
      proyectos: 'Projects',
      trayectoria: 'Track record',
      contacto: 'Contact',
    },
    hero: {
      eyebrow: 'Civil Engineering · Geotechnics · Software & AI',
      role: 'Civil Engineering student focused on geotechnics, soil mechanics and geohydrology, with AI-assisted software development.',
      intro:
        'I study at the Instituto Tecnológico de Chetumal (TecNM) and hold a Construction Technician degree. I build tools that bring the lab and the job site into code: from an Arduino-automated permeameter to web apps and 3D simulations.',
      ctaProjects: 'See projects',
      ctaEmail: 'Email me',
      asesorias: 'Math & Physics tutoring (Spanish)',
      scroll: 'Scroll',
    },
    sheet: {
      title: 'DATA SHEET',
      rev: 'REV. 2026',
      rows: {
        formacion: ['Education', 'Civil Eng. · Instituto Tecnológico de Chetumal (TecNM)'],
        avance: ['Progress', '5th semester completed'],
        promedio: ['GPA', '9.8 / 10'],
        distincion: ['Distinction', '1st in class (cohort)'],
        titulo: ['Technical degree', 'Construction Technician (2026)'],
        enfoque: ['Focus', 'Geotechnics · Soils · Geohydrology'],
        software: ['Software', 'React · Node.js · Python · Arduino'],
        ubicacion: ['Location', 'Chetumal, Q. Roo, Mexico'],
      },
      sheetNo: 'SHEET 01',
      scale: 'SCALE 1:1',
    },
    projects: {
      title: 'Projects',
      subtitle: 'Engineering, hardware and software: from the lab test to the deployed app.',
      filterGroup: 'Filter projects',
      filters: {
        todos: 'All',
        geotecnia: 'Geotechnics & Lab',
        simulacion: '3D Simulation & Outreach',
        web: 'Web Development & APIs',
      },
      copyLink: 'Copy link to this filter',
      copied: 'Link copied',
      showing: (n) => `${n} ${n === 1 ? 'project' : 'projects'}`,
      featured: 'Featured',
      stack: 'Stack',
      noLinks: 'No public link yet',
    },
    placeholder: {
      building: 'Under construction',
      phase: { trayectoria: 'Phase 4A–4B', contacto: 'Phase 4B' },
    },
    notFound: {
      tag: 'ERR 404 · POINT NOT SURVEYED',
      title: 'Elevation outside the survey',
      body: 'The route you are looking for is not on this site’s topographic map.',
      route: 'ROUTE',
      status: 'STATUS',
      statusValue: 'No match in the survey',
      home: 'Back to portfolio',
      asesorias: 'See tutoring',
    },
  },
}
