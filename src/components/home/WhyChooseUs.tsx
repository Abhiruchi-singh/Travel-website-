import { Link } from 'react-router-dom'
import { ArrowRight, Shield, BadgeIndianRupee, Headphones, Award } from 'lucide-react'

const features = [
  {
    icon: BadgeIndianRupee,
    title: 'Transparent GST Pricing',
    description: 'All hotel prices show base rate, GST (12%/18%), and service charges — no hidden fees.',
  },
  {
    icon: Award,
    title: 'Premium Star Hotels',
    description: 'Curated selection of 3, 4, and 5-star hotels across India\'s top destinations.',
  },
  {
    icon: Shield,
    title: 'Secure Booking',
    description: 'Instant confirmation with flexible cancellation policies on most properties.',
  },
  {
    icon: Headphones,
    title: '24/7 Support',
    description: 'Dedicated travel support team available round the clock for your queries.',
  },
]

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="font-display text-3xl font-bold text-slate-800 sm:text-4xl">
            Why Choose <span className="text-gradient">BharatYatra</span>?
          </h2>
          <p className="mx-auto mt-3 max-w-2xl text-slate-600">
            We make planning your India trip simple, transparent, and memorable.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-slate-100 bg-slate-50 p-6 transition hover:border-brand-200 hover:shadow-lg"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-brand-100 text-brand-600">
                <feature.icon className="h-6 w-6" />
              </div>
              <h3 className="mb-2 font-semibold text-slate-800">{feature.title}</h3>
              <p className="text-sm text-slate-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function BookingSteps() {
  const steps = [
    { step: '01', title: 'Choose Destination', desc: 'Browse 10+ iconic Indian destinations with detailed guides and photos.' },
    { step: '02', title: 'Select Hotel', desc: 'Pick from 3, 4, or 5-star hotels with full amenity details and GST pricing.' },
    { step: '03', title: 'Book & Pay', desc: 'Fill in your details, review price breakdown with GST, and confirm booking.' },
    { step: '04', title: 'Enjoy Your Trip', desc: 'Receive instant confirmation and check in with your booking ID.' },
  ]

  return (
    <section className="bg-brand-900 py-16 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-3xl font-bold">How Booking Works</h2>
            <p className="mt-2 text-brand-200">Simple 4-step process to book your dream stay</p>
          </div>
          <Link
            to="/how-it-works"
            className="flex items-center gap-1 text-sm font-medium text-brand-300 hover:text-white"
          >
            Learn more <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((item) => (
            <div key={item.step} className="rounded-2xl bg-white/10 p-6 backdrop-blur-sm">
              <span className="text-3xl font-bold text-brand-400">{item.step}</span>
              <h3 className="mt-3 font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-brand-200">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
