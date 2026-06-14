import { useState, useMemo } from 'react'
import { Search } from 'lucide-react'
import DestinationCard from '../components/destinations/DestinationCard'
import { destinations } from '../data/destinations'
import type { Destination } from '../types'

const categories: { value: Destination['category'] | 'all'; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'heritage', label: 'Heritage' },
  { value: 'beach', label: 'Beach' },
  { value: 'hill-station', label: 'Hill Station' },
  { value: 'spiritual', label: 'Spiritual' },
  { value: 'adventure', label: 'Adventure' },
]

export default function DestinationsPage() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState<Destination['category'] | 'all'>('all')

  const filtered = useMemo(
    () =>
      destinations.filter((d) => {
        const matchSearch =
          !search ||
          d.name.toLowerCase().includes(search.toLowerCase()) ||
          d.state.toLowerCase().includes(search.toLowerCase())
        const matchCategory = category === 'all' || d.category === category
        return matchSearch && matchCategory
      }),
    [search, category]
  )

  return (
    <div className="py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="font-display text-4xl font-bold text-slate-800">Explore India</h1>
          <p className="mx-auto mt-3 max-w-2xl text-slate-600">
            Discover {destinations.length} breathtaking destinations across India.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative max-w-md flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search destinations..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-4 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setCategory(cat.value)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                  category === cat.value
                    ? 'bg-brand-600 text-white'
                    : 'bg-white text-slate-600 shadow-sm hover:bg-brand-50'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((d) => (
            <DestinationCard key={d.id} destination={d} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="mt-12 text-center text-slate-500">No destinations found matching your search.</p>
        )}
      </div>
    </div>
  )
}
