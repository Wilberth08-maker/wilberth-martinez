// Solo se usa al compilar (scripts/prerender.js): devuelve el HTML de una ruta, en español.
import { prerender } from 'react-dom/static'
import { StaticRouter } from 'react-router-dom'
import Root from './Root.jsx'

export async function render(url) {
  const { prelude } = await prerender(
    <Root Router={StaticRouter} routerProps={{ location: url }} initialLang="es" />,
    {
      // Todo el contenido en su lugar: sin bloques ocultos que un script deba acomodar después.
      progressiveChunkSize: Number.POSITIVE_INFINITY,
      onError(error) {
        throw error
      },
    },
  )
  return new Response(prelude).text()
}
