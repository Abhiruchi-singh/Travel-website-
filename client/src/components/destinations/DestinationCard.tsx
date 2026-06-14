import { Link } from 'react-router-dom'
import { MapPin, Clock, Calendar } from 'lucide-react'
import type { Destination } from '../../types'
import StarRating from '../ui/StarRating'
import SafeImage from '../ui/SafeImage'

const categoryLabels: Record<Destination['category'], string> = {
  heritage: 'Heritage',
  beach: 'Beach',
  'hill-station': 'Hill Station',
  wildlife: 'Wildlife',
  spiritual: 'Spiritual',
  adventure: 'Adventure',
}

interface DestinationCardProps {
  destination: Destination
}

export default function DestinationCard({ destination }: DestinationCardProps) {
  return (
    <Link
      to={`/destinations/${destination.id}`}
      className="group card-hover overflow-hidden rounded-2xl bg-white shadow-md"
    >
      <div className="relative h-56 overflow-hidden">
        <SafeImage
          src={destination.image}
          alt={destination.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand-700">
          {categoryLabels[destination.category]}
        </span>
        <div className="absolute bottom-4 left-4 right-4">
          <h3 className="font-display text-2xl font-bold text-white">{destination.name}</h3>
          <p className="flex items-center gap-1 text-sm text-white/90">
            <MapPin className="h-3.5 w-3.5" />
            {destination.state}
          </p>
        </div>
      </div>
      <div className="p-5">
        <p className="mb-3 line-clamp-2 text-sm text-slate-600">{destination.tagline}</p>
        <StarRating rating={destination.rating} showCount reviewCount={destination.reviewCount} />
        <div className="mt-3 flex items-center gap-4 text-xs text-slate-500">
          <span className="flex items-center gap-1">
            <Calendar className="h-3.5 w-3.5" />
            {destination.bestTime}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {destination.duration}
          </span>
        </div>
      </div>
    </Link>
  )
}
