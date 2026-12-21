import { useEffect, useRef } from 'react'
import { useMediaQuery } from '../../hooks/useMediaQuery.js'
import { createTopoEngine } from '../../utils/topoEngine.js'

// Fondo animado: curvas de nivel + flujo subterráneo (Darcy) + pozo en el cursor.
// Con prefers-reduced-motion dibuja un plano estático.
export default function TopoCanvas() {
  const ref = useRef(null)
  const reducedMotion = useMediaQuery('(prefers-reduced-motion: reduce)')

  useEffect(() => {
    if (!ref.current) return
    const engine = createTopoEngine(ref.current, { reducedMotion })
    return () => engine.destroy()
  }, [reducedMotion])

  return <canvas ref={ref} aria-hidden="true" className="topo-canvas absolute inset-0 h-full w-full" />
}
