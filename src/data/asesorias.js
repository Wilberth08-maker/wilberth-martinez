// Contenido de la ruta "/asesorias" (solo español). Datos confirmados por el autor (dic 2026).
// No agregar materias, precios ni experiencia que el autor no haya confirmado.

export const asesor = {
  kicker: 'ASESORÍAS PERSONALIZADAS · CHETUMAL, Q. ROO',
  title: 'Matemáticas y Física,',
  titleAccent: 'paso a paso.',
  lead:
    'Asesorías individuales a domicilio o en línea para primaria, secundaria, preparatoria y primeros semestres de universidad. Explicaciones claras y con paciencia, con ejercicios hechos a la medida de cada alumno.',
  freeBadge: '1.ª clase de diagnóstico: gratis',
  facts: ['Sesiones de 1 h', 'Individuales', 'A domicilio o por Google Meet'],
  ctaPrimary: 'Pedir mi clase de diagnóstico',
  ctaSecondary: 'Ver temario',
  sheet: {
    title: 'FICHA DEL ASESOR',
    rev: 'REV. 01',
    rows: [
      ['Asesor', 'Wilberth Adair Martínez Puc'],
      ['Formación', 'Ingeniería Civil · Instituto Tecnológico de Chetumal (TecNM), 5.º semestre concluido'],
      ['Promedio', '9.8 / 10 · 1.er lugar de generación'],
      ['Experiencia', 'Desde 2024 asesoro a compañeros de Ingeniería Civil en sus materias'],
      ['Olimpiadas', 'Finalista estatal OMI (2023) · Mención honorífica estatal OMF (2023) · Participación en OMM'],
      ['Representación', 'Quintana Roo en el Festival Académico Nacional DGETI de Matemáticas (Querétaro, 2024)'],
      ['Título', 'Técnico en Construcción'],
    ],
    highlight: { Promedio: 'text-sensor' },
    footer: 'CHETUMAL, Q. ROO',
  },
}

// A · Ruta de aprendizaje. `subjects` alimenta también el mini-diagnóstico.
export const levels = [
  {
    id: 'primaria',
    short: 'Primaria',
    name: 'Primaria',
    blurb: 'Bases sólidas de aritmética para que las matemáticas dejen de dar miedo.',
    subjects: {
      Matemáticas: [
        'Operaciones básicas y tablas',
        'Fracciones y decimales',
        'Problemas razonados',
        'Áreas y perímetros',
      ],
    },
  },
  {
    id: 'secundaria',
    short: 'Secundaria',
    name: 'Secundaria',
    blurb: 'Del número al álgebra: ecuaciones, geometría y la primera física.',
    subjects: {
      Matemáticas: [
        'Aritmética y números con signo',
        'Álgebra: expresiones, ecuaciones y sistemas',
        'Proporcionalidad y porcentajes',
        'Geometría y trigonometría básica',
      ],
      Física: [
        'Movimiento y velocidad',
        'Fuerzas y leyes de Newton',
        'Energía y calor',
        'Electricidad y magnetismo básicos',
      ],
    },
  },
  {
    id: 'preparatoria',
    short: 'Prepa',
    name: 'Preparatoria',
    blurb: 'Álgebra, trigonometría y cálculo con método, sin memorizar a ciegas.',
    subjects: {
      Matemáticas: [
        'Álgebra',
        'Geometría y trigonometría',
        'Geometría analítica',
        'Cálculo diferencial e integral',
      ],
      Física: [
        'Cinemática',
        'Dinámica y leyes de Newton',
        'Trabajo, energía y potencia',
        'Electricidad básica',
      ],
    },
  },
  {
    id: 'universidad',
    short: 'Universidad',
    name: 'Primeros semestres de universidad',
    blurb: 'Las materias de ciencias básicas de ingeniería que yo mismo cursé y asesoro.',
    subjects: {
      Matemáticas: [
        'Cálculo diferencial',
        'Cálculo integral',
        'Álgebra lineal',
        'Cálculo vectorial',
        'Ecuaciones diferenciales',
      ],
      Física: ['Estática'],
    },
  },
]

// Tipos de apoyo que aplican a todos los niveles.
export const supportTypes = ['Regularización', 'Preparación para exámenes', 'Apoyo en tareas']
export const temarioNote = '¿Tu tema no aparece? Escríbeme: preparo la sesión según lo que estés viendo en clase.'

export const modalities = [
  {
    id: 'domicilio',
    name: 'A domicilio',
    tag: 'Recomendada',
    body: 'Voy a tu casa en Chetumal. Trabajamos frente a frente, con el cuaderno y los ejercicios de la escuela.',
    details: ['Individual', '1 h por sesión', 'Ejercicios personalizados y guías'],
  },
  {
    id: 'linea',
    name: 'En línea',
    tag: 'Google Meet',
    body: 'Desde cualquier lugar, con pantalla compartida para resolver paso a paso.',
    details: ['Individual', '1 h por sesión', 'Ejercicios personalizados y guías'],
  },
]

// Horario por día (hora de Chetumal, 24 h). Índice del día: 0 = lunes … 6 = domingo; null = no disponible.
// `summary` es el resumen en texto que se lee primero.
export const schedules = {
  vacaciones: {
    label: 'Vacaciones escolares',
    days: [[8, 18], [8, 18], [8, 18], [8, 18], [8, 18], [8, 18], null],
    summary: [['Lunes a sábado', '8:00 – 18:00']],
  },
  clases: {
    label: 'Periodo de clases',
    days: [[15, 22], [15, 22], [15, 22], [15, 22], [15, 22], [8, 15], null],
    summary: [
      ['Lunes a viernes', '15:00 – 22:00'],
      ['Sábado', '8:00 – 15:00'],
    ],
  },
}
export const weekDays = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo']
// Periodo de vacaciones vigente: hasta el día anterior a regresar a clases (YYYY-MM-DD).
// Mientras esté vigente, el horario de vacaciones es el "horario actual". Actualizar cada periodo.
export const vacation = { until: '2027-01-28' }
export const scheduleRange = { from: 8, to: 22 }

export const pricing = {
  from: '$150', // MXN por hora, confirmado por el autor (dic 2026)
  fromNote: 'MXN la hora',
  free: 'La primera clase es de diagnóstico y es gratis: vemos en qué vas y qué necesitas.',
  rest: 'El precio exacto depende del nivel y se acuerda por WhatsApp.',
  packages: '4 sesiones o más pagadas por adelantado: 10 % de descuento.',
}

// C · Mini-diagnóstico → mensaje de WhatsApp prellenado.
export const goals = [
  { id: 'regularizar', label: 'Subir calificación / regularizarme', text: 'subir mi calificación' },
  { id: 'examen', label: 'Preparar un examen', text: 'preparar un examen' },
  { id: 'tareas', label: 'Apoyo en tareas', text: 'apoyo en tareas' },
  { id: 'adelantar', label: 'Adelantar temas', text: 'adelantar temas' },
]

// 5B · Preguntas frecuentes. Respuestas confirmadas por el autor (dic 2026); texto plano (también alimenta el JSON-LD).
export const faq = [
  {
    q: '¿Qué niveles y materias das?',
    a: 'Matemáticas y Física para primaria, secundaria, preparatoria y primeros semestres de universidad (por ejemplo Cálculo, Álgebra lineal y Estática).',
  },
  {
    q: '¿Cómo es la clase de diagnóstico gratis?',
    a: 'Es la primera clase y no tiene costo. Vemos en qué tema va el alumno, qué se le dificulta y qué necesita; con eso armo los ejercicios y la guía de las siguientes sesiones.',
  },
  {
    q: '¿Qué debe tener listo el alumno?',
    a: 'Su libreta de la materia. En el diagnóstico la reviso para ver cómo le enseña su maestro y adaptar mis explicaciones a esa misma forma.',
  },
  {
    q: '¿Cuánto cuesta?',
    a: 'Desde $150 MXN la hora. El precio exacto depende del nivel y lo acordamos por WhatsApp. La primera clase, de diagnóstico, es gratis.',
  },
  {
    q: '¿Hay paquetes?',
    a: 'Sí: si pagas 4 sesiones o más por adelantado, tienes un 10 % de descuento.',
  },
  {
    q: '¿Cobras el traslado a domicilio?',
    a: 'En las colonias cercanas no cobro nada extra. Si tu casa queda más lejos, el costo del traslado lo acordamos por WhatsApp.',
  },
  {
    q: '¿Cómo se paga?',
    a: 'En efectivo o por transferencia, como te acomode.',
  },
  {
    q: '¿Puedo cancelar o cambiar una clase?',
    a: 'Sí, avisándome con al menos un día de anticipación para reagendarla.',
  },
  {
    q: '¿Qué se necesita para la clase en línea?',
    a: 'Un dispositivo (computadora, tableta o celular) con conexión a internet. Usamos Google Meet y la cámara no es necesaria.',
  },
  {
    q: '¿Pueden estar presentes los padres?',
    a: 'Sí, pueden estar presentes, aunque muchos alumnos se concentran mejor a solas. Además, mantengo informados a los padres con reportes de los avances.',
  },
  {
    q: '¿Preparas para exámenes de admisión?',
    a: 'Por ahora no. Sí apoyo para los exámenes de la escuela, con repaso de los temas y ejercicios del mismo tipo.',
  },
  {
    q: '¿Das clases en grupo?',
    a: 'Las asesorías son individuales, de 1 hora, para avanzar al ritmo de cada alumno. Si se organizan varios alumnos (hermanos o compañeros), también puedo dar una asesoría grupal con un precio por alumno más económico; lo acordamos por WhatsApp.',
  },
]

// 5B · Banda de cierre + pie de página.
export const closing = {
  kicker: '05 · EMPECEMOS',
  title: '¿Listo para empezar?',
  body: 'La primera clase es de diagnóstico y es gratis. Escríbeme y acordamos el día y la hora.',
  cta: 'Escribirme por WhatsApp',
  ctaSecondary: 'Armar mi mensaje',
}
