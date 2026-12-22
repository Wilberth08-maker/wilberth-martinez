import { useCallback, useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Play } from 'lucide-react'
import { useLanguage } from '../../hooks/useLanguage.js'
import { useMediaQuery } from '../../hooks/useMediaQuery.js'

// Fotos dentro de la lámina: foto grande (sin recortar) + tira de miniaturas.
// Flechas del teclado cuando el carrusel tiene el foco y deslizamiento en pantallas táctiles.
export default function PhotoCarousel({ photos, kind }) {
  const { lang, t } = useLanguage()
  const p = kind === 'shots' ? { ...t.projects, ...t.projects.shots } : t.projects
  const [i, setI] = useState(0)
  const n = photos.length
  const thumbs = useRef([])
  const touchX = useRef(null)
  const ph = photos[i]
  // Videos (ph.video): se reproducen en bucle y sin sonido; con prefers-reduced-motion no arrancan solos.
  const reduced = useMediaQuery('(prefers-reduced-motion: reduce)')
  const src = ph.video ?? ph.src
  // React no refleja `muted` como atributo y Chrome puede bloquear la reproducción automática:
  // se fija la propiedad y se llama a play() una sola vez al montar (salvo con prefers-reduced-motion).
  const startVideo = useCallback(
    (el) => {
      if (!el) return
      el.muted = true
      if (!reduced) el.play().catch(() => {})
    },
    [reduced],
  )

  const go = (dir) => setI((cur) => (cur + dir + n) % n)

  useEffect(() => {
    thumbs.current[i]?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' })
    // Precarga la siguiente foto para que el cambio sea inmediato.
    const next = photos[(i + 1) % n]
    if (next) new Image().src = next.src
  }, [i, n, photos])

  function onKeyDown(e) {
    if (e.key === 'ArrowRight') go(1)
    else if (e.key === 'ArrowLeft') go(-1)
    else return
    e.preventDefault()
  }

  return (
    <section
      aria-roledescription="carrusel"
      aria-label={p.carousel}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return
        const dx = e.changedTouches[0].clientX - touchX.current
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1)
        touchX.current = null
      }}
      className="focus-visible:outline-offset-4"
    >
      <div className="relative flex h-[min(58dvh,540px)] items-center justify-center overflow-hidden border border-slate-elev bg-basalt">
        {ph.video ? (
          // `cropTop`: franja superior que se oculta (barra del navegador grabada). El margen negativo
          // en % se calcula sobre el ancho, así que se divide entre w; la caja usa la proporción recortada.
          <div
            key={src}
            className="photo-in overflow-hidden"
            style={{
              aspectRatio: `${ph.w} / ${ph.h - (ph.cropTop ?? 0)}`,
              width: `min(100%, calc(min(58dvh, 540px) * ${ph.w / (ph.h - (ph.cropTop ?? 0))}))`,
            }}
          >
            <video
              ref={startVideo}
              src={src}
              poster={ph.poster}
              width={ph.w}
              height={ph.h}
              muted
              loop
              playsInline
              autoPlay={!reduced}
              controls
              preload="metadata"
              aria-label={ph.alt[lang]}
              className="block h-auto w-full"
              style={{ marginTop: `-${((ph.cropTop ?? 0) / ph.w) * 100}%` }}
            />
          </div>
        ) : (
          <img
            key={src}
            src={src}
            alt={ph.alt[lang]}
            width={ph.w}
            height={ph.h}
            decoding="async"
            className="photo-in max-h-full max-w-full object-contain"
          />
        )}
        <span className="absolute left-2.5 top-2.5 bg-basalt/85 px-1.5 py-0.5 font-mono text-[11px] text-cyan-geo" aria-live="polite">
          <span className="sr-only">{p.photoOf(i + 1, n)}</span>
          <span aria-hidden="true">
            {String(i + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
          </span>
        </span>
        {n > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label={p.prev}
              className="absolute left-2 top-1/2 -translate-y-1/2 rounded-md border border-slate-elev bg-slate-cad/90 p-2 transition-colors hover:border-cyan-geo hover:text-cyan-geo"
            >
              <ChevronLeft size={22} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label={p.next}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md border border-slate-elev bg-slate-cad/90 p-2 transition-colors hover:border-cyan-geo hover:text-cyan-geo"
            >
              <ChevronRight size={22} aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      <p className="mt-3 min-h-[2.75rem] text-sm leading-snug text-ink-muted">{ph.alt[lang]}</p>

      {n > 1 && (
        <ul className="mt-2 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:thin]">
          {photos.map((x, k) => (
            <li key={x.src} className="shrink-0">
              <button
                ref={(el) => (thumbs.current[k] = el)}
                type="button"
                onClick={() => setI(k)}
                aria-label={p.photoOf(k + 1, n)}
                aria-current={k === i}
                className={`relative block h-16 w-24 overflow-hidden border-2 transition ${
                  k === i ? 'border-cyan-geo' : 'border-transparent opacity-55 hover:opacity-100'
                }`}
              >
                <img src={x.thumb} alt="" width={x.w} height={x.h} loading="lazy" decoding="async" className="h-full w-full object-cover" />
                {x.video && (
                  <span aria-hidden="true" className="absolute inset-0 flex items-center justify-center">
                    <span className="rounded-full bg-basalt/80 p-1.5 text-cyan-geo">
                      <Play size={14} fill="currentColor" />
                    </span>
                  </span>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
