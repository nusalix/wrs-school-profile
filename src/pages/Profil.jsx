import { Target, Compass, Quote, GraduationCap, ArrowRight, Users } from 'lucide-react'
import PageHero from '../components/PageHero'
import { Section, SectionHeading, Button, Pill } from '../components/ui/Primitives'
import Reveal, { Stagger, StaggerItem } from '../components/ui/Reveal'
import Img from '../components/ui/Img'
import { yayasan, sambutan, timeline, jenjang } from '../data/site'

export default function Profil() {
  return (
    <>
      <PageHero
        eyebrow="Tentang Kami"
        title="Enam dekade melayani pendidikan di Samarinda"
        desc={yayasan.description}
        crumbs={['Profil']}
      />

      {/* Intro + sambutan */}
      <Section className="pt-16 sm:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative">
              <Img
                src={sambutan.photo}
                alt={sambutan.name}
                className="aspect-[4/5] w-full max-w-md rounded-[2rem] object-cover shadow-card"
              />
              <div className="absolute -bottom-6 -right-2 max-w-[16rem] rounded-2xl border border-navy-100 bg-white p-5 shadow-card sm:-right-6">
                <Quote className="h-6 w-6 text-gold-400" />
                <p className="mt-2 text-sm font-medium leading-snug text-navy-700">
                  “Pendidikan sejati memadukan keunggulan dengan hati yang
                  melayani.”
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <SectionHeading
              eyebrow="Sambutan"
              title={`Salam dari ${sambutan.role}`}
            />
            <p className="mt-5 leading-relaxed text-navy-600/85">
              {sambutan.quote}
            </p>
            <div className="mt-6 rounded-2xl border border-navy-100 bg-cream/60 p-5">
              <p className="font-display text-lg font-bold text-navy-900">
                {sambutan.name}
              </p>
              <p className="text-sm text-navy-500">{sambutan.role}</p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              {yayasan.motto.map((m) => (
                <Pill key={m} className="text-sm">
                  {m}
                </Pill>
              ))}
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Visi Misi */}
      <Section className="pt-20 sm:pt-28">
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="h-full overflow-hidden rounded-3xl gradient-navy p-8 sm:p-10">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gold-400 text-navy-900">
                <Target className="h-7 w-7" />
              </span>
              <h3 className="mt-6 font-display text-2xl font-bold text-white">
                Visi
              </h3>
              <p className="mt-3 text-lg leading-relaxed text-navy-100/85">
                {yayasan.visi}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="h-full rounded-3xl border border-navy-100 bg-white p-8 shadow-soft sm:p-10">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-navy-900 text-gold-300">
                <Compass className="h-7 w-7" />
              </span>
              <h3 className="mt-6 font-display text-2xl font-bold text-navy-900">
                Misi
              </h3>
              <ul className="mt-4 space-y-4">
                {yayasan.misi.map((m, i) => (
                  <li key={i} className="flex gap-4">
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gold-100 font-display text-sm font-bold text-gold-700">
                      {i + 1}
                    </span>
                    <span className="leading-relaxed text-navy-600/85">{m}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Timeline / Sejarah */}
      <Section className="pt-20 sm:pt-28">
        <SectionHeading
          center
          eyebrow="Perjalanan Kami"
          title="Jejak sejarah WR Soepratman"
          desc="Dari satu sekolah menjadi komunitas pendidikan tiga jenjang yang dipercaya warga Samarinda."
        />
        <div className="relative mx-auto mt-14 max-w-3xl">
          <div className="absolute left-[27px] top-2 bottom-2 w-0.5 bg-gradient-to-b from-gold-400 via-navy-200 to-transparent sm:left-1/2 sm:-translate-x-1/2" />
          <Stagger className="space-y-8">
            {timeline.map((t, i) => (
              <StaggerItem key={t.year}>
                <div
                  className={`relative flex items-start gap-6 sm:w-1/2 ${
                    i % 2 === 0
                      ? 'sm:ml-auto sm:flex-row-reverse sm:pl-10 sm:text-right'
                      : 'sm:pr-10'
                  }`}
                >
                  <span className="z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full border-4 border-ivory bg-navy-900 font-display text-sm font-bold text-gold-300 shadow-lg sm:absolute sm:top-0">
                    {t.year === 'Kini' ? '★' : t.year.slice(-2)}
                  </span>
                  <div
                    className={`flex-1 rounded-2xl border border-navy-100 bg-white p-5 shadow-soft ${
                      i % 2 === 0 ? 'sm:mr-20' : 'sm:ml-20'
                    }`}
                  >
                    <span className="text-xs font-bold uppercase tracking-widest text-gold-600">
                      {t.year}
                    </span>
                    <h4 className="mt-1 font-display text-lg font-bold text-navy-900">
                      {t.title}
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-navy-500">
                      {t.desc}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </Section>

      {/* Jenjang quick links */}
      <Section className="pt-20 sm:pt-28">
        <SectionHeading
          center
          eyebrow="Jenjang"
          title="Telusuri tiap jenjang pendidikan"
        />
        <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
          {jenjang.map((j) => (
            <StaggerItem key={j.slug}>
              <div className="group flex h-full flex-col rounded-3xl border border-navy-100 bg-white p-7 shadow-soft transition-all hover:-translate-y-1.5 hover:shadow-card">
                <span
                  className={`grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br ${j.color} font-display text-lg font-extrabold text-white shadow-lg`}
                >
                  {j.code}
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-navy-900">
                  {j.level}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-500">
                  {j.tagline} · Akreditasi {j.accreditation}
                </p>
                <Button
                  to={`/jenjang/${j.slug}`}
                  variant="outline"
                  className="mt-5 w-full"
                >
                  Lihat detail <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* Guru & Staf highlight */}
      <Section className="pt-20 sm:pt-28">
        <Reveal>
          <div className="flex flex-col items-center justify-between gap-6 rounded-3xl border border-navy-100 bg-white p-8 text-center shadow-soft sm:flex-row sm:p-10 sm:text-left">
            <div className="flex items-center gap-5">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-navy-50 text-navy-700">
                <Users className="h-7 w-7" />
              </span>
              <div>
                <h3 className="font-display text-2xl font-bold text-navy-900">
                  Kenali guru & staf kami
                </h3>
                <p className="mt-1 text-navy-500">
                  Bagan organisasi, kepala sekolah, dewan guru, dan tenaga
                  kependidikan.
                </p>
              </div>
            </div>
            <Button to="/guru" variant="navy" size="lg" className="shrink-0">
              Lihat Struktur <ArrowRight className="h-5 w-5" />
            </Button>
          </div>
        </Reveal>
      </Section>

      {/* CTA strip */}
      <Section className="pt-20 sm:pt-28">
        <Reveal>
          <div className="flex flex-col items-center justify-between gap-6 rounded-3xl gradient-navy p-8 text-center sm:flex-row sm:p-10 sm:text-left">
            <div>
              <h3 className="font-display text-2xl font-bold text-white">
                Ingin menjadi bagian dari kami?
              </h3>
              <p className="mt-1 text-navy-100/75">
                PPDB 2026/2027 telah dibuka untuk SD, SMP, dan SMA.
              </p>
            </div>
            <Button to="/ppdb" variant="gold" size="lg" className="shrink-0">
              <GraduationCap className="h-5 w-5" /> Daftar PPDB
            </Button>
          </div>
        </Reveal>
      </Section>
    </>
  )
}
