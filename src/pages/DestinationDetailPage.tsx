import { Link, useParams } from 'react-router-dom'
import { MapPin, Calendar, Clock, ArrowLeft, Check } from 'lucide-react'
import StarRating from '../components/ui/StarRating'
import HotelCard from '../components/hotels/HotelCard'
import { getDestinationById } from '../data/destinations'
import { getHotelsByDestination } from '../data/hotels'

export default function DestinationDetailPage() {
  const { id } = useParams<{ id: string }>()
  const destination = getDestinationById(id ?? '')
  const hotels = getHotelsByDestination(id ?? '')

  if (!destination) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-slate-800">Destination not found</h2>
        <Link to="/destinations" className="mt-4 text-brand-600 hover:underline">Back to Destinations</Link>
      </div>
    )
  }

  return (
    <div>
      <div className="relative h-72 sm:h-96">
        <img src={destination.image} alt={destination.name} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
          <Link to="/destinations" className="mb-4 inline-flex items-center gap-1 text-sm text-white/80 hover:text-white">
            <ArrowLeft className="h-4 w-4" /> Back to Destinations
          </Link>
          <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">{destination.name}</h1>
          <p className="mt-2 flex items-center gap-1 text-white/90">
            <MapPin className="h-4 w-4" /> {destination.state}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="mb-6 flex flex-wrap items-center gap-4">
              <StarRating rating={destination.rating} showCount reviewCount={destination.reviewCount} />
              <span className="flex items-center gap-1 text-sm text-slate-500">
                <Calendar className="h-4 w-4" /> Best time: {destination.bestTime}
              </span>
              <span className="flex items-center gap-1 text-sm text-slate-500">
                <Clock className="h-4 w-4" /> Duration: {destination.duration}
              </span>
            </div>

            <p className="text-lg leading-relaxed text-slate-600">{destination.description}</p>

            <h3 className="mt-8 font-display text-2xl font-bold text-slate-800">Highlights</h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {destination.highlights.map((h) => (
                <div key={h} className="flex items-center gap-2 rounded-xl bg-brand-50 px-4 py-3 text-sm text-brand-800">
                  <Check className="h-4 w-4 shrink-0 text-brand-600" />
                  {h}
                </div>
              ))}
            </div>

            <h3 className="mt-8 font-display text-2xl font-bold text-slate-800">Gallery</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {destination.gallery.map((img, i) => (
                <img key={i} src={img} alt={`${destination.name} ${i + 1}`} className="h-48 w-full rounded-xl object-cover" loading="lazy" />
              ))}
            </div>
          </div>

          <div>
            <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="font-display text-xl font-bold text-slate-800">Trip Info</h3>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between">
                  <dt className="text-slate-500">State</dt>
                  <dd className="font-medium">{destination.state}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-500">Best Time</dt>
                  <dd className="font-medium">{destination.bestTime}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-500">Ideal Duration</dt>
                  <dd className="font-medium">{destination.duration}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-500">Category</dt>
                  <dd className="font-medium capitalize">{destination.category.replace('-', ' ')}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-500">Hotels Available</dt>
                  <dd className="font-medium">{hotels.length}</dd>
                </div>
              </dl>
              <Link
                to={`/hotels?destination=${destination.id}`}
                className="mt-6 block rounded-xl bg-brand-600 py-3 text-center text-sm font-semibold text-white transition hover:bg-brand-700"
              >
                View Hotels in {destination.name}
              </Link>
            </div>
          </div>
        </div>

        {hotels.length > 0 && (
          <div className="mt-16">
            <h2 className="font-display text-3xl font-bold text-slate-800">
              Hotels in {destination.name}
            </h2>
            <p className="mt-2 text-slate-600">Per-night rates with GST — book your perfect stay</p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {hotels.map((h) => (
                <HotelCard key={h.id} hotel={h} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
