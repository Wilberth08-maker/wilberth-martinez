import { useRef } from 'react'
import { ArrowRight, Check, Info } from 'lucide-react'
import CadCorners from '../layout/CadCorners.jsx'
import { levels, supportTypes, temarioNote } from '../../data/asesorias.js'

const supportList = new Intl.ListFormat('es', { type: 'conjunction' }).format(supportTypes).toLowerCase()
const pct = (i) => `${((i + 0.5) / levels.length) * 100}%`

// A · Ruta de aprendizaje: niveles como nodos de una línea guía; cada nodo abre su temario.
export default function Temario({ selected, onSelect, onRequest }) {
  const tabRefs = useRef([])
  const index = Math.max(0, levels.findIndex((l) => l.id === selected))
  const level = levels[index]

  const onKeyDown = (e) => {
    const move = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]
    let next = null
    if (move) next = (index + move + levels.length) % levels.length
    if (e.key === 'Home') next = 0
    if (e.key === 'End') next = levels.length - 1
    if (next === null) return
    e.preventDefault()
    onSelect(levels[next].id)
    tabRefs.current[next]?.focus()
  }

  return (
    <section id="temario" aria-labelledby="temario-title" className="px-5 py-16 sm:px-6 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs tracking-widest text-sensor">01 · RUTA DE APRENDIZAJE</p>
        <h2 id="temario-title" className="mt-3 text-3xl font-bold sm:text-4xl">
          ¿En qué nivel estás?
        </h2>
        <p className="mt-3 max-w-2xl text-lg text-ink-muted">
          Elige un nivel para ver los temas que trabajamos. En todos doy {supportList}.
        </p>

        {/* Línea guía con nodos */}
        <div className="relative mt-10">
          <div aria-hidden="true" className="absolute top-6 h-px border-t border-dashed border-slate-elev" style={{ left: pct(0), right: pct(0) }} />
          <svg
            aria-hidden="true"
            className="absolute top-[23px] h-[3px] overflow-visible transition-[width] duration-500"
            style={{ left: pct(0), width: `${(index / levels.length) * 100}%` }}
          >
            <line x1="0" y1="1.5" x2="100%" y2="1.5" className="route-flow" />
          </svg>

          <div role="tablist" aria-label="Niveles" className="relative grid grid-cols-4" onKeyDown={onKeyDown}>
            {levels.map((l, i) => {
              const active = i === index
              const passed = i < index
              return (
                <button
                  key={l.id}
                  ref={(el) => (tabRefs.current[i] = el)}
                  role="tab"
                  id={`tab-${l.id}`}
                  aria-selected={active}
                  aria-controls="temario-panel"
                  tabIndex={active ? 0 : -1}
                  onClick={() => onSelect(l.id)}
                  className="group flex flex-col items-center gap-2 px-1 focus-visible:outline-none"
                >
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-full border-2 font-mono text-sm font-bold transition-all duration-300 group-focus-visible:outline-2 group-focus-visible:outline-offset-2 group-focus-visible:outline-cyan-geo ${
                      active
                        ? 'scale-110 border-cyan-geo bg-cyan-geo text-basalt shadow-[0_0_0_6px_rgb(56_189_248/0.15)]'
                        : passed
                          ? 'border-cyan-geo bg-basalt text-cyan-geo'
                          : 'border-slate-elev bg-basalt text-ink-muted group-hover:border-cyan-geo group-hover:text-cyan-geo'
                    }`}
                  >
                    N{i + 1}
                  </span>
                  <span className={`text-center text-sm font-medium sm:text-base ${active ? 'text-ink' : 'text-ink-muted group-hover:text-ink'}`}>
                    {l.short}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Panel del nivel */}
        <div
          key={level.id}
          id="temario-panel"
          role="tabpanel"
          aria-labelledby={`tab-${level.id}`}
          tabIndex={0}
          className="card-in relative mt-8 border border-slate-elev bg-slate-cad/85 p-5 backdrop-blur-sm sm:p-7"
        >
          <CadCorners />
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
            <h3 className="text-2xl font-semibold">{level.name}</h3>
            <span className="font-mono text-xs text-ink-muted">
              NIVEL {String(index + 1).padStart(2, '0')} / {String(levels.length).padStart(2, '0')}
            </span>
          </div>
          <p className="mt-2 text-ink-muted">{level.blurb}</p>

          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {Object.entries(level.subjects).map(([subject, topics]) => (
              <div key={subject}>
                <h4 className="border-b border-slate-elev pb-2 font-mono text-xs uppercase tracking-widest text-cyan-geo">
                  {subject}
                </h4>
                <ul className="mt-3 space-y-2">
                  {topics.map((t, k) => (
                    <li key={t} className="card-in flex items-start gap-2.5" style={{ '--d': `${k * 50}ms` }}>
                      <Check size={18} className="mt-0.5 shrink-0 text-sensor" aria-hidden="true" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Tipos de apoyo">
            {supportTypes.map((s) => (
              <li key={s} className="rounded-sm border border-steel/60 bg-steel/10 px-2.5 py-1 text-xs text-ink">
                {s}
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-col gap-4 border-t border-dashed border-slate-elev pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-start gap-2 text-sm text-ink-muted">
              <Info size={16} className="mt-0.5 shrink-0 text-steel" aria-hidden="true" />
              {temarioNote}
            </p>
            <button
              type="button"
              onClick={() => onRequest(level.id)}
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-steel px-4 py-2.5 text-sm font-semibold text-basalt transition-colors hover:bg-cyan-geo hover:text-basalt"
            >
              Pedir diagnóstico de {level.short.toLowerCase()}
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
