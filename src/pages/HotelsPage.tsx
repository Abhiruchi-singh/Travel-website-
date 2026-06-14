import { useState, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, SlidersHorizontal } from 'lucide-react'
import HotelCard from '../components/hotels/HotelCard'
import { filterHotels } from '../data/hotels'
import { destinations } from '../data/destinations'

export default function HotelsPage() {
  const [searchParams] = useSearchParams()
  const [search, setSearch] = useState('')
  const [destinationId, setDestinationId] = useState(searchParams.get('destination') ?? '')
  const [stars, setStars] = useState<number | ''>('')
  const [maxPrice, setMaxPrice] = useState<number | ''>('')
  const [showFilters, setShowFilters] = useState(false)

  const filteredHotels = useMemo(
    () =>
      filterHotels({
        destinationId: destinationId || undefined,
        stars: stars || undefined,
        maxPrice: maxPrice || undefined,
        search: search || undefined,
      }),
    [destinationId, stars, maxPrice, search]
  )

  return (
    <div className="py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="font-display text-4xl font-bold text-slate-800">Hotels in India</h1>
          <p className="mx-auto mt-3 max-w-2xl text-slate-600">
            Browse premium 3, 4 & 5-star hotels with transparent per-night pricing including GST and service charges.
          </p>
        </div>

        <div className="mt-8 rounded-2xl bg-white p-4 shadow-sm sm:p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search hotels by name or city..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-600 hover:bg-slate-50 lg:hidden"
            >
              <SlidersHorizontal className="h-4 w-4" /> Filters
            </button>
            <div className={`grid gap-4 sm:grid-cols-3 ${showFilters ? 'grid' : 'hidden lg:grid'}`}>
              <select
                value={destinationId}
                onChange={(e) => setDestinationId(e.target.value)}
                className="rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-brand-500 focus:outline-none"
              >
                <option value="">All Destinations</option>
                {destinations.map((d) => (
                  <option key={d.id} value={d.id}>{d.name}</option>
                ))}
              </select>
              <select
                value={stars}
                onChange={(e) => setStars(e.target.value ? Number(e.target.value) : '')}
                className="rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-brand-500 focus:outline-none"
              >
                <option value="">All Star Ratings</option>
                <option value="5">5 Star</option>
                <option value="4">4 Star</option>
                <option value="3">3 Star</option>
              </select>
              <select
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value ? Number(e.target.value) : '')}
                className="rounded-xl border border-slate-200 px-4 py-3 text-sm focus:border-brand-500 focus:outline-none"
              >
                <option value="">Any Price</option>
                <option value="5000">Under ₹5,000/night</option>
                <option value="10000">Under ₹10,000/night</option>
                <option value="20000">Under ₹20,000/night</option>
                <option value="35000">Under ₹35,000/night</option>
              </select>
            </div>
          </div>
        </div>

        <p className="mt-6 text-sm text-slate-500">
          Showing {filteredHotels.length} hotel{filteredHotels.length !== 1 ? 's' : ''}
        </p>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {filteredHotels.map((h) => (
            <HotelCard key={h.id} hotel={h} />
          ))}
        </div>

        {filteredHotels.length === 0 && (
          <p className="mt-12 text-center text-slate-500">No hotels found matching your filters.</p>
        )}
      </div>
    </div>
  )
}
