import { Link } from 'react-router-dom'
import { MapPin, Wifi, Coffee, Check } from 'lucide-react'
import type { Hotel } from '../../types'
import SafeImage from '../ui/SafeImage'
import StarRating from '../ui/StarRating'
import PriceBreakdownCard from '../ui/PriceBreakdownCard'

interface HotelCardProps {
  hotel: Hotel
}

export default function HotelCard({ hotel }: HotelCardProps) {
  return (
    <div className="card-hover overflow-hidden rounded-2xl bg-white shadow-md">
      <div className="relative h-52 overflow-hidden">
        <SafeImage
          src={hotel.image}
          alt={hotel.name}
          className="h-full w-full object-cover transition duration-500 hover:scale-105"
        />
        <div className="absolute left-4 top-4 flex items-center gap-1 rounded-full bg-white/95 px-3 py-1">
          <StarRating rating={hotel.rating} stars={hotel.stars} size="sm" />
        </div>
        <span className="absolute right-4 top-4 rounded-full bg-brand-600 px-3 py-1 text-xs font-bold text-white">
          {hotel.stars} Star
        </span>
      </div>

      <div className="p-5">
        <div className="mb-2">
          <h3 className="font-display text-lg font-bold text-slate-800">{hotel.name}</h3>
          <p className="flex items-center gap-1 text-sm text-slate-500">
            <MapPin className="h-3.5 w-3.5" />
            {hotel.city}, {hotel.state}
          </p>
        </div>

        <p className="mb-3 line-clamp-2 text-sm text-slate-600">{hotel.description}</p>

        <div className="mb-3 flex flex-wrap gap-2">
          {hotel.amenities.slice(0, 4).map((amenity) => (
            <span key={amenity} className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs text-slate-600">
              {amenity}
            </span>
          ))}
        </div>

        <div className="mb-3 space-y-1">
          {hotel.benefits.slice(0, 2).map((benefit) => (
            <p key={benefit} className="flex items-center gap-1.5 text-xs text-green-700">
              <Check className="h-3.5 w-3.5 shrink-0" />
              {benefit}
            </p>
          ))}
        </div>

        <div className="mb-4 flex items-center justify-between border-t border-slate-100 pt-4">
          <PriceBreakdownCard basePricePerNight={hotel.basePricePerNight} compact />
          <div className="text-right text-xs text-slate-500">
            <p className="flex items-center justify-end gap-1">
              <Coffee className="h-3 w-3" /> Breakfast included
            </p>
            <p className="flex items-center justify-end gap-1">
              <Wifi className="h-3 w-3" /> Free WiFi
            </p>
          </div>
        </div>

        <div className="flex gap-2">
          <Link
            to={`/hotels/${hotel.id}`}
            className="flex-1 rounded-xl border border-brand-600 py-2.5 text-center text-sm font-semibold text-brand-700 transition hover:bg-brand-50"
          >
            View Details
          </Link>
          <Link
            to={`/book/${hotel.id}`}
            className="flex-1 rounded-xl bg-brand-600 py-2.5 text-center text-sm font-semibold text-white transition hover:bg-brand-700"
          >
            Book Now
          </Link>
        </div>
      </div>
    </div>
  )
}
