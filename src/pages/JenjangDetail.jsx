import { useParams, Navigate, Link } from 'react-router-dom'
import {
  CheckCircle2,
  Building2,
  Trophy,
  Sparkles,
  MapPin,
  GraduationCap,
  ArrowRight,
  Users,
  BadgeCheck,
  CalendarDays,
} from 'lucide-react'
import PageHero from '../components/PageHero'
import { Section, SectionHeading, Button, Pill } from '../components/ui/Primitives'
import Reveal, { Stagger, StaggerItem } from '../components/ui/Reveal'
import Img from '../components/ui/Img'
import { jenjang } from '../data/site'

export default function JenjangDetail() {
  const { slug } = useParams()
  const j = jenjang.find((x) => x.slug === slug)
  if (!j) return <Navigate to="/" replace />

  const facts = [
    { icon: CalendarDays, label: 'Berdiri', value: j.founded },
    { icon: BadgeCheck, label: 'Akreditasi', value: j.accreditation },
    { icon: Users, label: 'Siswa', value: j.students },
    { icon: GraduationCap, label: 'Jenjang', value: j.level },
  ]

  return (
    <>
      <PageHero
        eyebrow={`${j.code} · ${j.age}`}
        title={j.name}
        desc={j.description}
        crumbs={['Jenjang', j.code]}
      />

      {/* fact strip */}
      <Section className="-mt-10 relative z-10">
        <Stagger className="grid grid-cols-2 gap-4 rounded-3xl border border-navy-100 bg-white p-6 shadow-card lg:grid-cols-4">
          {facts.map((f) => (
            <StaggerItem key={f.label} className="flex items-center gap-3">
              <span
                className="grid h-11 w-11 shrink-0 place-items-center rounded-xl text-white"
                style={{ background: j.accent }}
              >
                <f.icon className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-[11px] font-semibold uppercase tracking-wide text-navy-400">
                  {f.label}
                </span>
                <span className="block font-display text-lg font-bold text-navy-900">
                  {f.value}
                </span>
              </span>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* image + highlights */}
      <Section className="pt-16 sm:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] shadow-card">
              <Img
                src={j.image}
                alt={j.name}
                className="aspect-[4/3] w-full object-cover"
              />
              <div
                className="absolute inset-0 opacity-30"
                style={{
                  background: `linear-gradient(160deg, ${j.accent}00, ${j.accent}aa)`,
                }}
              />
              <div className="absolute bottom-5 left-5">
                <Pill className="bg-white/90 text-navy-900">
                  <Sparkles className="h-3.5 w-3.5" /> {j.tagline}
                </Pill>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <SectionHeading
              eyebrow="Keunggulan"
              title={`Mengapa memilih ${j.code} WR Soepratman`}
            />
            <ul className="mt-6 space-y-4">
              {j.highlights.map((h) => (
                <li key={h} className="flex gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-6 w-6 shrink-0"
                    style={{ color: j.accent }}
                  />
                  <span className="leading-relaxed text-navy-700">{h}</span>
                </li>
              ))}
            </ul>
            {j.peminatan && (
              <div className="mt-6 flex flex-wrap items-center gap-2">
                <span className="text-sm font-semibold text-navy-500">
                  Peminatan:
                </span>
                {j.peminatan.map((p) => (
                  <Pill key={p}>{p}</Pill>
                ))}
              </div>
            )}
          </Reveal>
        </div>
      </Section>

      {/* facilities + ekskul */}
      <Section className="pt-20 sm:pt-28">
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-3xl border border-navy-100 bg-white p-8 shadow-soft">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-navy-50 text-navy-700">
                  <Building2 className="h-6 w-6" />
                </span>
                <h3 className="font-display text-xl font-bold text-navy-900">
                  Fasilitas
                </h3>
              </div>
              <div className="mt-6 flex flex-wrap gap-2.5">
                {j.facilities.map((f) => (
                  <span
                    key={f}
                    className="rounded-xl border border-navy-100 bg-cream/50 px-4 py-2 text-sm font-medium text-navy-700"
                  >
                    {f}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="h-full rounded-3xl border border-navy-100 bg-white p-8 shadow-soft">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-gold-100 text-gold-700">
                  <Trophy className="h-6 w-6" />
                </span>
                <h3 className="font-display text-xl font-bold text-navy-900">
                  Ekstrakurikuler
                </h3>
              </div>
              <div className="mt-6 flex flex-wrap gap-2.5">
                {j.ekskul.map((e) => (
                  <span
                    key={e}
                    className="rounded-full px-4 py-2 text-sm font-medium text-white shadow-sm"
                    style={{ background: j.accent }}
                  >
                    {e}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* location + CTA */}
      <Section className="pt-20 sm:pt-28">
        <Reveal>
          <div className="grid gap-6 rounded-3xl border border-navy-100 bg-white p-8 shadow-soft sm:p-10 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="flex items-start gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-navy-900 text-gold-300">
                <MapPin className="h-6 w-6" />
              </span>
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-gold-600">
                  Lokasi
                </span>
                <p className="mt-1 font-display text-lg font-bold text-navy-900">
                  {j.address}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button to="/ppdb" variant="gold">
                <GraduationCap className="h-5 w-5" /> Daftar {j.code}
              </Button>
              <Button to="/kontak" variant="outline">
                Tanya panitia
              </Button>
            </div>
          </div>
        </Reveal>

        {/* other jenjang */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <span className="text-sm font-medium text-navy-500">
            Jenjang lain:
          </span>
          {jenjang
            .filter((x) => x.slug !== j.slug)
            .map((x) => (
              <Link
                key={x.slug}
                to={`/jenjang/${x.slug}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-navy-200 px-4 py-2 text-sm font-semibold text-navy-700 transition-colors hover:border-navy-900 hover:bg-navy-900 hover:text-white"
              >
                {x.level} <ArrowRight className="h-4 w-4" />
              </Link>
            ))}
        </div>
      </Section>
    </>
  )
}
