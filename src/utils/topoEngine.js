// ─────────────────────────────────────────────────────────────────────────────
// Motor del fondo topográfico / geohidrológico (Canvas 2D).
//
// Modelo: un campo escalar h(x, y, t) actúa a la vez como "terreno" y como
// carga hidráulica. Las curvas de nivel son sus isolíneas (equipotenciales)
// y las partículas siguen la Ley de Darcy: v = −K·∇h, es decir, fluyen
// perpendiculares a las curvas, de mayor a menor carga.
//
//  A · Pozo de bombeo: el cursor resta un cono de abatimiento al campo; las
//      curvas se cierran a su alrededor y el flujo converge hacia él.
//  B · Profundidad: al hacer scroll las curvas (superficie) se atenúan y el
//      flujo subterráneo gana presencia.
//  C · Cotas: las curvas maestras llevan su elevación rotulada.
//
// Rendimiento: un solo loop rAF, buffers preasignados, trazos agrupados por
// estilo, HiDPI (dpr ≤ 2), pausa con la pestaña oculta y calidad adaptativa.
// ─────────────────────────────────────────────────────────────────────────────

import { getPointerState, subscribePointer } from './pointerStore.js'

const DELTA = 0.5 // m entre curvas
const MAJOR_EVERY = 4 // curva maestra cada 2 m
const BASE = 20 // cota base (m)
const PARALLAX = 0.35 // cuánto se desplaza el "plano" con el scroll
const WELL_R = 70 // radio característico del cono de abatimiento (px)
const WELL_S = 5.5 // abatimiento máximo (m)
const K = 1500 // conductividad "visual" (px²/m·s)
const MAX_SPEED = 240 // px/s
const STREAK = 0.32 // s de estela
const LABEL_CELL = 280 // px: como máximo una cota por celda
const HUD_SAFE = 72 // px superiores libres de cotas

const CYAN = '56,189,248'
const TEAL = '20,184,166'

const smoothstep = (a, b, v) => {
  const x = Math.min(1, Math.max(0, (v - a) / (b - a)))
  return x * x * (3 - 2 * x)
}

function head(wx, wy, t, well) {
  let h =
    BASE +
    3.2 * Math.sin(0.0042 * wx + 0.0011 * wy + 0.12 * t) +
    2.6 * Math.sin(0.0031 * wy - 0.0024 * wx + 1.7 - 0.09 * t) +
    1.8 * Math.sin(0.0067 * wx + 0.0058 * wy + 4.1 + 0.15 * t) +
    1.1 * Math.sin(0.0095 * wy - 0.0081 * wx + 2.3 - 0.2 * t) +
    0.6 * Math.sin(0.013 * (wx + wy) + 0.3 * t) -
    0.004 * wx - // gradiente regional hacia el este (bahía)
    0.0015 * wy
  if (well.s > 0.001) {
    const dx = wx - well.x
    const dy = wy - well.y
    h -= (well.s * WELL_S) / (1 + (dx * dx + dy * dy) / (WELL_R * WELL_R))
  }
  return h
}

// Buffer de segmentos que crece sin re-asignar en cada frame.
function makeSegBuffer() {
  return {
    data: new Float32Array(4096),
    n: 0,
    push(x1, y1, x2, y2) {
      if (this.n + 4 > this.data.length) {
        const next = new Float32Array(this.data.length * 2)
        next.set(this.data)
        this.data = next
      }
      const d = this.data
      d[this.n++] = x1
      d[this.n++] = y1
      d[this.n++] = x2
      d[this.n++] = y2
    },
  }
}

// reducedMotion: plano estático (prefers-reduced-motion, ahorro de datos o equipo modesto; ver TopoCanvas).
export function createTopoEngine(canvas, { reducedMotion = false } = {}) {
  const ctx = canvas.getContext('2d')
  let w = 0
  let h = 0
  let dpr = 1
  let cs = 12 // tamaño de celda de marching squares (px)
  let cols = 0
  let rows = 0
  let field = new Float32Array(0)

  const minor = makeSegBuffer()
  const major = makeSegBuffer()

  // Cotas
  let lbCols = 0
  let lbRows = 0
  let lbD = new Float64Array(0)
  let lbData = new Float32Array(0) // x, y, ang, val por celda

  // Partículas (coordenadas de pantalla)
  let pCount = 0
  let px, py, pvx, pvy, pLife, pMax, pColor

  const well = { x: 0, y: 0, s: 0 }
  let sx = 0
  let sy = 0
  let t = 0
  let last = 0
  let prevOff = 0
  let raf = 0
  let running = false
  let slowFrames = 0

  const unsubscribe = subscribePointer(() => {}) // mantiene vivo el store

  // ── Tamaño ────────────────────────────────────────────────────────────────
  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2)
    w = window.innerWidth
    h = window.innerHeight
    canvas.width = Math.round(w * dpr)
    canvas.height = Math.round(h * dpr)
    if (w < 768) cs = Math.max(cs, 16)
    allocGrid()

    lbCols = Math.ceil(w / LABEL_CELL)
    lbRows = Math.ceil(h / LABEL_CELL)
    lbD = new Float64Array(lbCols * lbRows)
    lbData = new Float32Array(lbCols * lbRows * 4)

    const target = Math.round(Math.min(900, Math.max(140, (w * h) / 2600)))
    if (!pCount || Math.abs(target - pCount) / pCount > 0.2) initParticles(target)
    if (reducedMotion) drawStatic()
  }

  function allocGrid() {
    cols = Math.ceil(w / cs) + 2
    rows = Math.ceil(h / cs) + 2
    field = new Float32Array(cols * rows)
  }

  function initParticles(n) {
    pCount = n
    px = new Float32Array(n)
    py = new Float32Array(n)
    pvx = new Float32Array(n)
    pvy = new Float32Array(n)
    pLife = new Float32Array(n)
    pMax = new Float32Array(n)
    pColor = new Uint8Array(n)
    for (let i = 0; i < n; i++) spawn(i, true)
  }

  function spawn(i, randomAge = false) {
    px[i] = Math.random() * w
    py[i] = Math.random() * h
    pMax[i] = 2.5 + Math.random() * 4
    pLife[i] = randomAge ? Math.random() * pMax[i] : 0
    pColor[i] = Math.random() < 0.28 ? 1 : 0
    pvx[i] = 0
    pvy[i] = 0
  }

  // ── Campo + curvas de nivel (marching squares) ────────────────────────────
  function computeField(off) {
    let k = 0
    for (let j = 0; j < rows; j++) {
      const wy = j * cs + off
      for (let i = 0; i < cols; i++) field[k++] = head(i * cs, wy, t, well)
    }
  }

  function considerLabel(x1, y1, x2, y2, val) {
    const mx = (x1 + x2) / 2
    const my = (y1 + y2) / 2
    if (my < HUD_SAFE || mx < 40 || mx > w - 40 || my > h - 24) return
    const bi = Math.floor(mx / LABEL_CELL)
    const bj = Math.floor(my / LABEL_CELL)
    const b = bj * lbCols + bi
    const cx = (bi + 0.5) * LABEL_CELL
    const cy = (bj + 0.5) * LABEL_CELL
    const d = (mx - cx) ** 2 + (my - cy) ** 2
    if (d < lbD[b]) {
      lbD[b] = d
      let ang = Math.atan2(y2 - y1, x2 - x1)
      if (ang > Math.PI / 2) ang -= Math.PI
      else if (ang < -Math.PI / 2) ang += Math.PI
      const o = b * 4
      lbData[o] = mx
      lbData[o + 1] = my
      lbData[o + 2] = ang
      lbData[o + 3] = val
    }
  }

  function emit(buf, isMajor, val, x1, y1, x2, y2) {
    buf.push(x1, y1, x2, y2)
    if (isMajor) considerLabel(x1, y1, x2, y2, val)
  }

  function contours(withLabels) {
    minor.n = 0
    major.n = 0
    lbD.fill(Infinity)

    for (let j = 0; j < rows - 1; j++) {
      const y0 = j * cs
      const y1 = y0 + cs
      for (let i = 0; i < cols - 1; i++) {
        const a = field[j * cols + i] // sup-izq
        const b = field[j * cols + i + 1] // sup-der
        const c = field[(j + 1) * cols + i + 1] // inf-der
        const d = field[(j + 1) * cols + i] // inf-izq
        const lo = Math.min(a, b, c, d)
        const hi = Math.max(a, b, c, d)
        const kStart = Math.ceil(lo / DELTA)
        const kEnd = Math.floor(hi / DELTA)
        if (kStart > kEnd) continue
        const x0 = i * cs
        const x1 = x0 + cs

        for (let k = kStart; k <= kEnd; k++) {
          const L = k * DELTA
          const idx = (a > L ? 8 : 0) | (b > L ? 4 : 0) | (c > L ? 2 : 0) | (d > L ? 1 : 0)
          if (idx === 0 || idx === 15) continue
          const isMajor = k % MAJOR_EVERY === 0
          const buf = isMajor ? major : minor
          const lab = withLabels && isMajor

          // Puntos de corte en cada arista
          const tX = x0 + (cs * (L - a)) / (b - a)
          const rY = y0 + (cs * (L - b)) / (c - b)
          const bX = x0 + (cs * (L - d)) / (c - d)
          const lY = y0 + (cs * (L - a)) / (d - a)

          switch (idx) {
            case 1: case 14: emit(buf, lab, L, x0, lY, bX, y1); break
            case 2: case 13: emit(buf, lab, L, bX, y1, x1, rY); break
            case 3: case 12: emit(buf, lab, L, x0, lY, x1, rY); break
            case 4: case 11: emit(buf, lab, L, tX, y0, x1, rY); break
            case 6: case 9: emit(buf, lab, L, tX, y0, bX, y1); break
            case 7: case 8: emit(buf, lab, L, tX, y0, x0, lY); break
            case 5:
            case 10: {
              const centerAbove = (a + b + c + d) / 4 > L
              if ((idx === 5) === centerAbove) {
                emit(buf, lab, L, tX, y0, x0, lY)
                emit(buf, lab, L, bX, y1, x1, rY)
              } else {
                emit(buf, lab, L, tX, y0, x1, rY)
                emit(buf, lab, L, x0, lY, bX, y1)
              }
              break
            }
          }
        }
      }
    }
  }

  function strokeSegs(buf) {
    const d = buf.data
    ctx.beginPath()
    for (let i = 0; i < buf.n; i += 4) {
      ctx.moveTo(d[i], d[i + 1])
      ctx.lineTo(d[i + 2], d[i + 3])
    }
    ctx.stroke()
  }

  function drawContours(alpha, withLabels) {
    ctx.lineCap = 'round'
    ctx.lineWidth = 1
    ctx.strokeStyle = `rgba(${CYAN},${0.17 * alpha})`
    strokeSegs(minor)
    ctx.lineWidth = 1.4
    ctx.strokeStyle = `rgba(${CYAN},${0.42 * alpha})`
    strokeSegs(major)
    if (withLabels) drawLabels(alpha)
  }

  // C · Cotas sobre curvas maestras
  function drawLabels(alpha) {
    ctx.font = '500 10px "JetBrains Mono", ui-monospace, monospace'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    for (let b = 0; b < lbD.length; b++) {
      if (lbD[b] === Infinity) continue
      const o = b * 4
      const val = lbData[o + 3]
      const txt = `${val >= 0 ? '+' : '−'}${Math.abs(val).toFixed(1)}`
      const tw = ctx.measureText(txt).width
      ctx.save()
      ctx.translate(lbData[o], lbData[o + 1])
      ctx.rotate(lbData[o + 2])
      ctx.fillStyle = `rgba(8,11,16,${0.92 * Math.min(1, alpha * 1.4)})`
      ctx.fillRect(-tw / 2 - 4, -7, tw + 8, 14)
      ctx.fillStyle = `rgba(${CYAN},${0.75 * alpha})`
      ctx.fillText(txt, 0, 0.5)
      ctx.restore()
    }
  }

  // ── Flujo (Darcy) ─────────────────────────────────────────────────────────
  function updateParticles(dt, off, dOff) {
    const e = 2
    for (let i = 0; i < pCount; i++) {
      const x = px[i]
      const y = py[i]
      const wy = y + off
      const gx = (head(x + e, wy, t, well) - head(x - e, wy, t, well)) / (2 * e)
      const gy = (head(x, wy + e, t, well) - head(x, wy - e, t, well)) / (2 * e)
      let vx = -K * gx
      let vy = -K * gy
      const sp = Math.hypot(vx, vy)
      if (sp > MAX_SPEED) {
        vx *= MAX_SPEED / sp
        vy *= MAX_SPEED / sp
      }
      pvx[i] = vx
      pvy[i] = vy
      px[i] = x + vx * dt
      py[i] = y + vy * dt - dOff
      pLife[i] += dt

      const nx = px[i]
      const ny = py[i]
      let dead = pLife[i] > pMax[i] || nx < -20 || nx > w + 20 || ny < -20 || ny > h + 20
      if (!dead && well.s > 0.5) {
        const dx = nx - sx
        const dy = ny - sy
        dead = dx * dx + dy * dy < 100 // capturada por el pozo
      }
      if (dead) spawn(i)
    }
  }

  function drawParticles(alpha) {
    if (alpha <= 0.01) return
    ctx.globalCompositeOperation = 'lighter'
    ctx.lineCap = 'round'
    ctx.lineWidth = 1.5
    for (let color = 0; color < 2; color++) {
      const rgb = color ? TEAL : CYAN
      for (let bucket = 0; bucket < 4; bucket++) {
        ctx.beginPath()
        let any = false
        for (let i = 0; i < pCount; i++) {
          if (pColor[i] !== color) continue
          const f = Math.sin((Math.PI * pLife[i]) / pMax[i])
          if (Math.min(3, Math.floor(f * 4)) !== bucket) continue
          ctx.moveTo(px[i], py[i])
          ctx.lineTo(px[i] - pvx[i] * STREAK, py[i] - pvy[i] * STREAK)
          any = true
        }
        if (!any) continue
        ctx.strokeStyle = `rgba(${rgb},${((bucket + 1) / 4) * 0.85 * alpha})`
        ctx.stroke()
      }
    }
    ctx.globalCompositeOperation = 'source-over'
  }

  // A · Radio de influencia del pozo
  function drawWell(alpha) {
    if (well.s < 0.02) return
    const a = well.s * alpha
    ctx.save()
    ctx.translate(sx, sy)
    ctx.strokeStyle = `rgba(${TEAL},${0.4 * a})`
    ctx.lineWidth = 1
    ctx.setLineDash([3, 5])
    ctx.lineDashOffset = -t * 12
    ctx.beginPath()
    ctx.arc(0, 0, WELL_R * 1.6, 0, Math.PI * 2)
    ctx.stroke()
    ctx.setLineDash([])
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, WELL_R * 1.6)
    g.addColorStop(0, `rgba(${CYAN},${0.1 * a})`)
    g.addColorStop(1, `rgba(${CYAN},0)`)
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.arc(0, 0, WELL_R * 1.6, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
  }

  // ── Loop ──────────────────────────────────────────────────────────────────
  function frame(now) {
    raf = requestAnimationFrame(frame)
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60
    last = now
    t += dt
    const t0 = performance.now()

    const p = getPointerState()
    const scrollY = window.scrollY
    const off = scrollY * PARALLAX
    const dOff = off - prevOff
    prevOff = off

    // A · Pozo: sigue al cursor con suavizado
    const targetS = p.active ? 1 : 0
    if (well.s < 0.02 && targetS) {
      sx = p.x
      sy = p.y
    }
    well.s += (targetS - well.s) * Math.min(1, dt * 3)
    const follow = Math.min(1, dt * 8)
    sx += (p.x - sx) * follow
    sy += (p.y - sy) * follow
    well.x = sx
    well.y = sy + off

    // B · Profundidad según scroll
    const depth = smoothstep(0, h * 1.4, scrollY)
    const global = 1 - 0.35 * depth
    const contourAlpha = global * (1 - 0.6 * depth)
    const flowAlpha = global * (0.6 + 0.4 * depth)

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, w, h)
    computeField(off)
    contours(true)
    drawContours(contourAlpha, true)
    drawWell(global)
    updateParticles(dt, off, dOff)
    drawParticles(flowAlpha)

    // Calidad adaptativa: si el frame cuesta > 12 ms de forma sostenida, celdas más grandes
    if (performance.now() - t0 > 12) {
      if (++slowFrames > 45 && cs < 28) {
        cs += 4
        allocGrid()
        slowFrames = 0
      }
    } else if (slowFrames > 0) slowFrames--
  }

  function drawStatic() {
    well.s = 0
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, w, h)
    computeField(0)
    contours(true)
    drawContours(0.85, true)
  }

  function start() {
    if (running || reducedMotion) return
    running = true
    last = 0
    prevOff = window.scrollY * PARALLAX
    raf = requestAnimationFrame(frame)
  }

  function stop() {
    running = false
    cancelAnimationFrame(raf)
  }

  // Pausa con la pestaña oculta o con un <dialog> abierto (la lámina tapa el fondo).
  const dialogOpen = () => document.querySelector('dialog[open]') !== null
  function onVisibility() {
    if (document.hidden || dialogOpen()) stop()
    else start()
  }
  const dialogs = new MutationObserver(onVisibility)

  resize()
  window.addEventListener('resize', resize, { passive: true })
  document.addEventListener('visibilitychange', onVisibility)
  dialogs.observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['open'] })
  onVisibility()

  return {
    destroy() {
      stop()
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
      dialogs.disconnect()
      unsubscribe()
    },
  }
}
