// Fondo topográfico en su propio hilo: dibuja sobre un OffscreenCanvas sin competir con la página.
import { createTopoEngine } from '../utils/topoEngine.js'

let engine = null

self.onmessage = ({ data }) => {
  if (data.type === 'init') {
    engine = createTopoEngine(data.canvas, { reducedMotion: data.reducedMotion })
    // Las fuentes de la página no llegan al worker: se carga aquí la de las cotas.
    if (self.FontFace && self.fonts) {
      const font = new FontFace('JetBrains Mono', `url(${data.fontUrl}) format('woff2')`, { weight: '400 700' })
      font.load().then(
        () => {
          self.fonts.add(font)
          engine.refresh()
        },
        () => {}, // sin la fuente, las cotas usan la monoespaciada del sistema
      )
    }
  } else if (data.type === 'resize') engine.resize(data.w, data.h, data.dpr)
  else if (data.type === 'input') engine.setInput(data.input)
  else if (data.type === 'run') engine.setRunning(data.on)
}
