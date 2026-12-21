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

// Mensaje del mini-diagnóstico: { source: 'flyer' | 'web', level, subject, goal, modality, topic }
export function buildDiagnosisMessage({ source, level, subject, goal, modality, topic }) {
  const origin = source === 'flyer' ? 'vi tu flyer de asesorías' : 'vi tu página de asesorías'
  const lines = [`Hola Wilberth, ${origin} y me gustaría agendar la clase de diagnóstico gratis.`]
  if (level) lines.push(`- Nivel: ${level}`)
  if (subject) lines.push(`- Materia: ${subject}`)
  if (goal) lines.push(`- Objetivo: ${goal}`)
  if (modality) lines.push(`- Modalidad: ${modality}`)
  if (topic?.trim()) lines.push(`- Tema: ${topic.trim()}`)
  return lines.join('\n')
}
