import { MessageCircle } from 'lucide-react'
import { yayasan } from '../data/site'

export default function FloatingCTA() {
  const wa = `https://wa.me/${yayasan.contact.whatsapp}?text=${encodeURIComponent(
    'Halo, saya ingin bertanya tentang pendaftaran (PPDB) di WR Soepratman Samarinda.',
  )}`
  return (
    <a
      href={wa}
      target="_blank"
      rel="noreferrer"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-2 rounded-full bg-emerald-500 py-3 pl-3 pr-4 text-sm font-semibold text-white shadow-[0_14px_30px_-8px_rgba(16,185,129,0.7)] transition-all hover:-translate-y-0.5 hover:bg-emerald-600"
      aria-label="Chat WhatsApp"
    >
      <span className="relative grid h-8 w-8 place-items-center rounded-full bg-white/20">
        <MessageCircle className="h-5 w-5" />
        <span className="absolute inset-0 animate-ping rounded-full bg-white/30" />
      </span>
      <span className="hidden sm:inline">Tanya PPDB</span>
    </a>
  )
}
