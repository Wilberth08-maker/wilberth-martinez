import { profile } from '../data/profile.js'

// Enlace wa.me con texto prellenado. El mensaje se arma solo en el navegador (no se guarda nada).
export const whatsappLink = (text) => `${profile.whatsapp}?text=${encodeURIComponent(text)}`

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
