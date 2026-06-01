import { Link } from 'react-router-dom'

export default function Logo({ light = false, className = '' }) {
  return (
    <Link to="/" className={`group flex items-center gap-3 ${className}`}>
      <span className="relative grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-navy-700 to-navy-900 shadow-md ring-1 ring-gold-400/40">
        <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden>
          <path
            d="M12 3c-.7 0-1.3.6-1.3 1.3V8H7.3C6.6 8 6 8.6 6 9.3s.6 1.3 1.3 1.3h3.4v8.7c0 .7.6 1.3 1.3 1.3s1.3-.6 1.3-1.3v-8.7h3.4c.7 0 1.3-.6 1.3-1.3S17.4 8 16.7 8h-3.4V4.3C13.3 3.6 12.7 3 12 3z"
            fill="#d4af37"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-lg font-extrabold tracking-tight ${
            light ? 'text-white' : 'text-navy-900'
          }`}
        >
          WR Soepratman
        </span>
        <span
          className={`text-[10px] font-semibold uppercase tracking-[0.22em] ${
            light ? 'text-gold-300' : 'text-gold-600'
          }`}
        >
          Samarinda · SD · SMP · SMA
        </span>
      </span>
    </Link>
  )
}
