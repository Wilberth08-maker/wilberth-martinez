import { useEffect } from 'react'

// Fija <html lang> y el <title> de la página actual.
export function useDocumentMeta(lang, title) {
  useEffect(() => {
    document.documentElement.lang = lang
    if (title) document.title = title
  }, [lang, title])
}
