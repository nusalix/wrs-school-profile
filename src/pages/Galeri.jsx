import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X } from 'lucide-react'
import PageHero from '../components/PageHero'
import { Section } from '../components/ui/Primitives'
import Img from '../components/ui/Img'
import { galeri } from '../data/site'

export default function Galeri() {
  const [active, setActive] = useState(null)

  return (
    <>
      <PageHero
        eyebrow="Galeri"
        title="Momen di WR Soepratman"
        desc="Potret kebersamaan, pembelajaran, dan prestasi yang mewarnai keseharian sekolah kami."
        crumbs={['Galeri']}
      />

      <Section className="pt-12 sm:pt-16">
        <div className="columns-2 gap-4 sm:columns-3 lg:columns-4 [&>*]:mb-4">
          {galeri.map((g, i) => (
            <motion.button
              key={i}
              layoutId={`img-${i}`}
              onClick={() => setActive(i)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: (i % 4) * 0.05 }}
              className="group relative block w-full overflow-hidden rounded-2xl shadow-soft"
            >
              <Img
                src={g.src}
                alt={g.label}
                className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-0 flex items-end bg-gradient-to-t from-navy-900/80 via-transparent to-transparent p-4 opacity-0 transition-opacity group-hover:opacity-100">
                <span className="text-sm font-semibold text-white">
                  {g.label}
                </span>
              </span>
            </motion.button>
          ))}
        </div>
      </Section>

      {/* lightbox */}
      <AnimatePresence>
        {active !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            className="fixed inset-0 z-[60] grid place-items-center bg-navy-950/85 p-4 backdrop-blur-sm"
          >
            <button
              className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20"
              aria-label="Tutup"
            >
              <X />
            </button>
            <motion.figure
              layoutId={`img-${active}`}
              className="max-h-[85vh] max-w-4xl overflow-hidden rounded-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Img
                src={galeri[active].src}
                alt={galeri[active].label}
                className="max-h-[80vh] w-full object-contain"
              />
              <figcaption className="bg-white px-5 py-3 text-center font-medium text-navy-800">
                {galeri[active].label}
              </figcaption>
            </motion.figure>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
