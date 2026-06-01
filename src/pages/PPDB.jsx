import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  CheckCircle2,
  FileText,
  CalendarClock,
  Wallet,
  ChevronDown,
  Sparkles,
} from 'lucide-react'
import PageHero from '../components/PageHero'
import { Section, SectionHeading, Pill } from '../components/ui/Primitives'
import Reveal, { Stagger, StaggerItem } from '../components/ui/Reveal'
import Icon from '../components/ui/Icon'
import RegistrationForm from '../components/ppdb/RegistrationForm'
import { ppdb } from '../data/site'

export default function PPDB() {
  return (
    <>
      <PageHero
        eyebrow={`Tahun Ajaran ${ppdb.tahunAjaran}`}
        title="Penerimaan Peserta Didik Baru"
        desc="Bergabunglah dengan komunitas pendidikan WR Soepratman. Isi formulir pra-pendaftaran online di bawah ini — cepat, mudah, dan tanpa antre."
        crumbs={['PPDB']}
      />

      {/* status banner */}
      <Section className="-mt-10 relative z-10">
        <Reveal>
          <div className="flex flex-col items-center justify-between gap-4 rounded-3xl border border-emerald-200 bg-emerald-50 p-6 sm:flex-row sm:p-7">
            <div className="flex items-center gap-4">
              <span className="relative grid h-12 w-12 place-items-center rounded-full bg-emerald-500 text-white">
                <Sparkles className="h-6 w-6" />
                <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/50" />
              </span>
              <div>
                <p className="font-display text-lg font-bold text-emerald-900">
                  Pendaftaran {ppdb.status} — Gelombang 1
                </p>
                <p className="text-sm text-emerald-700">
                  Untuk jenjang SD · SMP · SMA. Kuota terbatas, daftar lebih awal.
                </p>
              </div>
            </div>
            <a
              href="#form"
              className="rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
            >
              Isi Formulir ↓
            </a>
          </div>
        </Reveal>
      </Section>

      {/* jalur */}
      <Section className="pt-16 sm:pt-20">
        <SectionHeading
          center
          eyebrow="Jalur Pendaftaran"
          title="Pilih jalur yang sesuai"
          desc="Tersedia beberapa jalur untuk mengakomodasi berbagai kebutuhan calon siswa dan keluarga."
        />
        <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
          {ppdb.jalur.map((j) => (
            <StaggerItem key={j.name}>
              <div className="group flex h-full flex-col rounded-3xl border border-navy-100 bg-white p-7 shadow-soft transition-all hover:-translate-y-1.5 hover:shadow-card">
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-navy-900 text-gold-300">
                    <Icon name={j.icon} className="h-6 w-6" />
                  </span>
                  <Pill>{j.tag}</Pill>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-navy-900">
                  {j.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-500">
                  {j.desc}
                </p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      {/* alur */}
      <Section className="pt-20 sm:pt-28">
        <SectionHeading
          center
          eyebrow="Alur Pendaftaran"
          title="Lima langkah mudah"
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {ppdb.alur.map((a, i) => (
            <Reveal key={a.step} delay={i * 0.07}>
              <div className="relative h-full rounded-2xl border border-navy-100 bg-white p-6 shadow-soft">
                <span className="font-display text-4xl font-extrabold text-gold-200">
                  0{a.step}
                </span>
                <h4 className="mt-2 font-display text-base font-bold text-navy-900">
                  {a.title}
                </h4>
                <p className="mt-1 text-sm leading-relaxed text-navy-500">
                  {a.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* THE FORM */}
      <Section id="form" className="scroll-mt-24 pt-20 sm:pt-28">
        <SectionHeading
          center
          eyebrow="Formulir Online"
          title="Daftar sekarang dalam 4 langkah"
          desc="Data Anda tersimpan aman di perangkat ini (demo tanpa server). Setelah mengirim, Anda akan mendapat nomor pendaftaran."
        />
        <div className="mx-auto mt-10 max-w-3xl">
          <RegistrationForm />
        </div>
      </Section>

      {/* jadwal + biaya + syarat */}
      <Section className="pt-20 sm:pt-28">
        <div className="grid gap-6 lg:grid-cols-3">
          {/* jadwal */}
          <Reveal>
            <div className="h-full rounded-3xl border border-navy-100 bg-white p-7 shadow-soft">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-navy-50 text-navy-700">
                <CalendarClock className="h-6 w-6" />
              </span>
              <h3 className="mt-4 font-display text-xl font-bold text-navy-900">
                Jadwal
              </h3>
              <ul className="mt-4 space-y-4">
                {ppdb.jadwal.map((j) => (
                  <li key={j.phase} className="border-l-2 border-gold-300 pl-4">
                    <p className="text-sm font-bold text-navy-900">{j.phase}</p>
                    <p className="text-sm text-navy-600">{j.date}</p>
                    <p className="text-xs text-navy-400">{j.note}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* syarat */}
          <Reveal delay={0.08}>
            <div className="h-full rounded-3xl border border-navy-100 bg-white p-7 shadow-soft">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-navy-50 text-navy-700">
                <FileText className="h-6 w-6" />
              </span>
              <h3 className="mt-4 font-display text-xl font-bold text-navy-900">
                Berkas yang disiapkan
              </h3>
              <ul className="mt-4 space-y-2.5">
                {ppdb.syarat.map((s) => (
                  <li key={s} className="flex gap-2.5 text-sm text-navy-600">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          {/* biaya */}
          <Reveal delay={0.16}>
            <div className="h-full rounded-3xl gradient-navy p-7 text-white">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/10 text-gold-300">
                <Wallet className="h-6 w-6" />
              </span>
              <h3 className="mt-4 font-display text-xl font-bold">
                Estimasi Biaya
              </h3>
              <div className="mt-4 space-y-3">
                {ppdb.biaya.map((b) => (
                  <div
                    key={b.jenjang}
                    className="rounded-xl border border-white/10 bg-white/5 p-3.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display font-bold text-gold-300">
                        {b.jenjang}
                      </span>
                      <span className="text-sm font-semibold">{b.spp}</span>
                    </div>
                    <p className="mt-0.5 text-xs text-navy-100/70">
                      Formulir {b.formulir} · {b.note}
                    </p>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-[11px] text-navy-100/60">
                *Estimasi untuk demo. Biaya final mengikuti ketetapan resmi
                sekolah.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* FAQ */}
      <Section className="pt-20 sm:pt-28">
        <SectionHeading center eyebrow="FAQ" title="Pertanyaan yang sering diajukan" />
        <div className="mx-auto mt-10 max-w-3xl space-y-3">
          {ppdb.faq.map((f, i) => (
            <FaqItem key={i} {...f} />
          ))}
        </div>
      </Section>
    </>
  )
}

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false)
  return (
    <Reveal>
      <div className="overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-soft">
        <button
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
        >
          <span className="font-display text-base font-bold text-navy-900 sm:text-lg">
            {q}
          </span>
          <ChevronDown
            className={`h-5 w-5 shrink-0 text-gold-600 transition-transform ${
              open ? 'rotate-180' : ''
            }`}
          />
        </button>
        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <p className="px-6 pb-5 text-sm leading-relaxed text-navy-600">
                {a}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Reveal>
  )
}
