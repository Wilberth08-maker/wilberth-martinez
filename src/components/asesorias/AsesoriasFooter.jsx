import { Link } from 'react-router-dom'
import { ArrowUp, ArrowUpRight, Mail, MapPin, MessageCircle } from 'lucide-react'
import BrandMark from '../layout/BrandMark.jsx'
import CadCorners from '../layout/CadCorners.jsx'
import { GithubIcon, LinkedinIcon } from '../home/BrandIcons.jsx'
import { profile } from '../../data/profile.js'
import { useLeadSource } from '../../hooks/useLeadSource.js'
import { asesoriasLink } from '../../utils/whatsapp.js'

const SECTIONS = [
  ['#temario', 'Temario'],
  ['#modalidades', 'Modalidades y horario'],
  ['#diagnostico', 'Mini-diagnóstico'],
  ['#faq', 'Preguntas frecuentes'],
]

// Navegación cruzada hacia el portafolio (ruta "/", anclas manejadas por ScrollToTop).
const PORTFOLIO = [
  ['/', 'Inicio del portafolio'],
  ['/#proyectos', 'Proyectos de ingeniería y software'],
  ['/#trayectoria', 'Trayectoria y reconocimientos'],
]

const YEAR = new Date().getFullYear()
const navLink = 'inline-flex items-center gap-1.5 text-sm text-ink transition-colors hover:text-cyan-geo'
const chip =
  'inline-flex items-center gap-1.5 rounded-md border border-slate-elev bg-basalt/50 px-3 py-1.5 text-sm text-ink transition-colors hover:border-cyan-geo hover:text-cyan-geo'

function Cell({ label, className = '', children }) {
  return (
    <div className={`border-b border-slate-elev p-4 md:border-r ${className}`}>
      <p className="font-mono text-[10px] tracking-widest text-ink-muted">{label}</p>
      <div className="mt-2">{children}</div>
    </div>
  )
}

// C · Pie de /asesorias como cuadro de rótulo CAD: contacto, secciones y portafolio.
export default function AsesoriasFooter() {
  const source = useLeadSource()

  return (
    <footer id="pie" className="px-5 pb-10 pt-6 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="relative border-l border-r border-t border-steel/60 bg-slate-cad/85 backdrop-blur-sm md:grid md:grid-cols-12 md:border-r-0">
          <CadCorners />
          <p className="absolute -top-2.5 left-4 bg-basalt px-2 font-mono text-[10px] tracking-widest text-cyan-geo">
            CUADRO DE RÓTULO
          </p>

          <Cell label="ASESOR" className="md:col-span-5">
            <div className="flex items-center gap-3">
              <BrandMark className="h-10 w-10" />
              <div>
                <p className="font-semibold text-ink">{profile.name}</p>
                <p className="text-xs text-ink-muted">Asesorías de Matemáticas y Física</p>
              </div>
            </div>
          </Cell>
          <Cell label="CONTACTO" className="md:col-span-4">
            <ul className="space-y-1.5">
              <li>
                <a href={asesoriasLink(source)} target="_blank" rel="noopener noreferrer" className={navLink}>
                  <MessageCircle size={15} className="text-sensor" aria-hidden="true" />
                  <span className="font-mono">{profile.phone}</span>
                  <span className="sr-only">(WhatsApp)</span>
                </a>
              </li>
              <li>
                <a href={`mailto:${profile.email}`} className={`${navLink} break-all`}>
                  <Mail size={15} className="shrink-0 text-sensor" aria-hidden="true" />
                  {profile.email}
                </a>
              </li>
            </ul>
          </Cell>
          <Cell label="UBICACIÓN" className="md:col-span-3">
            <p className="inline-flex items-start gap-1.5 text-sm text-ink">
              <MapPin size={15} className="mt-0.5 shrink-0 text-sensor" aria-hidden="true" />
              Chetumal, Q. Roo · a domicilio y en línea
            </p>
          </Cell>

          <Cell label="EN ESTA PÁGINA" className="md:col-span-4">
            <nav aria-label="Secciones de asesorías">
              <ul className="space-y-1.5">
                {SECTIONS.map(([href, label]) => (
                  <li key={href}>
                    <a href={href} className={navLink}>
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </Cell>
          <Cell label="TAMBIÉN SOY ESTUDIANTE DE INGENIERÍA CIVIL" className="md:col-span-8">
            <nav aria-label="Portafolio">
              <p className="text-sm text-ink-muted">
                Conoce mi portafolio: proyectos de geotecnia, laboratorio y desarrollo de software.
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {PORTFOLIO.map(([to, label]) => (
                  <li key={to}>
                    <Link to={to} className={chip}>
                      {label}
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
                <li>
                  <a href={profile.github} target="_blank" rel="noopener noreferrer" className={chip}>
                    <GithubIcon size={15} />
                    GitHub
                  </a>
                </li>
                {profile.linkedin && (
                  <li>
                    <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={chip}>
                      <LinkedinIcon size={15} />
                      LinkedIn
                    </a>
                  </li>
                )}
              </ul>
            </nav>
          </Cell>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 font-mono text-[11px] text-ink-muted">
          <span suppressHydrationWarning>© {YEAR} · {profile.name}</span>
          <a href="#inicio" className="inline-flex items-center gap-1 hover:text-cyan-geo">
            <ArrowUp size={13} aria-hidden="true" />
            Volver arriba
          </a>
        </div>
      </div>
    </footer>
  )
}
