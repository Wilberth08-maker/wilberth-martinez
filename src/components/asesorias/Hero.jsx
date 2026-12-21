import { BadgeCheck, ListChecks, MessageCircle } from 'lucide-react'
import CadCorners from '../layout/CadCorners.jsx'
import BrandMark from '../layout/BrandMark.jsx'
import { asesor, pricing } from '../../data/asesorias.js'

// Hero de confianza: propuesta clara + ficha del asesor con datos verificados.
export default function Hero() {
  const s = asesor.sheet

  return (
    <section id="inicio" className="px-5 pb-16 pt-12 sm:px-6 sm:pt-16 lg:pb-24">
      <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
        <div>
          <p className="hero-in font-mono text-xs tracking-widest text-sensor">{asesor.kicker}</p>
          <h1
            className="hero-in mt-4 text-4xl font-bold leading-[1.1] sm:text-5xl"
            style={{ '--d': '80ms' }}
          >
            {asesor.title} <span className="text-cyan-geo">{asesor.titleAccent}</span>
          </h1>
          <p className="hero-in mt-5 max-w-xl text-lg leading-relaxed text-ink-muted" style={{ '--d': '160ms' }}>
            {asesor.lead}
          </p>

          <div className="hero-in mt-6 flex flex-wrap gap-2.5" style={{ '--d': '220ms' }}>
            <p className="inline-flex items-center gap-2 rounded-md border border-sensor/50 bg-sensor/10 px-3 py-1.5 text-sm font-medium text-sensor">
              <BadgeCheck size={16} aria-hidden="true" />
              {asesor.freeBadge}
            </p>
            <p className="inline-flex items-baseline gap-1.5 rounded-md border border-slate-elev bg-slate-cad/80 px-3 py-1.5 text-sm text-ink-muted">
              Desde <span className="font-mono text-base font-bold text-ink">{pricing.from}</span> {pricing.fromNote}
            </p>
          </div>

          <ul className="hero-in mt-5 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs text-ink-muted" style={{ '--d': '260ms' }}>
            {asesor.facts.map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 bg-cyan-geo" aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>

          <div className="hero-in mt-8 flex flex-wrap gap-3" style={{ '--d': '320ms' }}>
            <a
              href="#diagnostico"
              className="inline-flex items-center gap-2 rounded-md bg-steel px-5 py-3 font-semibold text-basalt transition-colors hover:bg-cyan-geo hover:text-basalt"
            >
              <MessageCircle size={18} aria-hidden="true" />
              {asesor.ctaPrimary}
            </a>
            <a
              href="#temario"
              className="inline-flex items-center gap-2 rounded-md border border-slate-elev px-5 py-3 transition-colors hover:border-cyan-geo hover:text-cyan-geo"
            >
              <ListChecks size={18} aria-hidden="true" />
              {asesor.ctaSecondary}
            </a>
          </div>
        </div>

        <aside
          aria-label={s.title}
          className="hero-in relative border border-slate-elev bg-slate-cad/85 font-mono text-xs backdrop-blur-sm"
          style={{ '--d': '200ms' }}
        >
          <CadCorners />
          <header className="flex items-center justify-between border-b border-slate-elev px-4 py-2.5">
            <span className="tracking-[0.25em] text-ink">{s.title}</span>
            <span className="text-ink-muted">{s.rev}</span>
          </header>
          <dl className="divide-y divide-dashed divide-slate-elev">
            {s.rows.map(([label, value]) => (
              <div key={label} className="grid grid-cols-[6.5rem_1fr] gap-3 px-4 py-2.5 sm:grid-cols-[8rem_1fr]">
                <dt className="uppercase tracking-wider text-ink-muted">{label}</dt>
                <dd className={`font-sans text-sm leading-snug ${s.highlight[label] ?? 'text-ink'}`}>{value}</dd>
              </div>
            ))}
          </dl>
          <footer className="flex items-center justify-between gap-3 border-t border-slate-elev px-4 py-2 text-[10px] text-ink-muted">
            <span className="flex items-center gap-2">
              <BrandMark className="h-4 w-4" />
              W. A. MARTÍNEZ PUC
            </span>
            <span>{s.footer}</span>
          </footer>
        </aside>
      </div>
    </section>
  )
}
