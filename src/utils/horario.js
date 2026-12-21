import { schedules, vacation, weekDays } from '../data/asesorias.js'

// Hora de Chetumal: Quintana Roo usa UTC−5 todo el año (sin horario de verano desde 2015).
// Se calcula así para que el horario sea correcto aunque el visitante esté en otra zona.
const OFFSET_MS = -5 * 60 * 60 * 1000
const DAY_MS = 24 * 60 * 60 * 1000

// { iso: 'YYYY-MM-DD', day: 0 (lunes) … 6 (domingo), minutes: minutos desde medianoche }
export function chetumalNow(ts = Date.now()) {
  const d = new Date(ts + OFFSET_MS)
  return {
    ts,
    iso: d.toISOString().slice(0, 10),
    day: (d.getUTCDay() + 6) % 7,
    minutes: d.getUTCHours() * 60 + d.getUTCMinutes(),
  }
}

export const scheduleIdFor = (iso) => (iso <= vacation.until ? 'vacaciones' : 'clases')

// Fecha en que termina el horario de vacaciones (día siguiente a `vacation.until`), p. ej. "29 de enero".
export function vacationEndLabel() {
  const next = new Date(Date.parse(`${vacation.until}T00:00:00Z`) + DAY_MS)
  return next.toLocaleDateString('es-MX', { day: 'numeric', month: 'long', timeZone: 'UTC' })
}

const hh = (h) => `${h}:00`
const hhmm = (min) => `${Math.floor(min / 60)}:${String(min % 60).padStart(2, '0')}`

// C · ¿Está disponible ahora? Si no, ¿cuándo es el siguiente horario? (revisa hasta 8 días adelante,
// incluido el cambio de vacaciones a clases).
export function availability(now = chetumalNow()) {
  const nowText = `${weekDays[now.day].toLowerCase()} ${hhmm(now.minutes)}`
  for (let offset = 0; offset < 8; offset++) {
    const day = chetumalNow(now.ts + offset * DAY_MS)
    const range = schedules[scheduleIdFor(day.iso)].days[day.day]
    if (!range) continue
    const [from, to] = range
    if (offset === 0) {
      if (now.minutes >= from * 60 && now.minutes < to * 60) return { open: true, nowText, until: hh(to) }
      if (now.minutes >= to * 60) continue
    }
    const when = offset === 0 ? 'hoy' : offset === 1 ? 'mañana' : `el ${weekDays[day.day].toLowerCase()}`
    return { open: false, nowText, next: `${when} a las ${hh(from)}` }
  }
  return { open: false, nowText, next: null }
}

// 'YYYY-MM-DD' → "28 de enero"
export const formatIso = (iso) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString('es-MX', { day: 'numeric', month: 'long', timeZone: 'UTC' })
