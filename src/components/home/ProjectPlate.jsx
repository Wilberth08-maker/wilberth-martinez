// Dibujo CAD de portada para proyectos sin foto: un esquema lineal por proyecto
// sobre retícula, con cota y rótulo. Solo SVG (sin imágenes que descargar).

const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.4, strokeLinejoin: 'round', strokeLinecap: 'round' }

// Rutas de la API de tareas (request.js del repo API).
const API_ROUTES = [
  ['GET', '/tareas', 'fill-sensor'],
  ['GET', '/tareas/:id', 'fill-sensor'],
  ['POST', '/tareas', 'fill-cyan-geo'],
  ['PUT', '/tareas/:id', 'fill-cyan-geo'],
  ['DELETE', '/tareas/:id', 'fill-ink-muted'],
]

const DRAWINGS = {
  // Permeámetro de carga constante: columna con suelo, flujo ascendente y dos recipientes.
  permealab: (
    <>
      <g className="text-steel" {...S}>
        <rect x="58" y="44" width="44" height="30" />
        <rect x="218" y="118" width="44" height="30" />
        <path d="M80 74v54h60M180 60h38v58" strokeDasharray="4 4" />
      </g>
      <g className="text-cyan-geo" {...S}>
        <rect x="140" y="40" width="40" height="118" />
        <path d="M140 78h40M140 128h40" />
        <path d="M146 84l10 10M146 96l22 22M150 112l16 16M158 84l22 22M170 84l10 10M146 106l14 14" strokeWidth="1" opacity=".7" />
        <path d="M160 150v-12m-4 4 4-4 4 4M160 70v-12m-4 4 4-4 4 4" className="text-sensor" stroke="currentColor" />
      </g>
      <g className="text-ink-muted" {...S} strokeWidth="1">
        <path d="M196 78v50M192 78h8M192 128h8" />
      </g>
      <text x="204" y="106" className="fill-ink-muted font-mono" fontSize="10">L</text>
    </>
  ),
  // Casa low-poly en isométrico con muro de block.
  simulador: (
    <>
      <g className="text-cyan-geo" {...S}>
        <path d="M110 150V96l50-28 50 28v54l-50 26z" />
        <path d="M110 96l50 26 50-26M160 122v54" />
        <path d="M100 98l60-42 60 42" className="text-sensor" stroke="currentColor" />
      </g>
      <g className="text-steel" {...S} strokeWidth="1">
        <path d="M118 112l36 19M118 126l36 19M118 140l36 19M184 131l20-11M176 145l28-15M170 160l34-18" />
        <path d="M136 112v14M128 126v14M144 140v14" />
      </g>
      <g className="text-ink-muted" {...S} strokeWidth="1">
        <path d="M60 176h200" strokeDasharray="2 6" />
      </g>
    </>
  ),
  // Curvas de nivel + botón de reproducción (divulgación en video).
  ingeterra: (
    <>
      <g className="text-steel" {...S} strokeWidth="1.1">
        <ellipse cx="160" cy="104" rx="120" ry="66" />
        <ellipse cx="166" cy="102" rx="92" ry="50" />
        <ellipse cx="172" cy="100" rx="66" ry="36" />
      </g>
      <g className="text-cyan-geo" {...S}>
        <circle cx="176" cy="100" r="24" />
        <path d="M169 88v24l20-12z" className="text-sensor" stroke="currentColor" fill="currentColor" fillOpacity=".15" />
      </g>
    </>
  ),
  // Ventana de chat con dos burbujas.
  chatgpt: (
    <>
      <g className="text-steel" {...S}>
        <rect x="70" y="36" width="180" height="128" rx="4" />
        <path d="M70 52h180M118 52v112" />
      </g>
      <g className="text-cyan-geo" {...S}>
        <rect x="132" y="64" width="96" height="22" rx="4" />
        <rect x="150" y="96" width="88" height="34" rx="4" className="text-sensor" stroke="currentColor" />
        <rect x="132" y="140" width="106" height="14" rx="3" strokeDasharray="3 3" />
      </g>
      <g className="text-ink-muted" {...S} strokeWidth="1">
        <path d="M80 64h28M80 74h22M80 84h26" />
      </g>
    </>
  ),
  // Cuadrícula de anuncios con pin de ubicación.
  airbnb: (
    <>
      <g className="text-steel" {...S}>
        {[70, 132, 194].map((x) => (
          <g key={x}>
            <rect x={x} y="48" width="56" height="44" rx="3" />
            <path d={`M${x} 102h44M${x} 110h30`} strokeWidth="1" />
            <rect x={x} y="122" width="56" height="34" rx="3" />
          </g>
        ))}
      </g>
      <g className="text-cyan-geo" {...S}>
        <path d="M160 58c-9 0-15 7-15 15 0 11 15 25 15 25s15-14 15-25c0-8-6-15-15-15z" fill="currentColor" fillOpacity=".12" />
        <circle cx="160" cy="73" r="5" className="text-sensor" stroke="currentColor" />
      </g>
    </>
  ),
  // API REST: rutas reales (método + ruta) → servidor Express ↔ archivo db.json.
  trello: (
    <>
      <g className="text-steel" {...S}>
        {API_ROUTES.map(([method, path], i) => (
          <rect key={method + path} x="26" y={40 + i * 25} width="146" height="19" rx="3" />
        ))}
        <path d="M172 49.5h16v100h-16M172 74.5h16M172 99.5h16M172 124.5h16" strokeWidth="1" />
      </g>
      <g className="font-mono" fontSize="9">
        {API_ROUTES.map(([method, path, color], i) => (
          <g key={method + path}>
            <text x="34" y={53 + i * 25} className={color} fontWeight="700">{method}</text>
            <text x="80" y={53 + i * 25} className="fill-ink">{path}</text>
          </g>
        ))}
        <text x="252" y="84" textAnchor="middle" className="fill-ink">Express</text>
        <text x="252" y="148" textAnchor="middle" className="fill-ink">db.json</text>
      </g>
      <g className="text-cyan-geo" {...S}>
        <path d="M188 74.5h24m-5-4 5 4-5 4" />
        <rect x="216" y="46" width="72" height="48" rx="3" />
        <path d="M216 68h72M224 57h30" />
        <circle cx="278" cy="57" r="2.5" className="text-sensor" stroke="currentColor" />
      </g>
      <g className="text-sensor" {...S}>
        <path d="M246 98v18m-3-4 3 4 3-4M258 116V98m-3 4 3-4 3 4" strokeWidth="1.1" />
        <ellipse cx="252" cy="127" rx="28" ry="7" />
        <path d="M224 127v28c0 4 12.5 7 28 7s28-3 28-7v-28" />
      </g>
    </>
  ),
}

export default function ProjectPlate({ id, code, className = '' }) {
  return (
    <svg viewBox="0 0 320 200" className={`block h-full w-full ${className}`} aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <pattern id={`g-${id}`} width="16" height="16" patternUnits="userSpaceOnUse">
          <path d="M16 0H0v16" fill="none" stroke="rgb(56 189 248 / 0.08)" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="320" height="200" className="fill-basalt" />
      <rect width="320" height="200" fill={`url(#g-${id})`} />
      {DRAWINGS[id]}
      <g className="text-ink-muted" {...S} strokeWidth="1">
        <path d="M12 12h12M12 12v12M308 12h-12M308 12v12M12 188h12M12 188v-12M308 188h-12M308 188v-12" />
      </g>
      {code && (
        <text x="300" y="182" textAnchor="end" className="fill-ink-muted font-mono" fontSize="9" letterSpacing="1.5">
          {code} · ESQ.
        </text>
      )}
    </svg>
  )
}
