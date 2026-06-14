import { Link, useParams } from 'react-router-dom'
import { MapPin, Clock, Check, Wifi, ArrowLeft, Shield } from 'lucide-react'
import StarRating from '../components/ui/StarRating'
import PriceBreakdownCard from '../components/ui/PriceBreakdownCard'
import { getHotelById } from '../data/hotels'

export default function HotelDetailPage() {
  const { id } = useParams<{ id: string }>()
  const hotel = getHotelById(id ?? '')

  if (!hotel) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-slate-800">Hotel not found</h2>
        <Link to="/hotels" className="mt-4 text-brand-600 hover:underline">Back to Hotels</Link>
      </div>
    )
  }

  return (
    <div>
      <div className="relative h-72 sm:h-[28rem]">
        <img src={hotel.image} alt={hotel.name} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
          <Link to="/hotels" className="mb-4 inline-flex items-center gap-1 text-sm text-white/80 hover:text-white">
            <ArrowLeft className="h-4 w-4" /> Back to Hotels
          </Link>
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full bg-amber-400 px-3 py-1 text-xs font-bold text-amber-900">
              {hotel.stars} STAR HOTEL
            </span>
            <StarRating rating={hotel.rating} showCount reviewCount={hotel.reviewCount} />
          </div>
          <h1 className="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">{hotel.name}</h1>
          <p className="mt-1 flex items-center gap-1 text-white/90">
            <MapPin className="h-4 w-4" /> {hotel.city}, {hotel.state}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-10">
            <section>
              <h2 className="font-display text-2xl font-bold text-slate-800">About This Hotel</h2>
              <p className="mt-3 leading-relaxed text-slate-600">{hotel.description}</p>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-slate-800">Gallery</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-3">
                {hotel.gallery.map((img, i) => (
                  <img key={i} src={img} alt={`${hotel.name} ${i + 1}`} className="h-44 w-full rounded-xl object-cover" loading="lazy" />
                ))}
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-slate-800">Amenities</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {hotel.amenities.map((a) => (
                  <div key={a} className="flex items-center gap-2 rounded-xl bg-slate-50 px-4 py-3 text-sm">
                    <Wifi className="h-4 w-4 text-brand-600" />
                    {a}
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-slate-800">Guest Benefits</h2>
              <div className="mt-4 space-y-2">
                {hotel.benefits.map((b) => (
                  <div key={b} className="flex items-center gap-2 text-sm text-green-700">
                    <Check className="h-4 w-4 shrink-0" />
                    {b}
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-slate-800">Room Types & Pricing</h2>
              <div className="mt-4 space-y-4">
                {hotel.roomTypes.map((room) => (
                  <div key={room.id} className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 p-5 sm:flex-row sm:items-center">
                    <div>
                      <h3 className="font-semibold text-slate-800">{room.name}</h3>
                      <p className="text-sm text-slate-500">
                        {room.bedType} · Up to {room.capacity} guests
                      </p>
                    </div>
                    <PriceBreakdownCard
                      basePricePerNight={hotel.basePricePerNight}
                      priceMultiplier={room.priceMultiplier}
                      compact
                    />
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="font-display text-2xl font-bold text-slate-800">Cancellation Policy</h2>
              <div className="mt-3 flex items-start gap-2 rounded-xl bg-amber-50 p-4 text-sm text-amber-800">
                <Shield className="mt-0.5 h-4 w-4 shrink-0" />
                {hotel.cancellationPolicy}
              </div>
            </section>
          </div>

          <div>
            <div className="sticky top-24 space-y-4">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <PriceBreakdownCard basePricePerNight={hotel.basePricePerNight} />
                <dl className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-slate-500">Check-in</dt>
                    <dd className="flex items-center gap-1 font-medium">
                      <Clock className="h-3.5 w-3.5" /> {hotel.checkIn}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-slate-500">Check-out</dt>
                    <dd className="flex items-center gap-1 font-medium">
                      <Clock className="h-3.5 w-3.5" /> {hotel.checkOut}
                    </dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-slate-500">Star Rating</dt>
                    <dd className="font-medium">{hotel.stars} Star</dd>
                  </div>
                </dl>
                <Link
                  to={`/book/${hotel.id}`}
                  className="mt-6 block rounded-xl bg-brand-600 py-3.5 text-center text-sm font-semibold text-white transition hover:bg-brand-700"
                >
                  Book This Hotel
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
