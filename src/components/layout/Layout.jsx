import { SECTION_IDS } from '../../data/content.js'
import { useActiveSection } from '../../hooks/useActiveSection.js'
import CadCursor from './CadCursor.jsx'
import Hud from './Hud.jsx'

// Layout de la ruta "/": fondo CAD + HUD + cursor CAD.
export default function Layout({ children }) {
  const active = useActiveSection(SECTION_IDS)

  return (
    <div className="relative min-h-dvh">
      {/* Capa de fondo: retícula + viñeta. El Canvas topográfico (Fase 2B) se monta aquí. */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
        <div className="cad-grid absolute inset-0" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,#080B10_100%)]" />
      </div>

      <Hud sectionIds={SECTION_IDS} activeSection={active} />
      <CadCursor />

      <main className="relative">{children}</main>
    </div>
  )
}
