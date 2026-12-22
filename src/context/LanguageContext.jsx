import { useCallback, useMemo, useState } from 'react'
import { content } from '../data/content.js'
import { LANGS, LANG_STORAGE_KEY, LanguageContext } from './language.js'

// Idioma inicial: lo guardado en localStorage → idioma del navegador → español.
function getInitialLang() {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY)
    if (LANGS.includes(saved)) return saved
  } catch {
    /* localStorage bloqueado (modo privado estricto) */
  }
  const nav = (navigator.languages?.[0] || navigator.language || 'es').toLowerCase()
  return nav.startsWith('es') ? 'es' : 'en'
}

// `initialLang`: idioma fijo para el prerenderizado y para hidratar ese mismo HTML.
export function LanguageProvider({ children, initialLang }) {
  const [lang, setLangState] = useState(() => initialLang ?? getInitialLang())

  const setLang = useCallback((next) => {
    if (!LANGS.includes(next)) return
    setLangState(next)
    try {
      localStorage.setItem(LANG_STORAGE_KEY, next)
    } catch {
      /* sin persistencia: no pasa nada */
    }
  }, [])

  const value = useMemo(() => ({ lang, setLang, t: content[lang] }), [lang, setLang])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}
