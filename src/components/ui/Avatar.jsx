/* Initials avatar in a deterministic gradient — no external image needed. */

const PALETTE = [
  ['#1f3a6b', '#0b2447'],
  ['#0f766e', '#134e4a'],
  ['#1d4ed8', '#1e3a8a'],
  ['#b45309', '#7c2d12'],
  ['#7a2230', '#4c0519'],
  ['#5b21b6', '#3b0764'],
]

const TITLE_RE =
  /^(dra|drs|dr|prof|s\.?pd|m\.?pd|s\.?ag|s\.?kom|s\.?si|s\.?e|st|ir)\.?$/i

function initials(name) {
  const words = name
    .replace(/,.*$/, '') // drop everything after a comma (degrees)
    .split(/\s+/)
    .filter((w) => w && !TITLE_RE.test(w))
  const picks = words.slice(0, 2).map((w) => w[0])
  return (picks.join('') || name[0] || '?').toUpperCase()
}

function hash(str) {
  let h = 0
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) >>> 0
  return h
}

export default function Avatar({ name, accent, size = 56, className = '' }) {
  const [a, b] = accent
    ? [accent, accent]
    : PALETTE[hash(name) % PALETTE.length]
  return (
    <span
      className={`grid shrink-0 place-items-center rounded-2xl font-display font-extrabold text-white shadow-md ${className}`}
      style={{
        width: size,
        height: size,
        fontSize: size * 0.36,
        background: `linear-gradient(135deg, ${a}, ${b})`,
      }}
      aria-hidden
    >
      {initials(name)}
    </span>
  )
}
