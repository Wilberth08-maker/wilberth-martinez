import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUp, Check, Copy, FileDown, Mail, MapPin, MessageCircle } from 'lucide-react'
import BrandMark from '../layout/BrandMark.jsx'
import CadCorners from '../layout/CadCorners.jsx'
import { GithubIcon, LinkedinIcon } from './BrandIcons.jsx'
import { SECTION_IDS } from '../../data/content.js'
import { profile } from '../../data/profile.js'
import { useLanguage } from '../../hooks/useLanguage.js'

// Celda del cuadro de rótulo: etiqueta mono arriba, contenido abajo.
function Cell({ label, className = '', children }) {
  return (
    <div className={`border-b border-slate-elev p-4 md:border-r ${className}`}>
      <p className="font-mono text-[10px] tracking-widest text-ink-muted">{label}</p>
      <div className="mt-1.5">{children}</div>
    </div>
  )
}

// Correo con enlace mailto + botón copiar (aviso "Copiado" accesible).
function EmailField({ value }) {
  const { t } = useLanguage()
  const c = t.contact
  const [copied, setCopied] = useState(false)
  const timer = useRef(0)
  useEffect(() => () => clearTimeout(timer.current), [])

  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(true)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(false), 1800)
    } catch {
      /* portapapeles no disponible */
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <a href={`mailto:${value}`} className="inline-flex min-w-0 items-center gap-1.5 break-all text-ink hover:text-cyan-geo">
        <Mail size={15} className="shrink-0 text-sensor" aria-hidden="true" />
        {value}
      </a>
      <button
        type="button"
        onClick={copy}
        aria-label={c.copyLabel(value)}
        className={`inline-flex items-center gap-1 rounded-sm border px-1.5 py-0.5 font-mono text-[10px] transition-colors ${
          copied ? 'border-sensor text-sensor' : 'border-slate-elev text-ink-muted hover:border-cyan-geo hover:text-cyan-geo'
        }`}
      >
        {copied ? <Check size={12} aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
        {/* Ambos textos ocupan la misma celda: el botón no cambia de ancho y no salta de renglón. */}
        <span className="grid" aria-hidden="true">
          <span className={`col-start-1 row-start-1 ${copied ? 'invisible' : ''}`}>{c.copy}</span>
          <span className={`col-start-1 row-start-1 ${copied ? '' : 'invisible'}`}>{c.done}</span>
        </span>
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? c.copied : ''}
      </span>
    </div>
  )
}

const YEAR = new Date().getFullYear()

const linkCls =
  'inline-flex items-center gap-1.5 rounded-md border border-slate-elev bg-basalt/50 px-3 py-1.5 text-sm text-ink transition-colors hover:border-cyan-geo hover:text-cyan-geo'

// Fase 4B · Contacto + pie como cuadro de rótulo de plano CAD.
export default function Contact() {
  const { t } = useLanguage()
  const c = t.contact
  const sheetNo = SECTION_IDS.indexOf('contacto') + 1
  const total = SECTION_IDS.length

  return (
    <section id="contacto" className="cv-auto [--cv-h:1100px] md:[--cv-h:840px] lg:[--cv-h:670px] px-6 pb-10 pt-24">
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs tracking-widest text-sensor">
          SEC {String(sheetNo).padStart(2, '0')} · {t.sections.contacto.toUpperCase()}
        </p>
        <h2 className="mt-3 text-3xl font-bold sm:text-4xl">{c.title}</h2>
        <p className="mt-2 max-w-2xl text-ink-muted">{c.subtitle}</p>

        <footer className="relative mt-10 border-l border-r border-t border-steel/60 md:border-r-0 bg-slate-cad/85 backdrop-blur-sm md:grid md:grid-cols-12">
          <CadCorners />
          <p className="absolute -top-2.5 left-4 bg-basalt px-2 font-mono text-[10px] tracking-widest text-cyan-geo">{c.block}</p>

          <Cell label={c.author} className="md:col-span-5">
            <div className="flex items-center gap-3">
              <BrandMark className="h-10 w-10" />
              <div>
                <p className="font-semibold text-ink">{profile.name}</p>
                <p className="text-xs text-ink-muted">{t.hud.role}</p>
              </div>
            </div>
          </Cell>
          <Cell label={c.project} className="md:col-span-4">
            <p className="text-sm text-ink">{c.projectValue}</p>
          </Cell>
          <Cell label={`${c.sheet} · ${c.rev} · ${c.scale}`} className="md:col-span-3">
            <p className="font-mono text-sm text-ink">
              {String(sheetNo).padStart(2, '0')} / {String(total).padStart(2, '0')} · {t.sheet.rev.replace(/^REV\.\s*/, '')} · 1:1
            </p>
          </Cell>

          <Cell label={c.email} className="md:col-span-4">
            <EmailField value={profile.email} />
          </Cell>
          <Cell label={c.academic} className="md:col-span-4">
            <EmailField value={profile.academicEmail} />
          </Cell>
          <Cell label={c.phone} className="md:col-span-4">
            <a href={profile.whatsapp} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-ink hover:text-cyan-geo">
              <MessageCircle size={15} className="text-sensor" aria-hidden="true" />
              <span className="font-mono text-sm">{profile.phone}</span>
            </a>
          </Cell>

          <Cell label={c.links} className="md:col-span-8">
            <div className="flex flex-wrap gap-2">
              <a href={profile.github} target="_blank" rel="noreferrer" className={linkCls}>
                <GithubIcon size={15} />
                GitHub
              </a>
              {profile.linkedin && (
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className={linkCls}>
                  <LinkedinIcon size={15} />
                  LinkedIn
                </a>
              )}
              {profile.cv && (
                <a href={profile.cv} target="_blank" rel="noreferrer" className={linkCls}>
                  <FileDown size={15} aria-hidden="true" />
                  {c.cv}
                </a>
              )}
            </div>
          </Cell>
          <Cell label={c.location} className="md:col-span-4">
            <p className="inline-flex items-center gap-1.5 text-sm text-ink">
              <MapPin size={15} className="text-sensor" aria-hidden="true" />
              {profile.location}
            </p>
          </Cell>
          <Cell label={c.tutoring} className="md:col-span-12">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-ink">{c.tutoringValue}</p>
              <Link to="/asesorias" className={linkCls}>
                {c.tutoringCta}
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </Cell>
        </footer>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] text-ink-muted">
          <span suppressHydrationWarning>
            © {YEAR} · {c.rights}
          </span>
          <a href="#inicio" className="inline-flex items-center gap-1 hover:text-cyan-geo">
            <ArrowUp size={13} aria-hidden="true" />
            {c.top}
          </a>
        </div>
      </div>
    </section>
  )
}
