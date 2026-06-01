import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  GraduationCap,
  Phone,
  Quote,
  ChevronRight,
  Sparkles,
  CheckCircle2,
  BadgeCheck,
  Star,
} from 'lucide-react'
import { Section, SectionHeading, Button, Pill } from '../components/ui/Primitives'
import Reveal, { Stagger, StaggerItem } from '../components/ui/Reveal'
import Icon from '../components/ui/Icon'
import Img from '../components/ui/Img'
import Marquee from '../components/Marquee'
import { yayasan, jenjang, sambutan, news, prestasi } from '../data/site'

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <div className="pt-16 sm:pt-24">
        <Marquee items={prestasi} />
      </div>
      <Values />
      <JenjangSection />
      <SambutanSection />
      <NewsSection />
      <CTA />
    </>
  )
}

/* ----------------------------- HERO ----------------------------- */
function Hero() {
  const h = yayasan.hero
  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden gradient-navy">
      {/* faint full-bleed background image for atmosphere */}
      <Img
        src={h.second}
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-[0.12] mix-blend-luminosity"
      />
      <div className="absolute inset-0 gradient-navy opacity-90" />
      <div className="pattern-grid absolute inset-0 opacity-50" />
      <div
        className="animate-float-slow absolute -right-32 top-1/4 h-[28rem] w-[28rem] rounded-full bg-gold-400/15 blur-3xl"
        aria-hidden
      />
      <div
        className="absolute -left-20 bottom-0 h-80 w-80 rounded-full bg-navy-400/20 blur-3xl"
        aria-hidden
      />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-5 pb-24 pt-32 sm:px-8 lg:grid-cols-[1.08fr_1fr] lg:gap-16 lg:pb-28">
        {/* text */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-400/30 bg-white/5 px-4 py-1.5 text-xs font-semibold text-gold-300 backdrop-blur">
              <Sparkles className="h-3.5 w-3.5" />
              Sekolah Katolik Samarinda · {yayasan.mot900}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 font-display text-[2.6rem] font-extrabold leading-[1.04] text-white text-balance sm:text-6xl lg:text-[4rem]"
          >
            Menumbuhkan Generasi{' '}
            <span className="text-gradient-gold">Unggul</span>,{' '}
            <span className="text-gradient-gold">Kasih</span>, &amp;{' '}
            <span className="text-gradient-gold">Peduli</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-navy-100/80 sm:text-lg"
          >
            {yayasan.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Button to="/ppdb" size="lg" variant="gold">
              <GraduationCap className="h-5 w-5" /> Pendaftaran PPDB 2026
            </Button>
            <Button to="/profil" size="lg" variant="ghostLight">
              Kenali Sekolah <ArrowRight className="h-5 w-5" />
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-sm text-navy-100/70"
          >
            {['Akreditasi A', 'Peminatan IPA & IPS', 'Lingkungan penuh kasih'].map(
              (t) => (
                <span key={t} className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-gold-400" /> {t}
                </span>
              ),
            )}
          </motion.div>
        </div>

        {/* image collage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto hidden w-full max-w-md sm:block lg:mr-0 lg:max-w-lg"
        >
          {/* main photo */}
          <div className="overflow-hidden rounded-[2rem] shadow-card ring-1 ring-white/10">
            <Img
              src={h.main}
              alt="Siswa WR Soepratman dalam kegiatan belajar"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>

          {/* floating secondary photo */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="absolute -bottom-8 -left-6 w-40 overflow-hidden rounded-2xl shadow-card ring-[6px] ring-navy-900 sm:w-52"
          >
            <Img
              src={h.third}
              alt="Kebersamaan siswa"
              className="aspect-[4/3] w-full object-cover"
            />
          </motion.div>

          {/* accreditation badge */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="absolute -right-3 top-10 flex items-center gap-3 rounded-2xl bg-white/95 px-4 py-3 shadow-card backdrop-blur sm:-right-6"
          >
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-navy-900 text-gold-300">
              <BadgeCheck className="h-6 w-6" />
            </span>
            <span>
              <span className="block font-display text-lg font-extrabold leading-none text-navy-900">
                Akreditasi A
              </span>
              <span className="text-xs font-medium text-navy-500">
                SD · SMP · SMA
              </span>
            </span>
          </motion.div>

          {/* small gold tag */}
          <span className="absolute -top-4 left-8 inline-flex items-center gap-1.5 rounded-full bg-gold-400 px-4 py-1.5 text-xs font-bold text-navy-900 shadow-lg">
            <Star className="h-3.5 w-3.5 fill-navy-900" /> Komunitas Katolik
          </span>
        </motion.div>
      </div>

      {/* scroll cue */}
      <div className="absolute inset-x-0 bottom-5 flex justify-center">
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8 }}
          className="flex h-9 w-5 items-start justify-center rounded-full border-2 border-white/30 p-1"
        >
          <span className="h-1.5 w-1 rounded-full bg-gold-300" />
        </motion.div>
      </div>
    </section>
  )
}

/* ----------------------------- STATS ----------------------------- */
function Stats() {
  return (
    <Section className="relative z-20 -mt-16 sm:-mt-20">
      <Stagger className="grid grid-cols-2 gap-4 rounded-3xl border border-navy-100 bg-white p-6 shadow-card sm:p-8 lg:grid-cols-4">
        {yayasan.stats.map((s) => (
          <StaggerItem
            key={s.label}
            className="flex flex-col items-center text-center"
          >
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-navy-50 text-navy-700">
              <Icon name={s.icon} className="h-6 w-6" />
            </span>
            <span className="mt-3 font-display text-3xl font-extrabold text-navy-900 sm:text-4xl">
              {s.value}
            </span>
            <span className="mt-1 text-xs font-medium text-navy-500 sm:text-sm">
              {s.label}
            </span>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  )
}

/* ----------------------------- VALUES ----------------------------- */
function Values() {
  return (
    <Section className="pt-20 sm:pt-28">
      <SectionHeading
        center
        eyebrow="Nilai Kami"
        title="Tiga nilai yang menjiwai setiap langkah"
        desc="Motto sekolah bukan sekadar kata — ia hidup dalam pembelajaran, relasi, dan pelayanan setiap hari."
      />
      <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
        {yayasan.nilai.map((v) => (
          <StaggerItem key={v.title}>
            <div className="group h-full rounded-3xl border border-navy-100 bg-white p-8 shadow-soft transition-all hover:-translate-y-1.5 hover:border-gold-300 hover:shadow-card">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-navy-700 to-navy-900 text-gold-300 shadow-md transition-transform group-hover:scale-105">
                <Icon name={v.icon} className="h-7 w-7" />
              </span>
              <h3 className="mt-6 font-display text-2xl font-bold text-navy-900">
                {v.title}
              </h3>
              <p className="mt-3 leading-relaxed text-navy-600/80">{v.desc}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  )
}

/* --------------------------- JENJANG --------------------------- */
function JenjangSection() {
  return (
    <Section className="pt-20 sm:pt-28">
      <div className="flex flex-col items-end justify-between gap-6 sm:flex-row">
        <SectionHeading
          eyebrow="Jenjang Pendidikan"
          title="Satu komunitas, tiga jenjang pendidikan"
          desc="Dari taman bermain pengetahuan di SD hingga gerbang perguruan tinggi di SMA — perjalanan belajar yang utuh dalam satu keluarga besar."
        />
        <Button to="/profil" variant="outline" className="shrink-0">
          Tentang Yayasan <ArrowRight className="h-4 w-4" />
        </Button>
      </div>

      <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
        {jenjang.map((j) => (
          <StaggerItem key={j.slug}>
            <Link
              to={`/jenjang/${j.slug}`}
              className="group block h-full overflow-hidden rounded-3xl border border-navy-100 bg-white shadow-soft transition-all hover:-translate-y-1.5 hover:shadow-card"
            >
              <div className="relative h-52 overflow-hidden">
                <Img
                  src={j.image}
                  alt={j.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-900/85 via-navy-900/20 to-transparent" />
                <div className="absolute left-4 top-4 flex items-center gap-2">
                  <span
                    className={`rounded-lg bg-gradient-to-br ${j.color} px-3 py-1.5 font-display text-sm font-extrabold text-white shadow-lg`}
                  >
                    {j.code}
                  </span>
                  <Pill className="bg-white/90 text-navy-800">
                    Akreditasi {j.accreditation}
                  </Pill>
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="font-display text-xl font-bold text-white">
                    {j.level}
                  </h3>
                  <p className="text-sm text-white/80">{j.age}</p>
                </div>
              </div>
              <div className="p-6">
                <p className="text-sm leading-relaxed text-navy-600/80">
                  {j.description}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-700 transition-colors group-hover:text-navy-900">
                  Lihat selengkapnya
                  <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  )
}

/* --------------------------- SAMBUTAN --------------------------- */
function SambutanSection() {
  return (
    <Section className="pt-20 sm:pt-28">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] gradient-navy p-8 sm:p-12 lg:p-16">
          <div className="pattern-grid absolute inset-0 opacity-40" />
          <Quote
            className="absolute right-8 top-8 h-24 w-24 text-gold-400/15"
            aria-hidden
          />
          <div className="relative grid items-center gap-10 lg:grid-cols-[auto_1fr]">
            <div className="mx-auto lg:mx-0">
              <div className="relative">
                <Img
                  src={sambutan.photo}
                  alt={sambutan.name}
                  className="h-44 w-44 rounded-2xl object-cover shadow-card ring-4 ring-gold-400/30"
                />
                <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-gold-400 px-4 py-1 text-xs font-bold text-navy-900 shadow-lg">
                  Sambutan
                </span>
              </div>
            </div>
            <div>
              <p className="font-display text-xl font-medium leading-relaxed text-white sm:text-2xl">
                “{sambutan.quote}”
              </p>
              <div className="mt-6">
                <p className="font-display text-lg font-bold text-gold-300">
                  {sambutan.name}
                </p>
                <p className="text-sm text-navy-100/70">{sambutan.role}</p>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}

/* --------------------------- NEWS --------------------------- */
function NewsSection() {
  const [lead, ...rest] = news
  return (
    <Section className="pt-20 sm:pt-28">
      <div className="flex flex-col items-end justify-between gap-6 sm:flex-row">
        <SectionHeading
          eyebrow="Kabar Sekolah"
          title="Berita & kegiatan terkini"
        />
        <Button to="/berita" variant="outline" className="shrink-0">
          Semua berita <ArrowRight className="h-4 w-4" />
        </Button>
      </div>

      <div className="mt-12 grid gap-6 lg:grid-cols-2">
        <Reveal>
          <Link
            to="/berita"
            className="group block h-full overflow-hidden rounded-3xl border border-navy-100 bg-white shadow-soft transition-all hover:shadow-card"
          >
            <div className="relative h-72 overflow-hidden sm:h-80">
              <Img
                src={lead.image}
                alt={lead.title}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5">
                <Pill className="bg-gold-400 text-navy-900">{lead.category}</Pill>
                <h3 className="mt-3 font-display text-2xl font-bold text-white">
                  {lead.title}
                </h3>
              </div>
            </div>
          </Link>
        </Reveal>

        <div className="grid gap-5">
          {rest.map((n, i) => (
            <Reveal key={n.id} delay={i * 0.08}>
              <Link
                to="/berita"
                className="group flex gap-4 overflow-hidden rounded-2xl border border-navy-100 bg-white p-3 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-card"
              >
                <Img
                  src={n.image}
                  alt={n.title}
                  className="h-24 w-32 shrink-0 rounded-xl object-cover"
                />
                <div className="min-w-0 py-1">
                  <span className="text-xs font-semibold uppercase tracking-wide text-gold-600">
                    {n.category} ·{' '}
                    {new Date(n.date).toLocaleDateString('id-ID', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </span>
                  <h4 className="mt-1 font-display text-lg font-bold leading-snug text-navy-900 group-hover:text-navy-700">
                    {n.title}
                  </h4>
                  <p className="mt-1 line-clamp-2 text-sm text-navy-500">
                    {n.excerpt}
                  </p>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}

/* --------------------------- CTA --------------------------- */
function CTA() {
  return (
    <Section className="pt-20 sm:pt-28">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2rem] bg-gold-400 px-8 py-14 text-center sm:px-12 sm:py-20">
          <div className="pattern-cross absolute inset-0 opacity-50" />
          <div className="relative mx-auto max-w-2xl">
            <h2 className="font-display text-3xl font-extrabold text-navy-900 text-balance sm:text-4xl md:text-5xl">
              Bergabunglah dengan keluarga WR Soepratman
            </h2>
            <p className="mt-4 text-base leading-relaxed text-navy-800 sm:text-lg">
              Pendaftaran Peserta Didik Baru tahun ajaran 2026/2027 telah dibuka
              untuk jenjang SD, SMP, dan SMA. Amankan kursi putra-putri Anda hari
              ini.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button to="/ppdb" size="lg" variant="navy">
                <GraduationCap className="h-5 w-5" /> Daftar Sekarang
              </Button>
              <Button to="/kontak" size="lg" variant="outline">
                <Phone className="h-5 w-5" /> Hubungi Panitia
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </Section>
  )
}
