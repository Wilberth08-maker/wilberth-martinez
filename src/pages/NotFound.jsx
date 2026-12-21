import { Link, useLocation } from 'react-router-dom'
import { Compass, Home, GraduationCap } from 'lucide-react'
import CadCorners from '../components/layout/CadCorners.jsx'
import LangToggle from '../components/layout/LangToggle.jsx'
import { useLanguage } from '../hooks/useLanguage.js'
import { useDocumentMeta } from '../hooks/useDocumentMeta.js'

// 404 con estética CAD: "cota fuera de levantamiento".
export default function NotFound() {
  const { pathname } = useLocation()
  const { lang, t } = useLanguage()
  const nf = t.notFound
  useDocumentMeta(lang, `404 · ${nf.title}`)

  return (
    <main className="cad-grid relative flex min-h-dvh items-center justify-center px-6">
      <div className="absolute right-4 top-4">
        <LangToggle />
      </div>
      <section
        className="relative w-full max-w-lg border border-slate-elev bg-slate-cad/80 p-8 backdrop-blur-sm"
        aria-labelledby="nf-title"
      >
        <CadCorners className="h-4 w-4" />

        <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-ink-muted">
          <Compass size={14} className="text-steel" aria-hidden="true" />
          {nf.tag}
        </div>

        <p className="mt-6 font-mono text-6xl font-bold text-cyan-geo">404</p>
        <h1 id="nf-title" className="mt-2 text-2xl font-semibold">
          {nf.title}
        </h1>
        <p className="mt-3 text-ink-muted">{nf.body}</p>

        <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 border-y border-dashed border-slate-elev py-3 font-mono text-xs">
          <dt className="text-ink-muted">{nf.route}</dt>
          <dd className="truncate text-ink">{pathname}</dd>
          <dt className="text-ink-muted">{nf.status}</dt>
          <dd className="text-sensor">{nf.statusValue}</dd>
        </dl>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-md bg-steel px-4 py-2 text-sm font-semibold text-basalt transition-colors hover:bg-cyan-geo hover:text-basalt"
          >
            <Home size={16} aria-hidden="true" />
            {nf.home}
          </Link>
          <Link
            to="/asesorias"
            className="inline-flex items-center gap-2 rounded-md border border-slate-elev px-4 py-2 text-sm transition-colors hover:border-cyan-geo hover:text-cyan-geo"
          >
            <GraduationCap size={16} aria-hidden="true" />
            {nf.asesorias}
          </Link>
        </div>
      </section>
    </main>
  )
}
