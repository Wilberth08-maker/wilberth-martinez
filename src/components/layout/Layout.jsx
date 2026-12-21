import { SECTION_IDS } from '../../data/content.js'
import { useActiveSection } from '../../hooks/useActiveSection.js'
import TopoCanvas from '../canvas/TopoCanvas.jsx'
import CadCursor from './CadCursor.jsx'
import Hud from './Hud.jsx'

// Layout de la ruta "/": fondo CAD + HUD + cursor CAD.
export default function Layout({ children }) {
  const active = useActiveSection(SECTION_IDS)

  return (
    <div className="relative min-h-dvh">
      {/* Capa de fondo: retícula + curvas de nivel/flujo (Canvas) + viñeta */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
        <div className="cad-grid absolute inset-0" />
        <TopoCanvas />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgb(8_11_16/0.85)_100%)]" />
      </div>

      <Hud sectionIds={SECTION_IDS} activeSection={active} />
      <CadCursor />

      <main className="relative">{children}</main>
    </div>
  )
}
