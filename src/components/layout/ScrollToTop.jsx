import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

// - Cambio de ruta (pathname): sube al inicio.
// - Ancla nueva (#seccion): baja a esa sección (enlaces como /?filtro=web#proyectos).
// - Cambios solo de ?query (filtros): no mueve el scroll.
export default function ScrollToTop() {
  const { pathname, hash } = useLocation()
  const prevPath = useRef(null)

  useEffect(() => {
    const routeChanged = prevPath.current !== null && prevPath.current !== pathname
    const firstLoad = prevPath.current === null
    prevPath.current = pathname

    if (hash) {
      const el = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (el) {
        el.scrollIntoView({ block: 'start' })
        return
      }
    }
    if (routeChanged || (firstLoad && !hash)) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    }
  }, [pathname, hash])

  return null
}
