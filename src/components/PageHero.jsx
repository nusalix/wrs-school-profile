import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { Eyebrow } from './ui/Primitives'

/* Reusable inner-page hero band with breadcrumb. */
export default function PageHero({ eyebrow, title, desc, crumbs = [] }) {
  return (
    <section className="relative overflow-hidden gradient-navy pb-16 pt-32 sm:pb-20 sm:pt-40">
      <div className="pattern-grid absolute inset-0 opacity-40" />
      <div
        className="animate-float-slow absolute -right-20 top-10 h-72 w-72 rounded-full bg-gold-400/10 blur-3xl"
        aria-hidden
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <nav className="mb-6 flex flex-wrap items-center gap-1.5 text-xs font-medium text-navy-100/60">
          <Link to="/" className="hover:text-gold-300">
            Beranda
          </Link>
          {crumbs.map((c) => (
            <span key={c} className="flex items-center gap-1.5">
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="text-gold-300">{c}</span>
            </span>
          ))}
        </nav>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {eyebrow && <Eyebrow light>{eyebrow}</Eyebrow>}
          <h1 className="mt-4 max-w-3xl font-display text-4xl font-extrabold leading-[1.05] text-white text-balance sm:text-5xl md:text-6xl">
            {title}
          </h1>
          {desc && (
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-navy-100/75 sm:text-lg">
              {desc}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  )
}
