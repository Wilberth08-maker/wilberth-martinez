import Layout from '../components/layout/Layout.jsx'
import Hero from '../components/home/Hero.jsx'
import Projects from '../components/home/Projects.jsx'
import SkillsMatrix from '../components/home/SkillsMatrix.jsx'
import StratigraphicProfile from '../components/home/StratigraphicProfile.jsx'
import Contact from '../components/home/Contact.jsx'
import { useLanguage } from '../hooks/useLanguage.js'
import { useDocumentMeta } from '../hooks/useDocumentMeta.js'

export default function Home() {
  const { lang, t } = useLanguage()
  useDocumentMeta(lang, t.meta.title)

  return (
    <Layout>
      <Hero />
      <Projects />
      <section id="trayectoria" className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <SkillsMatrix />
          <StratigraphicProfile />
        </div>
      </section>
      <Contact />
    </Layout>
  )
}
