import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import Root from './Root.jsx'

// Carga dividida + nuevo despliegue: si una pestaña abierta pide un fragmento que ya no existe
// (los nombres cambian en cada build), se recarga la página una vez en lugar de quedar en blanco.
window.addEventListener('vite:preloadError', (event) => {
  const KEY = 'chunk-reload'
  const last = Number(sessionStorage.getItem(KEY) || 0)
  if (Date.now() - last < 10_000) return // ya se intentó hace poco: no entrar en bucle
  event.preventDefault()
  sessionStorage.setItem(KEY, String(Date.now()))
  window.location.reload()
})

const container = document.getElementById('root')
const html = document.documentElement

// Con prerenderizado (scripts/prerender.js) #root ya trae la página dibujada: se hidrata.
// En desarrollo, o cuando ese HTML no corresponde a la visita (html.csr), se dibuja desde cero.
if (container.firstElementChild && !html.classList.contains('csr')) {
  hydrateRoot(container, <Root Router={BrowserRouter} initialLang={location.pathname === '/' ? 'es' : undefined} />)
} else {
  container.replaceChildren()
  html.classList.remove('csr')
  createRoot(container).render(<Root Router={BrowserRouter} />)
}
