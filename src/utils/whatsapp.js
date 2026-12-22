import { profile, whatsappAsesorias } from '../data/profile.js'

// Enlace wa.me con texto prellenado. El mensaje se arma solo en el navegador (no se guarda nada).
export const whatsappLink = (text) => `${profile.whatsapp}?text=${encodeURIComponent(text)}`

// Origen de la visita a /asesorias: 'flyer' si llega con ?utm_source=flyer; si no, 'web'.
export const leadSource = (params) => (params.get('utm_source') === 'flyer' ? 'flyer' : 'web')

// CTA principal y botón flotante: el mensaje del flyer solo si de verdad llegó por el flyer.
export const asesoriasLink = (source) =>
  source === 'flyer'
    ? whatsappAsesorias
    : whatsappLink(
        'Hola Wilberth, vi tu página de asesorías de Matemáticas y Física y me gustaría pedir informes.',
      )

// "¿Otra duda?" del FAQ.
export const questionLink = () => whatsappLink('Hola Wilberth, vi tu página de asesorías y tengo una duda: ')

// ['a', 'b', 'c'] → 'a, b y c'
const joinList = (items) =>
  items.length > 1 ? `${items.slice(0, -1).join(', ')} y ${items.at(-1)}` : (items[0] ?? '')

// Mensaje del mini-diagnóstico: { source: 'flyer' | 'web', level, subjects: [], goals: [], modality, topic }
export function buildDiagnosisMessage({ source, level, subjects, goals, modality, topic }) {
  const origin = source === 'flyer' ? 'vi tu flyer de asesorías' : 'vi tu página de asesorías'
  const lines = [`Hola Wilberth, ${origin} y me gustaría agendar la clase de diagnóstico gratis.`]
  if (level) lines.push(`- Nivel: ${level}`)
  if (subjects.length) lines.push(`- ${subjects.length > 1 ? 'Materias' : 'Materia'}: ${joinList(subjects)}`)
  if (goals.length) lines.push(`- Necesito: ${joinList(goals)}`)
  if (modality) lines.push(`- Modalidad: ${modality}`)
  if (topic?.trim()) lines.push(`- Tema: ${topic.trim()}`)
  return lines.join('\n')
}
