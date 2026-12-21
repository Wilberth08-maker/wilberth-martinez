// Store global de puntero + scroll.
// Un solo listener por evento, agrupado en requestAnimationFrame: los
// suscriptores (HUD, cursor CAD, Canvas de 2B) se actualizan máx. 1 vez por frame
// y escriben directo al DOM por ref, sin re-renders de React.

const state = {
  x: 0, // px de viewport
  y: 0,
  active: false, // puntero dentro de la ventana
  target: null, // elemento bajo el puntero
  scrollY: 0,
  scrollProgress: 0, // 0 → 1
  vw: 0,
  vh: 0,
}

const listeners = new Set()
let raf = 0

function schedule() {
  if (!raf) raf = requestAnimationFrame(flush)
}

function flush() {
  raf = 0
  const doc = document.documentElement
  state.scrollY = window.scrollY
  state.vw = window.innerWidth
  state.vh = window.innerHeight
  const max = doc.scrollHeight - state.vh
  state.scrollProgress = max > 0 ? Math.min(1, Math.max(0, state.scrollY / max)) : 0
  listeners.forEach((fn) => fn(state))
}

function onMove(e) {
  state.x = e.clientX
  state.y = e.clientY
  state.target = e.target
  state.active = true
  schedule()
}

function onOut(e) {
  if (!e.relatedTarget) {
    state.active = false
    schedule()
  }
}

function start() {
  window.addEventListener('pointermove', onMove, { passive: true })
  window.addEventListener('pointerdown', onMove, { passive: true })
  document.addEventListener('pointerout', onOut, { passive: true })
  window.addEventListener('scroll', schedule, { passive: true })
  window.addEventListener('resize', schedule, { passive: true })
  window.addEventListener('blur', onOut)
}

function stop() {
  window.removeEventListener('pointermove', onMove)
  window.removeEventListener('pointerdown', onMove)
  document.removeEventListener('pointerout', onOut)
  window.removeEventListener('scroll', schedule)
  window.removeEventListener('resize', schedule)
  window.removeEventListener('blur', onOut)
  if (raf) cancelAnimationFrame(raf)
  raf = 0
}

export function subscribePointer(fn) {
  if (listeners.size === 0) start()
  listeners.add(fn)
  schedule()
  return () => {
    listeners.delete(fn)
    if (listeners.size === 0) stop()
  }
}

export function getPointerState() {
  return state
}
