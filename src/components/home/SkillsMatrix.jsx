import { useState } from 'react'
import { Award, FolderGit2, GraduationCap } from 'lucide-react'
import CadCorners from '../layout/CadCorners.jsx'
import { AXES, BRIDGE_PROJECTS, CREDENTIALS, LEVELS, PROJECT_COLUMNS, skills } from '../../data/skills.js'
import { projects } from '../../data/projects.js'
import { useLanguage } from '../../hooks/useLanguage.js'

const PROJECT = Object.fromEntries(projects.map((p) => [p.id, p]))

// Estilo de cada nivel: formal = turquesa sensor (verificado), en uso = cian, en formación = contorno.
const LEVEL_STYLE = {
  formal: { badge: 'border-sensor/60 bg-sensor/15 text-sensor', node: 'fill-sensor stroke-sensor' },
  uso: { badge: 'border-cyan-geo/50 bg-cyan-geo/10 text-cyan-geo', node: 'fill-cyan-geo stroke-cyan-geo' },
  formacion: { badge: 'border-dashed border-ink-muted/60 text-ink-muted', node: 'fill-basalt stroke-cyan-geo' },
}

function LevelBadge({ level }) {
  const { t } = useLanguage()
  return (
    <span className={`inline-block whitespace-nowrap rounded-sm border px-1.5 py-0.5 font-mono text-[10px] tracking-wider ${LEVEL_STYLE[level].badge}`}>
      {t.skills.levels[level].label.toUpperCase()}
    </span>
  )
}

// Nodo de la malla (como los nodos del logo FEM). `bridge` = rombo.
function Node({ level, active, bridge }) {
  const r = active ? 5.5 : 4
  return (
    <svg viewBox="0 0 16 16" className="relative mx-auto h-4 w-4 overflow-visible" aria-hidden="true">
      {active && <circle cx="8" cy="8" r="7.5" className="fill-cyan-geo/15" />}
      {bridge ? (
        <rect x="4" y="4" width="8" height="8" transform="rotate(45 8 8)" className="fill-cyan-geo/20 stroke-cyan-geo" strokeWidth="1.5" />
      ) : (
        <circle cx="8" cy="8" r={r} strokeWidth="1.5" className={`transition-all ${LEVEL_STYLE[level].node}`} />
      )}
    </svg>
  )
}

function Evidence({ skill, compact = false }) {
  const { lang, t } = useLanguage()
  const s = t.skills
  const none = skill.projects.length === 0 && skill.credentials.length === 0
  if (none) return <p className="font-mono text-xs text-ink-muted/80">{s.pending}</p>

  return (
    <div className="space-y-3">
      {skill.projects.length > 0 && (
        <div>
          {!compact && <p className="mb-1.5 font-mono text-[10px] tracking-widest text-ink-muted">{s.projects.toUpperCase()}</p>}
          <ul className="flex flex-wrap gap-1.5">
            {skill.projects.map((id) => (
              <li key={id}>
                <a
                  href={`#prj-${id}`}
                  title={s.goProject}
                  className="inline-flex items-center gap-1 rounded-sm border border-steel/60 bg-steel/10 px-1.5 py-0.5 text-xs text-ink transition-colors hover:border-cyan-geo hover:text-cyan-geo"
                >
                  <FolderGit2 size={12} aria-hidden="true" />
                  <span className="font-mono text-[10px] text-ink-muted">{PROJECT[id].code}</span>
                  {PROJECT[id].title[lang]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
      {skill.credentials.length > 0 && (
        <div>
          {!compact && <p className="mb-1.5 font-mono text-[10px] tracking-widest text-ink-muted">{s.credentials.toUpperCase()}</p>}
          <ul className="space-y-1">
            {skill.credentials.map((c) => {
              const Icon = CREDENTIALS[c].academic ? GraduationCap : Award
              return (
                <li key={c} className="flex items-start gap-1.5 text-xs text-ink">
                  <Icon size={13} className="mt-0.5 shrink-0 text-sensor" aria-hidden="true" />
                  {CREDENTIALS[c][lang]}
                </li>
              )
            })}
          </ul>
        </div>
      )}
    </div>
  )
}

export default function SkillsMatrix() {
  const { lang, t } = useLanguage()
  const s = t.skills
  const [activeId, setActiveId] = useState(skills[0].id)
  const [col, setCol] = useState(null) // columna (proyecto) bajo el cursor
  const active = skills.find((k) => k.id === activeId)

  return (
    <section id="trayectoria" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs tracking-widest text-sensor">SEC 03 · {t.sections.trayectoria.toUpperCase()}</p>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold sm:text-4xl">{s.title}</h2>
            <p className="mt-2 max-w-2xl text-ink-muted">{s.subtitle}</p>
          </div>
          {/* B · Leyenda de niveles */}
          <dl className="grid gap-1.5 text-xs" aria-label={s.legend}>
            {LEVELS.map((lv) => (
              <div key={lv} className="flex items-center gap-2">
                <dt><LevelBadge level={lv} /></dt>
                <dd className="text-ink-muted">{s.levels[lv].desc}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* ── Escritorio: cuadro de cruce + panel de trazabilidad ── */}
        <div className="mt-10 hidden gap-6 lg:grid lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="relative border border-slate-elev bg-slate-cad/85 backdrop-blur-sm">
            <CadCorners />
            <div className="overflow-x-auto p-4">
            <table className="w-full border-collapse text-sm" onMouseLeave={() => setCol(null)}>
              <caption className="sr-only">{s.table}</caption>
              <thead>
                <tr>
                  <th scope="col" className="pb-2 text-left align-bottom font-mono text-[10px] font-normal tracking-widest text-ink-muted">
                    {s.competency.toUpperCase()}
                  </th>
                  <th scope="col" className="pb-2 text-left align-bottom font-mono text-[10px] font-normal tracking-widest text-ink-muted">
                    {s.legend.toUpperCase()}
                  </th>
                  {PROJECT_COLUMNS.map((c) => {
                    const lit = active.projects.includes(c.id) || col === c.id
                    return (
                      <th
                        key={c.id}
                        scope="col"
                        onMouseEnter={() => setCol(c.id)}
                        className={`h-28 w-10 px-0.5 pb-2 align-bottom font-mono text-[11px] font-normal transition-colors ${lit ? 'text-cyan-geo' : 'text-ink-muted'}`}
                      >
                        <a href={`#prj-${c.id}`} title={PROJECT[c.id].title[lang]} className="mx-auto block rotate-180 whitespace-nowrap [writing-mode:vertical-rl] hover:text-cyan-geo">
                          {c.short[lang]}
                        </a>
                      </th>
                    )
                  })}
                </tr>
              </thead>

              {AXES.map((axis) => (
                <tbody key={axis}>
                  <tr>
                    <th colSpan={2 + PROJECT_COLUMNS.length} scope="colgroup" className="border-t border-dashed border-slate-elev pb-1 pt-3 text-left font-mono text-[10px] font-normal tracking-widest text-sensor">
                      {s.axes[axis].toUpperCase()}
                    </th>
                  </tr>
                  {skills.filter((k) => k.axis === axis).map((k) => {
                    const on = k.id === activeId
                    const colHit = col && k.projects.includes(col)
                    return (
                      <tr
                        key={k.id}
                        onMouseEnter={() => setActiveId(k.id)}
                        className={`transition-colors ${on ? 'bg-slate-elev/70' : colHit ? 'bg-slate-elev/35' : ''}`}
                      >
                        <th scope="row" className="py-1.5 pl-2 pr-3 text-left font-normal">
                          <button
                            type="button"
                            onFocus={() => setActiveId(k.id)}
                            onClick={() => setActiveId(k.id)}
                            aria-pressed={on}
                            className={`text-left transition-colors ${on ? 'text-cyan-geo' : 'text-ink hover:text-cyan-geo'}`}
                          >
                            {k.name[lang]}
                          </button>
                        </th>
                        <td className="py-1.5 pr-2"><LevelBadge level={k.level} /></td>
                        {PROJECT_COLUMNS.map((c) => {
                          const hit = k.projects.includes(c.id)
                          return (
                            <td key={c.id} onMouseEnter={() => setCol(c.id)} className="relative py-1.5 text-center">
                              {/* Líneas guía CAD: horizontal en la fila activa, vertical en la columna bajo el cursor */}
                              {on && <span className="absolute inset-x-0 top-1/2 h-px bg-cyan-geo/30" aria-hidden="true" />}
                              {col === c.id && <span className="absolute inset-y-0 left-1/2 w-px bg-cyan-geo/25" aria-hidden="true" />}
                              {hit ? (
                                <>
                                  <Node level={k.level} active={on || col === c.id} />
                                  <span className="sr-only">{`${s.backedBy} ${PROJECT[c.id].title[lang]}`}</span>
                                </>
                              ) : (
                                <span className="relative block text-center text-[10px] text-slate-elev" aria-hidden="true">·</span>
                              )}
                            </td>
                          )
                        })}
                      </tr>
                    )
                  })}
                </tbody>
              ))}

              {/* Fila puente: proyectos con evidencia en ambos ejes */}
              <tfoot>
                <tr className="border-t border-cyan-geo/40">
                  <th scope="row" colSpan={2} className="py-3 pl-2 pr-3 text-left font-normal">
                    <span className="font-mono text-[10px] tracking-widest text-cyan-geo">{s.bridge}</span>
                    <span className="ml-2 text-ink">{s.bridgeName}</span>
                    <span className="block text-xs text-ink-muted">{s.bridgeDesc}</span>
                  </th>
                  {PROJECT_COLUMNS.map((c) => (
                    <td key={c.id} onMouseEnter={() => setCol(c.id)} className="relative py-3 text-center">
                      {col === c.id && <span className="absolute inset-y-0 left-1/2 w-px bg-cyan-geo/25" aria-hidden="true" />}
                      {BRIDGE_PROJECTS.includes(c.id) ? (
                        <>
                          <Node bridge />
                          <span className="sr-only">{PROJECT[c.id].title[lang]}</span>
                        </>
                      ) : (
                        <span className="relative block text-[10px] text-slate-elev" aria-hidden="true">·</span>
                      )}
                    </td>
                  ))}
                </tr>
              </tfoot>
            </table>
            </div>
          </div>

          {/* Panel de trazabilidad (C) */}
          <aside className="relative self-start border border-steel/60 bg-slate-cad/90 p-5 backdrop-blur-sm lg:sticky lg:top-24" aria-live="polite">
            <CadCorners />
            <p className="font-mono text-[10px] tracking-widest text-sensor">{s.trace}</p>
            <p className="mt-3 font-mono text-[11px] text-ink-muted">{s.axes[active.axis]}</p>
            <h3 className="mt-1 text-lg font-semibold text-ink">{active.name[lang]}</h3>
            <p className="mt-1 text-sm text-ink-muted">{active.detail[lang]}</p>
            <div className="mt-3 flex items-start gap-2">
              <LevelBadge level={active.level} />
              <span className="text-xs text-ink-muted">{s.levels[active.level].desc}</span>
            </div>
            <div className="mt-4 border-t border-dashed border-slate-elev pt-4">
              <Evidence skill={active} />
            </div>
            <p className="mt-5 font-mono text-[10px] text-ink-muted/70">{s.hint}</p>
          </aside>
        </div>

        {/* ── Móvil / tableta: lista por eje con evidencia en línea ── */}
        <div className="mt-10 space-y-10 lg:hidden">
          {AXES.map((axis) => (
            <div key={axis}>
              <h3 className="font-mono text-xs tracking-widest text-sensor">{s.axes[axis].toUpperCase()}</h3>
              <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                {skills.filter((k) => k.axis === axis).map((k) => (
                  <li key={k.id} className="border border-slate-elev bg-slate-cad/85 p-4 backdrop-blur-sm">
                    <div className="flex items-start justify-between gap-3">
                      <p className="font-medium text-ink">{k.name[lang]}</p>
                      <LevelBadge level={k.level} />
                    </div>
                    <p className="mt-1 text-xs text-ink-muted">{k.detail[lang]}</p>
                    <div className="mt-3">
                      <Evidence skill={k} compact />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="border border-cyan-geo/40 bg-slate-cad/85 p-4">
            <p className="font-mono text-[10px] tracking-widest text-cyan-geo">
              {s.bridge} · <span className="text-ink">{s.bridgeName}</span>
            </p>
            <p className="mt-1 text-xs text-ink-muted">{s.bridgeDesc}</p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {BRIDGE_PROJECTS.map((id) => (
                <li key={id}>
                  <a href={`#prj-${id}`} className="inline-flex items-center gap-1 rounded-sm border border-steel/60 bg-steel/10 px-1.5 py-0.5 text-xs text-ink hover:text-cyan-geo">
                    <span className="font-mono text-[10px] text-ink-muted">{PROJECT[id].code}</span>
                    {PROJECT[id].title[lang]}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
