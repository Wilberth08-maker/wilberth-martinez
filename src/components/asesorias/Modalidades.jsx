import { Gift, Home, Monitor, Tag } from 'lucide-react'
import CadCorners from '../layout/CadCorners.jsx'
import Horario from './Horario.jsx'
import { modalities, pricing } from '../../data/asesorias.js'

const ICONS = { domicilio: Home, linea: Monitor }

// Modalidades + horario de disponibilidad (barras sobre una regla de horas) + costo.
export default function Modalidades() {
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
          <Horario />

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
