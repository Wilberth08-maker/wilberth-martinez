import { useEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { useNavigate, useSearchParams } from 'react-router-dom'
import ProjectFilters from './ProjectFilters.jsx'
import ProjectCard from './ProjectCard.jsx'
import { FILTERS, projects } from '../../data/projects.js'
import { useLanguage } from '../../hooks/useLanguage.js'

// Carga dividida: el visor de lámina (con DarcyLab, carrusel y video) va en su propio fragmento.
// Se precarga cuando el navegador está libre o al acercarse a una tarjeta; si aún no llegó
// al hacer clic, se espera antes de iniciar la View Transition (lazy() la interrumpiría).
let ProjectSheet = null
let sheetPromise = null
function loadSheet() {
  sheetPromise ??= import('./ProjectSheet.jsx').then((m) => (ProjectSheet = m.default))
  return sheetPromise
}

export default function Projects() {
  const { t } = useLanguage()
  const p = t.projects
  const [params, setParams] = useSearchParams()
  const [openId, setOpenId] = useState(null)

  useEffect(() => {
    const idle = window.requestIdleCallback ?? ((cb) => setTimeout(cb, 2500))
    const cancel = window.cancelIdleCallback ?? clearTimeout
    const h = idle(() => loadSheet(), { timeout: 4000 })
    return () => cancel(h)
  }, [])

  // B · La portada de la tarjeta "crece" hasta convertirse en la lámina (View Transitions API).
  // Sin soporte o con prefers-reduced-motion, la lámina aparece con una animación CSS simple.
  function morph(id, update) {
    const media = document.querySelector(`[data-vt="${id}"]`)
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!document.startViewTransition || !media || reduced) return update()
    media.style.viewTransitionName = 'prj-sheet'
    const vt = document.startViewTransition(() => {
      media.style.viewTransitionName = ''
      flushSync(update)
    })
    vt.ready.catch(() => {}) // si se interrumpe la transición, no es un error
    vt.finished.finally(() => (media.style.viewTransitionName = ''))
  }

  const openSheet = (id) => {
    if (ProjectSheet) morph(id, () => setOpenId(id))
    else loadSheet().then(() => morph(id, () => setOpenId(id)))
  }
  const closeSheet = () => {
    const id = openId
    const media = document.querySelector(`[data-vt="${id}"]`)
    // Al cerrar, el foco vuelve a la tarjeta que abrió la lámina.
    const refocus = () => document.querySelector(`#prj-${id} h3 button`)?.focus({ preventScroll: true })
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!document.startViewTransition || !media || reduced) {
      flushSync(() => setOpenId(null))
      return refocus()
    }
    const vt = document.startViewTransition(() => {
      flushSync(() => setOpenId(null))
      media.style.viewTransitionName = 'prj-sheet'
    })
    vt.ready.catch(() => {}) // si se interrumpe la transición, no es un error
    vt.finished.finally(() => {
      media.style.viewTransitionName = ''
      refocus()
    })
  }
  const openProject = projects.find((x) => x.id === openId)

  // C · El filtro vive en la URL (?filtro=web), se puede compartir.
  const raw = params.get('filtro')
  const active = FILTERS.includes(raw) ? raw : 'todos'

  function setFilter(id) {
    const next = new URLSearchParams(params)
    if (id === 'todos') next.delete('filtro')
    else next.set('filtro', id)
    setParams(next, { replace: true, preventScrollReset: true })
  }

  // Enlaces #prj-<id> (matriz y estratigrafía): si el filtro activo oculta esa tarjeta, no hay a dónde
  // bajar. Se vuelve a "Todos" y se baja a la tarjeta cuando ya está dibujada.
  const navigate = useNavigate()
  const pending = useRef(null)
  useEffect(() => {
    if (active === 'todos') return
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return
      const hash = e.target.closest?.('a[href^="#prj-"]')?.getAttribute('href')
      if (!hash || document.getElementById(hash.slice(1))) return
      e.preventDefault()
      pending.current = hash.slice(1)
      const next = new URLSearchParams(params)
      next.delete('filtro')
      navigate({ search: next.toString(), hash })
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [active, params, navigate])
  useEffect(() => {
    if (active !== 'todos' || !pending.current) return
    document.getElementById(pending.current)?.scrollIntoView({ block: 'start' })
    pending.current = null
  }, [active])

  const list = active === 'todos' ? projects : projects.filter((x) => x.categories.includes(active))

  return (
    <section id="proyectos" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs tracking-widest text-sensor">SEC 02 · {t.sections.proyectos.toUpperCase()}</p>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold sm:text-4xl">{p.title}</h2>
            <p className="mt-2 max-w-2xl text-ink-muted">{p.subtitle}</p>
          </div>
          <p className="font-mono text-xs text-ink-muted" aria-live="polite">
            {p.showing(list.length)}
          </p>
        </div>

        <div className="mt-8">
          <ProjectFilters active={active} onChange={setFilter} />
        </div>

        {/* B · key por filtro: las tarjetas se re-montan con entrada escalonada */}
        <div
          key={active}
          onPointerEnter={loadSheet}
          onFocus={loadSheet}
          className="mt-8 grid grid-flow-row-dense gap-5 md:grid-cols-2 xl:grid-cols-3">
          {list.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              onOpen={openSheet}
            />
          ))}
        </div>
      </div>

      {openProject && ProjectSheet && (
        <ProjectSheet
          project={openProject}
          sheet={projects.indexOf(openProject) + 1}
          total={projects.length}
          onClose={closeSheet}
        />
      )}
    </section>
  )
}
