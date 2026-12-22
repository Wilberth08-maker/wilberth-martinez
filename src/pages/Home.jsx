import { Suspense, useEffect } from 'react'
import Layout from '../components/layout/Layout.jsx'
import Hero from '../components/home/Hero.jsx'
import Projects from '../components/home/Projects.jsx'
import SkillsMatrix from '../components/home/SkillsMatrix.jsx'
import StratigraphicProfile from '../components/home/StratigraphicProfile.jsx'
import Contact from '../components/home/Contact.jsx'
import { useLanguage } from '../hooks/useLanguage.js'
import { useDocumentMeta } from '../hooks/useDocumentMeta.js'
import { settleBlocks } from '../utils/settleBlocks.js'

export default function Home() {
  const { lang, t } = useLanguage()
  useDocumentMeta(lang, t.meta.title)
  useEffect(() => settleBlocks(), [])

  // Cada <Suspense> es un límite de hidratación: React activa las secciones por partes,
  // sin bloquear el hilo principal con toda la página a la vez.
  return (
    <Layout>
      <Hero />
      <Suspense fallback={null}>
        <Projects />
      </Suspense>
      <section id="trayectoria" className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <Suspense fallback={null}>
            <div className="cv-auto [--cv-h:2300px] md:[--cv-h:1920px] lg:[--cv-h:960px]">
              <SkillsMatrix />
            </div>
          </Suspense>
          <Suspense fallback={null}>
            <div className="cv-auto [--cv-h:2700px] md:[--cv-h:2230px]">
              <StratigraphicProfile />
            </div>
          </Suspense>
        </div>
      </section>
      <Suspense fallback={null}>
        <Contact />
      </Suspense>
    </Layout>
  )
}
