import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  User,
  GraduationCap,
  Phone,
  ClipboardCheck,
  Check,
  ArrowRight,
  ArrowLeft,
  PartyPopper,
  Copy,
  MessageCircle,
  RefreshCw,
} from 'lucide-react'
import { Button } from '../ui/Primitives'
import { jenjang, ppdb, yayasan } from '../../data/site'

const STEPS = [
  { id: 1, label: 'Data Siswa', icon: User },
  { id: 2, label: 'Pilihan Sekolah', icon: GraduationCap },
  { id: 3, label: 'Orang Tua & Kontak', icon: Phone },
  { id: 4, label: 'Konfirmasi', icon: ClipboardCheck },
]

const empty = {
  namaLengkap: '',
  nisn: '',
  jenisKelamin: '',
  tempatLahir: '',
  tanggalLahir: '',
  asalSekolah: '',
  jenjang: '',
  jalur: '',
  peminatan: '',
  namaOrtu: '',
  hpOrtu: '',
  email: '',
  alamat: '',
  catatan: '',
}

const field =
  'w-full rounded-xl border border-navy-200 bg-white px-4 py-3 text-sm text-navy-900 outline-none transition-all placeholder:text-navy-300 focus:border-navy-600 focus:ring-4 focus:ring-navy-100'
const label = 'mb-1.5 block text-sm font-semibold text-navy-700'

export default function RegistrationForm() {
  const [step, setStep] = useState(1)
  const [data, setData] = useState(empty)
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(null) // holds reg number when submitted
  const [copied, setCopied] = useState(false)

  const set = (k) => (e) => {
    setData((d) => ({ ...d, [k]: e.target.value }))
    setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const selectedJenjang = jenjang.find((j) => j.code === data.jenjang)

  function validate(s) {
    const e = {}
    if (s === 1) {
      if (!data.namaLengkap.trim()) e.namaLengkap = 'Nama wajib diisi'
      if (!data.jenisKelamin) e.jenisKelamin = 'Pilih jenis kelamin'
      if (!data.tempatLahir.trim()) e.tempatLahir = 'Wajib diisi'
      if (!data.tanggalLahir) e.tanggalLahir = 'Wajib diisi'
    }
    if (s === 2) {
      if (!data.jenjang) e.jenjang = 'Pilih jenjang'
      if (!data.jalur) e.jalur = 'Pilih jalur'
    }
    if (s === 3) {
      if (!data.namaOrtu.trim()) e.namaOrtu = 'Wajib diisi'
      if (!/^[0-9+\s-]{8,}$/.test(data.hpOrtu))
        e.hpOrtu = 'Nomor HP tidak valid'
      if (data.email && !/^\S+@\S+\.\S+$/.test(data.email))
        e.email = 'Email tidak valid'
    }
    setErrors(e)
    return Object.keys(e).length === 0
  }

  function next() {
    if (validate(step)) setStep((s) => Math.min(s + 1, 4))
  }
  function back() {
    setStep((s) => Math.max(s - 1, 1))
  }

  function submit() {
    // Generate a deterministic-ish registration number (no Math.random needed)
    const seq = (loadAll().length + 1).toString().padStart(3, '0')
    const yr = ppdb.tahunAjaran.slice(0, 4)
    const reg = `WRS-${data.jenjang}-${yr}-${seq}`
    const record = { reg, ...data, createdAt: new Date().toISOString() }
    try {
      const all = loadAll()
      all.push(record)
      localStorage.setItem('wrs_ppdb', JSON.stringify(all))
    } catch {
      /* ignore storage errors in demo */
    }
    setDone(reg)
  }

  function reset() {
    setData(empty)
    setStep(1)
    setErrors({})
    setDone(null)
  }

  if (done) return <Success reg={done} data={data} onReset={reset} copied={copied} setCopied={setCopied} />

  return (
    <div className="overflow-hidden rounded-3xl border border-navy-100 bg-white shadow-card">
      {/* Stepper */}
      <div className="border-b border-navy-100 bg-cream/50 px-5 py-5 sm:px-8">
        <ol className="flex items-center justify-between">
          {STEPS.map((s, i) => {
            const active = step === s.id
            const complete = step > s.id
            return (
              <li key={s.id} className="flex flex-1 items-center last:flex-none">
                <div className="flex flex-col items-center gap-1.5 sm:flex-row sm:gap-2.5">
                  <span
                    className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-sm font-bold transition-all ${
                      complete
                        ? 'bg-emerald-500 text-white'
                        : active
                          ? 'bg-navy-900 text-gold-300 ring-4 ring-navy-100'
                          : 'bg-navy-100 text-navy-400'
                    }`}
                  >
                    {complete ? <Check className="h-4 w-4" /> : s.id}
                  </span>
                  <span
                    className={`text-center text-[11px] font-semibold sm:text-sm ${
                      active ? 'text-navy-900' : 'text-navy-400'
                    }`}
                  >
                    {s.label}
                  </span>
                </div>
                {i < STEPS.length - 1 && (
                  <span
                    className={`mx-2 hidden h-0.5 flex-1 rounded sm:block ${
                      complete ? 'bg-emerald-400' : 'bg-navy-100'
                    }`}
                  />
                )}
              </li>
            )
          })}
        </ol>
      </div>

      <div className="p-5 sm:p-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.3 }}
          >
            {step === 1 && (
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Nama Lengkap Calon Siswa" error={errors.namaLengkap} full>
                  <input className={field} value={data.namaLengkap} onChange={set('namaLengkap')} placeholder="Nama sesuai akta" />
                </Field>
                <Field label="NISN (opsional)">
                  <input className={field} value={data.nisn} onChange={set('nisn')} placeholder="Nomor Induk Siswa Nasional" />
                </Field>
                <Field label="Jenis Kelamin" error={errors.jenisKelamin}>
                  <select className={field} value={data.jenisKelamin} onChange={set('jenisKelamin')}>
                    <option value="">Pilih…</option>
                    <option>Laki-laki</option>
                    <option>Perempuan</option>
                  </select>
                </Field>
                <Field label="Tempat Lahir" error={errors.tempatLahir}>
                  <input className={field} value={data.tempatLahir} onChange={set('tempatLahir')} placeholder="cth. Samarinda" />
                </Field>
                <Field label="Tanggal Lahir" error={errors.tanggalLahir}>
                  <input type="date" className={field} value={data.tanggalLahir} onChange={set('tanggalLahir')} />
                </Field>
                <Field label="Asal Sekolah (opsional)" full>
                  <input className={field} value={data.asalSekolah} onChange={set('asalSekolah')} placeholder="Sekolah sebelumnya / TK" />
                </Field>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-7">
                <div>
                  <p className={label}>Pilih Jenjang {errors.jenjang && <span className="text-rose-500">· {errors.jenjang}</span>}</p>
                  <div className="grid gap-3 sm:grid-cols-3">
                    {jenjang.map((j) => (
                      <button
                        key={j.code}
                        type="button"
                        onClick={() => setData((d) => ({ ...d, jenjang: j.code, peminatan: '' }))}
                        className={`rounded-2xl border-2 p-4 text-left transition-all ${
                          data.jenjang === j.code
                            ? 'border-navy-900 bg-navy-50'
                            : 'border-navy-100 hover:border-navy-300'
                        }`}
                      >
                        <span className="grid h-10 w-10 place-items-center rounded-lg font-display text-sm font-extrabold text-white" style={{ background: j.accent }}>
                          {j.code}
                        </span>
                        <span className="mt-3 block font-semibold text-navy-900">{j.level}</span>
                        <span className="block text-xs text-navy-500">{j.age}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {selectedJenjang?.peminatan && (
                  <div>
                    <p className={label}>Peminatan (untuk SMA)</p>
                    <div className="flex flex-wrap gap-2.5">
                      {selectedJenjang.peminatan.map((p) => (
                        <button
                          key={p}
                          type="button"
                          onClick={() => setData((d) => ({ ...d, peminatan: p }))}
                          className={`rounded-full border-2 px-5 py-2 text-sm font-semibold transition-all ${
                            data.peminatan === p
                              ? 'border-gold-400 bg-gold-100 text-gold-800'
                              : 'border-navy-100 text-navy-600 hover:border-navy-300'
                          }`}
                        >
                          {p}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div>
                  <p className={label}>Pilih Jalur Pendaftaran {errors.jalur && <span className="text-rose-500">· {errors.jalur}</span>}</p>
                  <div className="grid gap-3">
                    {ppdb.jalur.map((jl) => (
                      <button
                        key={jl.name}
                        type="button"
                        onClick={() => setData((d) => ({ ...d, jalur: jl.name }))}
                        className={`flex items-center gap-4 rounded-2xl border-2 p-4 text-left transition-all ${
                          data.jalur === jl.name
                            ? 'border-navy-900 bg-navy-50'
                            : 'border-navy-100 hover:border-navy-300'
                        }`}
                      >
                        <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 ${data.jalur === jl.name ? 'border-navy-900 bg-navy-900' : 'border-navy-300'}`}>
                          {data.jalur === jl.name && <Check className="h-3.5 w-3.5 text-white" />}
                        </span>
                        <span className="flex-1">
                          <span className="block font-semibold text-navy-900">{jl.name}</span>
                          <span className="block text-xs text-navy-500">{jl.desc}</span>
                        </span>
                        <span className="shrink-0 rounded-full bg-gold-100 px-2.5 py-1 text-[11px] font-bold text-gold-700">{jl.tag}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Nama Orang Tua / Wali" error={errors.namaOrtu} full>
                  <input className={field} value={data.namaOrtu} onChange={set('namaOrtu')} placeholder="Nama lengkap" />
                </Field>
                <Field label="No. HP / WhatsApp" error={errors.hpOrtu}>
                  <input className={field} value={data.hpOrtu} onChange={set('hpOrtu')} placeholder="08xx xxxx xxxx" />
                </Field>
                <Field label="Email (opsional)" error={errors.email}>
                  <input className={field} value={data.email} onChange={set('email')} placeholder="email@contoh.com" />
                </Field>
                <Field label="Alamat Domisili" full>
                  <textarea rows={2} className={field} value={data.alamat} onChange={set('alamat')} placeholder="Alamat tempat tinggal" />
                </Field>
                <Field label="Catatan untuk panitia (opsional)" full>
                  <textarea rows={2} className={field} value={data.catatan} onChange={set('catatan')} placeholder="Pertanyaan atau informasi tambahan" />
                </Field>
              </div>
            )}

            {step === 4 && (
              <div>
                <h3 className="font-display text-xl font-bold text-navy-900">
                  Periksa kembali data Anda
                </h3>
                <p className="mt-1 text-sm text-navy-500">
                  Pastikan semua informasi sudah benar sebelum mengirim.
                </p>
                <dl className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-navy-100 bg-navy-100 sm:grid-cols-2">
                  {[
                    ['Nama Calon Siswa', data.namaLengkap],
                    ['Jenis Kelamin', data.jenisKelamin],
                    ['Tempat, Tgl Lahir', `${data.tempatLahir}, ${data.tanggalLahir}`],
                    ['Asal Sekolah', data.asalSekolah || '—'],
                    ['Jenjang', selectedJenjang?.level],
                    ['Peminatan', data.peminatan || '—'],
                    ['Jalur', data.jalur],
                    ['Orang Tua / Wali', data.namaOrtu],
                    ['No. HP / WA', data.hpOrtu],
                    ['Email', data.email || '—'],
                    ['Alamat', data.alamat || '—'],
                  ].map(([k, v]) => (
                    <div key={k} className="bg-white px-4 py-3">
                      <dt className="text-[11px] font-semibold uppercase tracking-wide text-navy-400">{k}</dt>
                      <dd className="mt-0.5 text-sm font-medium text-navy-900">{v || '—'}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 rounded-xl bg-gold-50 px-4 py-3 text-xs leading-relaxed text-gold-800">
                  Dengan mengirim, Anda menyetujui bahwa data ini digunakan panitia
                  PPDB untuk proses pendaftaran. Ini adalah <b>pra-pendaftaran</b>;
                  pendaftaran final dilakukan saat verifikasi berkas di sekolah.
                </p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* nav buttons */}
        <div className="mt-8 flex items-center justify-between gap-3">
          {step > 1 ? (
            <Button variant="outline" onClick={back}>
              <ArrowLeft className="h-4 w-4" /> Kembali
            </Button>
          ) : (
            <span />
          )}
          {step < 4 ? (
            <Button variant="navy" onClick={next}>
              Lanjut <ArrowRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button variant="gold" onClick={submit}>
              <Check className="h-4 w-4" /> Kirim Pendaftaran
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

function Field({ label: lbl, error, full, children }) {
  return (
    <div className={full ? 'sm:col-span-2' : ''}>
      <label className={label}>{lbl}</label>
      {children}
      {error && <p className="mt-1 text-xs font-medium text-rose-500">{error}</p>}
    </div>
  )
}

function loadAll() {
  try {
    return JSON.parse(localStorage.getItem('wrs_ppdb') || '[]')
  } catch {
    return []
  }
}

function Success({ reg, data, onReset, copied, setCopied }) {
  const wa = `https://wa.me/${yayasan.contact.whatsapp}?text=${encodeURIComponent(
    `Halo Panitia PPDB WR Soepratman. Saya baru saja mendaftar online.\nNo. Pendaftaran: ${reg}\nNama: ${data.namaLengkap}\nJenjang: ${data.jenjang}\nJalur: ${data.jalur}`,
  )}`
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      className="overflow-hidden rounded-3xl border border-navy-100 bg-white text-center shadow-card"
    >
      <div className="relative gradient-navy px-6 py-12">
        <div className="pattern-grid absolute inset-0 opacity-40" />
        <motion.span
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', delay: 0.15 }}
          className="relative mx-auto grid h-20 w-20 place-items-center rounded-full bg-emerald-500 text-white shadow-lg"
        >
          <PartyPopper className="h-10 w-10" />
        </motion.span>
        <h3 className="relative mt-5 font-display text-2xl font-bold text-white sm:text-3xl">
          Pendaftaran Terkirim!
        </h3>
        <p className="relative mt-2 text-navy-100/80">
          Terima kasih, {data.namaLengkap.split(' ')[0] || 'calon siswa'} 🎉 Panitia
          akan menghubungi Anda melalui WhatsApp.
        </p>
      </div>

      <div className="p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-widest text-navy-400">
          Nomor Pendaftaran
        </p>
        <div className="mt-2 flex items-center justify-center gap-3">
          <span className="font-display text-2xl font-extrabold tracking-wide text-navy-900 sm:text-3xl">
            {reg}
          </span>
          <button
            onClick={() => {
              navigator.clipboard?.writeText(reg)
              setCopied(true)
              setTimeout(() => setCopied(false), 1800)
            }}
            className="grid h-9 w-9 place-items-center rounded-lg border border-navy-200 text-navy-600 transition-colors hover:bg-navy-50"
            aria-label="Salin nomor"
          >
            {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
          </button>
        </div>
        <p className="mt-2 text-xs text-navy-400">
          Simpan nomor ini. Tunjukkan saat verifikasi berkas di sekolah.
        </p>

        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Button href={wa} variant="gold">
            <MessageCircle className="h-4 w-4" /> Konfirmasi via WhatsApp
          </Button>
          <Button variant="outline" onClick={onReset}>
            <RefreshCw className="h-4 w-4" /> Daftar lagi
          </Button>
        </div>
      </div>
    </motion.div>
  )
}
