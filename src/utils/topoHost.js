// Conecta el fondo topográfico con la página: le pasa tamaño, puntero, scroll y pausas.
// El motor corre en un Web Worker (OffscreenCanvas); en navegadores sin soporte, en el hilo principal.
import { subscribePointer } from './pointerStore.js'
import { createTopoEngine } from './topoEngine.js'

function connectWorker(canvas, reducedMotion) {
  if (!canvas.transferControlToOffscreen || typeof Worker === 'undefined') return null
  let worker
  try {
    worker = new Worker(new URL('../workers/topo.worker.js', import.meta.url), { type: 'module' })
  } catch {
    return null
  }
  const offscreen = canvas.transferControlToOffscreen()
  const fontUrl = new URL('/fonts/jetbrains-mono-latin.woff2', window.location.origin).href
  worker.postMessage({ type: 'init', canvas: offscreen, reducedMotion, fontUrl }, [offscreen])
  return {
    resize: (w, h, dpr) => worker.postMessage({ type: 'resize', w, h, dpr }),
    setInput: (input) => worker.postMessage({ type: 'input', input }),
    setRunning: (on) => worker.postMessage({ type: 'run', on }),
    destroy: () => worker.terminate(),
  }
}

export function mountTopo(canvas, { reducedMotion = false } = {}) {
  const engine = connectWorker(canvas, reducedMotion) ?? createTopoEngine(canvas, { reducedMotion })

  const resize = () => engine.resize(window.innerWidth, window.innerHeight, window.devicePixelRatio || 1)
  const sync = ({ x, y, active }) => engine.setInput({ x, y, active, scrollY: window.scrollY })

  // Pausa con la pestaña oculta o con un <dialog> abierto (la lámina tapa el fondo).
  let on = null
  const updateRunning = () => {
    const next = !document.hidden && document.querySelector('dialog[open]') === null
    if (next !== on) engine.setRunning((on = next))
  }
  const dialogs = new MutationObserver(updateRunning)

  resize()
  const unsubscribe = subscribePointer(sync)
  engine.setInput({ scrollY: window.scrollY })
  updateRunning()
  window.addEventListener('resize', resize, { passive: true })
  document.addEventListener('visibilitychange', updateRunning)
  dialogs.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['open'] })

  return () => {
    engine.destroy()
    unsubscribe()
    window.removeEventListener('resize', resize)
    document.removeEventListener('visibilitychange', updateRunning)
    dialogs.disconnect()
  }
}
