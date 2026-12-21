import { useEffect, useRef } from 'react'
import { Camera, CirclePlay, ExternalLink, FileText, Images, Maximize2, Minimize2, Music2 } from 'lucide-react'
import DarcyLab from './DarcyLab.jsx'
import ProjectGallery from './ProjectGallery.jsx'
import ProjectVideo from './ProjectVideo.jsx'
import { GithubIcon } from './BrandIcons.jsx'
import CadCorners from '../layout/CadCorners.jsx'
import { useLanguage } from '../../hooks/useLanguage.js'

const LINK_ICON = {
  demo: (p) => <ExternalLink {...p} aria-hidden="true" />,
  repo: (p) => <GithubIcon {...p} />,
  video: (p) => <CirclePlay {...p} aria-hidden="true" />,
  music: (p) => <Music2 {...p} aria-hidden="true" />,
  photo: (p) => <Camera {...p} aria-hidden="true" />,
  pdf: (p) => <FileText {...p} aria-hidden="true" />,
}

const INTERACTIVE = { darcy: DarcyLab }

// B · Tarjeta que se expande a todo el ancho para mostrar su interactivo,
// su video promocional o su galería de fotos (lo que tenga).
export default function ProjectCard({ project, index, expanded, onToggle }) {
  const { lang, t } = useLanguage()
  const p = t.projects
  const visibleLinks = project.links.filter((l) => l.href)
  const Interactive = INTERACTIVE[project.interactive]
  const gallery = project.gallery?.length ? project.gallery : null
  const cover = project.cover ?? gallery?.[0]
  const expandable = Boolean(Interactive || project.video || gallery)
  const expandLabel = Interactive ? p.explore : project.video ? p.seeVideo : p.seeGallery
  const ExpandIcon = Interactive ? Maximize2 : project.video ? CirclePlay : Images
  const ref = useRef(null)
  const panelId = `${project.id}-detail`

  useEffect(() => {
    if (expanded) ref.current?.scrollIntoView({ block: 'start' })
  }, [expanded])

  return (
    <article
      ref={ref}
      id={`prj-${project.id}`}
      className={`card-in group relative isolate flex scroll-mt-20 flex-col border bg-slate-cad/85 p-5 backdrop-blur-sm transition-colors ${
        expanded ? 'border-cyan-geo/60 md:col-span-2 xl:col-span-3' : 'hover:border-steel hover:bg-slate-elev/70'
      } ${!expanded && project.featured ? 'border-steel/60' : !expanded ? 'border-slate-elev' : ''}`}
      style={{ '--d': `${index * 60}ms` }}
    >
      <CadCorners className="opacity-0 transition-opacity group-hover:opacity-100" />

      {/* Portada como fondo atenuado: no añade altura, así la fila no queda con huecos */}
      {cover && !expanded && (
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-60 overflow-hidden">
          <img
            src={cover.thumb}
            alt=""
            width={cover.w}
            height={cover.h}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover opacity-25 saturate-50 transition duration-500 [mask-image:linear-gradient(to_bottom,black_15%,transparent_90%)] group-hover:scale-[1.03] group-hover:opacity-35"
          />
        </div>
      )}

      <header className="flex items-center justify-between gap-3 font-mono text-[11px] text-ink-muted">
        <span className="flex items-center gap-2 tracking-widest">
          {project.code}
          {gallery && (
            <span className="inline-flex items-center gap-1 tracking-normal text-cyan-geo">
              <Images size={12} aria-hidden="true" />
              {p.photoCount(gallery.length)}
            </span>
          )}
        </span>
        {project.featured && (
          <span className="rounded-sm border border-sensor/40 px-1.5 py-0.5 tracking-wider text-sensor">
            {p.featured.toUpperCase()}
          </span>
        )}
      </header>

      <h3 className="mt-3 text-xl font-semibold text-ink">{project.title[lang]}</h3>
      <p className="mt-1 font-mono text-xs text-cyan-geo">{project.kind[lang]}</p>
      <p className={`mt-3 text-sm leading-relaxed text-ink-muted ${expanded ? 'max-w-3xl' : 'flex-1'}`}>{project.summary[lang]}</p>

      {project.soilTags && (
        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="SUCS">
          {project.soilTags.map((tag) => (
            <li key={tag} className="rounded-sm border border-limestone/40 bg-limestone/10 px-1.5 py-0.5 font-mono text-[11px] text-limestone">
              {tag}
            </li>
          ))}
        </ul>
      )}

      <ul className="mt-3 flex flex-wrap gap-1.5" aria-label={p.stack}>
        {project.stack.map((s) => (
          <li key={s} className="rounded-sm bg-slate-elev px-1.5 py-0.5 font-mono text-[11px] text-ink">
            {s}
          </li>
        ))}
      </ul>

      <footer className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-dashed border-slate-elev pt-3">
        {project.status && (
          <span className="flex items-center gap-1.5 font-mono text-[11px] text-ink-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-sensor" aria-hidden="true" />
            {project.status[lang]}
          </span>
        )}
        {visibleLinks.length > 0 ? (
          <div className="flex flex-wrap gap-3">
            {visibleLinks.map((l) => {
              const Icon = LINK_ICON[l.type]
              return (
                <a
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs text-ink transition-colors hover:text-cyan-geo"
                >
                  <Icon size={14} />
                  {l.label[lang]}
                </a>
              )
            })}
          </div>
        ) : (
          <span className="font-mono text-[11px] text-ink-muted/70">{p.noLinks}</span>
        )}
      </footer>

      {expandable && (
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={expanded}
          aria-controls={panelId}
          className={`mt-4 inline-flex items-center justify-center gap-2 rounded-md border px-3 py-2 text-sm transition-colors ${
            expanded
              ? 'border-slate-elev text-ink-muted hover:border-cyan-geo hover:text-cyan-geo'
              : 'border-steel bg-steel/15 text-cyan-geo hover:bg-steel hover:text-white'
          }`}
        >
          {expanded ? <Minimize2 size={15} aria-hidden="true" /> : <ExpandIcon size={15} aria-hidden="true" />}
          {expanded ? p.collapse : expandLabel}
        </button>
      )}

      {expandable && expanded && (
        <div id={panelId} className="mt-5 space-y-6">
          {Interactive && <Interactive />}
          {project.video && <ProjectVideo src={project.video} title={project.title[lang]} />}
          {gallery && <ProjectGallery photos={gallery} />}
        </div>
      )}
    </article>
  )
}
