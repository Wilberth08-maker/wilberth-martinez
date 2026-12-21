import { useState } from 'react'
import { CirclePlay } from 'lucide-react'
import { useLanguage } from '../../hooks/useLanguage.js'

// Extrae el id de un enlace de YouTube (watch?v=, youtu.be/, shorts/, embed/).
function youtubeId(url) {
  const m = url.match(/(?:youtu\.be\/|v=|\/shorts\/|\/embed\/)([\w-]{11})/)
  return m ? m[1] : null
}

// Reproductor del video promocional. Nada se descarga hasta que el usuario lo pide:
// YouTube → fachada con miniatura; el <iframe> (youtube-nocookie) se monta al hacer clic.
// Archivo local → <video> con preload="none" y controles, sin autoplay.
export default function ProjectVideo({ src, title }) {
  const { t } = useLanguage()
  const p = t.projects
  const [playing, setPlaying] = useState(false)
  const id = youtubeId(src)

  return (
    <figure>
      <figcaption className="mb-3 font-mono text-[11px] tracking-widest text-ink-muted">{p.video.toUpperCase()}</figcaption>
      <div className="relative aspect-video w-full overflow-hidden border border-slate-elev bg-basalt">
        {id ? (
          playing ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
              title={title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label={`${p.playVideo}: ${title}`}
              className="group/v absolute inset-0 flex items-center justify-center"
            >
              <img
                src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
                alt=""
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover opacity-70 transition-opacity group-hover/v:opacity-90"
              />
              <span className="relative inline-flex items-center gap-2 rounded-md border border-steel bg-basalt/80 px-4 py-2 text-sm text-cyan-geo group-hover/v:bg-cyan-geo group-hover/v:text-basalt">
                <CirclePlay size={18} aria-hidden="true" />
                {p.playVideo}
              </span>
            </button>
          )
        ) : (
          <video src={src} controls preload="none" playsInline className="absolute inset-0 h-full w-full" aria-label={title} />
        )}
      </div>
    </figure>
  )
}
