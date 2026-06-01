import { Home, ArrowLeft } from 'lucide-react'
import { Button } from '../components/ui/Primitives'

export default function NotFound() {
  return (
    <section className="relative grid min-h-[80svh] place-items-center overflow-hidden gradient-navy px-6 text-center">
      <div className="pattern-grid absolute inset-0 opacity-40" />
      <div className="relative">
        <p className="font-display text-[7rem] font-extrabold leading-none text-gradient-gold sm:text-[10rem]">
          404
        </p>
        <h1 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
          Halaman tidak ditemukan
        </h1>
        <p className="mx-auto mt-3 max-w-md text-navy-100/70">
          Maaf, halaman yang Anda cari tidak tersedia. Mari kembali ke beranda.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Button to="/" variant="gold">
            <Home className="h-4 w-4" /> Ke Beranda
          </Button>
          <Button to="/ppdb" variant="ghostLight">
            <ArrowLeft className="h-4 w-4" /> Info PPDB
          </Button>
        </div>
      </div>
    </section>
  )
}
