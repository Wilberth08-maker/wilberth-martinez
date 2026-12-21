import { useLayoutEffect, useRef } from 'react'
import { X } from 'lucide-react'
import DarcyLab from './DarcyLab.jsx'
import PhotoCarousel from './PhotoCarousel.jsx'
import ProjectVideo from './ProjectVideo.jsx'
import { ProjectMedia } from './ProjectCard.jsx'
import { LINK_ICON } from './linkIcons.jsx'
import BrandMark from '../layout/BrandMark.jsx'
import CadCorners from '../layout/CadCorners.jsx'
import { profile } from '../../data/profile.js'
import { useLanguage } from '../../hooks/useLanguage.js'

const INTERACTIVE = { darcy: DarcyLab }

// B · Visor de lámina: la tarjeta se convierte en una lámina de plano a pantalla
// (casi) completa con <dialog> nativo. Contenido principal a la izquierda (interactivo,
// fotos o video; si no hay, la portada grande) y la ficha del proyecto a la derecha.
export default function ProjectSheet({ project, sheet, total, onClose }) {
  const { lang, t } = useLanguage()
  const p = t.projects
  const ref = useRef(null)

  // useLayoutEffect: el diálogo se abre en el mismo commit (lo necesita la View Transition).
  useLayoutEffect(() => {
    const d = ref.current
    if (d && !d.open) d.showModal()
  }, [])

  const Interactive = INTERACTIVE[project.interactive]
  const gallery = project.gallery?.length ? project.gallery : null
  const hasMain = Interactive || gallery || project.video
  const visibleLinks = project.links.filter((l) => l.href)

  return (
    <dialog
      ref={ref}
      aria-labelledby="sheet-title"
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      className="m-auto h-dvh max-h-none w-screen max-w-none bg-transparent p-0 text-ink backdrop:bg-basalt/85 backdrop:backdrop-blur-sm sm:h-[min(92dvh,920px)] sm:w-[min(94vw,1240px)]"
    >
      <div className="sheet-panel relative flex h-full flex-col border border-slate-elev bg-slate-cad">
        <CadCorners className="h-4 w-4" />

        {/* Encabezado */}
        <header className="flex items-center gap-4 border-b border-slate-elev px-4 py-3 sm:px-6">
          <div className="min-w-0 flex-1">
            <p className="font-mono text-[11px] tracking-widest text-ink-muted">
              {project.code} · {p.sheet}
            </p>
            <h2 id="sheet-title" className="line-clamp-2 text-lg leading-tight font-semibold sm:text-xl">
              {project.title[lang]}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={p.close}
            className="shrink-0 rounded-md border border-slate-elev bg-basalt p-2 transition-colors hover:border-cyan-geo hover:text-cyan-geo"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </header>

        {/* Cuerpo */}
        <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <div className="grid grid-cols-[minmax(0,1fr)] lg:min-h-full lg:grid-cols-[minmax(0,1fr)_21rem]">
            <div className="space-y-8 p-4 sm:p-6">
              {Interactive && <Interactive />}
              {gallery && <PhotoCarousel photos={gallery} kind={project.galleryKind} />}
              {project.video && <ProjectVideo src={project.video} title={project.title[lang]} />}
              {!hasMain && (
                <div className={`relative overflow-hidden border border-slate-elev bg-basalt ${project.cover || gallery ? '' : 'aspect-[16/10]'}`}>
                  <ProjectMedia project={project} large />
                </div>
              )}
            </div>

            <aside className="border-t border-slate-elev p-4 sm:p-6 lg:border-l lg:border-t-0">
              <h3 className="font-mono text-[11px] tracking-widest text-ink-muted">{p.details.toUpperCase()}</h3>
              <p className="mt-3 font-mono text-xs text-cyan-geo">{project.kind[lang]}</p>
              <p className="mt-3 text-sm leading-relaxed text-ink">{project.summary[lang]}</p>

              {project.soilTags && (
                <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="SUCS">
                  {project.soilTags.map((tag) => (
                    <li key={tag} className="rounded-sm border border-limestone/40 bg-limestone/10 px-1.5 py-0.5 font-mono text-[11px] text-limestone">
                      {tag}
                    </li>
                  ))}
                </ul>
              )}

              <h3 className="mt-6 font-mono text-[11px] tracking-widest text-ink-muted">{p.stack.toUpperCase()}</h3>
              <ul className="mt-2 flex flex-wrap gap-1.5">
                {project.stack.map((s) => (
                  <li key={s} className="rounded-sm bg-slate-elev px-1.5 py-0.5 font-mono text-[11px] text-ink">
                    {s}
                  </li>
                ))}
              </ul>

              {project.status && (
                <p className="mt-5 flex items-center gap-2 font-mono text-[11px] text-ink-muted">
                  <span className="h-1.5 w-1.5 rounded-full bg-sensor" aria-hidden="true" />
                  {project.status[lang]}
                </p>
              )}

              <h3 className="mt-6 font-mono text-[11px] tracking-widest text-ink-muted">{p.linksTitle.toUpperCase()}</h3>
              {visibleLinks.length > 0 ? (
                <ul className="mt-2 space-y-2">
                  {visibleLinks.map((l) => {
                    const Icon = LINK_ICON[l.type]
                    return (
                      <li key={l.href}>
                        <a
                          href={l.href}
                          target="_blank"
                          rel="noreferrer"
                          className="flex items-center gap-2.5 rounded-md border border-slate-elev bg-basalt px-3 py-2 text-sm transition-colors hover:border-cyan-geo hover:text-cyan-geo"
                        >
                          <Icon size={16} />
                          {l.label[lang]}
                        </a>
                      </li>
                    )
                  })}
                </ul>
              ) : (
                <p className="mt-2 text-sm text-ink-muted">{p.noLinks}</p>
              )}
            </aside>
          </div>
        </div>

        {/* Rótulo CAD */}
        <footer className="flex items-center justify-between gap-3 border-t border-slate-elev px-4 py-2 font-mono text-[10px] text-ink-muted sm:px-6">
          <span className="flex items-center gap-2">
            <BrandMark className="h-4 w-4" />
            <span className="hidden sm:inline">{profile.name.toUpperCase()}</span>
            <span className="sm:hidden">W. A. MARTÍNEZ PUC</span>
          </span>
          <span className="flex gap-4">
            <span className="hidden sm:inline">{p.escHint}</span>
            <span>{p.sheetNo(String(sheet).padStart(2, '0'), String(total).padStart(2, '0'))}</span>
          </span>
        </footer>
      </div>
    </dialog>
  )
}
