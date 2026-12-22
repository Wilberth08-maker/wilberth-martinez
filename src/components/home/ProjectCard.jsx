import { ArrowUpRight, Images } from 'lucide-react'
import ProjectPlate from './ProjectPlate.jsx'
import { LINK_ICON } from './linkIcons.jsx'
import CadCorners from '../layout/CadCorners.jsx'
import { useLanguage } from '../../hooks/useLanguage.js'


const MAX_STACK = 4

// Portada de un proyecto: foto real (cover o primera de la galería) o dibujo CAD.
export function ProjectMedia({ project, large = false }) {
  const { lang } = useLanguage()
  const cover = project.cover ?? project.gallery?.[0]
  if (!cover) return <ProjectPlate id={project.id} code={project.code} />
  return (
    <img
      src={large ? (cover.src ?? cover.thumb) : cover.thumb}
      alt={large ? (cover.alt?.[lang] ?? '') : ''}
      width={cover.w}
      height={cover.h}
      loading={large ? 'eager' : 'lazy'}
      decoding="async"
      className={`w-full ${large ? `h-auto ${cover.src ? '' : 'mx-auto max-w-sm'}` : `h-full object-cover ${cover.pos ?? 'object-center'}`}`}
    />
  )
}

// Tarjeta tipo lámina: portada arriba (misma proporción en todas), resumen corto y
// toda la tarjeta abre el visor de lámina (ProjectSheet). Los enlaces quedan por encima.
export default function ProjectCard({ project, index, onOpen }) {
  const { lang, t } = useLanguage()
  const p = project.galleryKind === 'shots' ? { ...t.projects, ...t.projects.shots } : t.projects
  const visibleLinks = project.links.filter((l) => l.href)
  const gallery = project.gallery?.length ? project.gallery : null
  const extraStack = project.stack.length - MAX_STACK
  const cta = project.interactive ? p.explore : gallery ? p.seeGallery : project.video ? p.seeVideo : p.seeDetail

  return (
    <article
      id={`prj-${project.id}`}
      className={`card-in cv-auto [--cv-h:600px] group relative flex scroll-mt-20 flex-col overflow-hidden border bg-slate-cad/90 backdrop-blur-sm transition-colors duration-300 hover:border-cyan-geo/70 ${
        project.featured ? 'border-steel/60' : 'border-slate-elev'
      }`}
      style={{ '--d': `${index * 60}ms` }}
    >
      <CadCorners className="z-10 opacity-0 transition-opacity group-hover:opacity-100" />

      {/* Portada */}
      <div
        data-vt={project.id}
        className="relative aspect-[16/10] overflow-hidden border-b border-slate-elev bg-basalt"
      >
        <div className="h-full w-full brightness-[.85] transition duration-700 group-hover:scale-[1.04] group-hover:brightness-100">
          <ProjectMedia project={project} />
        </div>
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-cad/90 to-transparent" />
        <span className="absolute left-2.5 top-2.5 bg-basalt/85 px-1.5 py-0.5 font-mono text-[10px] tracking-widest text-ink">
          {project.code}
        </span>
        {project.featured && (
          <span className="absolute right-2.5 top-2.5 border border-sensor/50 bg-basalt/85 px-1.5 py-0.5 font-mono text-[10px] tracking-wider text-sensor">
            {p.featured.toUpperCase()}
          </span>
        )}
        {gallery && (
          <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 bg-basalt/85 px-1.5 py-0.5 font-mono text-[10px] text-cyan-geo">
            <Images size={11} aria-hidden="true" />
            {p.photoCount(gallery.length)}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <p className="font-mono text-[11px] text-cyan-geo">{project.kind[lang]}</p>
        <h3 className="mt-1.5 text-lg font-semibold leading-snug text-ink">
          {/* Botón "estirado": toda la tarjeta es clicable */}
          <button
            type="button"
            onClick={() => onOpen(project.id)}
            aria-haspopup="dialog"
            className="text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:-outline-offset-2 focus-visible:after:outline-cyan-geo"
          >
            {project.title[lang]}
          </button>
        </h3>
        <div className="mt-2 flex-1">
          <p className="line-clamp-3 text-sm leading-relaxed text-ink-muted">{project.summary[lang]}</p>
        </div>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={p.stack}>
          {project.stack.slice(0, MAX_STACK).map((s) => (
            <li key={s} className="rounded-sm bg-slate-elev px-1.5 py-0.5 font-mono text-[11px] text-ink">
              {s}
            </li>
          ))}
          {extraStack > 0 && <li className="px-1 py-0.5 font-mono text-[11px] text-ink-muted">+{extraStack}</li>}
        </ul>

        <footer className="mt-4 flex items-center justify-between gap-3 border-t border-dashed border-slate-elev pt-3">
          <div className="relative z-10 flex flex-wrap gap-1">
            {visibleLinks.map((l) => {
              const Icon = LINK_ICON[l.type]
              return (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  title={l.label[lang]}
                  aria-label={l.label[lang]}
                  className="rounded-md p-1.5 text-ink-muted transition-colors hover:bg-slate-elev hover:text-cyan-geo"
                >
                  <Icon size={15} />
                </a>
              )
            })}
          </div>
          <span className="inline-flex items-center gap-1 text-xs font-medium text-cyan-geo">
            {cta}
            <ArrowUpRight size={14} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </span>
        </footer>
      </div>
    </article>
  )
}
