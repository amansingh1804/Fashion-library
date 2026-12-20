import * as React from "react"
import { navigateTo } from "../utils/navigation"
import CleanDivaFigure, { DIVA_PIVOTS } from "./CleanDivaFigure"
import BrandLogo from "./BrandLogo"

export const clamp = (v: number, lo: number, hi: number): number => (v < lo ? lo : v > hi ? hi : v)

/** One semi-implicit Euler step of a damped spring toward `target`. Returns [x, v]. */
export const springStep = (
  x: number,
  v: number,
  target: number,
  k: number,
  zeta: number,
  dt: number,
): [number, number] => {
  const c = 2 * zeta * Math.sqrt(k)
  const a = k * (target - x) - c * v
  const nv = v + a * dt
  return [x + nv * dt, nv]
}

export const settled = (x: number, v: number, target: number, eps: number = 0.02): boolean =>
  Math.abs(x - target) < eps && Math.abs(v) < eps * 6

/** Echo `i` sits on a softer spring than echo `i - 1`: that lag is the trail. */
export const stiffness = (i: number): number => 200 / (1 + i * 0.5)

/** How far echo `i` fans out from the real arm, in degrees. The real arm (0) never moves. */
export const fanAngle = (i: number, step: number, spread: number, open: boolean): number =>
  open && i > 0 ? i * step * spread : 0

export const armAngle = (i: number, dir: number, step: number, spread: number, swing: number, open: boolean): number =>
  i === 0 ? 0 : clamp(dir * fanAngle(i, step, spread, open) + swing, -165, 165)

export const echoScale = (i: number, opened: number): number => 1 + i * 0.06 * clamp(opened, 0, 1)

export const pointerDrive = (nx: number, ny: number): { swing: number; spread: number } => ({
  swing: clamp((nx - 0.5) * 2, -1, 1) * 18,
  spread: clamp(1 + (0.5 - ny) * 0.5, 0.74, 1.24),
})

export const hexRgb = (hex: string): [number, number, number] | null => {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(String(hex ?? "").trim())
  if (!m) return null
  const s = m[1].length === 3 ? m[1].replace(/./g, (c) => c + c) : m[1]
  return [parseInt(s.slice(0, 2), 16), parseInt(s.slice(2, 4), 16), parseInt(s.slice(4, 6), 16)]
}

export const luma = (r: number, g: number, b: number): number => (0.299 * r + 0.587 * g + 0.114 * b) / 255

export const tone = (l: number, mid: number, k: number): number => 1 / (1 + Math.exp(-(l - mid) * k))

export const hash2 = (x: number, y: number, seed: number): number => {
  let h = (Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263) + Math.imul(seed | 0, 1442695041)) | 0
  h = Math.imul(h ^ (h >>> 13), 1274126177)
  h ^= h >>> 16
  return (h >>> 0) / 4294967296
}

export const grain = (x: number, y: number, cell: number, seed: number): number => {
  const c = cell > 1 ? cell : 1
  return 0.62 * hash2(Math.floor(x / c), Math.floor(y / c), seed) + 0.38 * hash2(x, y, seed + 7)
}

export const keyMask = (lum: Float32Array, w: number, h: number, light: boolean, thresh: number): Uint8Array => {
  const n = w * h
  const bg = new Uint8Array(n)
  const q = new Int32Array(n)
  let head = 0
  let tail = 0
  const push = (i: number) => {
    if (bg[i]) return
    if (light ? lum[i] >= thresh : lum[i] <= thresh) {
      bg[i] = 1
      q[tail++] = i
    }
  }
  for (let x = 0; x < w; x++) {
    push(x)
    push((h - 1) * w + x)
  }
  for (let y = 0; y < h; y++) {
    push(y * w)
    push(y * w + w - 1)
  }
  while (head < tail) {
    const i = q[head++]
    const x = i % w
    if (x > 0) push(i - 1)
    if (x < w - 1) push(i + 1)
    if (i >= w) push(i - w)
    if (i < n - w) push(i + w)
  }
  const m = new Uint8Array(n)
  for (let i = 0; i < n; i++) m[i] = bg[i] ? 0 : 1
  return m
}

export const dilate = (m: Uint8Array, w: number, h: number, r: number): Uint8Array => {
  const R = Math.max(0, Math.round(r))
  if (!R) return m.slice()
  const a = new Uint8Array(w * h)
  for (let y = 0; y < h; y++) {
    const row = y * w
    let last = -1e9
    for (let x = 0; x < w; x++) {
      if (m[row + x]) last = x
      if (x - last <= R) a[row + x] = 1
    }
    last = 1e9
    for (let x = w - 1; x >= 0; x--) {
      if (m[row + x]) last = x
      if (last - x <= R) a[row + x] = 1
    }
  }
  const b = new Uint8Array(w * h)
  for (let x = 0; x < w; x++) {
    let last = -1e9
    for (let y = 0; y < h; y++) {
      if (a[y * w + x]) last = y
      if (y - last <= R) b[y * w + x] = 1
    }
    last = 1e9
    for (let y = h - 1; y >= 0; y--) {
      if (a[y * w + x]) last = y
      if (last - y <= R) b[y * w + x] = 1
    }
  }
  return b
}

export const EAN_L = ["0001101", "0011001", "0010011", "0111101", "0100011", "0110001", "0101111", "0111011", "0110111", "0001011"]

export const barcodeModules = (digits: string): string => {
  const d = String(digits ?? "").replace(/\D/g, "")
  if (!d) return ""
  let m = "101"
  for (const c of d) m += EAN_L[+c]
  return m + "101"
}

export const barcodeBars = (modules: string): { x: number; w: number }[] => {
  const bars: { x: number; w: number }[] = []
  let i = 0
  while (i < modules.length) {
    if (modules[i] === "1") {
      let j = i
      while (j < modules.length && modules[j] === "1") j++
      bars.push({ x: i, w: j - i })
      i = j
    } else i++
  }
  return bars
}

export const fitScale = (textW: number, textH: number, boxW: number, boxH: number): { sx: number; sy: number } => {
  if (!(textW > 0) || !(textH > 0) || !(boxW > 0) || !(boxH > 0)) return { sx: 0, sy: 0 }
  const sx = boxW / textW
  const sy = clamp(boxH / textH, sx * 0.8, sx * 2.6)
  return { sx, sy }
}

export const figureBox = (
  w: number,
  h: number,
  aspect: number,
  headY: number,
  narrow: boolean,
): { F: number; W: number; left: number; top: number; disc: number; discTop: number; band: number } => {
  const a = aspect > 0.15 ? aspect : 0.15
  const F = Math.max(0, Math.min(h * 0.9, (w * (narrow ? 0.92 : 0.5)) / a))
  const W = F * a
  const top = h - F
  const disc = Math.min(F * 0.56, w * 0.9)
  const band = narrow ? Math.min(h * 0.44, Math.max(82, w * 0.24)) : h * 0.44
  return { F, W, left: (w - W) / 2, top, disc, discTop: top + F * clamp(headY, 0, 1) - disc / 2, band }
}

export const STORY = { head: 0, disc: 80, letter: 220, letterStep: 46, figure: 380, scan: 950, arms: 120, armStep: 70, columns: 1000, legal: 1100 }

// Preset customized directly to The Fashion Library Signature Luxe palette (--bone, --ink, and --burgundy / --gold)
const PRESETS: { [k: string]: StrobePalette } = {
  fashion: { paper: "#f6f0e8", ink: "#0d0709", accent: "#4a0e1e", figure: "#0d0709", figureLight: "#f6f0e8" },
  crimson: { paper: "#f6f0e8", ink: "#0d0709", accent: "#4a0e1e", figure: "#0d0709", figureLight: "#f6f0e8" },
  midnight: { paper: "#0d0709", ink: "#f6f0e8", accent: "#c6a36a", figure: "#0d0709", figureLight: "#f6f0e8" },
}

const DISPLAY_FONT = 'Impact, Haettenschweiler, "Franklin Gothic Medium", "Arial Narrow", "Helvetica Neue", Arial, sans-serif'
const MONO_FONT = '"DM Sans", "SFMono-Regular", Menlo, Consolas, monospace'

const DEFAULT_COLUMNS: StrobeColumn[] = [
  {
    title: "THE INDEX",
    links: [
      { label: "The Founder Films", href: "#/founder-films" },
      { label: "Brands A–Z", href: "#/brands" },
      { label: "Cities", href: "#/cities/seoul" },
      { label: "Craft Notes", href: "#/craft" },
      { label: "People of Cities", href: "#/people" },
      { label: "Shopping Guides", href: "#/shopping-guides" },
      { label: "The Journal", href: "#/journal" },
    ],
  },
  {
    title: "THE LIBRARY",
    links: [
      { label: "About Us", href: "#/about" },
      { label: "Media", href: "#/media" },
      { label: "Social", href: "#/social" },
      { label: "Contact", href: "#/contact" },
    ],
  },
  {
    title: "FOLLOW",
    links: [
      { label: "Instagram", href: "https://instagram.com", external: true },
      { label: "YouTube", href: "https://youtube.com", external: true },
      { label: "Apple Podcasts", href: "https://podcasts.apple.com", external: true },
      { label: "Substack", href: "https://substack.com", external: true },
      { label: "LinkedIn", href: "https://linkedin.com", external: true },
      { label: "Facebook", href: "https://facebook.com", external: true },
    ],
  },
  {
    title: "WRITE TO US",
    links: [
      { label: "contact@the-fashion-library.com", href: "mailto:contact@the-fashion-library.com" },
      { label: "Compose an enquiry ↗", href: "#/contact" },
    ],
  },
]

const DEFAULT_LEGAL_LINKS: StrobeLink[] = [
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Archive", href: "#" },
  { label: "Colophon", href: "#" },
]

const GESTURES = ["open", "peace", "point", "horns", "open", "fist", "peace", "point", "open", "horns"]

const SDF_CSS = `
.sdf { position: relative; isolation: isolate; width: 100%; display: grid; grid-template-rows: auto 1fr auto; overflow: hidden; background: var(--sdf-paper); color: var(--sdf-ink); font-family: var(--sdf-mono); font-size: 13px; line-height: 1.5; -webkit-font-smoothing: antialiased; }
.sdf *, .sdf *::before, .sdf *::after { box-sizing: border-box; }
.sdf[data-layout="narrow"] { grid-template-rows: auto auto auto auto; height: auto !important; min-height: 0 !important; }
.sdf-sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip: rect(0 0 0 0); white-space: nowrap; border: 0; }

.sdf-head { position: relative; z-index: 5; display: grid; grid-template-columns: 1fr auto 1fr; align-items: start; gap: 16px; padding: 22px 28px 0; min-height: 104px; }
.sdf[data-layout="narrow"] .sdf-head { padding: 14px 16px 0; min-height: 74px; gap: 8px; }
.sdf-seal { width: auto; height: 52px; display: flex; align-items: center; }
.sdf[data-layout="narrow"] .sdf-seal { height: 38px; }
.sdf-seal-ring { transform-origin: 50px 50px; }
.sdf-seal:hover .sdf-seal-ring { animation: sdf-spin 14s linear infinite; }
.sdf-seal text { font-family: var(--sdf-mono); fill: currentColor; }
.sdf-seal .sdf-seal-mark { font-family: "Instrument Serif", serif; font-weight: 400; }
.sdf-year { text-align: center; font-size: 11px; letter-spacing: 0.26em; text-transform: uppercase; padding-top: 8px; white-space: nowrap; }
.sdf-year b { font-weight: 500; display: block; font-size: 17px; letter-spacing: 0.3em; margin-top: 2px; }
.sdf-code { justify-self: end; width: 122px; text-align: right; }
.sdf[data-layout="narrow"] .sdf-code { width: 78px; max-width: 100%; }
.sdf-code svg { display: block; width: 100%; height: 34px; }
.sdf[data-layout="narrow"] .sdf-code svg { height: 26px; }
.sdf-code rect { fill: currentColor; transform-origin: 50% 100%; transform-box: fill-box; }
.sdf-code span { display: block; font-size: 10px; letter-spacing: 0.32em; margin-top: 3px; white-space: nowrap; }
.sdf[data-layout="narrow"] .sdf-code span { font-size: 8px; letter-spacing: 0.18em; }

.sdf-stage { position: relative; overflow: hidden; touch-action: pan-y; }
.sdf[data-layout="narrow"] .sdf-stage { height: clamp(430px, 118vw, 620px); }
.sdf-disc { position: absolute; z-index: 1; left: var(--sdf-disc-left, 50%); top: var(--sdf-disc-top); width: var(--sdf-disc); height: var(--sdf-disc); margin: 0; padding: 0; border: 0; border-radius: 50%; background: var(--sdf-accent); cursor: pointer; transform: translate(calc(-50% + var(--sdf-dx, 0px)), var(--sdf-dy, 0px)); transition: transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1); -webkit-tap-highlight-color: transparent; }
.sdf-disc::before { content: ""; position: absolute; inset: 0; border-radius: 50%; box-shadow: inset 0 0 0 1px var(--sdf-paper); opacity: 0; transition: opacity 0.3s; }
.sdf-disc:hover::before { opacity: 0.35; inset: 6%; }
.sdf-disc:focus-visible { outline: 2px solid var(--sdf-ink); outline-offset: 4px; }
.sdf-disc::after { content: ""; position: absolute; inset: 0; border-radius: 50%; border: 2px solid var(--sdf-accent); opacity: 0; pointer-events: none; }
.sdf-disc[data-pulse="1"]::after { animation: sdf-pulse 0.9s cubic-bezier(0.2, 0.7, 0.2, 1) both; }
.sdf-disc svg { position: absolute; inset: 0; width: 100%; height: 100%; border-radius: 50%; pointer-events: none; }

.sdf-band { position: absolute; z-index: 2; left: 0; right: 0; bottom: 0; height: var(--sdf-band); background: var(--sdf-ink); overflow: hidden; }
.sdf-word { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
.sdf-word text { font-family: var(--sdf-display); font-weight: 900; font-size: 100px; fill: var(--sdf-accent); }
.sdf-word .sdf-measure { visibility: hidden; }
.sdf-let { transform-box: fill-box; transform-origin: 50% 85%; }
.sdf-word-lens { opacity: 0; transition: opacity 0.4s; }
.sdf-band[data-lens="1"] .sdf-word-lens { opacity: 1; }

.sdf-photo { position: absolute; z-index: 3; inset: 0; width: 100%; height: 100%; max-width: none; pointer-events: none; display: block; }
.sdf-figure { position: absolute; z-index: 3; left: 50%; bottom: 0; height: var(--sdf-fig); width: calc(var(--sdf-fig) * 0.5859); transform: translateX(-50%); pointer-events: none; }
.sdf-figure svg { display: block; width: 100%; height: 100%; overflow: visible; }

.sdf-flank { position: absolute; z-index: 4; top: 10px; display: grid; grid-auto-flow: column; gap: 36px; }
.sdf-flank-l { left: 28px; }
.sdf-flank-r { right: 28px; text-align: right; }
.sdf[data-layout="mid"] .sdf-flank { grid-auto-flow: row; gap: 22px; }
.sdf-cols { position: relative; z-index: 2; background: transparent; color: var(--sdf-ink); display: grid; grid-template-columns: repeat(4, 1fr); gap: 26px 28px; padding: 36px 32px 40px; }
.sdf[data-layout="narrow"] .sdf-cols { grid-template-columns: 1fr 1fr; gap: 24px 20px; padding: 24px 20px 32px; }
@media (max-width: 640px) {
  .sdf-cols { grid-template-columns: 1fr 1fr !important; gap: 22px 16px !important; padding: 24px 16px 32px !important; }
  .sdf-head { padding: 14px 16px 0 !important; }
}
.sdf-col h3 { margin: 0 0 16px; font-size: 11px; font-weight: 700; letter-spacing: 0.22em; text-transform: uppercase; color: #8a6d3b; font-family: "DM Sans", sans-serif; }
.sdf[data-layout="narrow"] .sdf-col h3, @media (max-width: 640px) { .sdf-col h3 { margin-bottom: 10px; font-size: 10px; } }
.sdf-col ul { list-style: none; margin: 0; padding: 0; display: grid; gap: 10px; }
.sdf-col a { color: #181512; text-decoration: none; font-size: 15px; font-weight: 500; font-family: "Instrument Serif", serif; letter-spacing: 0.01em; background-image: linear-gradient(#4a0e1e, #4a0e1e); background-repeat: no-repeat; background-size: 0 1.5px; background-position: 0 100%; transition: background-size 0.3s cubic-bezier(0.2, 0.8, 0.2, 1), color 0.2s; padding-bottom: 2px; }
.sdf[data-layout="narrow"] .sdf-col a, @media (max-width: 640px) { .sdf-col a { font-size: 13.5px; } }
.sdf-flank-r .sdf-col a { background-position: 100% 100%; }
.sdf-col a:hover, .sdf-col a:focus-visible { background-size: 100% 1.5px; color: #4a0e1e; outline: none; }

.sdf-legal { position: relative; z-index: 2; display: flex; align-items: center; justify-content: space-between; gap: 18px; min-height: 56px; padding: 0 28px; background: var(--sdf-ink); color: var(--sdf-paper); font-size: 11px; letter-spacing: 0.08em; }
.sdf[data-layout="narrow"] .sdf-legal { flex-wrap: wrap; padding: 14px 18px; gap: 10px 18px; }
.sdf-legal::before { content: ""; position: absolute; left: 0; right: 0; top: 0; height: 1px; background: var(--sdf-paper); opacity: 0.18; }
.sdf-floor { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
.sdf-floor line { stroke: var(--sdf-paper); stroke-width: 1; opacity: 0.16; vector-effect: non-scaling-stroke; }
.sdf-legal > :not(.sdf-floor) { position: relative; white-space: nowrap; }
.sdf-legal-links { display: flex; gap: 18px; margin: 0; padding: 0; list-style: none; }
.sdf-legal a { color: inherit; text-decoration: none; opacity: 0.78; transition: opacity 0.2s, color 0.2s; }
.sdf-legal a:hover, .sdf-legal a:focus-visible { opacity: 1; color: var(--sdf-accent); outline: none; }
.sdf-top { display: inline-flex; align-items: center; gap: 10px; margin: 0; padding: 0; border: 0; background: none; color: inherit; font: inherit; letter-spacing: inherit; text-transform: uppercase; cursor: pointer; }
.sdf-top svg { width: 14px; height: 14px; transition: transform 0.35s cubic-bezier(0.2, 0.8, 0.2, 1); }
.sdf-top:hover svg, .sdf-top:focus-visible svg { transform: translateY(-3px); }
.sdf-top:hover, .sdf-top:focus-visible { color: var(--sdf-accent); outline: none; }
.sdf-top:focus-visible, .sdf-legal a:focus-visible, .sdf-col a:focus-visible { box-shadow: 0 0 0 2px var(--sdf-accent); border-radius: 2px; }

.sdf-grain { position: absolute; inset: 0; z-index: 8; width: 100%; height: 100%; pointer-events: none; mix-blend-mode: overlay; opacity: var(--sdf-grain); }

.sdf[data-seen="0"] .sdf-ent, .sdf[data-seen="0"] .sdf-let, .sdf[data-seen="0"] .sdf-code rect { opacity: 0; }
.sdf[data-seen="1"] .sdf-ent { animation: sdf-up 0.7s cubic-bezier(0.2, 0.8, 0.2, 1) both; animation-delay: var(--d); }
.sdf[data-seen="1"] .sdf-ent-disc { animation: sdf-rise 1s cubic-bezier(0.16, 1, 0.3, 1) both; animation-delay: var(--d); }
.sdf[data-seen="1"] .sdf-ent-fig { animation: sdf-print 0.75s cubic-bezier(0.4, 0, 0.2, 1) backwards; animation-delay: var(--d); }
.sdf[data-seen="1"] .sdf-let { animation: sdf-stamp 0.55s cubic-bezier(0.16, 1.3, 0.3, 1) both; animation-delay: var(--d); }
.sdf[data-seen="1"] .sdf-code rect { animation: sdf-bar 0.5s cubic-bezier(0.2, 0.8, 0.2, 1) both; animation-delay: var(--d); }

@keyframes sdf-up { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: none; } }
@keyframes sdf-rise { from { opacity: 0; transform: translate(-50%, 6%) scale(0.72); } to { opacity: 1; transform: translate(-50%, 0) scale(1); } }
@keyframes sdf-print { from { clip-path: inset(-40% -80% 100% -80%); } to { clip-path: inset(-40% -80% 0 -80%); } }
@keyframes sdf-stamp { from { opacity: 0; transform: scale(1.28) translateY(-3%); } 55% { opacity: 1; } to { opacity: 1; transform: none; } }
@keyframes sdf-bar { from { opacity: 0; transform: scaleY(0); } to { opacity: 1; transform: none; } }
@keyframes sdf-spin { to { transform: rotate(360deg); } }
@keyframes sdf-pulse { from { opacity: 0.9; transform: scale(1); } to { opacity: 0; transform: scale(1.5); } }

@media (prefers-reduced-motion: reduce) {
  .sdf .sdf-ent, .sdf .sdf-ent-disc, .sdf .sdf-ent-fig, .sdf .sdf-let, .sdf .sdf-code rect { animation: none !important; opacity: 1 !important; transform: none !important; clip-path: none !important; }
  .sdf .sdf-ent-disc { transform: translate(-50%, 0) !important; }
  .sdf-disc { transition: none; }
  .sdf-seal:hover .sdf-seal-ring { animation: none; }
  .sdf-disc[data-pulse="1"]::after { animation: none; }
}
`

function useReducedMotion(): boolean {
  const [reduced, setReduced] = React.useState(false)
  React.useEffect(() => {
    if (typeof matchMedia === "undefined") return
    const mq = matchMedia("(prefers-reduced-motion: reduce)")
    const on = () => setReduced(mq.matches)
    on()
    mq.addEventListener("change", on)
    return () => mq.removeEventListener("change", on)
  }, [])
  return reduced
}

function Hand(props: { x: number; y: number; dx: number; dy: number; gesture: string; color: string }) {
  const { x, y, dx, dy, gesture, color } = props
  const len = Math.hypot(dx, dy) || 1
  const ux = dx / len
  const uy = dy / len
  const base = Math.atan2(uy, ux)
  const px = x + ux * 9
  const py = y + uy * 9
  let fingers: number[] = []
  let flen = 19
  let palm = 9.5
  let thumb: [number, number] | null = [-80, 13]
  if (gesture === "open") fingers = [-38, -13, 12, 36]
  else if (gesture === "peace") {
    fingers = [-15, 15]
    flen = 20
    thumb = [-76, 10]
  } else if (gesture === "point") {
    fingers = [0]
    flen = 21
    thumb = [-76, 11]
  } else if (gesture === "horns") {
    fingers = [-36, 36]
    flen = 19
    thumb = [-76, 10]
  } else {
    palm = 11.5
    thumb = [-62, 7]
  }
  const deg = Math.PI / 180
  const line = (a: number, l: number, key: string) => (
    <line
      key={key}
      x1={px}
      y1={py}
      x2={px + Math.cos(base + a * deg) * l}
      y2={py + Math.sin(base + a * deg) * l}
      stroke={color}
      strokeWidth={5}
      strokeLinecap="round"
    />
  )
  return (
    <g>
      <circle cx={px} cy={py} r={palm} fill={color} />
      {fingers.map((a, i) => line(a, flen, "f" + i))}
      {thumb ? line(thumb[0], thumb[1], "t") : null}
    </g>
  )
}

function Arm(props: { gesture: string; color: string }) {
  const c = props.color
  return (
    <g>
      <path d="M158 268 L100 192" stroke={c} strokeWidth={21} strokeLinecap="round" fill="none" />
      <path d="M100 192 L128 112" stroke={c} strokeWidth={17} strokeLinecap="round" fill="none" />
      <circle cx={100} cy={192} r={10.5} fill={c} />
      <Hand x={128} y={112} dx={22} dy={-36} gesture={props.gesture} color={c} />
    </g>
  )
}

const GOWN = "M156 346 C 150 430, 62 600, 26 790 Q 200 814 374 790 C 338 600, 250 430, 244 346 Z"

type ArmRefs = { l: (SVGGElement | null)[]; r: (SVGGElement | null)[] }

function Figure(props: { id: string; arms: number; color: string; light: string; mark: string; refs: ArmRefs }) {
  const { id, arms, color, light, mark, refs } = props
  const n = Math.max(0, Math.min(10, Math.round(arms)))
  const echoes: number[] = []
  for (let i = n; i >= 1; i--) echoes.push(i)
  const lace = id + "-lace"
  const dots = id + "-dots"
  const folds = id + "-folds"
  const hem = id + "-hem"
  const round = id + "-round"
  const faceR = id + "-face"
  return (
    <svg viewBox="0 0 400 820" aria-hidden="true" focusable="false">
      <defs>
        <pattern id={lace} width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M12 0 L24 12 L12 24 L0 12 Z" fill="none" stroke={light} strokeWidth="0.8" opacity="0.55" />
          <g fill={light} opacity="0.8">
            <ellipse cx="12" cy="7.6" rx="1.7" ry="3.4" />
            <ellipse cx="12" cy="16.4" rx="1.7" ry="3.4" />
            <ellipse cx="7.6" cy="12" rx="3.4" ry="1.7" />
            <ellipse cx="16.4" cy="12" rx="3.4" ry="1.7" />
            <circle cx="12" cy="12" r="1.1" fill={color} />
            <circle cx="0" cy="0" r="1.3" />
            <circle cx="24" cy="0" r="1.3" />
            <circle cx="0" cy="24" r="1.3" />
            <circle cx="24" cy="24" r="1.3" />
            <circle cx="12" cy="0" r="0.7" />
            <circle cx="0" cy="12" r="0.7" />
            <circle cx="24" cy="12" r="0.7" />
            <circle cx="12" cy="24" r="0.7" />
          </g>
        </pattern>
        <pattern id={dots} width="5" height="5" patternUnits="userSpaceOnUse">
          <circle cx="2.5" cy="2.5" r="1.05" fill={color} opacity="0.5" />
        </pattern>
        <linearGradient id={folds} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#9a9a9a" />
          <stop offset="0.1" stopColor="#fff" />
          <stop offset="0.2" stopColor="#8a8a8a" />
          <stop offset="0.32" stopColor="#fff" />
          <stop offset="0.44" stopColor="#6e6e6e" />
          <stop offset="0.55" stopColor="#f4f4f4" />
          <stop offset="0.66" stopColor="#7a7a7a" />
          <stop offset="0.78" stopColor="#fff" />
          <stop offset="0.9" stopColor="#5e5e5e" />
          <stop offset="1" stopColor="#8a8a8a" />
        </linearGradient>
        <mask id={folds + "m"} maskUnits="userSpaceOnUse" x="0" y="0" width="400" height="820">
          <rect x="0" y="300" width="400" height="520" fill={"url(#" + folds + ")"} />
        </mask>
        <linearGradient id={hem} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity="0" />
          <stop offset="0.7" stopColor={color} stopOpacity="0" />
          <stop offset="1" stopColor={color} stopOpacity="0.55" />
        </linearGradient>
        <radialGradient id={round} cx="0.42" cy="0.4" r="0.72">
          <stop offset="0" stopColor={color} stopOpacity="0" />
          <stop offset="0.6" stopColor={color} stopOpacity="0.05" />
          <stop offset="1" stopColor={color} stopOpacity="0.5" />
        </radialGradient>
        <radialGradient id={faceR} cx="0.4" cy="0.35" r="0.75">
          <stop offset="0" stopColor={color} stopOpacity="0" />
          <stop offset="0.7" stopColor={color} stopOpacity="0.04" />
          <stop offset="1" stopColor={color} stopOpacity="0.42" />
        </radialGradient>
      </defs>

      <g>
        {echoes.map((i) => (
          <g key={"l" + i} ref={(el) => (refs.l[i] = el)} transform="rotate(0 158 268)">
            <Arm gesture={GESTURES[i % GESTURES.length]} color={color} />
          </g>
        ))}
        <g transform="matrix(-1 0 0 1 400 0)">
          {echoes.map((i) => (
            <g key={"r" + i} ref={(el) => (refs.r[i] = el)} transform="rotate(0 158 268)">
              <Arm gesture={GESTURES[(i + 2) % GESTURES.length]} color={color} />
            </g>
          ))}
        </g>
      </g>

      <path d={GOWN} fill={color} />
      <path d={GOWN} fill={"url(#" + lace + ")"} mask={"url(#" + folds + "m)"} />
      <path d={GOWN} fill={"url(#" + hem + ")"} />

      <path d="M163 298 C 158 318, 158 334, 162 350 L 238 350 C 242 334, 242 318, 237 298 Z" fill={light} />
      <path d="M163 298 C 158 318, 158 334, 162 350 L 238 350 C 242 334, 242 318, 237 298 Z" fill={"url(#" + dots + ")"} />
      <path d="M163 298 C 158 318, 158 334, 162 350 L 238 350 C 242 334, 242 318, 237 298 Z" fill={"url(#" + round + ")"} />
      <path d="M155 340 Q 200 352 245 340 L 246 352 Q 200 364 154 352 Z" fill={color} />
      <circle cx="200" cy="348" r="7.5" fill="none" stroke={light} strokeWidth="2.4" />
      <circle cx="200" cy="348" r="2" fill={light} />

      <path d="M148 262 Q 200 248 252 262 L 249 304 Q 200 316 151 304 Z" fill={color} />
      <circle cx="200" cy="282" r="15" fill={light} />
      <circle cx="200" cy="282" r="11.5" fill="none" stroke={color} strokeWidth="1.2" />
      <text x="200" y="287.5" textAnchor="middle" fontSize="14" fontWeight="900" fontFamily={DISPLAY_FONT} fill={color}>
        {mark}
      </text>

      <rect x="189" y="236" width="22" height="32" fill={light} />
      <rect x="189" y="236" width="22" height="32" fill={"url(#" + dots + ")"} />
      <path d="M189 240 Q 200 266 211 240 L 211 268 L 189 268 Z" fill={color} opacity="0.3" />
      <circle cx="200" cy="170" r="9.5" fill={color} />
      <ellipse cx="200" cy="194" rx="29" ry="25" fill={color} />
      <ellipse cx="200" cy="213" rx="25" ry="31" fill={light} />
      <ellipse cx="200" cy="213" rx="25" ry="31" fill={"url(#" + dots + ")"} opacity="0.55" />
      <ellipse cx="200" cy="213" rx="25" ry="31" fill={"url(#" + faceR + ")"} />
      <path d="M175 208 Q 178 184 200 182 Q 222 184 225 208 Q 215 194 200 193 Q 185 194 175 208 Z" fill={color} />
      <g fill={color}>
        <rect x="176" y="202" width="21" height="12.5" rx="5.5" />
        <rect x="203" y="202" width="21" height="12.5" rx="5.5" />
        <rect x="196" y="206" width="8" height="2.2" />
        <rect x="170" y="205" width="7" height="2" />
        <rect x="223" y="205" width="7" height="2" />
      </g>
      <path d="M192.5 233.5 Q 200 238.5 207.5 233.5 Q 200 231.5 192.5 233.5 Z" fill={color} opacity="0.85" />

      <g ref={(el) => (refs.l[0] = el)} transform="rotate(0 158 268)">
        <Arm gesture="open" color={color} />
      </g>
      <g transform="matrix(-1 0 0 1 400 0)">
        <g ref={(el) => (refs.r[0] = el)} transform="rotate(0 158 268)">
          <Arm gesture="open" color={color} />
        </g>
      </g>
    </svg>
  )
}

function Seal(props: { id: string; text: string; mark: string }) {
  return (
    <div className="sdf-seal flex items-center justify-start">
      <img
        src="/brand-logo-official.png"
        alt="The Fashion Library"
        className="h-10 md:h-12 w-auto max-w-[200px] object-contain object-left select-none pointer-events-auto"
      />
    </div>
  )
}

function Barcode(props: { digits: string; seen: boolean }) {
  const modules = barcodeModules(props.digits)
  const bars = barcodeBars(modules)
  const w = Math.max(1, modules.length)
  return (
    <div className="sdf-code" aria-hidden="true">
      <svg viewBox={"0 0 " + w + " 40"} preserveAspectRatio="none" focusable="false">
        {bars.map((b, i) => (
          <rect key={i} x={b.x} y={0} width={b.w} height={40} style={{ ["--d" as string]: STORY.head + 120 + i * 18 + "ms" }} />
        ))}
      </svg>
      <span>{props.digits.replace(/\D/g, "")}</span>
    </div>
  )
}

function Wordmark(props: { id: string; word: string; font: string; w: number; h: number; grit: number; lensRef: React.MutableRefObject<SVGRadialGradientElement | null>; run: number }) {
  const { id, word, font, w, h, grit, lensRef, run } = props
  const measureRef = React.useRef(null as SVGTextElement | null)
  const [layout, setLayout] = React.useState({ adv: [] as number[], bx: 0, by: 0, bw: 0, bh: 0 })
  const letters = Array.from(word)

  React.useLayoutEffect(() => {
    const el = measureRef.current
    if (!el) return
    const measure = () => {
      try {
        const cv = typeof document !== "undefined" ? document.createElement("canvas") : null
        const ctx = cv ? cv.getContext("2d") : null
        if (ctx && "actualBoundingBoxAscent" in ctx.measureText("A")) {
          ctx.font = "900 100px " + font
          const mw = ctx.measureText(word)
          const adv: number[] = []
          for (const ch of letters) adv.push(ctx.measureText(ch).width)
          if (mw.actualBoundingBoxAscent > 0) {
            setLayout({
              adv,
              bx: -mw.actualBoundingBoxLeft,
              by: -mw.actualBoundingBoxAscent,
              bw: mw.actualBoundingBoxLeft + mw.actualBoundingBoxRight,
              bh: mw.actualBoundingBoxAscent + mw.actualBoundingBoxDescent,
            })
            return
          }
        }
        const box = el.getBBox()
        const adv: number[] = []
        for (let i = 0; i < letters.length; i++) adv.push(el.getSubStringLength(i, 1))
        setLayout({ adv, bx: box.x, by: box.y + box.height * 0.2, bw: box.width, bh: box.height * 0.72 })
      } catch {}
    }
    measure()
    if (typeof document !== "undefined" && (document as { fonts?: { ready?: Promise<unknown> } }).fonts?.ready) {
      let alive = true
      ;(document as unknown as { fonts: { ready: Promise<unknown> } }).fonts.ready.then(() => alive && measure())
      return () => {
        alive = false
      }
    }
  }, [word, font])

  const pad = Math.max(8, w * 0.012)
  const track = -2.5
  const total = layout.adv.reduce((a, b) => a + b, 0) + track * Math.max(0, letters.length - 1)
  const inkW = layout.bw > 0 ? Math.min(total, layout.bw + track * Math.max(0, letters.length - 1)) : total
  const { sx, sy } = fitScale(inkW, layout.bh, w - pad * 2, h * 0.98)
  const ready = sx > 0 && sy > 0 && w > 0 && h > 0
  const ty = h * 1.05 - (layout.by + layout.bh) * sy
  const tx = pad - layout.bx * sx
  const grit1 = id + "-grit"
  const lensG = id + "-lensg"
  const lensM = id + "-lens"
  const g = clamp(grit, 0, 1)
  const fq = clamp(320 / Math.max(1, h), 1, 2.2)
  const speck = 0.2 + g * 0.14
  const streak = 0.07 + g * 0.09
  let x = 0
  const placed = letters.map((ch, i) => {
    const lx = x
    x += (layout.adv[i] || 0) + track
    return { ch, x: lx, i }
  })
  const glyphs = (cls: string) =>
    placed.map((p) => (
      <text key={run + ":" + p.i} className={cls} x={p.x} y={0} style={{ ["--d" as string]: STORY.letter + p.i * STORY.letterStep + "ms" }}>
        {p.ch}
      </text>
    ))
  return (
    <svg className="sdf-word" viewBox={"0 0 " + Math.max(1, w) + " " + Math.max(1, h)} aria-hidden="true" focusable="false">
      <defs>
        <filter id={grit1} x="-2%" y="-5%" width="104%" height="110%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency={(0.028 * fq).toFixed(4)} numOctaves="2" seed="3" result="warp" />
          <feDisplacementMap in="SourceGraphic" in2="warp" scale={(2 + g * 6) / fq} xChannelSelector="R" yChannelSelector="G" result="rag" />
          <feTurbulence type="fractalNoise" baseFrequency={(0.55 * fq).toFixed(3)} numOctaves="2" seed="11" result="fine" />
          <feColorMatrix in="fine" type="matrix" values={"0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 30 " + (-30 * speck).toFixed(3)} result="specks" />
          <feComposite in="rag" in2="specks" operator="in" result="cut1" />
          <feTurbulence type="fractalNoise" baseFrequency={(0.01 * fq).toFixed(4) + " " + (0.45 * fq).toFixed(3)} numOctaves="3" seed="17" result="long" />
          <feColorMatrix in="long" type="matrix" values={"0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 30 " + (-30 * streak).toFixed(3)} result="streaks" />
          <feComposite in="cut1" in2="streaks" operator="in" />
        </filter>
        <radialGradient id={lensG} gradientUnits="userSpaceOnUse" cx="-1000" cy="-1000" r={Math.max(90, h * 0.42)} ref={lensRef}>
          <stop offset="0" stopColor="#fff" stopOpacity="1" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.7" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id={lensM} maskUnits="userSpaceOnUse" x="0" y="0" width={Math.max(1, w)} height={Math.max(1, h)}>
          <rect x="0" y="0" width={Math.max(1, w)} height={Math.max(1, h)} fill={"url(#" + lensG + ")"} />
        </mask>
      </defs>
      <text ref={measureRef} className="sdf-measure" x="0" y="0">
        {word}
      </text>
      {ready ? (
        <g filter={"url(#" + grit1 + ")"}>
          <g transform={"translate(" + tx + " " + ty + ") scale(" + sx + " " + sy + ")"}>{glyphs("sdf-let")}</g>
        </g>
      ) : null}
      {ready ? (
        <g className="sdf-word-lens" mask={"url(#" + lensM + ")"}>
          <g transform={"translate(" + tx + " " + ty + ") scale(" + sx + " " + sy + ")"}>{glyphs("sdf-let sdf-let-solid")}</g>
        </g>
      ) : null}
    </svg>
  )
}

function Column(props: { col: StrobeColumn }) {
  const { col } = props
  return (
    <div className="sdf-col">
      <h3>{col.title}</h3>
      <ul>
        {col.links.map((l, i) => (
          <li key={i}>
            <a
              href={l.href || "#"}
              target={l.external ? "_blank" : undefined}
              rel={l.external ? "noreferrer" : undefined}
              onClick={(e) => {
                if (!l.external && l.href && !l.href.startsWith("mailto:") && l.href !== "#") {
                  e.preventDefault()
                  navigateTo(l.href)
                }
              }}
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

type Sim = {
  l: { x: number; v: number }[]
  r: { x: number; v: number }[]
  swing: number
  spread: number
  openAt: number
  scanAt: number
  raf: number
  last: number
  visible: boolean
  reduced: boolean
  step: number
  n: number
}

type Copy = {
  fig: HTMLCanvasElement
  arms: { dir: number; px: number; py: number; ox: number; oy: number; gens: HTMLCanvasElement[] }[]
  pad: number
  dpr: number
  F: number
}

const SCAN_MS = 1150

function printCopy(img: HTMLImageElement, cfg: StrobeFigure, F: number, dpr: number, inkHex: string, paperHex: string, gens: number): Copy | null {
  const ink = hexRgb(inkHex) || [11, 11, 13]
  const paper = hexRgb(paperHex) || [232, 223, 208]
  const crop = cfg.crop || [0, 0, 1, 1]
  const nw = img.naturalWidth
  const nh = img.naturalHeight
  if (!nw || !nh) return null
  const sx = crop[0] * nw
  const sy = crop[1] * nh
  const cw = (crop[2] - crop[0]) * nw
  const ch = (crop[3] - crop[1]) * nh
  const H = Math.max(2, Math.round(F * dpr))
  const W = Math.max(2, Math.round((H * cw) / ch))
  const pad = Math.ceil(5 * dpr)
  const TW = W + pad * 2
  const TH = H + pad * 2
  const light = cfg.backdrop !== "dark"
  const work = document.createElement("canvas")
  work.width = TW
  work.height = TH
  const wx = work.getContext("2d", { willReadFrequently: true })
  if (!wx) return null
  wx.fillStyle = light ? "#fff" : "#000"
  wx.fillRect(0, 0, TW, TH)
  wx.drawImage(img, sx, sy, cw, ch, pad, pad, W, H)
  let src: ImageData
  try {
    src = wx.getImageData(0, 0, TW, TH)
  } catch {
    return null
  }
  const n = TW * TH
  const lum = new Float32Array(n)
  for (let i = 0, j = 0; i < n; i++, j += 4) lum[i] = luma(src.data[j], src.data[j + 1], src.data[j + 2])
  const mask = keyMask(lum, TW, TH, light, light ? 0.92 : 0.08)
  const rim = dilate(mask, TW, TH, 2.6 * dpr)
  const cell = 1.4 * dpr
  const mid = cfg.tone ?? 0.46
  const k = 11

  const paint = (x0: number, y0: number, w: number, h: number, bias: number, seed: number): HTMLCanvasElement => {
    const c = document.createElement("canvas")
    c.width = Math.max(1, w)
    c.height = Math.max(1, h)
    const cx = c.getContext("2d")
    if (!cx) return c
    const out = cx.createImageData(c.width, c.height)
    const d = out.data
    for (let y = 0; y < h; y++) {
      const yy = y + y0
      if (yy < 0 || yy >= TH) continue
      for (let x = 0; x < w; x++) {
        const xx = x + x0
        if (xx < 0 || xx >= TW) continue
        const i = yy * TW + xx
        const o = (y * w + x) * 4
        if (mask[i]) {
          const t = tone(lum[i], mid + bias, k)
          const col = t > grain(xx, yy, cell, seed) ? paper : ink
          d[o] = col[0]
          d[o + 1] = col[1]
          d[o + 2] = col[2]
          d[o + 3] = 255
        } else if (rim[i]) {
          d[o] = paper[0]
          d[o + 1] = paper[1]
          d[o + 2] = paper[2]
          d[o + 3] = 255
        }
      }
    }
    cx.putImageData(out, 0, 0)
    return c
  }

  const fig = paint(0, 0, TW, TH, 0, 3)
  const toPx = (p: [number, number]): [number, number] => [pad + ((p[0] - crop[0]) / (crop[2] - crop[0])) * W, pad + ((p[1] - crop[1]) / (crop[3] - crop[1])) * H]
  const headX = toPx(cfg.head || [0.5, 0.2])[0]
  const arms = (cfg.arms || []).map((arm) => {
    const pts = arm.outline.map(toPx)
    const [px, py] = toPx(arm.pivot)
    let x0 = Infinity
    let y0 = Infinity
    let x1 = -Infinity
    let y1 = -Infinity
    for (const [x, y] of pts) {
      x0 = Math.min(x0, x)
      y0 = Math.min(y0, y)
      x1 = Math.max(x1, x)
      y1 = Math.max(y1, y)
    }
    const r = Math.ceil(3 * dpr)
    x0 = Math.max(0, Math.floor(x0) - r)
    y0 = Math.max(0, Math.floor(y0) - r)
    x1 = Math.min(TW, Math.ceil(x1) + r)
    y1 = Math.min(TH, Math.ceil(y1) + r)
    const list: HTMLCanvasElement[] = [fig]
    for (let g = 1; g <= gens; g++) {
      const c = paint(x0, y0, x1 - x0, y1 - y0, 0.018 * g, 11 + g * 17)
      const cx = c.getContext("2d")
      if (cx) {
        cx.globalCompositeOperation = "destination-in"
        cx.beginPath()
        pts.forEach(([x, y], q) => (q ? cx.lineTo(x - x0, y - y0) : cx.moveTo(x - x0, y - y0)))
        cx.closePath()
        cx.fill()
      }
      list.push(c)
    }
    return { dir: px < headX ? -1 : 1, px, py, ox: x0, oy: y0, gens: list }
  })
  return { fig, arms, pad, dpr, F }
}

const easeInOut = (t: number): number => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)

function PhotoFigure(props: {
  cfg: StrobeFigure
  box: { F: number; W: number; left: number; top: number }
  w: number
  h: number
  ink: string
  paper: string
  gens: number
  sim: React.MutableRefObject<Sim>
  drawRef: React.MutableRefObject<((now: number) => void) | null>
  onState: (s: "ready" | "error") => void
  wake: () => void
}) {
  const { cfg, box, w, h, ink, paper, gens, sim, drawRef, onState, wake } = props
  const canvasRef = React.useRef(null as HTMLCanvasElement | null)
  const [img, setImg] = React.useState(null as HTMLImageElement | null)
  const copy = React.useRef(null as Copy | null)
  const boxRef = React.useRef(box)
  boxRef.current = box

  React.useEffect(() => {
    let alive = true
    const im = new Image()
    im.crossOrigin = "anonymous"
    im.decoding = "async"
    im.onload = () => alive && setImg(im)
    im.onerror = () => alive && onState("error")
    im.src = cfg.src
    return () => {
      alive = false
      im.onload = null
      im.onerror = null
    }
  }, [cfg.src])

  const draw = React.useCallback((now: number) => {
    const cv = canvasRef.current
    const cp = copy.current
    if (!cv || !cp) return
    const ctx = cv.getContext("2d")
    if (!ctx) return
    const s = sim.current
    const dpr = cp.dpr
    const b = boxRef.current
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.clearRect(0, 0, cv.width, cv.height)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    const k = b.F / cp.F
    const ox = b.left - (cp.pad / dpr) * k
    const oy = b.top - (cp.pad / dpr) * k
    const p = s.reduced || s.scanAt < 0 ? 1 : clamp((now - s.scanAt) / SCAN_MS, 0, 1)
    const reveal = b.top + b.F * 1.02 * easeInOut(p)
    ctx.save()
    ctx.beginPath()
    ctx.rect(0, 0, cv.width / dpr, reveal)
    ctx.clip()
    for (let a = 0; a < cp.arms.length; a++) {
      const arm = cp.arms[a]
      const st = arm.dir < 0 ? s.l : s.r
      const px = ox + (arm.px / dpr) * k
      const py = oy + (arm.py / dpr) * k
      for (let i = Math.min(arm.gens.length - 1, s.n); i >= 1; i--) {
        const ang = st[i] ? st[i].x : 0
        const opened = Math.abs(ang) / Math.max(1, i * s.step * 0.6)
        if (Math.abs(ang) < 0.4) continue
        const spr = arm.gens[i]
        const sc = echoScale(i, opened) * k
        ctx.save()
        ctx.translate(px, py)
        ctx.rotate((ang * Math.PI) / 180)
        ctx.scale(sc, sc)
        ctx.drawImage(spr, (arm.ox - arm.px) / dpr, (arm.oy - arm.py) / dpr, spr.width / dpr, spr.height / dpr)
        ctx.restore()
      }
    }
    ctx.drawImage(cp.fig, ox, oy, (cp.fig.width / dpr) * k, (cp.fig.height / dpr) * k)
    ctx.restore()
    if (p > 0 && p < 1) {
      const x0 = b.left - b.W * 0.9
      const x1 = b.left + b.W * 1.9
      const g = ctx.createLinearGradient(0, reveal - 34, 0, reveal + 10)
      const pc = hexRgb(paper) || [232, 223, 208]
      const rgba = (a: number) => "rgba(" + pc[0] + "," + pc[1] + "," + pc[2] + "," + a + ")"
      g.addColorStop(0, rgba(0))
      g.addColorStop(0.75, rgba(0.55))
      g.addColorStop(0.9, rgba(0.95))
      g.addColorStop(1, rgba(0))
      ctx.fillStyle = g
      ctx.fillRect(x0, reveal - 34, x1 - x0, 44)
    }
  }, [paper, sim])

  React.useEffect(() => {
    if (!img || !(box.F > 40)) return
    const dpr = Math.min(2, typeof devicePixelRatio === "number" && devicePixelRatio > 0 ? devicePixelRatio : 1)
    const cp = copy.current
    if (cp && Math.abs(cp.F - box.F) / cp.F < 0.06 && cp.dpr === dpr && (cp as Copy & { key?: string }).key === ink + paper + gens) return
    const t = setTimeout(
      () => {
        const next = printCopy(img, cfg, box.F, dpr, ink, paper, gens)
        if (!next) {
          onState("error")
          return
        }
        ;(next as Copy & { key?: string }).key = ink + paper + gens
        const first = !copy.current
        copy.current = next
        if (first) onState("ready")
        draw(typeof performance !== "undefined" ? performance.now() : 0)
        wake()
      },
      copy.current ? 140 : 0,
    )
    return () => clearTimeout(t)
  }, [img, box.F, ink, paper, gens])

  React.useLayoutEffect(() => {
    const cv = canvasRef.current
    if (!cv) return
    const dpr = Math.min(2, typeof devicePixelRatio === "number" && devicePixelRatio > 0 ? devicePixelRatio : 1)
    cv.width = Math.max(1, Math.round(w * dpr))
    cv.height = Math.max(1, Math.round(h * dpr))
    draw(typeof performance !== "undefined" ? performance.now() : 0)
  }, [w, h, box.F, box.left, draw])

  React.useEffect(() => {
    drawRef.current = draw
    return () => {
      if (drawRef.current === draw) drawRef.current = null
    }
  }, [draw, drawRef])

  return <canvas ref={canvasRef} className="sdf-photo" role="img" aria-label={cfg.alt || ""} />
}

const DEFAULT_FIGURE: StrobeFigure = {
  src: "data:image/webp;base64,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",
  alt: "The Fashion Library Strobe Figure",
  ratio: 1000 / 1499,
  crop: [0.29, 0.045, 0.71, 0.845],
  head: [0.47, 0.215],
  backdrop: "light",
  arms: [
    {
      pivot: [0.342, 0.188],
      outline: [[0.312, 0.19], [0.328, 0.15], [0.4, 0.088], [0.45, 0.055], [0.5, 0.058], [0.518, 0.074], [0.505, 0.096], [0.46, 0.106], [0.405, 0.135], [0.362, 0.188], [0.345, 0.21]],
    },
    {
      pivot: [0.668, 0.19],
      outline: [[0.698, 0.185], [0.672, 0.138], [0.62, 0.098], [0.565, 0.068], [0.515, 0.068], [0.498, 0.088], [0.53, 0.104], [0.58, 0.122], [0.628, 0.162], [0.652, 0.205], [0.68, 0.212]],
    },
  ],
}

const DRAWN = { aspect: 600 / 1024, head: 0.22 }

export default function StrobeDivaFooter({
  wordmark = "THE FASHION LIBRARY",
  mark = "TFL",
  sealText = "The Fashion Library · Lagos · Paris · London ·",
  established = "2019",
  barcode = "2019082025",
  columns = DEFAULT_COLUMNS,
  copyright = "© 2025 THE FASHION LIBRARY",
  legalLinks = DEFAULT_LEGAL_LINKS,
  backToTop = true,
  onBackToTop,
  figure = null,
  arms = 5,
  fanStep = 17,
  preset = "fashion",
  palette,
  grit = 0.55,
  grain: grainAmount = 0.14,
  interactive = true,
  labels,
  fontFamily = DISPLAY_FONT,
  monoFamily = MONO_FONT,
  height = "100svh",
  className = "",
}: StrobeDivaFooterProps) {
  const pal = { ...(PRESETS[preset] || PRESETS.fashion), ...(palette || {}) }
  const text = {
    established: "EST.",
    backToTop: "Back to top",
    replay: "Replay the entrance",
    ...(labels || {}),
  }
  const initial = mark ?? (wordmark.trim().charAt(0) || "T").toUpperCase()
  const reduced = useReducedMotion()
  const uid = React.useId().replace(/[^a-zA-Z0-9]/g, "")
  const id = "sdf" + uid
  const echoes = Math.max(0, Math.min(10, Math.round(arms)))

  const rootRef = React.useRef(null as HTMLElement | null)
  const stageRef = React.useRef(null as HTMLDivElement | null)
  const bandRef = React.useRef(null as HTMLDivElement | null)
  const discRef = React.useRef(null as HTMLButtonElement | null)
  const lensRef = React.useRef(null as SVGRadialGradientElement | null)
  const armRefs = React.useRef({ l: [], r: [] } as ArmRefs)
  const drawRef = React.useRef(null as ((now: number) => void) | null)

  const [layout, setLayout] = React.useState("wide")
  const [size, setSize] = React.useState({ w: 0, h: 0 })
  const [seen, setSeen] = React.useState(false)
  const [run, setRun] = React.useState(0)
  const [pulse, setPulse] = React.useState(0)
  const [photo, setPhoto] = React.useState(figure ? "loading" : "none")

  React.useEffect(() => setPhoto(figure ? "loading" : "none"), [figure?.src])

  React.useLayoutEffect(() => {
    const root = rootRef.current
    const stage = stageRef.current
    if (!root || !stage) return
    const measure = () => {
      const w = root.clientWidth
      setLayout(w < 720 ? "narrow" : w < 1040 ? "mid" : "wide")
      setSize({ w: stage.clientWidth, h: stage.clientHeight })
    }
    measure()
    if (typeof ResizeObserver === "undefined") return
    const ro = new ResizeObserver(measure)
    ro.observe(root)
    ro.observe(stage)
    return () => ro.disconnect()
  }, [])

  React.useEffect(() => {
    const root = rootRef.current
    if (!root) return
    if (typeof IntersectionObserver === "undefined") {
      setSeen(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setSeen(true)
      },
      { threshold: 0.15 },
    )
    io.observe(root)
    return () => io.disconnect()
  }, [])

  const narrow = layout === "narrow"
  const usePhoto = !!figure && photo !== "error"
  const crop = figure?.crop || [0, 0, 1, 1]
  const ratio = figure?.ratio || 2 / 3
  const aspect = usePhoto ? ((crop[2] - crop[0]) * ratio) / (crop[3] - crop[1]) : DRAWN.aspect
  const headY = usePhoto ? ((figure?.head?.[1] ?? 0.2) - crop[1]) / (crop[3] - crop[1]) : DRAWN.head
  const headX = usePhoto ? ((figure?.head?.[0] ?? 0.5) - crop[0]) / (crop[2] - crop[0]) : 0.5
  const m = figureBox(size.w, size.h, aspect, headY, narrow)
  const discLeft = m.left + m.W * headX

  const sim = React.useRef({ l: [], r: [], swing: 0, spread: 1, openAt: -1, scanAt: -1, raf: 0, last: 0, visible: true, reduced: false, step: fanStep, n: echoes } as Sim)
  sim.current.reduced = reduced
  sim.current.step = fanStep
  sim.current.n = echoes

  const wake = React.useCallback(() => {
    const s = sim.current
    if (s.raf || typeof requestAnimationFrame === "undefined") return
    s.last = 0
    const frame = (now: number) => {
      s.raf = 0
      const dt = s.last ? Math.min(0.05, (now - s.last) / 1000) : 1 / 60
      s.last = now
      const refs = armRefs.current
      let moving = false
      for (let i = 0; i <= s.n; i++) {
        const open = s.openAt >= 0 && now >= s.openAt + i * STORY.armStep
        const tl = armAngle(i, -1, s.step, s.spread, s.swing, open)
        const tr = armAngle(i, 1, s.step, s.spread, s.swing, open)
        if (!s.l[i]) s.l[i] = { x: 0, v: 0 }
        if (!s.r[i]) s.r[i] = { x: 0, v: 0 }
        if (s.reduced) {
          s.l[i] = { x: tl, v: 0 }
          s.r[i] = { x: tr, v: 0 }
        } else {
          const k = stiffness(i)
          let a = s.l[i]
          let b = s.r[i]
          for (let q = 0; q < 3; q++) {
            const la = springStep(a.x, a.v, tl, k, 0.72, dt / 3)
            const lb = springStep(b.x, b.v, tr, k, 0.72, dt / 3)
            a = { x: la[0], v: la[1] }
            b = { x: lb[0], v: lb[1] }
          }
          s.l[i] = a
          s.r[i] = b
        }
        if (!settled(s.l[i].x, s.l[i].v, tl) || !settled(s.r[i].x, s.r[i].v, tr)) moving = true
        if (s.openAt >= 0 && now < s.openAt + i * STORY.armStep) moving = true
        const gl = refs.l[i]
        const gr = refs.r[i]
        if (gl) gl.setAttribute("transform", "rotate(" + s.l[i].x.toFixed(3) + " " + DIVA_PIVOTS.lx + " " + DIVA_PIVOTS.ly + ")")
        if (gr) gr.setAttribute("transform", "rotate(" + s.r[i].x.toFixed(3) + " " + DIVA_PIVOTS.rx + " " + DIVA_PIVOTS.ry + ")")
      }
      if (s.scanAt >= 0 && !s.reduced && now < s.scanAt + SCAN_MS + 40) moving = true
      if (s.openAt < 0 && s.scanAt >= 0 && now < s.scanAt + SCAN_MS) moving = true
      if (drawRef.current) drawRef.current(now)
      if (moving && s.visible) s.raf = requestAnimationFrame(frame)
    }
    s.raf = requestAnimationFrame(frame)
  }, [])

  React.useEffect(() => {
    if (!seen) return
    if (usePhoto && photo !== "ready") return
    const s = sim.current
    const now = typeof performance !== "undefined" ? performance.now() : 0
    if (reduced) {
      s.scanAt = -1
      s.openAt = now
    } else {
      s.scanAt = now + (run ? 60 : STORY.figure)
      s.openAt = usePhoto ? s.scanAt + SCAN_MS * 0.78 : now + STORY.figure + 440
    }
    wake()
    const t = setTimeout(wake, Math.max(0, s.scanAt - now))
    const t2 = setTimeout(wake, Math.max(0, s.openAt - now))
    return () => {
      clearTimeout(t)
      clearTimeout(t2)
    }
  }, [seen, run, reduced, photo, usePhoto, wake])

  React.useEffect(() => {
    const root = rootRef.current
    if (!root || typeof IntersectionObserver === "undefined") return
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) {
        sim.current.visible = e.isIntersecting
        if (e.isIntersecting) wake()
      }
    })
    io.observe(root)
    return () => io.disconnect()
  }, [wake])

  React.useEffect(() => {
    const s = sim.current
    return () => {
      if (s.raf) cancelAnimationFrame(s.raf)
      s.raf = 0
    }
  }, [])

  React.useEffect(() => {
    const stage = stageRef.current
    const band = bandRef.current
    if (!stage || !band || !interactive) return
    const onMove = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect()
      if (r.width <= 0 || r.height <= 0) return
      const nx = (e.clientX - r.left) / r.width
      const ny = (e.clientY - r.top) / r.height
      const d = pointerDrive(nx, ny)
      sim.current.swing = d.swing
      sim.current.spread = d.spread
      wake()
      const disc = discRef.current
      if (disc && !sim.current.reduced) {
        disc.style.setProperty("--sdf-dx", ((0.5 - nx) * r.width * 0.03).toFixed(1) + "px")
        disc.style.setProperty("--sdf-dy", ((0.5 - ny) * r.height * 0.03).toFixed(1) + "px")
      }
      const b = band.getBoundingClientRect()
      const g = lensRef.current
      const inside = e.clientY >= b.top && e.clientY <= b.bottom
      if (g) {
        g.setAttribute("cx", (e.clientX - b.left).toFixed(1))
        g.setAttribute("cy", (e.clientY - b.top).toFixed(1))
      }
      band.setAttribute("data-lens", inside ? "1" : "0")
    }
    const onLeave = () => {
      sim.current.swing = 0
      sim.current.spread = 1
      wake()
      const disc = discRef.current
      if (disc) {
        disc.style.setProperty("--sdf-dx", "0px")
        disc.style.setProperty("--sdf-dy", "0px")
      }
      band.setAttribute("data-lens", "0")
    }
    stage.addEventListener("pointermove", onMove)
    stage.addEventListener("pointerleave", onLeave)
    return () => {
      stage.removeEventListener("pointermove", onMove)
      stage.removeEventListener("pointerleave", onLeave)
    }
  }, [interactive, wake])

  const replay = () => {
    const s = sim.current
    s.openAt = -1
    for (const a of s.l) {
      a.x = 0
      a.v = 0
    }
    for (const a of s.r) {
      a.x = 0
      a.v = 0
    }
    setPulse((p) => p + 1)
    setRun((r) => r + 1)
    setSeen(true)
  }

  const toTop = () => {
    if (onBackToTop) onBackToTop()
    else if (typeof window !== "undefined") window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" })
  }

  const style = {
    "--sdf-paper": pal.paper,
    "--sdf-ink": pal.ink,
    "--sdf-accent": pal.accent,
    "--sdf-display": fontFamily,
    "--sdf-mono": monoFamily,
    "--sdf-grain": String(clamp(grainAmount, 0, 1)),
    height,
    minHeight: "680px",
  } as React.CSSProperties

  const stageStyle = {
    "--sdf-fig": m.F.toFixed(1) + "px",
    "--sdf-disc": m.disc.toFixed(1) + "px",
    "--sdf-disc-top": m.discTop.toFixed(1) + "px",
    "--sdf-disc-left": discLeft.toFixed(1) + "px",
    "--sdf-band": m.band.toFixed(1) + "px",
  } as React.CSSProperties

  const delay = (ms: number) => ({ ["--d" as string]: ms + "ms" }) as React.CSSProperties
  const left = columns.slice(0, Math.ceil(columns.length / 2))
  const right = columns.slice(Math.ceil(columns.length / 2))
  const floorLines: number[] = []
  for (let x = -60; x <= 160; x += 11) floorLines.push(x)

  return (
    <footer
      ref={rootRef}
      className={"sdf " + className}
      style={style}
      data-layout={layout}
      data-seen={seen ? "1" : "0"}
      aria-label={wordmark + " footer"}
      id="footer"
    >
      <style dangerouslySetInnerHTML={{ __html: SDF_CSS }} />

      <div className="sdf-head">
        <div className="sdf-ent" style={delay(STORY.head)}>
          <Seal id={id} text={sealText} mark={initial} />
        </div>
        <div className="sdf-year sdf-ent" style={delay(STORY.head + 60)}>
          {text.established}
          <b>{established}</b>
        </div>
        <Barcode digits={barcode} seen={seen} />
      </div>

      <div ref={stageRef} className="sdf-stage" style={stageStyle}>
        <button
          key={"disc" + run}
          ref={discRef}
          type="button"
          className="sdf-disc sdf-ent-disc"
          style={delay(STORY.disc)}
          data-pulse={pulse > 0 ? "1" : "0"}
          aria-label={text.replay}
          onClick={replay}
        >
          <svg aria-hidden="true" focusable="false">
            <filter id={id + "-sun"} x="0" y="0" width="100%" height="100%">
              <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="5" stitchTiles="stitch" />
              <feColorMatrix type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 0.6 -0.2" />
            </filter>
            <rect width="100%" height="100%" fill={pal.ink} filter={"url(#" + id + "-sun)"} opacity="0.28" />
          </svg>
        </button>

        <div ref={bandRef} className="sdf-band" data-lens="0">
          <Wordmark id={id} word={wordmark} font={fontFamily} w={size.w} h={m.band} grit={grit} lensRef={lensRef} run={run} />
        </div>

        {usePhoto && figure ? (
          <PhotoFigure
            cfg={figure}
            box={m}
            w={size.w}
            h={size.h}
            ink={pal.figure}
            paper={pal.figureLight}
            gens={echoes}
            sim={sim}
            drawRef={drawRef}
            onState={(st) => setPhoto(st)}
            wake={wake}
          />
        ) : (
          <div key={"fig" + run} className="sdf-figure sdf-ent-fig" style={delay(STORY.figure)}>
            <CleanDivaFigure id={id} arms={echoes} color={pal.figure} light={pal.figureLight} mark={initial} refs={armRefs.current} />
          </div>
        )}

        {!narrow ? (
          <>
            <nav className="sdf-flank sdf-flank-l sdf-ent" style={delay(STORY.columns)} aria-label="Footer links">
              {left.map((c, i) => (
                <Column key={i} col={c} />
              ))}
            </nav>
            <nav className="sdf-flank sdf-flank-r sdf-ent" style={delay(STORY.columns + 80)} aria-label="More footer links">
              {right.map((c, i) => (
                <Column key={i} col={c} />
              ))}
            </nav>
          </>
        ) : null}
      </div>

      {narrow ? (
        <nav className="sdf-cols" aria-label="Footer links">
          {columns.map((c, i) => (
            <Column key={i} col={c} />
          ))}
        </nav>
      ) : null}

      <div className="sdf-legal">
        <svg className="sdf-floor" viewBox="0 0 100 10" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          {floorLines.map((x) => (
            <line key={x} x1="50" y1="-34" x2={x} y2="10" />
          ))}
        </svg>
        <span className="sdf-ent" style={delay(STORY.legal)}>
          {copyright}
        </span>
        {legalLinks.length ? (
          <ul className="sdf-legal-links sdf-ent" style={delay(STORY.legal + 60)}>
            {legalLinks.map((l, i) => (
              <li key={i}>
                <a href={l.href || "#"}>{l.label}</a>
              </li>
            ))}
          </ul>
        ) : null}
        {backToTop ? (
          <button type="button" className="sdf-top sdf-ent" style={delay(STORY.legal + 120)} onClick={toTop}>
            {text.backToTop}
            <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
              <path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        ) : null}
      </div>

      <p className="sdf-sr">{wordmark}</p>

      <svg className="sdf-grain" aria-hidden="true" focusable="false">
        <filter id={id + "-grain"} x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="9" stitchTiles="stitch" />
          <feColorMatrix type="matrix" values="0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 0 0.5  0 0 0 1 0" />
        </filter>
        <rect width="100%" height="100%" filter={"url(#" + id + "-grain)"} />
      </svg>
    </footer>
  )
}

export type StrobeLink = { label: string; href?: string; external?: boolean }
export type StrobeColumn = { title: string; links: StrobeLink[] }
export type StrobePalette = {
  paper: string
  ink: string
  accent: string
  figure: string
  figureLight: string
}
export type StrobeLabels = { established: string; backToTop: string; replay: string }

export type StrobeFigure = {
  src: string
  alt?: string
  ratio?: number
  crop?: [number, number, number, number]
  head?: [number, number]
  backdrop?: "light" | "dark"
  tone?: number
  arms?: { pivot: [number, number]; outline: [number, number][] }[]
}

export type StrobeDivaFooterProps = {
  wordmark?: string
  mark?: string
  sealText?: string
  established?: string
  barcode?: string
  columns?: StrobeColumn[]
  copyright?: string
  legalLinks?: StrobeLink[]
  backToTop?: boolean
  onBackToTop?: () => void
  figure?: StrobeFigure | null
  arms?: number
  fanStep?: number
  preset?: "fashion" | "crimson" | "midnight"
  palette?: Partial<StrobePalette>
  grit?: number
  grain?: number
  interactive?: boolean
  labels?: Partial<StrobeLabels>
  fontFamily?: string
  monoFamily?: string
  height?: string
  className?: string
}
