import { useLanguage } from '../../hooks/useLanguage.js'

// "SEC 02 / PROYECTOS" + segmentos clicables que funcionan como navegación.
export default function SectionIndicator({ ids, active }) {
  const { t } = useLanguage()
  const idx = Math.max(0, ids.indexOf(active))
  const num = String(idx + 1).padStart(2, '0')

  return (
    <nav aria-label={t.hud.sectionNav} className="flex items-center gap-3 font-mono text-[11px]">
      <p className="hidden whitespace-nowrap tracking-widest text-ink-muted sm:block" aria-live="polite">
        SEC <span className="text-cyan-geo">{num}</span>
        <span className="text-slate-elev"> / </span>
        <span className="text-ink">{t.sections[active]?.toUpperCase()}</span>
      </p>
      <p className="tracking-widest text-ink-muted sm:hidden" aria-hidden="true">
        <span className="text-cyan-geo">{num}</span>/{String(ids.length).padStart(2, '0')}
      </p>
      <ol className="flex items-center gap-1">
        {ids.map((id, i) => (
          <li key={id}>
            <a
              href={`#${id}`}
              aria-label={`${t.hud.goTo} ${t.sections[id]}`}
              aria-current={id === active ? 'location' : undefined}
              className="group flex h-6 items-center px-0.5"
            >
              <span
                className={`block h-1 transition-all duration-300 ${
                  id === active
                    ? 'w-7 bg-cyan-geo'
                    : i < idx
                      ? 'w-4 bg-steel/70 group-hover:bg-cyan-geo'
                      : 'w-4 bg-slate-elev group-hover:bg-cyan-geo'
                }`}
              />
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
