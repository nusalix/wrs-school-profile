import { Star } from 'lucide-react'

/* Infinite scrolling strip of achievement chips. */
export default function Marquee({ items }) {
  const doubled = [...items, ...items]
  return (
    <div className="relative flex overflow-hidden border-y border-navy-100 bg-cream py-4">
      <div className="animate-marquee flex shrink-0 items-center gap-10 pr-10">
        {doubled.map((item, i) => (
          <span
            key={i}
            className="flex shrink-0 items-center gap-3 text-sm font-semibold uppercase tracking-wider text-navy-700"
          >
            <Star className="h-4 w-4 fill-gold-400 text-gold-400" />
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
