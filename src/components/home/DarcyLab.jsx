import { useMemo, useState } from 'react'
import { AlertTriangle, CheckCircle2, ExternalLink, OctagonAlert } from 'lucide-react'
import PermeameterSchematic from './PermeameterSchematic.jsx'
import KScale from './KScale.jsx'
import { area, classifyK, darcyK, IC_GENERIC, k20, sci, viscosityRatio } from '../../utils/darcy.js'
import { links } from '../../data/profile.js'
import { useLanguage } from '../../hooks/useLanguage.js'

function Sci({ x, digits = 3 }) {
  const { m, e } = sci(x, digits)
  if (e === null) return <span>—</span>
  return (
    <span>
      {m} × 10<sup>{e}</sup>
    </span>
  )
}

function Slider({ id, label, value, display, unit, min, max, step, onChange }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm text-ink-muted">
          {label}
        </label>
        <output htmlFor={id} className="font-mono text-sm tabular-nums text-ink">
          {display} <span className="text-ink-muted">{unit}</span>
        </output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="cad-range mt-1.5 w-full"
      />
    </div>
  )
}

// Defaults = DEF de PermeaLab (D = 10 cm, L = 15 cm, Q = 0.5 cm³/s) con ΔH = 10 cm
export default function DarcyLab() {
  const { lang, t } = useLanguage()
  const d = t.darcy
  const [logQ, setLogQ] = useState(Math.log10(0.5))
  const [L, setL] = useState(15)
  const [D, setD] = useState(10)
  const [dH, setDH] = useState(10)
  const [T, setT] = useState(25)

  const r = useMemo(() => {
    const Q = 10 ** logQ
    const A = area(D)
    const K = darcyK(Q, L, A, dH)
    const i = dH / L
    const K20 = k20(K, T)
    const state = i >= IC_GENERIC ? 'bad' : i >= 0.8 * IC_GENERIC ? 'warn' : 'ok'
    return { Q, A, K, i, K20, v: K * i, ratio: viscosityRatio(T), state, soil: classifyK(K20) }
  }, [logQ, L, D, dH, T])

  const lcd = `K=${isFinite(r.K) ? r.K.toExponential(2) : '--'}`
  const Alert = { ok: CheckCircle2, warn: AlertTriangle, bad: OctagonAlert }[r.state]
  const alertCls = {
    ok: 'border-sensor/40 bg-sensor/10 text-sensor',
    warn: 'border-limestone/40 bg-limestone/10 text-limestone',
    bad: 'border-red-400/50 bg-red-500/10 text-red-300',
  }[r.state]

  const fmt = (x, n = 3) => (isFinite(x) ? Number(x.toPrecision(n)).toString() : '—')

  return (
    <div className="border-t border-dashed border-slate-elev pt-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h3 className="font-mono text-xs tracking-widest text-cyan-geo">{d.title.toUpperCase()}</h3>
          <p className="mt-1 max-w-2xl text-xs text-ink-muted">{d.note}</p>
        </div>
        <a
          href={links.permealabApp}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-xs text-ink transition-colors hover:text-cyan-geo"
        >
          <ExternalLink size={14} aria-hidden="true" />
          {d.openApp}
        </a>
      </div>

      <div className="mt-5 grid gap-6 lg:grid-cols-[1fr_1.05fr]">
        {/* Controles + resultados */}
        <div className="space-y-4">
          <Slider id="dq" label={d.Q} value={logQ} display={fmt(r.Q)} unit="cm³/s" min={-2} max={2} step={0.01} onChange={setLogQ} />
          <Slider id="dl" label={d.L} value={L} display={L.toFixed(0)} unit="cm" min={5} max={30} step={1} onChange={setL} />
          <Slider id="dd" label={d.D} value={D} display={D.toFixed(1)} unit="cm" min={5} max={15} step={0.5} onChange={setD} />
          <Slider id="dh" label={d.dH} value={dH} display={dH.toFixed(0)} unit="cm" min={1} max={40} step={1} onChange={setDH} />
          <Slider id="dt" label={d.T} value={T} display={T.toFixed(0)} unit="°C" min={5} max={40} step={1} onChange={setT} />

          <dl className="grid grid-cols-2 gap-2 pt-2 font-mono text-xs sm:grid-cols-3">
            <div className="col-span-2 border border-sensor/40 bg-sensor/10 p-3 sm:col-span-3">
              <dt className="text-ink-muted">{d.K}</dt>
              <dd className="mt-1 text-2xl text-sensor" aria-live="polite">
                <Sci x={r.K} /> <span className="text-sm text-ink-muted">cm/s</span>
              </dd>
              <dd className="mt-1 text-ink">
                {d.K20}: <Sci x={r.K20} /> cm/s
                {r.soil && <span className="ml-2 rounded-sm border border-limestone/40 px-1.5 text-limestone">{r.soil[lang]}</span>}
              </dd>
            </div>
            {[
              [d.A, `${fmt(r.A)} cm²`],
              [d.i, fmt(r.i)],
              [d.ratio, r.ratio.toFixed(4)],
            ].map(([k, val]) => (
              <div key={k} className="border border-slate-elev bg-basalt/50 p-2.5">
                <dt className="truncate text-ink-muted" title={k}>{k}</dt>
                <dd className="mt-1 text-sm text-ink">{val}</dd>
              </div>
            ))}
            <div className="col-span-2 border border-slate-elev bg-basalt/50 p-2.5 sm:col-span-3">
              <dt className="text-ink-muted">{d.v}</dt>
              <dd className="mt-1 text-sm text-ink">
                <Sci x={r.v} /> cm/s
              </dd>
            </div>
          </dl>

          <p className={`flex items-start gap-2 border px-3 py-2 text-xs ${alertCls}`} role="status">
            <Alert size={15} className="mt-px shrink-0" aria-hidden="true" />
            {d[r.state]}
          </p>
        </div>

        {/* Esquema animado */}
        <div className="border border-slate-elev bg-basalt/60 p-3">
          <PermeameterSchematic D={D} L={L} dH={dH} v={r.v} state={r.state} lcd={lcd} labels={d} />
        </div>
      </div>

      <div className="mt-6">
        <KScale k={r.K20} lang={lang} t={d} />
      </div>
    </div>
  )
}
