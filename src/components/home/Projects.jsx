import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import ProjectFilters from './ProjectFilters.jsx'
import ProjectCard from './ProjectCard.jsx'
import { FILTERS, projects } from '../../data/projects.js'
import { useLanguage } from '../../hooks/useLanguage.js'

export default function Projects() {
  const { t } = useLanguage()
  const p = t.projects
  const [params, setParams] = useSearchParams()
  const [expanded, setExpanded] = useState(null)

  // C · El filtro vive en la URL (?filtro=web), se puede compartir.
  const raw = params.get('filtro')
  const active = FILTERS.includes(raw) ? raw : 'todos'

  function setFilter(id) {
    const next = new URLSearchParams(params)
    if (id === 'todos') next.delete('filtro')
    else next.set('filtro', id)
    setParams(next, { replace: true, preventScrollReset: true })
  }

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
        <div key={active} className="mt-8 grid grid-flow-row-dense gap-5 md:grid-cols-2 xl:grid-cols-3">
          {list.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              expanded={expanded === project.id}
              onToggle={() => setExpanded((cur) => (cur === project.id ? null : project.id))}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
