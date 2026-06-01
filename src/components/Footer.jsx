import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Clock, Camera, ArrowUpRight } from 'lucide-react'
import Logo from './Logo'
import { yayasan, jenjang } from '../data/site'

export default function Footer() {
  const c = yayasan.contact
  return (
    <footer className="relative mt-24 overflow-hidden gradient-navy text-navy-100">
      <div className="pattern-grid absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo light />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-navy-100/70">
              {yayasan.description}
            </p>
            <div className="mt-5 flex gap-2">
              {yayasan.motto.map((m) => (
                <span
                  key={m}
                  className="rounded-full border border-gold-400/30 px-3 py-1 text-xs font-semibold text-gold-300"
                >
                  {m}
                </span>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-white">
              Jelajahi
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                ['/', 'Beranda'],
                ['/profil', 'Profil & Sejarah'],
                ['/guru', 'Guru & Staf'],
                ['/ppdb', 'PPDB 2026/2027'],
                ['/berita', 'Berita'],
                ['/galeri', 'Galeri'],
                ['/kontak', 'Kontak'],
              ].map(([to, label]) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="text-navy-100/70 transition-colors hover:text-gold-300"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-white">
              Jenjang
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm">
              {jenjang.map((j) => (
                <li key={j.slug}>
                  <Link
                    to={`/jenjang/${j.slug}`}
                    className="flex items-center gap-2 text-navy-100/70 transition-colors hover:text-gold-300"
                  >
                    {j.level}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest text-white">
              Hubungi Kami
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-navy-100/70">
              <li className="flex gap-3">
                <MapPin className="h-5 w-5 shrink-0 text-gold-400" />
                {c.address}
              </li>
              <li className="flex gap-3">
                <Phone className="h-5 w-5 shrink-0 text-gold-400" />
                {c.phone} · WA {c.whatsappLabel}
              </li>
              <li className="flex gap-3">
                <Mail className="h-5 w-5 shrink-0 text-gold-400" />
                {c.email}
              </li>
              <li className="flex gap-3">
                <Clock className="h-5 w-5 shrink-0 text-gold-400" />
                {c.hours}
              </li>
              <li>
                <a
                  href={c.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 inline-flex items-center gap-2 rounded-full border border-white/20 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/10"
                >
                  <Camera className="h-4 w-4" /> Instagram
                  <ArrowUpRight className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-navy-100/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {yayasan.name}. Semua hak dilindungi.
          </p>
          <p className="text-center sm:text-right">
            Website demo · dibuat untuk presentasi profil sekolah & PPDB.
          </p>
        </div>
      </div>
    </footer>
  )
}
