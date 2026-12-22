import { useId, useRef, useState } from 'react'
import { ArrowUpRight, FlaskConical, GraduationCap, Trophy } from 'lucide-react'
import CadCorners from '../layout/CadCorners.jsx'
import { TIMELINE_TYPES, strata } from '../../data/timeline.js'
import { useLanguage } from '../../hooks/useLanguage.js'
import { useMediaQuery } from '../../hooks/useMediaQuery.js'
import { usePointer } from '../../hooks/usePointer.js'

const TYPE_ICON = { concursos: Trophy, investigacion: FlaskConical, formacion: GraduationCap }

// Numeración fija de muestras (M-01 arriba), independiente del filtro.
const SAMPLE_NO = new Map()
strata.forEach((st) => st.events.forEach((ev) => SAMPLE_NO.set(ev, SAMPLE_NO.size + 1)))

// Espesor decorativo de cada estrato (m) y cotas acumuladas.
const DEPTHS = []
strata.reduce((top, st) => {
  const bottom = top + 1 + 0.5 * st.events.length
  DEPTHS.push([top, bottom])
  return bottom
}, 0)

const count = (type) =>
  strata.reduce((n, st) => n + st.events.filter((e) => type === 'todos' || e.type === type).length, 0)

// Achurados tipo registro de sondeo (convención geotécnica, color caliza).
function SoilPattern({ kind, id }) {
  const stroke = { stroke: '#E2B96F', strokeOpacity: 0.55, fill: 'none', strokeWidth: 1 }
  const dot = { fill: '#E2B96F', fillOpacity: 0.55 }
  const shapes = {
    arena: (
      <pattern id={id} width="10" height="10" patternUnits="userSpaceOnUse">
        <circle cx="2" cy="3" r="0.9" {...dot} />
        <circle cx="7" cy="8" r="0.9" {...dot} />
        <circle cx="8" cy="2" r="0.6" {...dot} />
      </pattern>
    ),
    limo: (
      <pattern id={id} width="14" height="8" patternUnits="userSpaceOnUse">
        <path d="M1 2h5M8 6h5" {...stroke} />
        <circle cx="10" cy="2" r="0.7" {...dot} />
      </pattern>
    ),
    arcilla: (
      <pattern id={id} width="12" height="6" patternUnits="userSpaceOnUse">
        <path d="M0 3h12" {...stroke} />
      </pattern>
    ),
    grava: (
      <pattern id={id} width="16" height="14" patternUnits="userSpaceOnUse">
        <circle cx="4" cy="4" r="2.6" {...stroke} />
        <circle cx="12" cy="10" r="2" {...stroke} />
        <circle cx="12" cy="3" r="0.8" {...dot} />
      </pattern>
    ),
    caliza: (
      <pattern id={id} width="16" height="10" patternUnits="userSpaceOnUse">
        <path d="M0 0h16M0 5h16M4 0v5M12 5v5" {...stroke} />
      </pattern>
    ),
  }
  return shapes[kind]
}

function Stratum({ st, idx, filter, setRef, reduced }) {
  const { lang, t } = useLanguage()
  const s = t.timeline
  const pid = useId()
  const events = st.events.filter((e) => filter === 'todos' || e.type === filter)
  const [top, bottom] = DEPTHS[idx]

  return (
    <li
      ref={setRef}
      data-on={reduced ? 'true' : undefined}
      className={`stratum cv-auto [--cv-h:400px] relative grid grid-cols-[40px_1fr] border-t border-dashed border-slate-elev sm:grid-cols-[64px_88px_1fr] ${
        events.length ? '' : 'opacity-45'
      }`}
    >
      {/* Cotas */}
      <div className="hidden pr-2 pt-1 text-right font-mono text-[10px] text-ink-muted sm:block">
        <span className="block text-ink">{top.toFixed(2)}</span>
        <span className="block">m</span>
      </div>

      {/* Columna de suelo (achurado) */}
      <div className="relative min-h-28 border-x border-slate-elev bg-basalt/60">
        <svg className="stratum-fill absolute inset-0 h-full w-full" aria-hidden="true">
          <defs>
            <SoilPattern kind={st.soil.pattern} id={pid} />
          </defs>
          <rect width="100%" height="100%" fill={`url(#${pid})`} />
        </svg>
        <span
          title={st.soil.name[lang]}
          className="absolute bottom-1 left-1/2 -translate-x-1/2 bg-basalt/85 px-1 font-mono text-[9px] text-limestone sm:text-[10px]"
        >
          {st.soil.code}
        </span>
      </div>

      {/* Año + muestras */}
      <div className="pb-6 pl-4 pt-2 sm:pl-6">
        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <h3 className="font-mono text-xl font-semibold text-ink">{st.year}</h3>
          <span className="font-mono text-[10px] tracking-widest text-ink-muted">
            {s.stratum} E-{idx + 1} · {top.toFixed(2)}–{bottom.toFixed(2)} m
          </span>
        </div>

        {events.length > 0 ? (
          <ul className="mt-3 space-y-2.5">
            {events.map((ev, i) => {
              const Icon = TYPE_ICON[ev.type]
              const no = String(SAMPLE_NO.get(ev)).padStart(2, '0')
              return (
                <li
                  key={no}
                  className="sample-in relative border border-slate-elev bg-slate-cad/85 p-3 backdrop-blur-sm before:absolute before:-left-4 before:top-5 before:h-px before:w-4 before:bg-cyan-geo/50 sm:before:-left-6 sm:before:w-6"
                  style={{ '--d': `${150 + i * 110}ms` }}
                >
                  <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-wider">
                    <span className="text-cyan-geo">
                      {s.sample}-{no}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-sm border border-steel/50 px-1.5 py-0.5 text-ink-muted">
                      <Icon size={11} aria-hidden="true" className="text-sensor" />
                      {s.types[ev.type]}
                    </span>
                    <span className="text-ink-muted">{ev.date[lang]}</span>
                  </div>
                  <p className="mt-1.5 font-medium text-ink">{ev.title[lang]}</p>
                  <p className="mt-0.5 text-sm text-ink-muted">{ev.detail[lang]}</p>
                  {ev.project && (
                    <a
                      href={`#prj-${ev.project}`}
                      className="mt-1.5 inline-flex items-center gap-1 text-xs text-cyan-geo hover:underline"
                    >
                      {s.seeProject}
                      <ArrowUpRight size={13} aria-hidden="true" />
                    </a>
                  )}
                </li>
              )
            })}
          </ul>
        ) : (
          <p className="mt-3 font-mono text-xs text-ink-muted">—</p>
        )}
      </div>
    </li>
  )
}

// Fase 4B · Línea de tiempo como perfil estratigráfico.
// Animación: una barrena baja con el scroll; cada estrato se "descubre" (achurado +
// muestras) cuando la barrena lo atraviesa. Se escribe al DOM por ref, sin setState por frame.
export default function StratigraphicProfile() {
  const { t } = useLanguage()
  const s = t.timeline
  const [filter, setFilter] = useState('todos')
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  const boxRef = useRef(null)
  const rodRef = useRef(null)
  const strataRefs = useRef([])

  usePointer((p) => {
    const box = boxRef.current
    const rod = rodRef.current
    if (!box || !rod) return
    // Aún lejos de la vista (content-visibility): medirlo obligaría al navegador a acomodarlo.
    if (box.checkVisibility?.({ contentVisibilityAuto: true }) === false) return
    const rect = box.getBoundingClientRect()
    if (rect.top > p.vh || rect.bottom < 0) return
    const depth = Math.min(rect.height, Math.max(0, p.vh * 0.72 - rect.top))
    rod.style.height = `${depth}px`
    strataRefs.current.forEach((el) => {
      if (el && !el.dataset.on && el.offsetTop + 16 <= depth) el.dataset.on = 'true'
    })
  }, !reduced)

  const visible = count(filter)

  return (
    <div className="mt-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs tracking-widest text-sensor">{s.boring}</p>
          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">{s.title}</h2>
          <p className="mt-2 max-w-2xl text-ink-muted">{s.subtitle}</p>
        </div>
        <p className="font-mono text-xs text-ink-muted" aria-live="polite">
          {s.showing(visible)}
        </p>
      </div>

      {/* B · Filtros por tipo con contador */}
      <div role="group" aria-label={s.filterGroup} className="mt-8 flex flex-wrap gap-2">
        {TIMELINE_TYPES.map((id) => {
          const on = id === filter
          const Icon = TYPE_ICON[id]
          return (
            <button
              key={id}
              type="button"
              aria-pressed={on}
              onClick={() => setFilter(id)}
              className={`group inline-flex items-center gap-2 rounded-md border px-3.5 py-2 text-sm transition-colors ${
                on
                  ? 'border-cyan-geo bg-cyan-geo/10 text-cyan-geo'
                  : 'border-slate-elev bg-slate-cad/70 text-ink-muted hover:border-steel hover:text-ink'
              }`}
            >
              {Icon && <Icon size={15} aria-hidden="true" />}
              {s.types[id]}
              <span
                className={`rounded-sm px-1.5 font-mono text-[11px] tabular-nums ${
                  on ? 'bg-cyan-geo text-basalt' : 'bg-slate-elev text-ink-muted group-hover:text-ink'
                }`}
              >
                {count(id)}
              </span>
            </button>
          )
        })}
      </div>

      <div className="relative mt-8 border border-slate-elev bg-slate-cad/40 p-4 backdrop-blur-sm sm:p-6">
        <CadCorners />

        {/* Encabezado del registro */}
        <div className="grid grid-cols-[40px_1fr] pb-2 font-mono text-[10px] tracking-widest text-ink-muted sm:grid-cols-[64px_88px_1fr]">
          <span className="hidden pr-2 text-right sm:block">{s.depth}</span>
          <span className="text-center">SUCS</span>
          <span className="pl-4 sm:pl-6">{s.surface.toUpperCase()}</span>
        </div>

        <div ref={boxRef} className="relative">
          {/* Barrena (rod + broca helicoidal) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-[20px] top-0 z-10 w-[3px] -translate-x-1/2 bg-ink-muted/70 sm:left-[108px]"
            ref={rodRef}
            style={reduced ? { height: '100%' } : { height: 0 }}
          >
            <span className="auger absolute -bottom-3 left-1/2 h-4 w-2.5 -translate-x-1/2 [clip-path:polygon(0_0,100%_0,50%_100%)]" />
          </div>

          {/* Nivel freático (decorativo) */}
          <div
            className="pointer-events-none absolute left-0 top-[34%] z-10 flex w-[40px] items-center sm:left-[64px] sm:w-[88px]"
            title={s.nafTitle}
            aria-hidden="true"
          >
            <span className="h-px flex-1 bg-cyan-geo/70" />
            <span className="naf-wave absolute -top-3.5 right-1 font-mono text-[9px] text-cyan-geo">▽ {s.naf}</span>
          </div>

          <ol>
            {strata.map((st, i) => (
              <Stratum
                key={st.id}
                st={st}
                idx={i}
                filter={filter}
                reduced={reduced}
                setRef={(el) => (strataRefs.current[i] = el)}
              />
            ))}
          </ol>
        </div>

        <p className="mt-3 border-t border-slate-elev pt-2 font-mono text-[10px] text-ink-muted">{s.soilLegend}</p>
      </div>
    </div>
  )
}
