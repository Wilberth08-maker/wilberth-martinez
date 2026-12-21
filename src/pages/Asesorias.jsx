import { useState } from 'react'
import { useDocumentMeta } from '../hooks/useDocumentMeta.js'
import AsesoriasHeader from '../components/asesorias/AsesoriasHeader.jsx'
import Hero from '../components/asesorias/Hero.jsx'
import Temario from '../components/asesorias/Temario.jsx'
import Modalidades from '../components/asesorias/Modalidades.jsx'
import Diagnostico from '../components/asesorias/Diagnostico.jsx'
import Faq from '../components/asesorias/Faq.jsx'
import CtaFinal from '../components/asesorias/CtaFinal.jsx'
import AsesoriasFooter from '../components/asesorias/AsesoriasFooter.jsx'
import WhatsAppFab from '../components/asesorias/WhatsAppFab.jsx'
import SkipLink from '../components/layout/SkipLink.jsx'

// Ruta "/asesorias" · Solo español. Sin cursor CAD ni Canvas: página ligera y con cursor nativo para familias.
export default function Asesorias() {
  useDocumentMeta('es', 'Asesorías de Matemáticas y Física · Chetumal | Wilberth Martínez')
  const [routeLevel, setRouteLevel] = useState('secundaria')
  const [diagLevel, setDiagLevel] = useState(null)

  // "Pedir diagnóstico de X" en el temario → preselecciona el nivel y baja al formulario.
  const requestDiagnosis = (id) => {
    setDiagLevel(id)
    document.getElementById('diagnostico')?.scrollIntoView({ block: 'start' })
  }

  return (
    <div className="cad-grid relative min-h-dvh">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgb(2_132_199/0.12),transparent_60%)]"
      />
      <SkipLink />
      <AsesoriasHeader />
      <main id="contenido" tabIndex={-1} className="outline-none">
        <Hero />
        <Temario selected={routeLevel} onSelect={setRouteLevel} onRequest={requestDiagnosis} />
        <Modalidades />
        <Diagnostico level={diagLevel} onLevel={setDiagLevel} />
        <Faq />
        <CtaFinal />
      </main>
      <AsesoriasFooter />
      <WhatsAppFab />
    </div>
  )
}
