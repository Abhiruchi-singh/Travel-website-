import { Search, MapPin, Calendar, Users } from 'lucide-react'
import { useState } from 'react'
import { destinations } from '../../data/destinations'
import { IMG } from '../../data/imageUrls'
import SafeImage from '../ui/SafeImage'

export default function HeroSearch() {
  const [destination, setDestination] = useState('')
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState('2')

  const handleSearch = () => {
    const params = new URLSearchParams()
    if (destination) params.set('destination', destination)
    if (checkIn) params.set('checkIn', checkIn)
    if (checkOut) params.set('checkOut', checkOut)
    if (guests) params.set('guests', guests)
    window.location.href = `/hotels?${params.toString()}`
  }

  return (
    <section className="relative min-h-[85vh] flex items-center">
      <div className="absolute inset-0">
        <SafeImage
          src={IMG.hero}
          alt="India travel"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/90 via-slate-900/70 to-slate-900/40" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="mb-4 inline-block rounded-full bg-brand-500/20 px-4 py-1.5 text-sm font-medium text-brand-300 ring-1 ring-brand-400/30">
            🇮🇳 Discover Incredible India
          </span>
          <h1 className="font-display text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Explore India's Finest{' '}
            <span className="text-brand-400">Destinations</span> & Hotels
          </h1>
          <p className="mt-4 text-lg text-slate-300">
            Book premium 3, 4 & 5-star hotels across India with transparent per-night pricing including GST. Your perfect journey starts here.
          </p>
        </div>

        <div className="mt-10 rounded-2xl bg-white p-4 shadow-2xl sm:p-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <label className="mb-1.5 flex items-center gap-1 text-xs font-medium text-slate-500">
                <MapPin className="h-3.5 w-3.5" /> Destination
              </label>
              <select
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
              >
                <option value="">All Destinations</option>
                {destinations.map((d) => (
                  <option key={d.id} value={d.id}>{d.name}, {d.state}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 flex items-center gap-1 text-xs font-medium text-slate-500">
                <Calendar className="h-3.5 w-3.5" /> Check In
              </label>
              <input
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
              />
            </div>
            <div>
              <label className="mb-1.5 flex items-center gap-1 text-xs font-medium text-slate-500">
                <Calendar className="h-3.5 w-3.5" /> Check Out
              </label>
              <input
                type="date"
                value={checkOut}
                onChange={(e) => setCheckOut(e.target.value)}
                min={checkIn || new Date().toISOString().split('T')[0]}
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
              />
            </div>
            <div>
              <label className="mb-1.5 flex items-center gap-1 text-xs font-medium text-slate-500">
                <Users className="h-3.5 w-3.5" /> Guests
              </label>
              <select
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
              >
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <option key={n} value={n}>{n} Guest{n > 1 ? 's' : ''}</option>
                ))}
              </select>
            </div>
          </div>
          <button
            onClick={handleSearch}
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 py-3.5 text-sm font-semibold text-white transition hover:bg-brand-700 sm:w-auto sm:px-10"
          >
            <Search className="h-4 w-4" />
            Search Hotels
          </button>
        </div>

        <div className="mt-8 flex flex-wrap gap-6 text-sm text-slate-400">
          <span>✓ GST-inclusive pricing</span>
          <span>✓ 3, 4 & 5 Star Hotels</span>
          <span>✓ Free cancellation options</span>
          <span>✓ Instant booking confirmation</span>
        </div>
      </div>
    </section>
  )
}
