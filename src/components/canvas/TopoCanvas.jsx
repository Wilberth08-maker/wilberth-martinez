import { useEffect, useRef } from 'react'
import { useMediaQuery } from '../../hooks/useMediaQuery.js'
import { createTopoEngine } from '../../utils/topoEngine.js'

// Equipo o conexión modestos → plano estático (mismo dibujo, sin animación):
// ahorro de datos activado, ≤ 2 GB de memoria o ≤ 2 núcleos (API disponibles en Chrome/Android).
function prefersLowPower() {
  const nav = typeof navigator === 'undefined' ? {} : navigator
  if (nav.connection?.saveData) return true
  if (nav.deviceMemory && nav.deviceMemory <= 2) return true
  if (nav.hardwareConcurrency && nav.hardwareConcurrency <= 2) return true
  return false
}

// Fondo animado: curvas de nivel + flujo subterráneo (Darcy) + pozo en el cursor.
// Con prefers-reduced-motion (o en modo de bajo consumo) dibuja un plano estático.
export default function TopoCanvas() {
  const ref = useRef(null)
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')

  useEffect(() => {
    if (!ref.current) return
    const engine = createTopoEngine(ref.current, { reducedMotion: reducedMotion || prefersLowPower() })
    return () => engine.destroy()
  }, [reducedMotion])

  return <canvas ref={ref} aria-hidden="true" className="topo-canvas absolute inset-0 h-full w-full" />
}
