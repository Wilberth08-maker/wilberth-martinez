// Fase 1A · Pantalla de verificación del setup (se reemplaza en 1B por <Routes>).
const swatches = [
  ['basalt', '#080B10', 'bg-basalt'],
  ['slate-cad', '#131A24', 'bg-slate-cad'],
  ['slate-elev', '#1C2636', 'bg-slate-elev'],
  ['cyan-geo', '#38BDF8', 'bg-cyan-geo'],
  ['steel', '#0284C7', 'bg-steel'],
  ['sensor', '#14B8A6', 'bg-sensor'],
  ['limestone', '#E2B96F', 'bg-limestone'],
  ['ink', '#E2E8F0', 'bg-ink'],
  ['ink-muted', '#94A3B8', 'bg-ink-muted'],
]

export default function App() {
  return (
    <main className="cad-grid min-h-dvh px-6 py-16">
      <div className="mx-auto max-w-4xl">
        <p className="font-mono text-xs tracking-widest text-sensor">
          FASE 1A · SETUP OK
        </p>
        <h1 className="mt-3 text-4xl font-bold text-ink">
          Wilberth Adair Martínez Puc
        </h1>
        <p className="mt-2 text-ink-muted">
          Ingeniería Civil · <span className="text-cyan-geo">Geotecnia</span> ·
          Software & IA
        </p>
        <p className="mt-6 font-mono text-sm text-ink-muted">
          k = Q·L / (A·ΔH) &nbsp;·&nbsp; X 0000.00 / Y 0000.00
        </p>

        <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {swatches.map(([name, hex, cls]) => (
            <li
              key={name}
              className="rounded-md border border-slate-elev bg-slate-cad p-3"
            >
              <div className={`h-10 rounded ${cls} ring-1 ring-white/10`} />
              <p className="mt-2 text-sm text-ink">{name}</p>
              <p className="font-mono text-xs text-ink-muted">{hex}</p>
            </li>
          ))}
        </ul>
      </div>
    </main>
  )
}
