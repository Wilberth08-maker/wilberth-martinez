import { Link } from 'react-router-dom'
import { GraduationCap } from 'lucide-react'

// Ruta "/" · Placeholder de Fase 1B. Se construye en Fases 2–4.
export default function Home() {
  return (
    <main className="cad-grid min-h-dvh px-6 py-16">
      <div className="mx-auto max-w-4xl">
        <p className="font-mono text-xs tracking-widest text-sensor">
          RUTA / · PORTAFOLIO
        </p>
        <h1 className="mt-3 text-4xl font-bold">Wilberth Adair Martínez Puc</h1>
        <p className="mt-2 text-ink-muted">
          Ingeniería Civil · <span className="text-cyan-geo">Geotecnia</span> ·
          Software & IA
        </p>
        <Link
          to="/asesorias"
          className="mt-8 inline-flex items-center gap-2 rounded-md border border-slate-elev bg-slate-cad px-4 py-2 text-sm transition-colors hover:border-cyan-geo hover:text-cyan-geo"
        >
          <GraduationCap size={16} aria-hidden="true" />
          Asesorías de Matemáticas y Física
        </Link>
      </div>
    </main>
  )
}
