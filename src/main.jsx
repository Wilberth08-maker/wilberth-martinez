import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { LanguageProvider } from './context/LanguageContext.jsx'
import './index.css'
import App from './App.jsx'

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

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <LanguageProvider>
        <App />
      </LanguageProvider>
    </BrowserRouter>
  </StrictMode>,
)
