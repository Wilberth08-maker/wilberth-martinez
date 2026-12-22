// Compilación en dos pasos (npm run build):
//  1. Compilación normal del sitio (dist/).
//  2. Prerenderizado: se dibujan "/" y "/asesorias" con React y su HTML se guarda dentro de #root.
// Así el celular pinta la página en cuanto llega el HTML, sin esperar a JavaScript; después
// main.jsx hidrata ese HTML (le agrega la interactividad) sin volver a dibujarlo.
import { readFile, rm, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { build } from 'vite'
import { pages } from '../seo.config.js'

const OUT = resolve('dist')
const SSR = resolve('dist-ssr')

// Fragmento de cada ruta: se precarga para que la hidratación empiece antes.
const ENTRY = { '/': 'src/pages/Home.jsx', '/asesorias': 'src/pages/Asesorias.jsx' }

// Casos en que el HTML prerenderizado NO corresponde a lo que verá el visitante: se oculta antes de
// pintar y main.jsx dibuja la página desde cero (como sin prerenderizado).
//  - Otra ruta: Vercel entrega index.html también para las páginas 404.
//  - "/" en inglés (guardado o por idioma del navegador; misma regla que LanguageContext) o con ?filtro=.
const GUARD = {
  '/': `var l;try{l=localStorage.getItem('__LANG_KEY__')}catch(e){}if(l!=='es'&&l!=='en')l=((navigator.languages&&navigator.languages[0])||navigator.language||'es').toLowerCase().indexOf('es')===0?'es':'en';var c=location.pathname!=='/'||l!=='es'||/[?&]filtro=/.test(location.search)`,
  '/asesorias': `var c=!/^\\/asesorias\\/?$/.test(location.pathname)`,
}

await build({ build: { manifest: true } })
await build({
  logLevel: 'warn',
  build: { ssr: 'src/entry-server.jsx', outDir: SSR, copyPublicDir: false, emptyOutDir: true },
})

const { render } = await import(pathToFileURL(resolve(SSR, 'entry-server.js')).href)
const { LANG_STORAGE_KEY } = await import(pathToFileURL(resolve('src/context/language.js')).href)
const manifest = JSON.parse(await readFile(resolve(OUT, '.vite/manifest.json'), 'utf8'))

function chunksOf(key, seen = new Set()) {
  const item = manifest[key]
  if (!item || item.isEntry || seen.has(item.file)) return seen
  seen.add(item.file)
  item.imports?.forEach((k) => chunksOf(k, seen))
  return seen
}

for (const [path, page] of Object.entries(pages)) {
  const file = resolve(OUT, page.file)
  const builtAt = Math.floor(Date.now() / 60_000) * 60_000
  globalThis.__BUILT_AT__ = builtAt // hora que usa el indicador de horario (useMinute)
  const body = await render(path)
  if (!body.includes('<h1')) throw new Error(`Prerenderizado vacío en ${path}`)

  const guard = GUARD[path].replace('__LANG_KEY__', LANG_STORAGE_KEY)
  const head = [
    ...[...chunksOf(ENTRY[path])].map((f) => `<link rel="modulepreload" crossorigin href="/${f}" />`),
    '<style>html.csr #root{visibility:hidden}</style>',
    `<script>window.__BUILT_AT__=${builtAt};(function(){${guard};var h=document.documentElement.classList;if(c)h.add('csr');if(location.hash)h.add('cv-ready')})()</script>`,
  ].join('\n    ')

  const html = await readFile(file, 'utf8')
  const next = html
    .replace('</head>', () => `  ${head}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`)
  if (!next.includes(body)) throw new Error(`No se encontró #root en ${page.file}`)
  await writeFile(file, next)
  console.log(`prerender ${path} → ${page.file} (${Math.round(next.length / 1024)} KB)`)
}

await rm(SSR, { recursive: true, force: true })
await rm(resolve(OUT, '.vite'), { recursive: true, force: true })
