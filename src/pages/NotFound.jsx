import { Link, useLocation } from 'react-router-dom'
import { Compass, Home, GraduationCap } from 'lucide-react'

// 404 con estética CAD: "cota fuera de levantamiento".
// TODO(2A): conectar textos a LanguageContext / content.js.
export default function NotFound() {
  const { pathname } = useLocation()

  return (
    <main className="cad-grid relative flex min-h-dvh items-center justify-center px-6">
      <section
        className="relative w-full max-w-lg border border-slate-elev bg-slate-cad/80 p-8 backdrop-blur-sm"
        aria-labelledby="nf-title"
      >
        {/* Marcas de esquina tipo cota CAD */}
        <span aria-hidden="true" className="absolute -left-px -top-px h-4 w-4 border-l-2 border-t-2 border-cyan-geo" />
        <span aria-hidden="true" className="absolute -right-px -top-px h-4 w-4 border-r-2 border-t-2 border-cyan-geo" />
        <span aria-hidden="true" className="absolute -bottom-px -left-px h-4 w-4 border-b-2 border-l-2 border-cyan-geo" />
        <span aria-hidden="true" className="absolute -bottom-px -right-px h-4 w-4 border-b-2 border-r-2 border-cyan-geo" />

        <div className="flex items-center gap-2 font-mono text-xs tracking-widest text-ink-muted">
          <Compass size={14} className="text-steel" aria-hidden="true" />
          ERR 404 · PUNTO NO REGISTRADO
        </div>

        <p className="mt-6 font-mono text-6xl font-bold text-cyan-geo">404</p>
        <h1 id="nf-title" className="mt-2 text-2xl font-semibold">
          Cota fuera de levantamiento
        </h1>
        <p className="mt-3 text-ink-muted">
          La ruta que buscas no aparece en el plano topográfico de este sitio.
        </p>

        <dl className="mt-6 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 border-y border-dashed border-slate-elev py-3 font-mono text-xs">
          <dt className="text-ink-muted">RUTA</dt>
          <dd className="truncate text-ink">{pathname}</dd>
          <dt className="text-ink-muted">ESTADO</dt>
          <dd className="text-sensor">Sin coincidencia en el levantamiento</dd>
        </dl>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-md bg-steel px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-cyan-geo hover:text-basalt"
          >
            <Home size={16} aria-hidden="true" />
            Volver al portafolio
          </Link>
          <Link
            to="/asesorias"
            className="inline-flex items-center gap-2 rounded-md border border-slate-elev px-4 py-2 text-sm transition-colors hover:border-cyan-geo hover:text-cyan-geo"
          >
            <GraduationCap size={16} aria-hidden="true" />
            Ver asesorías
          </Link>
        </div>
      </section>
    </main>
  )
}
