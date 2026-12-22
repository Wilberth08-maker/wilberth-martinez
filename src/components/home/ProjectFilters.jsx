import { useEffect, useRef, useState } from 'react'
import { Check, Link2 } from 'lucide-react'
import { FILTERS, countByFilter } from '../../data/projects.js'
import { useLanguage } from '../../hooks/useLanguage.js'

// B · Filtros con contador · C · botón para copiar el enlace del filtro activo.
export default function ProjectFilters({ active, onChange }) {
  const { t } = useLanguage()
  const p = t.projects
  const [copied, setCopied] = useState(false)
  const timer = useRef(0)

  useEffect(() => () => clearTimeout(timer.current), [])

  async function copyLink() {
    const url = new URL(window.location.href)
    if (active === 'todos') url.searchParams.delete('filtro')
    else url.searchParams.set('filtro', active)
    url.hash = 'proyectos'
    try {
      await navigator.clipboard.writeText(url.toString())
      setCopied(true)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(false), 1800)
    } catch {
      /* portapapeles no disponible */
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div role="group" aria-label={p.filterGroup} className="flex flex-wrap gap-2">
        {FILTERS.map((id) => {
          const on = id === active
          return (
            <button
              key={id}
              type="button"
              aria-pressed={on}
              onClick={() => onChange(id)}
              className={`group inline-flex items-center gap-2 rounded-md border px-3.5 py-2 text-sm transition-colors ${
                on
                  ? 'border-cyan-geo bg-cyan-geo/10 text-cyan-geo'
                  : 'border-slate-elev bg-slate-cad/70 text-ink-muted hover:border-steel hover:text-ink'
              }`}
            >
              {p.filters[id]}
              <span
                className={`rounded-sm px-1.5 font-mono text-[11px] tabular-nums ${
                  on ? 'bg-cyan-geo text-basalt' : 'bg-slate-elev text-ink-muted group-hover:text-ink'
                }`}
              >
                {countByFilter(id)}
              </span>
            </button>
          )
        })}
      </div>

      <button
        type="button"
        onClick={copyLink}
        title={p.copyLink}
        aria-label={copied ? p.copied : p.copyLink}
        className={`inline-flex h-9 items-center gap-1.5 rounded-md border border-dashed px-2.5 font-mono text-[11px] transition-colors ${
          copied ? 'border-sensor text-sensor' : 'border-slate-elev text-ink-muted hover:border-cyan-geo hover:text-cyan-geo'
        }`}
      >
        {copied ? <Check size={14} aria-hidden="true" /> : <Link2 size={14} aria-hidden="true" />}
        {/* El texto no cambia: así el botón conserva su ancho y no salta de renglón. */}
        URL
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? p.copied : ''}
      </span>
    </div>
  )
}
