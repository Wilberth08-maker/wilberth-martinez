import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import BrandMark from '../layout/BrandMark.jsx'

// Encabezado sencillo de /asesorias: marca + regreso al portafolio.
export default function AsesoriasHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-elev/80 bg-basalt/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-5 sm:px-6">
        <a href="#inicio" className="flex min-w-0 items-center gap-2.5" aria-label="Asesorías · ir al inicio">
          <BrandMark />
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-mono text-xs font-bold tracking-[0.2em] text-ink">
              W. MARTÍNEZ PUC
            </span>
            <span className="block truncate text-[11px] text-ink-muted">Asesorías de Matemáticas y Física</span>
          </span>
        </a>
        <Link
          to="/"
          className="inline-flex shrink-0 items-center gap-1.5 text-sm text-ink-muted transition-colors hover:text-cyan-geo"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          <span className="hidden sm:inline">Conoce mi portafolio</span>
          <span className="sm:hidden">Portafolio</span>
        </Link>
      </div>
    </header>
  )
}
