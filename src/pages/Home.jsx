import { Link } from 'react-router-dom'
import { GraduationCap, MapPin } from 'lucide-react'
import Layout from '../components/layout/Layout.jsx'
import CadCorners from '../components/layout/CadCorners.jsx'
import { SECTION_IDS } from '../data/content.js'
import { useLanguage } from '../hooks/useLanguage.js'
import { useDocumentMeta } from '../hooks/useDocumentMeta.js'

// Ruta "/" · Esqueleto de secciones (Fase 2A). Contenido real en Fases 3–4.
export default function Home() {
  const { lang, t } = useLanguage()
  useDocumentMeta(lang, t.meta.title)

  return (
    <Layout>
      <section id="inicio" className="flex min-h-dvh items-center overflow-x-clip px-6 pt-16">
        <div className="relative mx-auto w-full max-w-5xl">
          {/* Halo de legibilidad sobre el fondo animado */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-16 -inset-y-12 -z-10 bg-[radial-gradient(ellipse_at_30%_50%,rgb(8_11_16/0.82)_0%,rgb(8_11_16/0.5)_45%,transparent_75%)]"
          />
          <p className="font-mono text-xs tracking-widest text-sensor">SEC 01 · {t.sections.inicio.toUpperCase()}</p>
          <h1 className="mt-3 text-4xl font-bold sm:text-6xl">Wilberth Adair Martínez Puc</h1>
          <p className="mt-3 text-lg text-ink-muted">{t.placeholder.hero}</p>
          <p className="mt-2 flex items-center gap-1.5 font-mono text-xs text-ink-muted">
            <MapPin size={13} className="text-cyan-geo" aria-hidden="true" />
            {t.placeholder.location}
          </p>
          <Link
            to="/asesorias"
            className="mt-8 inline-flex items-center gap-2 rounded-md border border-slate-elev bg-slate-cad px-4 py-2 text-sm transition-colors hover:border-cyan-geo hover:text-cyan-geo"
          >
            <GraduationCap size={16} aria-hidden="true" />
            {t.placeholder.asesorias}
          </Link>
        </div>
      </section>

      {SECTION_IDS.slice(1).map((id, i) => (
        <section key={id} id={id} className="flex min-h-[80dvh] items-center px-6 py-24">
          <div className="relative mx-auto w-full max-w-5xl border border-dashed border-slate-elev bg-slate-cad/40 p-10">
            <CadCorners />
            <p className="font-mono text-xs tracking-widest text-sensor">
              SEC {String(i + 2).padStart(2, '0')} · {t.sections[id].toUpperCase()}
            </p>
            <h2 className="mt-2 text-2xl font-semibold">{t.sections[id]}</h2>
            <p className="mt-2 font-mono text-xs text-ink-muted">
              {t.placeholder.building} · {t.placeholder.phase[id]}
            </p>
          </div>
        </section>
      ))}
    </Layout>
  )
}
