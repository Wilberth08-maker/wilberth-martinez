import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useLanguage } from '../../hooks/useLanguage.js'

// Galería de una tarjeta expandida: mosaico en columnas (cada foto conserva su
// proporción) + visor a pantalla completa con <dialog> nativo (Esc, foco atrapado).
export default function ProjectGallery({ photos }) {
  const { lang, t } = useLanguage()
  const p = t.projects
  const dialogRef = useRef(null)
  const [open, setOpen] = useState(null) // índice de la foto abierta
  const n = photos.length

  useEffect(() => {
    const d = dialogRef.current
    if (!d) return
    if (open !== null && !d.open) d.showModal()
    if (open === null && d.open) d.close()
  }, [open])

  const step = (dir) => setOpen((i) => (i + dir + n) % n)

  function onKeyDown(e) {
    if (e.key === 'ArrowRight') step(1)
    if (e.key === 'ArrowLeft') step(-1)
  }

  const current = open !== null ? photos[open] : null

  return (
    <figure>
      <figcaption className="mb-3 flex items-center justify-between font-mono text-[11px] tracking-widest text-ink-muted">
        <span>{p.gallery.toUpperCase()}</span>
        <span>{p.photoCount(n)}</span>
      </figcaption>

      <ul className={n === 1 ? 'max-w-md' : 'columns-2 gap-3 md:columns-3 lg:columns-4'}>
        {photos.map((ph, i) => (
          <li key={ph.src} className="mb-3 break-inside-avoid">
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={p.openPhoto(i + 1, n)}
              className="group/ph relative block w-full overflow-hidden border border-slate-elev bg-basalt transition-colors hover:border-cyan-geo"
            >
              <img
                src={ph.thumb}
                alt={ph.alt[lang]}
                width={ph.w}
                height={ph.h}
                loading="lazy"
                decoding="async"
                className="h-auto w-full transition-transform duration-500 group-hover/ph:scale-[1.03]"
              />
              <span className="absolute left-1.5 top-1.5 bg-basalt/80 px-1 font-mono text-[10px] text-cyan-geo">
                {String(i + 1).padStart(2, '0')}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        onClose={() => setOpen(null)}
        onKeyDown={onKeyDown}
        onClick={(e) => e.target === e.currentTarget && setOpen(null)}
        aria-label={p.gallery}
        className="m-auto max-h-none max-w-none bg-transparent p-0 text-ink backdrop:bg-basalt/90 backdrop:backdrop-blur-sm"
      >
        {current && (
          <div
            onClick={(e) => e.target === e.currentTarget && setOpen(null)}
            className="flex h-[100dvh] w-screen flex-col items-center justify-center gap-3 p-4 sm:p-8"
          >
            <div className="flex w-full max-w-6xl items-center justify-between font-mono text-xs text-ink-muted">
              <span aria-live="polite">{p.photoOf(open + 1, n)}</span>
              <button
                type="button"
                onClick={() => setOpen(null)}
                aria-label={p.close}
                className="rounded-md border border-slate-elev bg-slate-cad p-2 text-ink hover:border-cyan-geo hover:text-cyan-geo"
              >
                <X size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="relative flex min-h-0 w-full max-w-6xl flex-1 items-center justify-center">
              <img
                key={current.src}
                src={current.src}
                alt={current.alt[lang]}
                width={current.w}
                height={current.h}
                decoding="async"
                className="h-auto max-h-full w-auto max-w-full border border-slate-elev object-contain"
              />
              {n > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label={p.prev}
                    className="absolute left-0 top-1/2 -translate-y-1/2 rounded-md border border-slate-elev bg-slate-cad/90 p-2 hover:border-cyan-geo hover:text-cyan-geo"
                  >
                    <ChevronLeft size={22} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label={p.next}
                    className="absolute right-0 top-1/2 -translate-y-1/2 rounded-md border border-slate-elev bg-slate-cad/90 p-2 hover:border-cyan-geo hover:text-cyan-geo"
                  >
                    <ChevronRight size={22} aria-hidden="true" />
                  </button>
                </>
              )}
            </div>

            <p className="max-w-3xl text-center text-sm text-ink-muted">{current.alt[lang]}</p>
          </div>
        )}
      </dialog>
    </figure>
  )
}
