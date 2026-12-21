import { useEffect, useRef } from 'react'
import { useMediaQuery } from '../../hooks/useMediaQuery.js'
import { usePointer } from '../../hooks/usePointer.js'

const INTERACTIVE = 'a, button, [role="button"], input, select, textarea, label, summary'

// Retícula tipo "pickbox" de AutoCAD. Solo con mouse/trackpad (pointer: fine).
export default function CadCursor() {
  const enabled = useMediaQuery('(pointer: fine)')
  const rootRef = useRef(null)
  const labelRef = useRef(null)

  useEffect(() => {
    if (!enabled) return
    const html = document.documentElement
    html.classList.add('has-cad-cursor')
    return () => html.classList.remove('has-cad-cursor')
  }, [enabled])

  usePointer((s) => {
    const el = rootRef.current
    if (!el) return
    el.style.transform = `translate3d(${s.x}px, ${s.y}px, 0)`
    el.style.opacity = s.active ? '1' : '0'
    el.dataset.hover = s.target?.closest?.(INTERACTIVE) ? 'true' : 'false'
    if (labelRef.current) {
      labelRef.current.textContent = `${Math.round(s.x)}, ${Math.round(s.y)}`
    }
  }, enabled)

  if (!enabled) return null

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      data-hover="false"
      className="cad-cursor pointer-events-none fixed left-0 top-0 z-[60] opacity-0"
    >
      <span className="cad-cursor__h" />
      <span className="cad-cursor__v" />
      <span className="cad-cursor__box" />
      <span
        ref={labelRef}
        className="absolute left-4 top-4 whitespace-nowrap rounded-sm bg-basalt/80 px-1 font-mono text-[10px] tabular-nums text-ink-muted"
      />
    </div>
  )
}
