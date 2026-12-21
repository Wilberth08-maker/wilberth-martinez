import { KREF } from '../../utils/darcy.js'

// C · Regla logarítmica de K (cm/s) con los rangos de suelo de PermeaLab.
const MIN = -9
const MAX = 2
const pos = (k) => ((Math.log10(k) - MIN) / (MAX - MIN)) * 100

export default function KScale({ k, lang, t }) {
  const marker = isFinite(k) ? Math.min(100, Math.max(0, pos(k))) : null
  const decades = []
  for (let e = MIN; e <= MAX; e++) decades.push(e)

  return (
    <figure className="mt-2">
      <figcaption className="mb-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-ink-muted">
        <span>{t.scaleTitle}</span>
        <span className="flex items-center gap-3">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-3 bg-sensor/40" aria-hidden="true" /> {t.apt}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-3 bg-slate-elev" aria-hidden="true" /> {t.notApt}
          </span>
        </span>
      </figcaption>

      <div className="relative pt-7">
        {/* Marcador */}
        {marker !== null && (
          <div className="absolute top-0 -translate-x-1/2 transition-[left] duration-300" style={{ left: `${marker}%` }} aria-hidden="true">
            <div className="h-0 w-0 border-x-[6px] border-t-[8px] border-x-transparent border-t-cyan-geo" />
            <div className="mx-auto h-12 w-px bg-cyan-geo" />
          </div>
        )}

        {/* Rangos */}
        <div className="relative flex h-9 overflow-hidden border border-slate-elev">
          {[...KREF].reverse().map((r) => {
            const left = pos(r.lo)
            const width = pos(r.hi) - left
            const active = isFinite(k) && k >= r.lo && (k < r.hi || r.id === 'grava')
            return (
              <div
                key={r.id}
                title={`${r[lang]} · ${r.lo.toExponential(0)} – ${r.hi.toExponential(0)} cm/s`}
                className={`flex items-center justify-center border-r border-basalt/60 px-1 transition-colors ${
                  r.apt ? (active ? 'bg-sensor/45' : 'bg-sensor/15') : active ? 'bg-slate-elev' : 'bg-slate-cad'
                }`}
                style={{ width: `${width}%`, marginLeft: r.id === 'arcilla' ? `${left}%` : undefined }}
              >
                <span className={`hidden truncate font-mono text-[10px] sm:block ${active ? 'text-limestone' : 'text-limestone/60'}`}>
                  {r[lang]}
                </span>
              </div>
            )
          })}
        </div>

        {/* Décadas */}
        <div className="relative mt-1 h-4 font-mono text-[10px] text-ink-muted">
          {decades.map((e, i) => (
            <span
              key={e}
              className={`absolute -translate-x-1/2 ${i % 2 ? 'hidden sm:inline' : ''}`}
              style={{ left: `${((e - MIN) / (MAX - MIN)) * 100}%` }}
            >
              10<sup>{e}</sup>
            </span>
          ))}
        </div>
      </div>
    </figure>
  )
}
