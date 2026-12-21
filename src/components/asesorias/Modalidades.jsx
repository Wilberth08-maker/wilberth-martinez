import { Clock, Gift, Home, Monitor, Tag } from 'lucide-react'
import CadCorners from '../layout/CadCorners.jsx'
import { modalities, pricing, schedule, scheduleRange, vacation } from '../../data/asesorias.js'

const ICONS = { domicilio: Home, linea: Monitor }
const span = scheduleRange.to - scheduleRange.from
const hours = Array.from({ length: span / 2 + 1 }, (_, i) => scheduleRange.from + i * 2)
const pos = (h) => `${((h - scheduleRange.from) / span) * 100}%`
const hh = (h) => `${h}:00`
// Fecha local YYYY-MM-DD (sv-SE usa ese formato) para saber si el horario de vacaciones está vigente.
const today = () => new Date().toLocaleDateString('sv-SE')

// Modalidades + horario de disponibilidad (barras sobre una regla de horas) + costo.
export default function Modalidades() {
  const onVacation = today() <= vacation.until

  return (
    <section id="modalidades" aria-labelledby="mod-title" className="px-5 py-16 sm:px-6 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs tracking-widest text-sensor">02 · MODALIDADES Y HORARIOS</p>
        <h2 id="mod-title" className="mt-3 text-3xl font-bold sm:text-4xl">
          Tú eliges dónde; la sesión es solo para ti.
        </h2>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {modalities.map((m) => {
            const Icon = ICONS[m.id]
            return (
              <article key={m.id} className="relative border border-slate-elev bg-slate-cad/85 p-6 backdrop-blur-sm">
                <CadCorners />
                <div className="flex items-center justify-between gap-3">
                  <h3 className="flex items-center gap-3 text-xl font-semibold">
                    <span className="flex h-10 w-10 items-center justify-center rounded-md border border-slate-elev bg-basalt text-cyan-geo">
                      <Icon size={20} aria-hidden="true" />
                    </span>
                    {m.name}
                  </h3>
                  <span className="rounded-sm border border-sensor/50 px-2 py-0.5 font-mono text-[11px] text-sensor">{m.tag}</span>
                </div>
                <p className="mt-4 text-ink-muted">{m.body}</p>
                <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-ink">
                  {m.details.map((d) => (
                    <li key={d} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 bg-cyan-geo" aria-hidden="true" />
                      {d}
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-[1.6fr_1fr]">
          {/* Horario */}
          <article className="relative border border-slate-elev bg-slate-cad/85 p-6 backdrop-blur-sm">
            <CadCorners />
            <h3 className="flex items-center gap-2 text-lg font-semibold">
              <Clock size={18} className="text-cyan-geo" aria-hidden="true" />
              Horario disponible
            </h3>
            <dl className="mt-5 space-y-4">
              {schedule.map((s) => {
                const current = Boolean(s.vacation) === onVacation
                return (
                  <div
                    key={s.label}
                    className={`grid gap-1.5 sm:grid-cols-[11rem_1fr] sm:items-center sm:gap-4 ${current ? '' : 'text-ink-muted'}`}
                  >
                    <dt className="flex justify-between text-sm sm:block">
                      <span>
                        {s.label}
                        {s.note && <span className="block text-xs text-ink-muted">{s.note}</span>}
                        {s.vacation && onVacation && (
                          <span className="mt-1 inline-block whitespace-nowrap rounded-sm border border-sensor/50 px-1.5 py-0.5 font-mono text-[10px] text-sensor">
                            VIGENTE · {vacation.label.toUpperCase()}
                          </span>
                        )}
                      </span>
                      <span className="font-mono text-xs text-sensor sm:mt-0.5 sm:block">
                        {hh(s.from)} – {hh(s.to)}
                      </span>
                    </dt>
                    <dd className={`relative h-3 bg-basalt ${current ? '' : 'opacity-70'}`} aria-hidden="true">
                      <span
                        className={`sheet-bar absolute inset-y-0 ${current ? 'bg-sensor' : 'bg-steel/70'}`}
                        style={{ left: pos(s.from), width: `calc(${pos(s.to)} - ${pos(s.from)})` }}
                      />
                    </dd>
                  </div>
                )
              })}
            </dl>
            {/* Regla de horas */}
            <div aria-hidden="true" className="mt-2 sm:ml-[12rem]">
              <div className="relative h-5 border-t border-slate-elev font-mono text-[10px] text-ink-muted">
                {hours.map((h) => (
                  <span key={h} className="absolute top-0 -translate-x-1/2 pt-1" style={{ left: pos(h) }}>
                    <span className="absolute left-1/2 top-0 h-1.5 w-px bg-slate-elev" />
                    {h}
                  </span>
                ))}
              </div>
            </div>
          </article>

          {/* Costo */}
          <article className="relative flex flex-col justify-center border border-sensor/40 bg-sensor/5 p-6 backdrop-blur-sm">
            <CadCorners className="border-sensor" />
            <h3 className="flex items-center gap-2 text-lg font-semibold text-sensor">
              <Gift size={18} aria-hidden="true" />
              Costo
            </h3>
            <p className="mt-3 flex items-baseline gap-2">
              <span className="text-sm text-ink-muted">Desde</span>
              <span className="font-mono text-3xl font-bold text-ink">{pricing.from}</span>
              <span className="text-sm text-ink-muted">{pricing.fromNote}</span>
            </p>
            <p className="mt-3">{pricing.free}</p>
            <p className="mt-2 text-ink-muted">{pricing.rest}</p>
            <p className="mt-3 inline-flex items-center gap-2 self-start rounded-sm border border-sensor/50 px-2 py-1 font-mono text-xs text-sensor">
              <Tag size={13} aria-hidden="true" />
              {pricing.packages}
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}
