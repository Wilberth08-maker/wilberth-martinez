import { Link } from 'react-router-dom'
import { ArrowDown, ArrowRight, GraduationCap, Mail, MapPin } from 'lucide-react'
import TechSheet from './TechSheet.jsx'
import { GithubIcon } from './BrandIcons.jsx'
import { profile } from '../../data/profile.js'
import { useLanguage } from '../../hooks/useLanguage.js'

export default function Hero() {
  const { t } = useLanguage()
  const h = t.hero

  return (
    <section id="inicio" className="relative flex min-h-dvh items-center overflow-x-clip px-6 pb-16 pt-24">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-12 lg:grid-cols-[1.3fr_1fr]">
        <div className="relative">
          {/* Halo de legibilidad sobre el fondo animado */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-16 -inset-y-12 -z-10 bg-[radial-gradient(ellipse_at_30%_50%,rgb(8_11_16/0.85)_0%,rgb(8_11_16/0.55)_45%,transparent_75%)]"
          />

          <p className="hero-in font-mono text-xs tracking-widest text-sensor">{h.eyebrow.toUpperCase()}</p>
          <h1 className="hero-in mt-4 text-4xl font-bold leading-[1.05] tracking-tight sm:text-6xl" style={{ '--d': '80ms' }}>
            Wilberth Adair
            <br />
            <span className="text-cyan-geo">Martínez Puc</span>
          </h1>
          <p className="hero-in mt-5 max-w-xl text-lg text-ink" style={{ '--d': '160ms' }}>
            {h.role}
          </p>
          <p className="hero-in mt-3 max-w-xl text-ink-muted" style={{ '--d': '220ms' }}>
            {h.intro}
          </p>
          <p className="hero-in mt-4 flex items-center gap-1.5 font-mono text-xs text-ink-muted" style={{ '--d': '260ms' }}>
            <MapPin size={13} className="text-cyan-geo" aria-hidden="true" />
            {profile.location}
          </p>

          <div className="hero-in mt-8 flex flex-wrap gap-3" style={{ '--d': '320ms' }}>
            <a
              href="#proyectos"
              className="inline-flex items-center gap-2 rounded-md bg-steel px-5 py-2.5 text-sm font-semibold text-basalt transition-colors hover:bg-cyan-geo hover:text-basalt"
            >
              {h.ctaProjects}
              <ArrowDown size={16} aria-hidden="true" />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-slate-elev bg-slate-cad/70 px-4 py-2.5 text-sm transition-colors hover:border-cyan-geo hover:text-cyan-geo"
            >
              <GithubIcon size={16} />
              GitHub
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-md border border-slate-elev bg-slate-cad/70 px-4 py-2.5 text-sm transition-colors hover:border-cyan-geo hover:text-cyan-geo"
            >
              <Mail size={16} aria-hidden="true" />
              {h.ctaEmail}
            </a>
          </div>

          <Link
            to="/asesorias"
            className="hero-in group mt-6 inline-flex items-center gap-2 text-sm text-ink-muted transition-colors hover:text-cyan-geo"
            style={{ '--d': '380ms' }}
          >
            <GraduationCap size={16} aria-hidden="true" />
            {h.asesorias}
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="hero-in" style={{ '--d': '300ms' }}>
          <TechSheet />
        </div>
      </div>

      <a
        href="#proyectos"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1 font-mono text-[10px] tracking-widest text-ink-muted transition-colors hover:text-cyan-geo md:flex"
      >
        {h.scroll.toUpperCase()}
        <ArrowDown size={14} className="animate-bounce" aria-hidden="true" />
      </a>
    </section>
  )
}
