// Metadatos para buscadores y vistas previas al compartir (WhatsApp, Facebook, LinkedIn, X).
// Los rastreadores no ejecutan JavaScript: por eso estas etiquetas se escriben en el HTML al compilar
// (plugin `seoPages` en vite.config.js) y /asesorias tiene su propio asesorias.html.
import { readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'

// URL pública: SITE_URL si se define; en Vercel, el dominio de producción del proyecto
// (variable de sistema VERCEL_PROJECT_PRODUCTION_URL); en local, la de `vite preview`.
export function siteUrl(env = process.env) {
  if (env.SITE_URL) return env.SITE_URL.replace(/\/$/, '')
  if (env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`
  return 'http://localhost:4173'
}

export const pages = {
  '/': {
    file: 'index.html',
    lang: 'es',
    title: 'Wilberth Martínez · Ingeniería Civil, Geotecnia & Software',
    description:
      'Portafolio de Wilberth Adair Martínez Puc: Ingeniería Civil, geotecnia y desarrollo de software con IA. Proyectos, trayectoria y contacto. Chetumal, Quintana Roo.',
    image: '/og/og-portafolio.jpg',
    imageAlt: 'Lámina CAD: Ingeniería Civil, Geotecnia y Desarrollo de Software · Wilberth Martínez Puc',
  },
  '/asesorias': {
    file: 'asesorias.html',
    lang: 'es',
    title: 'Asesorías de Matemáticas y Física · Chetumal | Wilberth Martínez',
    description:
      'Asesorías individuales de Matemáticas y Física, a domicilio en Chetumal o en línea, de primaria a los primeros semestres de universidad. 1.ª clase de diagnóstico gratis. Desde $150 MXN la hora.',
    image: '/og/og-asesorias.jpg',
    imageAlt: 'Asesorías de Matemáticas y Física, paso a paso · 1.ª clase de diagnóstico gratis',
  },
}

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;')

export function headTags(path, site) {
  const p = pages[path]
  const url = `${site}${path === '/' ? '/' : path}`
  const img = `${site}${p.image}`
  return [
    `<title>${esc(p.title)}</title>`,
    `<meta name="description" content="${esc(p.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:locale" content="es_MX" />`,
    `<meta property="og:site_name" content="Wilberth Martínez Puc" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(p.title)}" />`,
    `<meta property="og:description" content="${esc(p.description)}" />`,
    `<meta property="og:image" content="${img}" />`,
    `<meta property="og:image:type" content="image/jpeg" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${esc(p.imageAlt)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(p.title)}" />`,
    `<meta name="twitter:description" content="${esc(p.description)}" />`,
    `<meta name="twitter:image" content="${img}" />`,
  ].join('\n    ')
}

const BLOCK = /<!-- seo:start -->[\s\S]*?<!-- seo:end -->/

// robots.txt y sitemap.xml: se generan al compilar porque llevan la URL pública absoluta.
export const robotsTxt = (site) => `User-agent: *\nAllow: /\n\nSitemap: ${site}/sitemap.xml\n`
export const sitemapXml = (site) =>
  [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...Object.keys(pages).map((path) => `  <url><loc>${site}${path}</loc></url>`),
    '</urlset>',
    '',
  ].join('\n')

// Plugin de Vite: rellena el bloque SEO de index.html y, al compilar, escribe una copia por ruta extra,
// robots.txt y sitemap.xml.
export function seoPages() {
  let outDir = 'dist'
  const site = siteUrl()
  const fill = (html, path) =>
    html.replace(BLOCK, `<!-- seo:start -->\n    ${headTags(path, site)}\n    <!-- seo:end -->`)

  return {
    name: 'seo-pages',
    apply: (cfg, { command }) => command === 'serve' || !cfg.build?.ssr, // no en la compilación del prerenderizado
    configResolved(cfg) {
      outDir = resolve(cfg.root, cfg.build.outDir)
    },
    transformIndexHtml: (html) => fill(html, '/'),
    async writeBundle() {
      await writeFile(resolve(outDir, 'robots.txt'), robotsTxt(site))
      await writeFile(resolve(outDir, 'sitemap.xml'), sitemapXml(site))
      const base = await readFile(resolve(outDir, 'index.html'), 'utf8')
      for (const [path, p] of Object.entries(pages)) {
        if (path === '/') continue
        await writeFile(resolve(outDir, p.file), fill(base, path).replace(/<html lang="[^"]*">/, `<html lang="${p.lang}">`))
      }
    },
  }
}
