import { Link } from 'react-router-dom'

/* Section wrapper with consistent vertical rhythm + max width */
export function Section({ children, className = '', id }) {
  return (
    <section id={id} className={`px-5 sm:px-8 ${className}`}>
      <div className="mx-auto max-w-7xl">{children}</div>
    </section>
  )
}

/* Small eyebrow label above headings */
export function Eyebrow({ children, light = false }) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.25em] ${
        light ? 'text-gold-300' : 'text-gold-600'
      }`}
    >
      <span className="h-px w-6 bg-gold-400" />
      {children}
    </span>
  )
}

/* Section heading block */
export function SectionHeading({ eyebrow, title, desc, light = false, center = false }) {
  return (
    <div className={`max-w-2xl ${center ? 'mx-auto text-center' : ''}`}>
      {eyebrow && (
        <div className={center ? 'flex justify-center' : ''}>
          <Eyebrow light={light}>{eyebrow}</Eyebrow>
        </div>
      )}
      <h2
        className={`mt-4 font-display text-3xl font-bold leading-tight text-balance sm:text-4xl md:text-[2.7rem] ${
          light ? 'text-white' : 'text-navy-900'
        }`}
      >
        {title}
      </h2>
      {desc && (
        <p
          className={`mt-4 text-base leading-relaxed sm:text-lg ${
            light ? 'text-navy-100/80' : 'text-navy-600/80'
          }`}
        >
          {desc}
        </p>
      )}
    </div>
  )
}

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-gold-300/50 disabled:opacity-50 disabled:cursor-not-allowed'

const sizes = {
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
}

const variants = {
  gold: 'bg-gold-400 text-navy-900 shadow-[0_12px_30px_-10px_rgba(212,175,55,0.7)] hover:bg-gold-300 hover:-translate-y-0.5',
  navy: 'bg-navy-900 text-white hover:bg-navy-800 hover:-translate-y-0.5 shadow-soft',
  outline:
    'border border-navy-200 text-navy-800 hover:border-navy-900 hover:bg-navy-900 hover:text-white',
  ghostLight:
    'border border-white/30 text-white hover:bg-white hover:text-navy-900',
}

export function Button({
  children,
  to,
  href,
  variant = 'gold',
  size = 'md',
  className = '',
  ...rest
}) {
  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`
  if (to)
    return (
      <Link to={to} className={cls} {...rest}>
        {children}
      </Link>
    )
  if (href)
    return (
      <a href={href} className={cls} {...rest}>
        {children}
      </a>
    )
  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  )
}

/* Decorative cross / chip badge */
export function Pill({ children, className = '', ...rest }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full bg-gold-100 px-3 py-1 text-xs font-semibold text-gold-700 ${className}`}
      {...rest}
    >
      {children}
    </span>
  )
}
