import { useEffect, useRef, useState } from 'react'
import { Crosshair as CrosshairIcon } from 'lucide-react'
import { useLanguage } from '../../hooks/useLanguage.js'
import { usePointer } from '../../hooks/usePointer.js'
import { toUtm, UTM_ORIGIN } from '../../utils/utm.js'
import LangToggle from './LangToggle.jsx'
import SectionIndicator from './SectionIndicator.jsx'
import BrandMark from './BrandMark.jsx'

const COMPACT_AT = 24 // px de scroll para compactar el HUD

export default function Hud({ sectionIds, activeSection }) {
  const { t } = useLanguage()
  const [compact, setCompact] = useState(false)
  const eRef = useRef(null)
  const nRef = useRef(null)
  const barRef = useRef(null)
  const compactRef = useRef(false)

  useEffect(() => {
    compactRef.current = compact
  }, [compact])

  usePointer((s) => {
    const { e, n } = toUtm(s)
    if (eRef.current) eRef.current.textContent = e
    if (nRef.current) nRef.current.textContent = n
    if (barRef.current) barRef.current.style.transform = `scaleX(${s.scrollProgress})`
    const shouldCompact = s.scrollY > COMPACT_AT
    if (shouldCompact !== compactRef.current) {
      compactRef.current = shouldCompact
      setCompact(shouldCompact)
    }
  })

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b border-slate-elev/80 bg-basalt/75 backdrop-blur-md transition-[height,background-color] duration-300 ${
        compact ? 'h-11 bg-basalt/90' : 'h-16'
      }`}
    >
      <div className="mx-auto flex h-full max-w-7xl items-center gap-4 px-4 sm:px-6">
        {/* Marca */}
        <a href="#inicio" aria-label={t.hud.brandLabel} className="flex min-w-0 items-center gap-2.5">
          <BrandMark />
          <span className="hidden min-w-0 leading-tight sm:block">
            <span className="block truncate font-mono text-xs font-bold tracking-[0.2em] text-ink">
              W. MARTÍNEZ PUC
            </span>
            <span
              className={`block truncate text-[11px] text-ink-muted transition-all duration-300 ${
                compact ? 'h-0 opacity-0' : 'h-4 opacity-100'
              }`}
            >
              {t.hud.role}
            </span>
          </span>
        </a>

        {/* Indicador de sección */}
        <div className="flex flex-1 justify-center">
          <SectionIndicator ids={sectionIds} active={activeSection} />
        </div>

        {/* Coordenadas UTM referenciales */}
        <div
          className="hidden items-center gap-2 font-mono text-[11px] tabular-nums text-ink-muted lg:flex"
          title={t.hud.coordsTitle}
        >
          <CrosshairIcon size={13} className="text-steel" aria-hidden="true" />
          <span>
            E <span ref={eRef} className="inline-block w-[10ch] text-right text-ink">—</span>
          </span>
          <span>
            N <span ref={nRef} className="inline-block w-[12ch] text-right text-ink">—</span>
          </span>
          <span className="rounded-sm border border-slate-elev px-1 text-[10px] text-sensor">
            UTM {UTM_ORIGIN.zone} · {t.hud.ref}
          </span>
        </div>

        <LangToggle />
      </div>

      {/* Regla graduada + progreso de scroll */}
      <div aria-hidden="true" className="cad-ruler absolute inset-x-0 -bottom-px h-1.5">
        <div ref={barRef} className="h-px origin-left bg-cyan-geo" style={{ transform: 'scaleX(0)' }} />
      </div>
    </header>
  )
}
