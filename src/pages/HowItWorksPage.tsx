import { Search, Hotel, CreditCard, CheckCircle, BadgeIndianRupee, Shield, Headphones } from 'lucide-react'
import { Link } from 'react-router-dom'

const steps = [
  {
    icon: Search,
    title: 'Browse & Search',
    description: 'Explore 10+ iconic Indian destinations and browse curated 3, 4 & 5-star hotels. Use filters for destination, star rating, and price range.',
  },
  {
    icon: Hotel,
    title: 'Compare Hotels',
    description: 'View detailed hotel pages with star ratings, amenities, guest benefits, room types, photo galleries, and transparent per-night pricing with GST breakdown.',
  },
  {
    icon: CreditCard,
    title: 'Book Your Stay',
    description: 'Select your dates, room type, and fill in guest details. Review the complete price breakdown including GST (12% or 18%) and 5% service charge before confirming.',
  },
  {
    icon: CheckCircle,
    title: 'Get Confirmation',
    description: 'Receive instant booking confirmation with a unique Booking ID. Present this ID at hotel check-in along with a valid photo ID.',
  },
]

export default function HowItWorksPage() {
  return (
    <div className="py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="font-display text-4xl font-bold text-slate-800">How It Works</h1>
          <p className="mx-auto mt-3 max-w-2xl text-slate-600">
            Booking your perfect Indian getaway is simple and transparent. Here's how BharatYatra works.
          </p>
        </div>

        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          {steps.map((step, i) => (
            <div key={step.title} className="relative rounded-2xl bg-white p-6 shadow-sm">
              <span className="absolute -top-3 -left-3 flex h-8 w-8 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-white">
                {i + 1}
              </span>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-600">
                <step.icon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-xl font-bold text-slate-800">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-16">
          <h2 className="font-display text-2xl font-bold text-slate-800">Understanding GST on Hotel Rooms</h2>
          <p className="mt-2 text-slate-600">As per Government of India GST norms for hotel accommodation:</p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-center gap-2">
                <BadgeIndianRupee className="h-5 w-5 text-brand-600" />
                <h3 className="font-semibold">Rooms ₹1,000 – ₹7,500/night</h3>
              </div>
              <p className="mt-2 text-sm text-slate-600">GST @ 12% applicable on room tariff</p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-5">
              <div className="flex items-center gap-2">
                <BadgeIndianRupee className="h-5 w-5 text-brand-600" />
                <h3 className="font-semibold">Rooms above ₹7,500/night</h3>
              </div>
              <p className="mt-2 text-sm text-slate-600">GST @ 18% applicable on room tariff</p>
            </div>
          </div>
          <p className="mt-4 text-sm text-slate-500">
            Additionally, a 5% service charge is applied. All prices on BharatYatra show the complete breakdown — no hidden charges.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-3">
          <div className="rounded-xl bg-brand-50 p-5 text-center">
            <Shield className="mx-auto h-8 w-8 text-brand-600" />
            <h3 className="mt-3 font-semibold text-slate-800">Flexible Cancellation</h3>
            <p className="mt-1 text-sm text-slate-600">Most hotels offer free cancellation 24-72 hours before check-in.</p>
          </div>
          <div className="rounded-xl bg-brand-50 p-5 text-center">
            <Headphones className="mx-auto h-8 w-8 text-brand-600" />
            <h3 className="mt-3 font-semibold text-slate-800">24/7 Support</h3>
            <p className="mt-1 text-sm text-slate-600">Our team is available round the clock for booking assistance.</p>
          </div>
          <div className="rounded-xl bg-brand-50 p-5 text-center">
            <CheckCircle className="mx-auto h-8 w-8 text-brand-600" />
            <h3 className="mt-3 font-semibold text-slate-800">Instant Confirmation</h3>
            <p className="mt-1 text-sm text-slate-600">Get your booking ID immediately after confirmation.</p>
          </div>
        </div>

        <div className="mt-12 text-center">
          <Link
            to="/hotels"
            className="inline-block rounded-xl bg-brand-600 px-8 py-3 text-sm font-semibold text-white hover:bg-brand-700"
          >
            Start Booking Now
          </Link>
        </div>
      </div>
    </div>
  )
}
