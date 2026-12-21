import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useDocumentMeta } from '../hooks/useDocumentMeta.js'

// Ruta "/asesorias" · Solo español · Placeholder de Fase 1B. Se construye en Fase 5.
export default function Asesorias() {
  useDocumentMeta('es', 'Asesorías de Matemáticas y Física · Chetumal | Wilberth Martínez')

  return (
    <main className="cad-grid min-h-dvh px-6 py-16">
      <div className="mx-auto max-w-3xl">
        <p className="font-mono text-xs tracking-widest text-sensor">
          RUTA /asesorias
        </p>
        <h1 className="mt-3 text-3xl font-bold sm:text-4xl">
          Asesorías Personalizadas de Matemáticas y Física
        </h1>
        <p className="mt-2 text-ink-muted">Secundaria y Bachillerato · Chetumal y en línea</p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 text-sm text-ink-muted transition-colors hover:text-cyan-geo"
        >
          <ArrowLeft size={16} aria-hidden="true" />
          Conoce mi portafolio
        </Link>
      </div>
    </main>
  )
}
