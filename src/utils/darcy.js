// Ley de Darcy y corrección K₂₀ — mismas fórmulas que PermeaLab
// (https://permealab.vercel.app · ensayo de carga constante, ASTM D2434).
// Unidades de laboratorio: cm, cm³/s, cm/s, °C.

// A = π·D²/4
export const area = (D) => (Math.PI * D * D) / 4

// K = Q·L / (A·ΔH)
export const darcyK = (Q, L, A, dH) => (dH > 0 && A > 0 ? (Q * L) / (A * dH) : NaN)

// Viscosidad dinámica del agua (Pa·s), ecuación de Vogel usada en PermeaLab
export const viscosity = (T) => 2.414e-5 * Math.pow(10, 247.8 / (T + 133.15))

// K₂₀ = K · μ_T / μ_20
export const viscosityRatio = (T) => viscosity(T) / viscosity(20)
export const k20 = (K, T) => K * viscosityRatio(T)

// Gradiente crítico genérico (sin Gs ni e) — igual que PermeaLab: i_c ≈ 1.0
export const IC_GENERIC = 1

// Rangos típicos de K (cm/s) · tabla de PermeaLab.
// apt: apto para permeámetro de carga constante (ASTM D2434, < 10 % finos)
export const KREF = [
  { id: 'grava', lo: 1, hi: 100, apt: true, es: 'Grava limpia', en: 'Clean gravel' },
  { id: 'arenaG', lo: 1e-1, hi: 1, apt: true, es: 'Arena gruesa', en: 'Coarse sand' },
  { id: 'arenaM', lo: 1e-2, hi: 1e-1, apt: true, es: 'Arena media', en: 'Medium sand' },
  { id: 'arenaF', lo: 1e-3, hi: 1e-2, apt: true, es: 'Arena fina', en: 'Fine sand' },
  { id: 'arenaL', lo: 1e-4, hi: 1e-3, apt: false, es: 'Arena limosa / arcillosa', en: 'Silty / clayey sand' },
  { id: 'limo', lo: 1e-6, hi: 1e-4, apt: false, es: 'Limo', en: 'Silt' },
  { id: 'arcilla', lo: 1e-9, hi: 1e-6, apt: false, es: 'Arcilla', en: 'Clay' },
]

export function classifyK(k) {
  if (!isFinite(k)) return null
  return KREF.find((r) => k >= r.lo) ?? KREF[KREF.length - 1]
}

// Mantisa y exponente para mostrar K como a × 10ⁿ
export function sci(x, digits = 3) {
  if (!isFinite(x) || x === 0) return { m: '—', e: null }
  const [m, e] = x.toExponential(digits - 1).split('e')
  return { m, e: Number(e) }
}
