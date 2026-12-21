import { SECTION_IDS } from '../../data/content.js'
import { useActiveSection } from '../../hooks/useActiveSection.js'
import TopoCanvas from '../canvas/TopoCanvas.jsx'
import CadCursor from './CadCursor.jsx'
import Hud from './Hud.jsx'
import SkipLink from './SkipLink.jsx'
import { useLanguage } from '../../hooks/useLanguage.js'

// Layout de la ruta "/": fondo CAD + HUD + cursor CAD.
export default function Layout({ children }) {
  const active = useActiveSection(SECTION_IDS)
  const { t } = useLanguage()

  return (
    <div className="relative min-h-dvh">
      <SkipLink label={t.hud.skip} />
      {/* Capa de fondo: retícula + curvas de nivel/flujo (Canvas) + viñeta */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
        <div className="cad-grid absolute inset-0" />
        <TopoCanvas />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgb(8_11_16/0.85)_100%)]" />
      </div>

      <Hud sectionIds={SECTION_IDS} activeSection={active} />
      <CadCursor />

      <main id="contenido" tabIndex={-1} className="relative scroll-mt-16 outline-none">{children}</main>
    </div>
  )
}
