import { useEffect, useState } from 'react'
import { ImageOff } from 'lucide-react'
import { FALLBACK_IMAGE } from '../../data/imageUrls'

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc?: string
  showPlaceholder?: boolean
}

export default function SafeImage({
  src,
  alt,
  className = '',
  fallbackSrc = FALLBACK_IMAGE,
  showPlaceholder = true,
  loading = 'lazy',
  ...props
}: SafeImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    setCurrentSrc(src)
    setFailed(false)
  }, [src])

  const handleError = () => {
    if (currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc)
    } else {
      setFailed(true)
    }
  }

  if (failed && showPlaceholder) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-brand-100 to-brand-200 text-brand-700 ${className}`}
        role="img"
        aria-label={alt}
      >
        <ImageOff className="mb-2 h-8 w-8 opacity-60" />
        <span className="px-3 text-center text-xs font-medium opacity-80">{alt}</span>
      </div>
    )
  }

  return (
    <img
      {...props}
      src={currentSrc}
      alt={alt}
      className={className}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={handleError}
    />
  )
}
