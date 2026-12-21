import { Camera, CirclePlay, ExternalLink, Music2 } from 'lucide-react'
import { GithubIcon } from './BrandIcons.jsx'
import CadCorners from '../layout/CadCorners.jsx'
import { useLanguage } from '../../hooks/useLanguage.js'

const LINK_ICON = {
  demo: (p) => <ExternalLink {...p} aria-hidden="true" />,
  repo: (p) => <GithubIcon {...p} />,
  video: (p) => <CirclePlay {...p} aria-hidden="true" />,
  music: (p) => <Music2 {...p} aria-hidden="true" />,
  photo: (p) => <Camera {...p} aria-hidden="true" />,
}

// Tarjeta compacta (3A). En 3B se amplía con calculadora Darcy / inspector de etapas.
export default function ProjectCard({ project, index }) {
  const { lang, t } = useLanguage()
  const p = t.projects
  const visibleLinks = project.links.filter((l) => l.href)

  return (
    <article
      className={`card-in group relative flex flex-col border bg-slate-cad/85 p-5 backdrop-blur-sm transition-colors hover:border-steel hover:bg-slate-elev/70 ${
        project.featured ? 'border-steel/60' : 'border-slate-elev'
      }`}
      style={{ '--d': `${index * 60}ms` }}
    >
      <CadCorners className="opacity-0 transition-opacity group-hover:opacity-100" />

      <header className="flex items-center justify-between gap-3 font-mono text-[11px] text-ink-muted">
        <span className="tracking-widest">{project.code}</span>
        {project.featured && (
          <span className="rounded-sm border border-sensor/40 px-1.5 py-0.5 tracking-wider text-sensor">
            {p.featured.toUpperCase()}
          </span>
        )}
      </header>

      <h3 className="mt-3 text-xl font-semibold text-ink">{project.title[lang]}</h3>
      <p className="mt-1 font-mono text-xs text-cyan-geo">{project.kind[lang]}</p>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-muted">{project.summary[lang]}</p>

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
    </article>
  )
}
