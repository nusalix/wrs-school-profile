import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  Send,
  Check,
  Camera,
} from 'lucide-react'
import PageHero from '../components/PageHero'
import { Section } from '../components/ui/Primitives'
import Reveal from '../components/ui/Reveal'
import { Button } from '../components/ui/Primitives'
import { yayasan } from '../data/site'

const field =
  'w-full rounded-xl border border-navy-200 bg-white px-4 py-3 text-sm outline-none transition-all placeholder:text-navy-300 focus:border-navy-600 focus:ring-4 focus:ring-navy-100'

export default function Kontak() {
  const c = yayasan.contact
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ nama: '', email: '', pesan: '' })

  const items = [
    { icon: MapPin, label: 'Alamat', value: c.address },
    { icon: Phone, label: 'Telepon', value: c.phone },
    { icon: MessageCircle, label: 'WhatsApp', value: c.whatsappLabel },
    { icon: Mail, label: 'Email', value: c.email },
    { icon: Clock, label: 'Jam Operasional', value: c.hours },
  ]

  const wa = `https://wa.me/${c.whatsapp}`
  const mapsSrc = `https://www.google.com/maps?q=${encodeURIComponent(c.mapsQuery)}&output=embed`

  return (
    <>
      <PageHero
        eyebrow="Hubungi Kami"
        title="Mari terhubung"
        desc="Punya pertanyaan tentang sekolah atau PPDB? Tim kami dengan senang hati membantu."
        crumbs={['Kontak']}
      />

      <Section className="pt-12 sm:pt-16">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr]">
          {/* info + form */}
          <Reveal>
            <div className="space-y-3">
              {items.map((it) => (
                <div
                  key={it.label}
                  className="flex items-start gap-4 rounded-2xl border border-navy-100 bg-white p-5 shadow-soft"
                >
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-navy-900 text-gold-300">
                    <it.icon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-gold-600">
                      {it.label}
                    </p>
                    <p className="mt-0.5 text-sm font-medium leading-relaxed text-navy-800">
                      {it.value}
                    </p>
                  </div>
                </div>
              ))}
              <div className="flex gap-3 pt-1">
                <Button href={wa} variant="gold" className="flex-1">
                  <MessageCircle className="h-4 w-4" /> Chat WhatsApp
                </Button>
                <Button href={c.instagram} variant="outline" className="flex-1">
                  <Camera className="h-4 w-4" /> Instagram
                </Button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-navy-100 bg-white p-7 shadow-card sm:p-8">
              <h3 className="font-display text-2xl font-bold text-navy-900">
                Kirim pesan
              </h3>
              <p className="mt-1 text-sm text-navy-500">
                Isi formulir dan tim kami akan merespons secepatnya.
              </p>

              {sent ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-6 flex flex-col items-center rounded-2xl bg-emerald-50 px-6 py-10 text-center"
                >
                  <span className="grid h-14 w-14 place-items-center rounded-full bg-emerald-500 text-white">
                    <Check className="h-7 w-7" />
                  </span>
                  <p className="mt-4 font-display text-lg font-bold text-emerald-900">
                    Pesan terkirim, terima kasih!
                  </p>
                  <p className="mt-1 text-sm text-emerald-700">
                    Ini demo tanpa server — pesan tidak benar-benar dikirim, namun
                    alurnya siap dihubungkan ke email/WhatsApp panitia.
                  </p>
                  <button
                    onClick={() => {
                      setSent(false)
                      setForm({ nama: '', email: '', pesan: '' })
                    }}
                    className="mt-4 text-sm font-semibold text-emerald-700 underline"
                  >
                    Kirim pesan lain
                  </button>
                </motion.div>
              ) : (
                <form
                  className="mt-6 space-y-4"
                  onSubmit={(e) => {
                    e.preventDefault()
                    setSent(true)
                  }}
                >
                  <input
                    required
                    className={field}
                    placeholder="Nama lengkap"
                    value={form.nama}
                    onChange={(e) => setForm({ ...form, nama: e.target.value })}
                  />
                  <input
                    required
                    type="email"
                    className={field}
                    placeholder="Email / No. WhatsApp"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                  />
                  <textarea
                    required
                    rows={5}
                    className={field}
                    placeholder="Tulis pesan Anda…"
                    value={form.pesan}
                    onChange={(e) => setForm({ ...form, pesan: e.target.value })}
                  />
                  <Button variant="navy" className="w-full" size="lg">
                    <Send className="h-4 w-4" /> Kirim Pesan
                  </Button>
                </form>
              )}
            </div>
          </Reveal>
        </div>

        {/* map */}
        <Reveal>
          <div className="mt-8 overflow-hidden rounded-3xl border border-navy-100 shadow-soft">
            <iframe
              title="Lokasi WR Soepratman Samarinda"
              src={mapsSrc}
              className="h-[380px] w-full"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </Reveal>
      </Section>
    </>
  )
}
