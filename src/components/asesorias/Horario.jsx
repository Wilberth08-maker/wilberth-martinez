import { useEffect, useState } from 'react'
import { CalendarClock, Clock } from 'lucide-react'
import CadCorners from '../layout/CadCorners.jsx'
import { scheduleRange, schedules, vacation, weekDays } from '../../data/asesorias.js'
import { availability, chetumalNow, formatIso, scheduleIdFor, vacationEndLabel } from '../../utils/horario.js'

const span = scheduleRange.to - scheduleRange.from
const pos = (h) => `${((h - scheduleRange.from) / span) * 100}%`
const hours = Array.from({ length: span / 2 + 1 }, (_, i) => scheduleRange.from + i * 2)
const ROW = 'grid grid-cols-[5.75rem_1fr] items-center gap-3 sm:grid-cols-[7rem_1fr]'

const summaryText = (id) =>
  schedules[id].summary.map(([days, time]) => `${days.toLowerCase()} ${time}`).join(' · ')

// Horario: A el horario actual primero, B la semana como agenda, C indicador de "ahora".
export default function Horario() {
  const [now, setNow] = useState(() => chetumalNow())
  useEffect(() => {
    const id = setInterval(() => setNow(chetumalNow()), 60_000)
    return () => clearInterval(id)
  }, [])

  const currentId = scheduleIdFor(now.iso)
  const otherId = currentId === 'vacaciones' ? 'clases' : 'vacaciones'
  const [view, setView] = useState(null)
  const shownId = view ?? currentId
  const shown = schedules[shownId]
  const status = availability(now)
  const onVacation = currentId === 'vacaciones'

  return (
    <article className="relative border border-slate-elev bg-slate-cad/85 p-5 backdrop-blur-sm sm:p-6">
      <CadCorners />
      <div className="flex flex-wrap items-start justify-between gap-3">
        <h3 className="flex items-center gap-2 text-lg font-semibold">
          <Clock size={18} className="text-cyan-geo" aria-hidden="true" />
          Horario disponible
        </h3>
        {/* C · Ahora (hora de Chetumal) */}
        <p
          className={`inline-flex items-center gap-2 rounded-sm border px-2 py-1 font-mono text-[11px] ${
            status.open ? 'border-sensor/50 text-sensor' : 'border-slate-elev text-ink-muted'
          }`}
        >
          <span
            aria-hidden="true"
            className={`h-2 w-2 rounded-full ${status.open ? 'now-dot bg-sensor' : 'bg-ink-muted'}`}
          />
          <span>
            Ahora ({status.nowText}):{' '}
            {status.open ? `disponible hasta las ${status.until}` : 'fuera de horario'}
          </span>
        </p>
      </div>
      {!status.open && status.next && (
        <p className="mt-2 text-right font-mono text-[11px] text-ink-muted">Próximo horario: {status.next}</p>
      )}

      {/* A · Horario actual, primero y grande */}
      <div className="mt-4 border border-sensor/40 bg-sensor/5 p-4">
        <p className="font-mono text-[11px] tracking-widest text-sensor">
          HORARIO ACTUAL · {schedules[currentId].label.toUpperCase()}
          {onVacation && ` · HASTA EL ${formatIso(vacation.until).toUpperCase()}`}
        </p>
        <dl className="mt-2 space-y-1">
          {schedules[currentId].summary.map(([days, time]) => (
            <div key={days} className="flex flex-wrap items-baseline justify-between gap-x-4">
              <dt className="text-lg font-semibold">{days}</dt>
              <dd className="font-mono text-lg text-ink">{time}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-3 border-t border-dashed border-slate-elev pt-2 text-sm text-ink-muted">
          {onVacation
            ? `A partir del ${vacationEndLabel()} (regreso a clases): ${summaryText(otherId)}.`
            : `En vacaciones escolares: ${summaryText(otherId)}.`}{' '}
          Horario de Chetumal.
        </p>
      </div>

      {/* B · Semana tipo agenda */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <p className="flex items-center gap-2 text-sm font-medium">
          <CalendarClock size={16} className="text-cyan-geo" aria-hidden="true" />
          Tu semana
        </p>
        <div role="group" aria-label="Ver horario de" className="inline-flex rounded-md border border-slate-elev p-0.5 text-xs">
          {[currentId, otherId].map((id) => (
            <button
              key={id}
              type="button"
              aria-pressed={shownId === id}
              onClick={() => setView(id)}
              className={`rounded-sm px-2.5 py-1.5 transition-colors ${
                shownId === id ? 'bg-steel font-semibold text-basalt' : 'text-ink-muted hover:text-cyan-geo'
              }`}
            >
              {schedules[id].label}
              {id === currentId && ' (actual)'}
            </button>
          ))}
        </div>
      </div>

      {/* Regla de horas */}
      <div aria-hidden="true" className={`${ROW} mt-4`}>
        <span />
        <div className="relative h-4 font-mono text-[10px] text-ink-muted">
          {hours.map((h) => (
            <span
              key={h}
              className={`absolute top-0 -translate-x-1/2 ${(h - scheduleRange.from) % 4 ? 'hidden sm:block' : ''}`}
              style={{ left: pos(h) }}
            >
              {h}
            </span>
          ))}
        </div>
      </div>

      <ul key={shownId} className="mt-1 space-y-1.5" aria-label={`Semana · ${shown.label}`}>
        {weekDays.map((day, i) => {
          const range = shown.days[i]
          const today = shownId === currentId && i === now.day
          const nowH = now.minutes / 60
          return (
            <li key={day} className={ROW}>
              <span className={`flex items-center gap-1.5 text-sm ${today ? 'font-semibold text-cyan-geo' : range ? 'text-ink' : 'text-ink-muted'}`}>
                {day}
                {today && (
                  <span className="rounded-sm border border-cyan-geo/60 px-1 font-mono text-[9px] tracking-wider">HOY</span>
                )}
              </span>
              <div className="relative h-7 border border-slate-elev/70 bg-basalt">
                {/* líneas guía cada 2 h */}
                {hours.slice(1, -1).map((h) => (
                  <span key={h} aria-hidden="true" className="absolute inset-y-0 w-px bg-slate-elev/60" style={{ left: pos(h) }} />
                ))}
                {range ? (
                  <span
                    className={`week-bar absolute inset-y-0.5 flex items-center justify-center overflow-hidden font-mono text-[11px] font-semibold text-basalt ${
                      today ? 'bg-sensor' : 'bg-steel'
                    }`}
                    style={{ left: pos(range[0]), width: `calc(${pos(range[1])} - ${pos(range[0])})`, '--d': `${i * 45}ms` }}
                  >
                    <span aria-hidden="true" className="whitespace-nowrap px-1">
                      {range[0]}–{range[1]} h
                    </span>
                    <span className="sr-only">
                      de {range[0]}:00 a {range[1]}:00
                    </span>
                  </span>
                ) : (
                  <span className="absolute inset-0 flex items-center bg-[repeating-linear-gradient(135deg,rgb(28_38_54/0.9)_0_4px,transparent_4px_9px)] px-2 text-[11px] text-ink-muted">
                    No disponible
                  </span>
                )}
                {/* C · marca de la hora actual */}
                {today && nowH > scheduleRange.from && nowH < scheduleRange.to && (
                  <span
                    aria-hidden="true"
                    className="absolute -inset-y-1 w-0.5 -translate-x-1/2 bg-cyan-geo shadow-[0_0_6px_var(--color-cyan-geo)]"
                    style={{ left: pos(nowH) }}
                  />
                )}
              </div>
            </li>
          )
        })}
      </ul>
    </article>
  )
}
