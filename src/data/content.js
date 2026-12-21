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
    placeholder: {
      hero: 'Ingeniería Civil · Geotecnia · Desarrollo de Software e IA',
      location: 'Chetumal, Quintana Roo, México',
      building: 'En construcción',
      phase: { proyectos: 'Fase 3', trayectoria: 'Fase 4A–4B', contacto: 'Fase 4B' },
      asesorias: 'Asesorías de Matemáticas y Física',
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
    placeholder: {
      hero: 'Civil Engineering · Geotechnics · Software Development & AI',
      location: 'Chetumal, Quintana Roo, Mexico',
      building: 'Under construction',
      phase: { proyectos: 'Phase 3', trayectoria: 'Phase 4A–4B', contacto: 'Phase 4B' },
      asesorias: 'Math & Physics tutoring (Spanish)',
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
