import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import HeroSearch from '../components/home/HeroSearch'
import WhyChooseUs, { BookingSteps } from '../components/home/WhyChooseUs'
import DestinationCard from '../components/destinations/DestinationCard'
import HotelCard from '../components/hotels/HotelCard'
import { destinations } from '../data/destinations'
import { hotels } from '../data/hotels'

export default function HomePage() {
  const featuredDestinations = destinations.slice(0, 6)
  const featuredHotels = hotels.filter((h) => h.stars >= 4).slice(0, 4)

  return (
    <>
      <HeroSearch />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="font-display text-3xl font-bold text-slate-800">Popular Destinations</h2>
              <p className="mt-2 text-slate-600">Explore the most beautiful places across India</p>
            </div>
            <Link
              to="/destinations"
              className="hidden items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700 sm:flex"
            >
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredDestinations.map((d) => (
              <DestinationCard key={d.id} destination={d} />
            ))}
          </div>
          <Link
            to="/destinations"
            className="mt-6 flex items-center justify-center gap-1 text-sm font-semibold text-brand-600 sm:hidden"
          >
            View All Destinations <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <WhyChooseUs />

      <section className="bg-slate-100 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="font-display text-3xl font-bold text-slate-800">Premium Hotels</h2>
              <p className="mt-2 text-slate-600">Handpicked 4 & 5-star stays with GST-inclusive pricing</p>
            </div>
            <Link
              to="/hotels"
              className="hidden items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700 sm:flex"
            >
              View All <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
            {featuredHotels.map((h) => (
              <HotelCard key={h.id} hotel={h} />
            ))}
          </div>
        </div>
      </section>

      <BookingSteps />

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-brand-600 to-brand-800 p-8 text-center text-white sm:p-12">
            <h2 className="font-display text-3xl font-bold">Ready to Explore India?</h2>
            <p className="mx-auto mt-3 max-w-xl text-brand-100">
              Start planning your perfect Indian vacation today. Browse destinations, compare hotels, and book with confidence.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
              <Link
                to="/destinations"
                className="rounded-xl bg-white px-8 py-3 text-sm font-semibold text-brand-700 transition hover:bg-brand-50"
              >
                Explore Destinations
              </Link>
              <Link
                to="/hotels"
                className="rounded-xl border-2 border-white/30 px-8 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                Find Hotels
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
