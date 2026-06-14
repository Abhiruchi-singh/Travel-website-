import { Star } from 'lucide-react'

interface StarRatingProps {
  rating: number
  stars?: 3 | 4 | 5
  size?: 'sm' | 'md' | 'lg'
  showCount?: boolean
  reviewCount?: number
}

export default function StarRating({ rating, stars, size = 'md', showCount, reviewCount }: StarRatingProps) {
  const sizeClass = size === 'sm' ? 'w-3.5 h-3.5' : size === 'lg' ? 'w-5 h-5' : 'w-4 h-4'

  return (
    <div className="flex items-center gap-1.5">
      {stars && (
        <div className="flex items-center gap-0.5">
          {Array.from({ length: stars }).map((_, i) => (
            <Star key={i} className={`${sizeClass} fill-amber-400 text-amber-400`} />
          ))}
        </div>
      )}
      <div className="flex items-center gap-0.5">
        <Star className={`${sizeClass} fill-amber-400 text-amber-400`} />
        <span className="text-sm font-semibold text-slate-700">{rating.toFixed(1)}</span>
      </div>
      {showCount && reviewCount && (
        <span className="text-sm text-slate-500">({reviewCount.toLocaleString('en-IN')} reviews)</span>
      )}
    </div>
  )
}
