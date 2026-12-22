import { useEffect, useRef } from 'react'
import { useMediaQuery } from '../../hooks/useMediaQuery.js'
import { mountTopo } from '../../utils/topoHost.js'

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
    // Arranca cuando el navegador queda libre, para no competir con la carga de la página.
    let unmount = null
    const start = () => {
      if (!ref.current) return
      unmount = mountTopo(ref.current, { reducedMotion: reducedMotion || prefersLowPower() })
      ref.current.dataset.on = 'true' // inicia la entrada suave (.topo-canvas)
    }
    const idle = window.requestIdleCallback ?? ((cb) => setTimeout(cb, 200))
    const cancel = window.cancelIdleCallback ?? clearTimeout
    const handle = idle(start, { timeout: 1500 })
    return () => {
      cancel(handle)
      unmount?.()
    }
  }, [reducedMotion])

  // key: un canvas cedido al worker no se puede reutilizar; si cambia la preferencia, se crea otro.
  return <canvas key={String(reducedMotion)} ref={ref} aria-hidden="true" className="topo-canvas absolute inset-0 h-full w-full" />
}
