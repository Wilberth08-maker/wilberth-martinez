// Coordenadas UTM *referenciales* (decorativas) para el HUD.
// Origen aproximado: centro de Chetumal, Q. Roo → UTM zona 16Q.
export const UTM_ORIGIN = { zone: '16Q', e: 362300, n: 2046400 }
export const METERS_PER_PX = 0.5 // escala ficticia del "plano"

const fmt = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 1,
})

// Separador de miles con espacio fino, estilo planos topográficos.
const pretty = (v) => fmt.format(v).replace(/,/g, '\u2009')

export function toUtm({ x, y, scrollY, vw }) {
  const e = UTM_ORIGIN.e + (x - vw / 2) * METERS_PER_PX
  const n = UTM_ORIGIN.n - (y + scrollY) * METERS_PER_PX
  return { e: pretty(e), n: pretty(n) }
}
