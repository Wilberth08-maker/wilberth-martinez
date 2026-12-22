import { StrictMode } from 'react'
import { LanguageProvider } from './context/LanguageContext.jsx'
import App from './App.jsx'

// Árbol común al navegador (main.jsx) y al prerenderizado (entry-server.jsx): deben ser idénticos
// para que React pueda hidratar el HTML. `Router` y `routerProps` son lo único que cambia.
export default function Root({ Router, routerProps, initialLang }) {
  return (
    <StrictMode>
      <Router {...routerProps}>
        <LanguageProvider initialLang={initialLang}>
          <App />
        </LanguageProvider>
      </Router>
    </StrictMode>
  )
}
