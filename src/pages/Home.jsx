import Layout from '../components/layout/Layout.jsx'
import CadCorners from '../components/layout/CadCorners.jsx'
import Hero from '../components/home/Hero.jsx'
import Projects from '../components/home/Projects.jsx'
import { useLanguage } from '../hooks/useLanguage.js'
import { useDocumentMeta } from '../hooks/useDocumentMeta.js'

const PENDING = ['trayectoria', 'contacto']

export default function Home() {
  const { lang, t } = useLanguage()
  useDocumentMeta(lang, t.meta.title)

  return (
    <Layout>
      <Hero />
      <Projects />

      {/* Placeholders de Fase 4 */}
      {PENDING.map((id, i) => (
        <section key={id} id={id} className="flex min-h-[70dvh] items-center px-6 py-24">
          <div className="relative mx-auto w-full max-w-6xl border border-dashed border-slate-elev bg-slate-cad/40 p-10">
            <CadCorners />
            <p className="font-mono text-xs tracking-widest text-sensor">
              SEC {String(i + 3).padStart(2, '0')} · {t.sections[id].toUpperCase()}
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
