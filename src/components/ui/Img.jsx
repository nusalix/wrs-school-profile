import { useState } from 'react'
import { Camera } from 'lucide-react'

/**
 * Image with a graceful fallback. If the source fails to load, it renders a
 * branded navy/gold placeholder instead of a broken-image icon + alt text.
 * Pass sizing/object-fit via className (e.g. "h-full w-full object-cover").
 */
export default function Img({ src, alt = '', className = '', ...rest }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-gradient-to-br from-navy-700 via-navy-800 to-navy-950 ${className}`}
      >
        <span className="grid h-12 w-12 place-items-center rounded-full bg-white/10 text-gold-300">
          <Camera className="h-6 w-6" />
        </span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  )
}
