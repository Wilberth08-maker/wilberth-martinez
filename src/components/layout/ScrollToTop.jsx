import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'

// - Cambio de ruta (pathname): sube al inicio.
// - Ancla nueva (#seccion): baja a esa sección (enlaces como /?filtro=web#proyectos).
//   Las páginas se cargan en diferido: si la sección aún no existe, se espera a que aparezca (máx. ~3 s).
// - Cambios solo de ?query (filtros): no mueve el scroll.
export default function ScrollToTop() {
  const { pathname, hash } = useLocation()
  const prevPath = useRef(null)

  useEffect(() => {
    const routeChanged = prevPath.current !== null && prevPath.current !== pathname
    const firstLoad = prevPath.current === null
    prevPath.current = pathname

    if (hash) {
      const id = decodeURIComponent(hash.slice(1))
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView({ block: 'start' })
        return
      }
      if (routeChanged) window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
      const mo = new MutationObserver(() => {
        const target = document.getElementById(id)
        if (!target) return
        cleanup()
        requestAnimationFrame(() => target.scrollIntoView({ block: 'start' }))
      })
      const timer = setTimeout(() => cleanup(), 3000)
      function cleanup() {
        mo.disconnect()
        clearTimeout(timer)
      }
      mo.observe(document.getElementById('root') ?? document.body, { childList: true, subtree: true })
      return cleanup
    }
    if (routeChanged || (firstLoad && !hash)) {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    }
  }, [pathname, hash])

  return null
}
