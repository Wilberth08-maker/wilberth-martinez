// A · Esquema animado del permeámetro de carga constante (flujo ascendente),
// inspirado en el prototipo físico de PermeaLab. Geometría reactiva a D, L y ΔH;
// la velocidad de la animación sigue a v = K·i.

const clamp = (x, a, b) => Math.min(b, Math.max(a, x))

export default function PermeameterSchematic({ D, L, dH, v, state, lcd, labels }) {
  // Recipiente del suelo
  const cx = 100
  const w = 40 + D * 5
  const x0 = cx - w / 2
  const yt = 108
  const yb = 300
  const h1Y = 130 // nivel libre en el recipiente del suelo (rebose)
  const stone = 6
  const ys = yb - stone - L * 5 // tope de la muestra

  // Recipiente de carga constante (se eleva con ΔH)
  const yW = h1Y - dH * 1.6
  const rx = 290
  const rw = 70
  const rTop = yW - 18
  const rBot = yW + 50

  const flowing = dH > 0
  const dur = clamp(0.6 - Math.log10(Math.max(v, 1e-6)) * 0.5, 0.45, 4)
  const boil = state === 'bad'

  const hose = `M${rx + rw / 2},${rBot} V326 Q${rx + rw / 2},334 ${rx + rw / 2 - 8},334 H${cx + 8} Q${cx},334 ${cx},326 V${yb}`
  const outPipe = `M${x0 + w},${h1Y + 8} H188 V246`

  // Flechas de flujo dentro de la muestra
  const rows = clamp(Math.round(L / 7), 1, 4)
  const cols = clamp(Math.round(w / 30), 2, 4)
  const arrows = []
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++)
      arrows.push([x0 + (w * (c + 1)) / (cols + 1), ys + ((yb - stone - ys) * (r + 0.5)) / rows, r + c])

  // Granos de la muestra (patrón determinista)
  const grains = []
  const sampleH = yb - stone - ys
  for (let k = 0; k < Math.round((w * sampleH) / 70); k++) {
    const gx = x0 + 3 + ((k * 37.3) % (w - 6))
    const gy = ys + 3 + ((k * 23.7) % Math.max(4, sampleH - 6))
    grains.push([gx, gy, 0.9 + ((k * 7) % 5) * 0.35])
  }

  return (
    <svg viewBox="0 0 400 345" className="h-auto w-full" role="img" aria-label={labels.schematic}>
      {/* Mesa y poste */}
      <line x1="10" x2="390" y1="318" y2="318" stroke="#1C2636" strokeWidth="2" />
      <line x1="376" x2="376" y1="18" y2="318" stroke="#1C2636" strokeWidth="3" />

      {/* Guías de nivel y cota ΔH */}
      <line x1={x0 + w} x2="248" y1={h1Y} y2={h1Y} stroke="#0284C7" strokeDasharray="4 3" />
      <line x1="232" x2={rx} y1={yW} y2={yW} stroke="#0284C7" strokeDasharray="4 3" />
      {dH > 0 && (
        <>
          <line x1="240" x2="240" y1={yW + 3} y2={h1Y - 3} stroke="#14B8A6" strokeWidth="1.5" />
          <path d={`M236,${yW + 7} 240,${yW} 244,${yW + 7}M236,${h1Y - 7} 240,${h1Y} 244,${h1Y - 7}`} fill="none" stroke="#14B8A6" strokeWidth="1.5" />
          <text
            x="234"
            y={Math.min((yW + h1Y) / 2 + 4, h1Y - 6)}
            textAnchor="end"
            fontSize="11"
            fill="#14B8A6"
            fontFamily="JetBrains Mono, monospace"
            stroke="#080B10"
            strokeWidth="3"
            paintOrder="stroke"
          >
            ΔH = {dH.toFixed(0)} cm
          </text>
        </>
      )}

      {/* Manguera en U (entrada inferior, flujo ascendente) */}
      <path d={hose} fill="none" stroke="#1C2636" strokeWidth="9" strokeLinejoin="round" />
      <path d={hose} fill="none" stroke="#0284C7" strokeWidth="5" strokeLinejoin="round" opacity=".8" />
      {flowing && <path d={hose} className="pm-flow" style={{ animationDuration: `${dur}s` }} />}

      {/* Patas del recipiente */}
      <path d={`M${x0 + 6},${yb} V318 M${x0 + w - 6},${yb} V318`} stroke="#1C2636" strokeWidth="3" />

      {/* Recipiente del suelo */}
      <g>
        <rect x={x0} y={yt} width={w} height={yb - yt} fill="#131A24" fillOpacity=".6" />
        <rect x={x0 + 1} y={h1Y} width={w - 2} height={ys - h1Y} fill="#38BDF8" fillOpacity=".22" />
        <g className={boil ? 'pm-boil' : ''}>
          <rect x={x0 + 1} y={ys} width={w - 2} height={sampleH} fill="#E2B96F" fillOpacity=".28" />
          {grains.map(([gx, gy, r], k) => (
            <circle key={k} cx={gx} cy={gy} r={r} fill="#E2B96F" opacity=".75" />
          ))}
          <rect x={x0 + 1} y={ys} width={w - 2} height={sampleH} fill="#38BDF8" fillOpacity=".12" />
        </g>
        <rect x={x0 + 1} y={yb - stone} width={w - 2} height={stone} fill="#94A3B8" fillOpacity=".6" />
        {flowing &&
          arrows.map(([ax, ay, d], k) => (
            <path
              key={k}
              className="pm-up"
              style={{ animationDuration: `${dur * 1.6}s`, animationDelay: `${d * 0.18}s`, transformBox: 'fill-box' }}
              d={`M${ax},${ay + 7} V${ay - 7} M${ax - 4},${ay - 2} L${ax},${ay - 7} L${ax + 4},${ay - 2}`}
              fill="none"
              stroke="#38BDF8"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          ))}
        {boil &&
          [0, 1, 2, 3, 4].map((b) => (
            <circle key={b} className="pm-bub" style={{ animationDelay: `${b * 0.2}s` }} cx={x0 + 10 + (b * (w - 20)) / 4} cy={ys + 12} r="2.4" fill="#E2E8F0" />
          ))}
        <path d={`M${x0},${yt} V${yb} H${x0 + w} V${yt}`} fill="none" stroke="#94A3B8" strokeWidth="2" />
        {/* Cota L */}
        <line x1={x0 - 10} x2={x0 - 10} y1={ys} y2={yb - stone} stroke="#94A3B8" />
        <text transform={`translate(${x0 - 15},${(ys + yb - stone) / 2}) rotate(-90)`} textAnchor="middle" fontSize="10" fill="#94A3B8" fontFamily="JetBrains Mono, monospace">
          L = {L.toFixed(0)} cm
        </text>
        <text x={cx} y={yt - 8} textAnchor="middle" fontSize="10" fill="#94A3B8" fontFamily="JetBrains Mono, monospace">
          D = {D.toFixed(1)} cm
        </text>
      </g>

      {/* Salida (rebose) y probeta graduada */}
      <path d={outPipe} fill="none" stroke="#1C2636" strokeWidth="6" />
      <path d={outPipe} fill="none" stroke="#38BDF8" strokeWidth="2.5" opacity=".7" />
      {flowing && <path d={outPipe} className="pm-flow" style={{ animationDuration: `${dur}s` }} />}
      <rect x="172" y="252" width="32" height="66" fill="#131A24" stroke="#94A3B8" strokeWidth="1.5" />
      <rect x="173" y="288" width="30" height="29" fill="#38BDF8" fillOpacity=".35" />
      {[262, 272, 282, 292, 302].map((y) => (
        <line key={y} x1="173" x2="180" y1={y} y2={y} stroke="#94A3B8" strokeWidth=".8" />
      ))}
      {flowing && <circle className="pm-drop" style={{ animationDuration: `${Math.max(0.5, dur * 0.8)}s` }} cx="188" cy="250" r="2" fill="#38BDF8" />}

      {/* Recipiente de carga constante */}
      <rect x={rx} y={rTop} width={rw} height={rBot - rTop} fill="#131A24" fillOpacity=".6" />
      <rect x={rx + 1} y={yW} width={rw - 2} height={rBot - yW} fill="#0284C7" fillOpacity=".45" />
      <rect x={rx + 44} y={yW} width="8" height={rBot - yW - 2} fill="#38BDF8" fillOpacity=".3" stroke="#94A3B8" strokeWidth=".8" />
      <path d={`M${rx},${rTop} V${rBot} H${rx + rw} V${rTop}`} fill="none" stroke="#94A3B8" strokeWidth="2" />
      <path d={`M${rx + rw},${yW + 20} H376`} stroke="#1C2636" strokeWidth="4" />
      <text x={rx + rw / 2} y={rTop - 6} textAnchor="middle" fontSize="10" fill="#38BDF8" fontFamily="JetBrains Mono, monospace">
        {labels.water}
      </text>

      {/* Controlador: Arduino + LCD I2C + relevadores */}
      <rect x="216" y="262" width="66" height="44" rx="3" fill="#131A24" stroke="#1C2636" strokeWidth="1.5" />
      <rect x="221" y="267" width="56" height="16" rx="1.5" fill="#0d2a2a" stroke="#14B8A6" strokeWidth=".8" />
      <text x="249" y="278.5" textAnchor="middle" fontSize="8" fill="#14B8A6" fontFamily="JetBrains Mono, monospace">
        {lcd}
      </text>
      {[0, 1, 2, 3].map((k) => (
        <circle key={k} cx={228 + k * 9} cy="294" r="2.4" fill={k === 0 && flowing ? '#14B8A6' : '#1C2636'} className={k === 0 && flowing ? 'pm-led' : ''} />
      ))}
      <circle cx="270" cy="294" r="2.4" fill={state === 'bad' ? '#E2B96F' : '#0284C7'} />

      {/* Rótulos */}
      <text x={cx} y="342" textAnchor="middle" fontSize="10" fill="#E2B96F" fontFamily="JetBrains Mono, monospace" letterSpacing="2">
        {labels.soil}
      </text>
    </svg>
  )
}
