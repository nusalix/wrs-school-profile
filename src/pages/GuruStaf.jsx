import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Building2,
  GraduationCap,
  Users,
  Briefcase,
  Info,
  ArrowRight,
} from 'lucide-react'
import PageHero from '../components/PageHero'
import { Section, SectionHeading, Pill } from '../components/ui/Primitives'
import Reveal, { Stagger, StaggerItem } from '../components/ui/Reveal'
import Avatar from '../components/ui/Avatar'
import { struktur, jenjang } from '../data/site'

/* jenjang code -> accent color (falls back to navy) */
const accentOf = (code) =>
  jenjang.find((j) => j.code === code)?.accent || '#1f3a6b'

export default function GuruStaf() {
  return (
    <>
      <PageHero
        eyebrow="Sumber Daya Manusia"
        title="Struktur Guru & Staf"
        desc="Di balik setiap prestasi siswa ada para pendidik dan tenaga kependidikan yang berdedikasi. Kenali tim di balik komunitas WR Soepratman."
        crumbs={['Profil', 'Guru & Staf']}
      />

      <OrgChart />
      <Ringkasan />
      <Pimpinan />
      <DewanGuru />
      <Tendik />

      {/* demo note */}
      <Section className="pt-16 sm:pt-20">
        <Reveal>
          <div className="flex items-start gap-3 rounded-2xl border border-gold-200 bg-gold-50 p-5 text-sm text-gold-800">
            <Info className="mt-0.5 h-5 w-5 shrink-0" />
            <p>{struktur.note}</p>
          </div>
        </Reveal>
      </Section>
    </>
  )
}

/* --------------------------- ORG CHART --------------------------- */
function OrgChart() {
  return (
    <Section className="pt-16 sm:pt-20">
      <SectionHeading
        center
        eyebrow="Struktur Organisasi"
        title="Bagan organisasi yayasan"
      />
      <Reveal className="mt-12">
        <div className="mx-auto max-w-4xl">
          {/* top: yayasan */}
          <div className="flex justify-center">
            <div className="w-full max-w-sm rounded-2xl gradient-navy p-5 text-center shadow-card">
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-white/10 text-gold-300">
                <Building2 className="h-6 w-6" />
              </span>
              <p className="mt-3 font-display text-lg font-bold text-white">
                {struktur.badan.title}
              </p>
              <p className="text-xs text-navy-100/70">
                {struktur.badan.subtitle}
              </p>
            </div>
          </div>

          {/* connector */}
          <div className="flex flex-col items-center">
            <span className="h-8 w-0.5 bg-navy-200" />
            <span className="hidden h-0.5 w-2/3 bg-navy-200 sm:block" />
          </div>

          {/* three kepala sekolah */}
          <div className="grid gap-5 sm:grid-cols-3">
            {struktur.pimpinan.map((p) => (
              <div key={p.jenjang} className="flex flex-col items-center">
                <span className="hidden h-6 w-0.5 bg-navy-200 sm:block" />
                <div className="w-full rounded-2xl border border-navy-100 bg-white p-5 text-center shadow-soft">
                  <Avatar
                    name={p.name}
                    accent={accentOf(p.jenjang)}
                    size={56}
                    className="mx-auto"
                  />
                  <p className="mt-3 text-sm font-bold text-navy-900">
                    Kepala {p.jenjang}
                  </p>
                  <p className="mt-0.5 text-xs leading-snug text-navy-500">
                    {p.name}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </Section>
  )
}

/* --------------------------- RINGKASAN --------------------------- */
function Ringkasan() {
  const totalGuru = struktur.ringkasan.reduce((a, b) => a + b.guru, 0)
  const totalTendik = struktur.ringkasan.reduce((a, b) => a + b.tendik, 0)
  const cards = [
    { icon: GraduationCap, value: totalGuru, label: 'Total Guru' },
    { icon: Briefcase, value: totalTendik, label: 'Tenaga Kependidikan' },
    { icon: Users, value: totalGuru + totalTendik, label: 'Total Personel' },
    { icon: Building2, value: 3, label: 'Unit Sekolah' },
  ]
  return (
    <Section className="pt-16 sm:pt-20">
      <Stagger className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {cards.map((c) => (
          <StaggerItem key={c.label}>
            <div className="flex flex-col items-center rounded-3xl border border-navy-100 bg-white p-6 text-center shadow-soft">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-navy-50 text-navy-700">
                <c.icon className="h-6 w-6" />
              </span>
              <span className="mt-3 font-display text-3xl font-extrabold text-navy-900">
                {c.value}
              </span>
              <span className="mt-1 text-xs font-medium text-navy-500 sm:text-sm">
                {c.label}
              </span>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  )
}

/* --------------------------- PIMPINAN --------------------------- */
function Pimpinan() {
  return (
    <Section className="pt-20 sm:pt-28">
      <SectionHeading
        center
        eyebrow="Pimpinan"
        title="Kepala sekolah tiap jenjang"
      />
      <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
        {struktur.pimpinan.map((p) => (
          <StaggerItem key={p.jenjang}>
            <div className="group relative overflow-hidden rounded-3xl border border-navy-100 bg-white p-7 shadow-soft transition-all hover:-translate-y-1.5 hover:shadow-card">
              <span
                className="absolute inset-x-0 top-0 h-1.5"
                style={{ background: accentOf(p.jenjang) }}
              />
              <div className="flex items-center gap-4">
                <Avatar name={p.name} accent={accentOf(p.jenjang)} size={64} />
                <div>
                  <Pill
                    className="text-white"
                    style={{ background: accentOf(p.jenjang) }}
                  >
                    {p.jenjang}
                  </Pill>
                  <p className="mt-1.5 text-xs font-medium text-navy-400">
                    {p.since}
                  </p>
                </div>
              </div>
              <p className="mt-5 font-display text-lg font-bold text-navy-900">
                {p.name}
              </p>
              <p className="text-sm text-navy-500">{p.role}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  )
}

/* --------------------------- DEWAN GURU --------------------------- */
const TABS = ['Semua', 'SD', 'SMP', 'SMA']

function DewanGuru() {
  const [tab, setTab] = useState('Semua')
  const list =
    tab === 'Semua' ? struktur.guru : struktur.guru.filter((g) => g.jenjang === tab)

  return (
    <Section className="pt-20 sm:pt-28">
      <SectionHeading center eyebrow="Dewan Guru" title="Para pendidik kami" />

      <div className="mt-8 flex flex-wrap justify-center gap-2.5">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`rounded-full px-5 py-2 text-sm font-semibold transition-all ${
              tab === t
                ? 'bg-navy-900 text-white shadow-soft'
                : 'border border-navy-200 text-navy-600 hover:border-navy-400'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <Stagger
        key={tab}
        className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {list.map((g) => (
          <StaggerItem key={g.name}>
            <motion.div
              whileHover={{ y: -4 }}
              className="flex items-center gap-4 rounded-2xl border border-navy-100 bg-white p-4 shadow-soft"
            >
              <Avatar name={g.name} accent={accentOf(g.jenjang)} size={52} />
              <div className="min-w-0">
                <p className="truncate font-semibold text-navy-900">{g.name}</p>
                <p className="truncate text-sm text-navy-500">{g.subject}</p>
                <span
                  className="mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] font-bold text-white"
                  style={{ background: accentOf(g.jenjang) }}
                >
                  {g.jenjang}
                </span>
              </div>
            </motion.div>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  )
}

/* --------------------------- TENDIK --------------------------- */
function Tendik() {
  return (
    <Section className="pt-20 sm:pt-28">
      <div className="flex flex-col items-end justify-between gap-6 sm:flex-row">
        <SectionHeading
          eyebrow="Tenaga Kependidikan"
          title="Tim pendukung sekolah"
          desc="Administrasi, perpustakaan, laboratorium, dan layanan yang menjaga roda sekolah tetap berputar."
        />
        <Link
          to="/kontak"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-navy-200 px-5 py-2.5 text-sm font-semibold text-navy-700 transition-colors hover:border-navy-900 hover:bg-navy-900 hover:text-white"
        >
          Hubungi sekolah <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      <Stagger className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {struktur.tendik.map((t) => (
          <StaggerItem key={t.name}>
            <div className="flex items-center gap-4 rounded-2xl border border-navy-100 bg-cream/40 p-4">
              <Avatar name={t.name} size={48} />
              <div className="min-w-0">
                <p className="truncate font-semibold text-navy-900">{t.name}</p>
                <p className="truncate text-sm text-navy-500">{t.role}</p>
              </div>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  )
}
