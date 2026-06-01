import { useState, useEffect } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X, ChevronDown, GraduationCap } from 'lucide-react'
import Logo from './Logo'
import { Button } from './ui/Primitives'
import { jenjang } from '../data/site'

const links = [
  { to: '/', label: 'Beranda' },
  { to: '/profil', label: 'Profil' },
  { to: '/guru', label: 'Guru & Staf' },
  { to: '/berita', label: 'Berita' },
  { to: '/galeri', label: 'Galeri' },
  { to: '/kontak', label: 'Kontak' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [jOpen, setJOpen] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
    setJOpen(false)
  }, [pathname])

  const onHome = pathname === '/'
  // transparent navbar only on home hero before scroll
  const transparent = onHome && !scrolled

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        transparent
          ? 'bg-transparent py-4'
          : 'bg-ivory/90 py-2.5 shadow-soft backdrop-blur-lg'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <Logo light={transparent} />

        {/* desktop */}
        <div className="hidden items-center gap-1 lg:flex">
          {links.slice(0, 3).map((l) => (
            <NavItem key={l.to} {...l} transparent={transparent} />
          ))}

          {/* Jenjang dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setJOpen(true)}
            onMouseLeave={() => setJOpen(false)}
          >
            <button
              className={`flex items-center gap-1 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                transparent
                  ? 'text-white/90 hover:text-white'
                  : 'text-navy-700 hover:text-navy-900'
              }`}
            >
              Jenjang <ChevronDown className="h-4 w-4" />
            </button>
            <AnimatePresence>
              {jOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.18 }}
                  className="absolute left-1/2 top-full w-72 -translate-x-1/2 pt-3"
                >
                  <div className="overflow-hidden rounded-2xl border border-navy-100 bg-white p-2 shadow-card">
                    {jenjang.map((j) => (
                      <NavLink
                        key={j.slug}
                        to={`/jenjang/${j.slug}`}
                        className="flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-navy-50"
                      >
                        <span
                          className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg text-xs font-bold text-white"
                          style={{ background: j.accent }}
                        >
                          {j.code}
                        </span>
                        <span>
                          <span className="block text-sm font-semibold text-navy-900">
                            {j.level}
                          </span>
                          <span className="block text-xs text-navy-500">
                            {j.tagline}
                          </span>
                        </span>
                      </NavLink>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {links.slice(3).map((l) => (
            <NavItem key={l.to} {...l} transparent={transparent} />
          ))}

          <Button to="/ppdb" variant="gold" className="ml-3">
            <GraduationCap className="h-4 w-4" /> Daftar PPDB
          </Button>
        </div>

        {/* mobile toggle */}
        <button
          onClick={() => setOpen((v) => !v)}
          className={`grid h-11 w-11 place-items-center rounded-xl lg:hidden ${
            transparent ? 'text-white' : 'text-navy-900'
          }`}
          aria-label="Menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>

      {/* mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden lg:hidden"
          >
            <div className="mx-4 mt-3 rounded-2xl border border-navy-100 bg-white p-4 shadow-card">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  className={({ isActive }) =>
                    `block rounded-xl px-4 py-3 text-sm font-medium ${
                      isActive ? 'bg-navy-50 text-navy-900' : 'text-navy-700'
                    }`
                  }
                >
                  {l.label}
                </NavLink>
              ))}
              <div className="my-2 border-t border-navy-100" />
              <p className="px-4 pb-1 pt-2 text-[10px] font-bold uppercase tracking-widest text-gold-600">
                Jenjang
              </p>
              {jenjang.map((j) => (
                <NavLink
                  key={j.slug}
                  to={`/jenjang/${j.slug}`}
                  className="flex items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium text-navy-700"
                >
                  <span
                    className="grid h-7 w-7 place-items-center rounded-md text-[10px] font-bold text-white"
                    style={{ background: j.accent }}
                  >
                    {j.code}
                  </span>
                  {j.level}
                </NavLink>
              ))}
              <Button to="/ppdb" variant="gold" className="mt-3 w-full">
                <GraduationCap className="h-4 w-4" /> Daftar PPDB
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

function NavItem({ to, label, transparent }) {
  return (
    <NavLink
      to={to}
      end={to === '/'}
      className={({ isActive }) =>
        `relative rounded-full px-4 py-2 text-sm font-medium transition-colors ${
          transparent
            ? isActive
              ? 'text-white'
              : 'text-white/85 hover:text-white'
            : isActive
              ? 'text-navy-900'
              : 'text-navy-700 hover:text-navy-900'
        }`
      }
    >
      {({ isActive }) => (
        <>
          {label}
          {isActive && (
            <motion.span
              layoutId="nav-underline"
              className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-gold-400"
            />
          )}
        </>
      )}
    </NavLink>
  )
}
