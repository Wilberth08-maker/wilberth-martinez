import { useMemo, useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { useLanguage } from '../../hooks/useLanguage.js'

// Inspector de etapas del Simulador de Albañilería 3D.
// Modelo isométrico low-poly generado en código (ilustrativo).

const STAGES = ['cimentacion', 'obraNegra', 'acabados']

// Proyección isométrica
const S = 22
const OX = 205
const OY = 92
const iso = (x, y, z) => [OX + (x - y) * 0.866 * S, OY + (x + y) * 0.5 * S - z * S]
const pts = (arr) => arr.map((p) => iso(...p).map((n) => n.toFixed(1)).join(',')).join(' ')

// Caja con 3 caras visibles (superior, frente-izquierda, frente-derecha)
function box(x, y, z, w, d, h, c) {
  return {
    key: `${x}-${y}-${z}-${w}-${d}-${h}`,
    depth: x + w / 2 + (y + d / 2) + z * 0.01,
    faces: [
      { p: pts([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]]), f: c.top },
      { p: pts([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]]), f: c.left },
      { p: pts([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]]), f: c.right },
    ],
  }
}

const C = {
  ground: { top: '#131A24', left: '#0d131b', right: '#101722' },
  footing: { top: '#94A3B8', left: '#5b6778', right: '#6f7c8f' },
  blockA: { top: '#64748B', left: '#3e4a5c', right: '#4b586b' },
  blockB: { top: '#5a6779', left: '#364152', right: '#435063' },
  column: { top: '#0284C7', left: '#015a8c', right: '#0270a8' },
  plaster: { top: '#CBD5E1', left: '#8d9aad', right: '#a7b3c4' },
  slab: { top: '#E2E8F0', left: '#94A3B8', right: '#b4c0cf' },
  trim: { top: '#38BDF8', left: '#1d7fae', right: '#2a9ad0' },
}

// Planta: rectángulo de 8 × 6 con muros de 0.4 de espesor y hueco de puerta en el muro frontal
const X0 = 1
const Y0 = 1
const W = 8
const Dd = 6
const T = 0.4

function walls(z, h, col) {
  return [
    box(X0, Y0, z, W, T, h, col), // fondo
    box(X0, Y0 + T, z, T, Dd - T, h, col), // izquierdo
    box(X0 + W - T, Y0 + T, z, T, Dd - T, h, col), // derecho
    box(X0 + T, Y0 + Dd - T, z, 3, T, h, col), // frente (antes de la puerta)
    box(X0 + T + 4.4, Y0 + Dd - T, z, W - 2 * T - 4.4, T, h, col), // frente (después de la puerta)
  ]
}

function buildScene(stage) {
  const items = [box(0, 0, -0.3, 10, 8, 0.3, C.ground)]
  // Cimentación: zapatas corridas (más anchas que el muro)
  const fz = 0
  items.push(
    box(X0 - 0.2, Y0 - 0.2, fz, W + 0.4, 0.8, 0.45, C.footing),
    box(X0 - 0.2, Y0 + 0.6, fz, 0.8, Dd - 0.6, 0.45, C.footing),
    box(X0 + W - 0.6, Y0 + 0.6, fz, 0.8, Dd - 0.6, 0.45, C.footing),
    box(X0 + 0.6, Y0 + Dd - 0.6, fz, W - 1.2, 0.8, 0.45, C.footing),
  )
  if (stage === 'cimentacion') return items

  const base = 0.45
  if (stage === 'obraNegra') {
    for (let k = 0; k < 6; k++) items.push(...walls(base + k * 0.42, 0.4, k % 2 ? C.blockB : C.blockA))
    // Castillos en esquinas
    for (const [cx, cy] of [[X0, Y0], [X0 + W - T, Y0], [X0, Y0 + Dd - T], [X0 + W - T, Y0 + Dd - T]])
      items.push(box(cx, cy, base, T, T, 2.55, C.column))
    return items
  }

  // Acabados: muros aplanados + losa + pretil
  items.push(...walls(base, 2.55, C.plaster))
  items.push(box(X0 - 0.25, Y0 - 0.25, base + 2.55, W + 0.5, Dd + 0.5, 0.3, C.slab))
  items.push(box(X0 - 0.25, Y0 + Dd + 0.05, base + 2.85, W + 0.5, 0.2, 0.25, C.trim))
  return items
}

export default function StageInspector() {
  const { t } = useLanguage()
  const s = t.stages
  const [stage, setStage] = useState('obraNegra')
  const scene = useMemo(() => buildScene(stage).sort((a, b) => a.depth - b.depth), [stage])
  const idx = STAGES.indexOf(stage)

  return (
    <div className="border-t border-dashed border-slate-elev pt-6">
      <h4 className="font-mono text-xs tracking-widest text-cyan-geo">{s.title.toUpperCase()}</h4>
      <p className="mt-1 text-xs text-ink-muted">{s.note}</p>

      <div className="mt-5 grid gap-6 lg:grid-cols-[1.1fr_1fr]">
        <div className="border border-slate-elev bg-basalt/60 p-3">
          <svg viewBox="0 0 400 300" className="h-auto w-full" role="img" aria-label={`${s.title}: ${s.list[stage].name}`}>
            {/* Retícula isométrica del terreno */}
            {Array.from({ length: 11 }, (_, k) => (
              <polyline key={`gx${k}`} points={pts([[k, 0, 0], [k, 8, 0]])} stroke="#1C2636" strokeWidth=".6" fill="none" />
            ))}
            {Array.from({ length: 9 }, (_, k) => (
              <polyline key={`gy${k}`} points={pts([[0, k, 0], [10, k, 0]])} stroke="#1C2636" strokeWidth=".6" fill="none" />
            ))}
            <g key={stage} className="stage-in">
              {scene.map((b) => (
                <g key={b.key}>
                  {b.faces.map((f, k) => (
                    <polygon key={k} points={f.p} fill={f.f} stroke="#080B10" strokeWidth=".5" strokeLinejoin="round" />
                  ))}
                </g>
              ))}
            </g>
            <text x="12" y="20" fontSize="10" fill="#94A3B8" fontFamily="JetBrains Mono, monospace">
              {s.stage} {String(idx + 1).padStart(2, '0')}/03 · {s.list[stage].name.toUpperCase()}
            </text>
          </svg>
        </div>

        <div>
          <div role="tablist" aria-label={s.tabs} className="flex flex-wrap gap-2">
            {STAGES.map((id, i) => (
              <button
                key={id}
                role="tab"
                type="button"
                aria-selected={id === stage}
                onClick={() => setStage(id)}
                className={`inline-flex items-center gap-2 rounded-md border px-3 py-1.5 text-sm transition-colors ${
                  id === stage
                    ? 'border-cyan-geo bg-cyan-geo/10 text-cyan-geo'
                    : 'border-slate-elev text-ink-muted hover:border-steel hover:text-ink'
                }`}
              >
                <span className="font-mono text-[11px]">{String(i + 1).padStart(2, '0')}</span>
                {s.list[id].name}
              </button>
            ))}
          </div>

          <div role="tabpanel" className="mt-4 border border-slate-elev bg-basalt/50 p-4" aria-live="polite">
            <p className="text-sm font-medium text-ink">{s.list[stage].name}</p>
            <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">{s.list[stage].body}</p>
          </div>

          <h5 className="mt-6 font-mono text-[11px] tracking-widest text-ink-muted">{s.pipeline.toUpperCase()}</h5>
          <ol className="mt-3 flex flex-wrap items-center gap-1.5">
            {s.steps.map(([name, desc], i) => (
              <li key={name} className="flex items-center gap-1.5">
                <span className="border border-slate-elev bg-slate-cad px-2 py-1" title={desc}>
                  <span className="block font-mono text-[11px] text-ink">{name}</span>
                  <span className="block text-[10px] text-ink-muted">{desc}</span>
                </span>
                {i < s.steps.length - 1 && <ChevronRight size={14} className="text-steel" aria-hidden="true" />}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  )
}
