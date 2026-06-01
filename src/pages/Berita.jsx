import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Calendar } from 'lucide-react'
import PageHero from '../components/PageHero'
import { Section, Pill } from '../components/ui/Primitives'
import { Stagger, StaggerItem } from '../components/ui/Reveal'
import Img from '../components/ui/Img'
import { news } from '../data/site'

const categories = ['Semua', ...new Set(news.map((n) => n.category))]

function fmt(d) {
  return new Date(d).toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export default function Berita() {
  const [cat, setCat] = useState('Semua')
  const list = cat === 'Semua' ? news : news.filter((n) => n.category === cat)

  return (
    <>
      <PageHero
        eyebrow="Kabar Sekolah"
        title="Berita & Kegiatan"
        desc="Ikuti perkembangan, prestasi, dan kegiatan terbaru dari komunitas WR Soepratman."
        crumbs={['Berita']}
      />

      <Section className="pt-12 sm:pt-16">
        {/* filters */}
        <div className="flex flex-wrap gap-2.5">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`rounded-full px-5 py-2 text-sm font-semibold transition-all ${
                cat === c
                  ? 'bg-navy-900 text-white shadow-soft'
                  : 'border border-navy-200 text-navy-600 hover:border-navy-400'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <Stagger key={cat} className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((n) => (
            <StaggerItem key={n.id}>
              <motion.article
                whileHover={{ y: -6 }}
                className="group flex h-full flex-col overflow-hidden rounded-3xl border border-navy-100 bg-white shadow-soft transition-shadow hover:shadow-card"
              >
                <div className="relative h-52 overflow-hidden">
                  <Img
                    src={n.image}
                    alt={n.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute left-4 top-4">
                    <Pill className="bg-white/90 text-navy-800">{n.category}</Pill>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <span className="flex items-center gap-1.5 text-xs font-medium text-navy-400">
                    <Calendar className="h-3.5 w-3.5" /> {fmt(n.date)}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-bold leading-snug text-navy-900">
                    {n.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-500">
                    {n.excerpt}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-gold-700">
                    Baca selengkapnya
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </motion.article>
            </StaggerItem>
          ))}
        </Stagger>
      </Section>
    </>
  )
}
