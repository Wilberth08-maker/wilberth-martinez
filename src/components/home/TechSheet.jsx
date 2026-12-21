import CadCorners from '../layout/CadCorners.jsx'
import BrandMark from '../layout/BrandMark.jsx'
import { useLanguage } from '../../hooks/useLanguage.js'

const ORDER = ['formacion', 'avance', 'promedio', 'distincion', 'titulo', 'enfoque', 'software', 'ubicacion']
const HIGHLIGHT = { promedio: 'text-sensor', distincion: 'text-cyan-geo' }

// A · Ficha técnica tipo cuadro de datos de plano CAD.
export default function TechSheet() {
  const { t } = useLanguage()
  const s = t.sheet

  return (
    <aside
      aria-label={s.title}
      className="relative border border-slate-elev bg-slate-cad/85 font-mono text-xs backdrop-blur-sm"
    >
      <CadCorners />

      <header className="flex items-center justify-between border-b border-slate-elev px-4 py-2.5">
        <span className="tracking-[0.25em] text-ink">{s.title}</span>
        <span className="text-ink-muted">{s.rev}</span>
      </header>

      <dl className="divide-y divide-dashed divide-slate-elev">
        {ORDER.map((key) => {
          const [label, value] = s.rows[key]
          return (
            <div key={key} className="grid grid-cols-[7.5rem_1fr] gap-3 px-4 py-2 sm:grid-cols-[8.5rem_1fr]">
              <dt className="uppercase tracking-wider text-ink-muted">{label}</dt>
              <dd className={`font-sans text-[13px] ${HIGHLIGHT[key] ?? 'text-ink'}`}>
                {value}
                {key === 'promedio' && (
                  <span className="mt-1.5 block h-1 w-full bg-slate-elev" aria-hidden="true">
                    <span className="sheet-bar block h-full bg-sensor" style={{ width: '98%' }} />
                  </span>
                )}
              </dd>
            </div>
          )
        })}
      </dl>

      <footer className="flex items-center justify-between gap-3 border-t border-slate-elev px-4 py-2 text-[10px] text-ink-muted">
        <span className="flex items-center gap-2">
          <BrandMark className="h-4 w-4" />
          W. A. MARTÍNEZ PUC
        </span>
        <span>
          {s.scale} · {s.sheetNo}
        </span>
      </footer>
    </aside>
  )
}
