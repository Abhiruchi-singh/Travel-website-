import { Link } from 'react-router-dom'
import { Compass, Mail, Phone, MapPin, Share2 } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-600 text-white">
                <Compass className="h-5 w-5" />
              </div>
              <span className="font-display text-xl font-bold text-white">BharatYatra</span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              Your trusted partner for discovering India's most beautiful destinations and premium hotels with transparent GST pricing.
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-semibold text-white">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/destinations" className="hover:text-brand-400">Destinations</Link></li>
              <li><Link to="/hotels" className="hover:text-brand-400">Hotels</Link></li>
              <li><Link to="/how-it-works" className="hover:text-brand-400">How It Works</Link></li>
              <li><Link to="/contact" className="hover:text-brand-400">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold text-white">Popular Destinations</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/destinations/goa" className="hover:text-brand-400">Goa</Link></li>
              <li><Link to="/destinations/jaipur" className="hover:text-brand-400">Jaipur</Link></li>
              <li><Link to="/destinations/kerala" className="hover:text-brand-400">Kerala</Link></li>
              <li><Link to="/destinations/ladakh" className="hover:text-brand-400">Ladakh</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 font-semibold text-white">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-brand-400" />
                support@bharatyatra.com
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-brand-400" />
                +91 98765 43210
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-brand-400" />
                New Delhi, India
              </li>
            </ul>
            <div className="mt-4 flex gap-3">
              <a href="#" className="rounded-lg bg-slate-800 p-2 hover:bg-brand-600" aria-label="Share on Facebook">
                <Share2 className="h-4 w-4" />
              </a>
              <a href="#" className="rounded-lg bg-slate-800 p-2 hover:bg-brand-600" aria-label="Share on Instagram">
                <Share2 className="h-4 w-4" />
              </a>
              <a href="#" className="rounded-lg bg-slate-800 p-2 hover:bg-brand-600" aria-label="Share on Twitter">
                <Share2 className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-800 pt-6 text-center text-sm text-slate-500">
          <p>&copy; {new Date().getFullYear()} BharatYatra. All prices include applicable GST as per Government of India norms.</p>
        </div>
      </div>
    </footer>
  )
}
