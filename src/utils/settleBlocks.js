// Los bloques .cv-auto (tarjetas y secciones fuera de pantalla) no se acomodan durante la carga.
// Cuando el navegador queda libre se preparan de uno en uno; al final <html class="cv-ready"> apaga
// el aplazamiento y la página queda con sus altos reales (los enlaces a secciones dependen de ellos).
// Con un #ancla en la URL, el script de scripts/prerender.js pone cv-ready desde el inicio.
export function settleBlocks() {
  const html = document.documentElement
  if (html.classList.contains('cv-ready')) return () => {}

  const idle = window.requestIdleCallback ?? ((cb) => setTimeout(cb, 60))
  const cancel = window.cancelIdleCallback ?? clearTimeout
  let handle = 0

  const finish = () => {
    cancel(handle)
    document.removeEventListener('click', onClick, true)
    html.classList.add('cv-ready')
  }
  // Clic en un enlace a una sección antes de terminar: primero los altos reales, después el desplazamiento.
  const onClick = (e) => {
    if (e.target.closest?.('a[href*="#"]')) finish()
  }
  const next = () => {
    const block = document.querySelector('.cv-auto:not([data-settled])')
    if (!block) return finish()
    block.dataset.settled = 'true'
    handle = idle(next, { timeout: 1000 })
  }

  document.addEventListener('click', onClick, true)
  handle = idle(next, { timeout: 3000 })
  return () => {
    cancel(handle)
    document.removeEventListener('click', onClick, true)
  }
}
