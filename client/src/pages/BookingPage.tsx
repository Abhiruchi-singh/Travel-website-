import { useState } from 'react'
import { Link, useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Calendar, Users, User, Mail, Phone, MessageSquare } from 'lucide-react'
import SafeImage from '../components/ui/SafeImage'
import PriceBreakdownCard from '../components/ui/PriceBreakdownCard'
import { getHotelById } from '../data/hotels'
import {
  calculateNights,
  calculatePriceBreakdown,
  generateBookingId,
  getMinCheckOutDate,
  getTodayDate,
} from '../utils/pricing'
import type { BookingConfirmation } from '../types'

export default function BookingPage() {
  const { hotelId } = useParams<{ hotelId: string }>()
  const navigate = useNavigate()
  const hotel = getHotelById(hotelId ?? '')

  const [roomTypeId, setRoomTypeId] = useState(hotel?.roomTypes[0]?.id ?? '')
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [guests, setGuests] = useState(2)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [specialRequests, setSpecialRequests] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [confirmed, setConfirmed] = useState<BookingConfirmation | null>(null)

  if (!hotel) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-slate-800">Hotel not found</h2>
        <Link to="/hotels" className="mt-4 text-brand-600 hover:underline">Back to Hotels</Link>
      </div>
    )
  }

  const selectedRoom = hotel.roomTypes.find((r) => r.id === roomTypeId) ?? hotel.roomTypes[0]
  const nights = calculateNights(checkIn, checkOut)
  const breakdown = calculatePriceBreakdown(
    hotel.basePricePerNight,
    nights,
    selectedRoom.priceMultiplier
  )

  const validate = () => {
    const newErrors: Record<string, string> = {}
    if (!checkIn) newErrors.checkIn = 'Check-in date is required'
    if (!checkOut) newErrors.checkOut = 'Check-out date is required'
    if (checkIn && checkOut && checkOut <= checkIn) newErrors.checkOut = 'Check-out must be after check-in'
    if (!name.trim()) newErrors.name = 'Name is required'
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Valid email is required'
    if (!phone.trim() || phone.length < 10) newErrors.phone = 'Valid phone number is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setConfirmed({
      bookingId: generateBookingId(),
      hotelId: hotel.id,
      hotelName: hotel.name,
      destinationName: hotel.destinationName,
      roomTypeId: selectedRoom.id,
      roomTypeName: selectedRoom.name,
      checkIn,
      checkOut,
      guests,
      name,
      email,
      phone,
      specialRequests,
      priceBreakdown: breakdown,
      bookedAt: new Date().toISOString(),
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (confirmed) {
    return (
      <div className="py-10">
        <div className="mx-auto max-w-2xl px-4 sm:px-6">
          <div className="rounded-2xl bg-white p-8 shadow-lg text-center">
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-3xl">✓</div>
            <h1 className="font-display text-3xl font-bold text-slate-800">Booking Confirmed!</h1>
            <p className="mt-2 text-slate-600">Your reservation has been successfully placed.</p>
            <div className="mt-6 rounded-xl bg-brand-50 p-4">
              <p className="text-sm text-brand-600">Booking ID</p>
              <p className="text-2xl font-bold text-brand-800">{confirmed.bookingId}</p>
            </div>
            <dl className="mt-6 space-y-3 text-left text-sm">
              <div className="flex justify-between border-b border-slate-100 pb-2">
                <dt className="text-slate-500">Hotel</dt>
                <dd className="font-medium">{confirmed.hotelName}</dd>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-2">
                <dt className="text-slate-500">Total (incl. GST)</dt>
                <dd className="font-bold text-brand-700">₹{confirmed.priceBreakdown.total.toLocaleString('en-IN')}</dd>
              </div>
            </dl>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button onClick={() => navigate('/hotels')} className="rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-700">
                Browse More Hotels
              </button>
              <button onClick={() => navigate('/')} className="rounded-xl border border-slate-200 px-6 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50">
                Back to Home
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link to={`/hotels/${hotel.id}`} className="mb-6 inline-flex items-center gap-1 text-sm text-brand-600 hover:underline">
          <ArrowLeft className="h-4 w-4" /> Back to {hotel.name}
        </Link>
        <h1 className="font-display text-3xl font-bold text-slate-800">Book Your Stay</h1>
        <p className="mt-1 text-slate-600">{hotel.name} · {hotel.city} · {hotel.stars} Star</p>

        <form onSubmit={handleSubmit} className="mt-8 grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="mb-4 font-semibold text-slate-800">Stay Details</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 flex items-center gap-1 text-xs font-medium text-slate-500">
                    <Calendar className="h-3.5 w-3.5" /> Check-in
                  </label>
                  <input type="date" value={checkIn} min={getTodayDate()} onChange={(e) => setCheckIn(e.target.value)}
                    className={`w-full rounded-xl border px-4 py-3 text-sm ${errors.checkIn ? 'border-red-400' : 'border-slate-200'}`} />
                  {errors.checkIn && <p className="mt-1 text-xs text-red-500">{errors.checkIn}</p>}
                </div>
                <div>
                  <label className="mb-1.5 flex items-center gap-1 text-xs font-medium text-slate-500">
                    <Calendar className="h-3.5 w-3.5" /> Check-out
                  </label>
                  <input type="date" value={checkOut} min={getMinCheckOutDate(checkIn) || getTodayDate()} onChange={(e) => setCheckOut(e.target.value)}
                    className={`w-full rounded-xl border px-4 py-3 text-sm ${errors.checkOut ? 'border-red-400' : 'border-slate-200'}`} />
                  {errors.checkOut && <p className="mt-1 text-xs text-red-500">{errors.checkOut}</p>}
                </div>
                <div>
                  <label className="mb-1.5 flex items-center gap-1 text-xs font-medium text-slate-500">
                    <Users className="h-3.5 w-3.5" /> Guests
                  </label>
                  <select value={guests} onChange={(e) => setGuests(Number(e.target.value))} className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm">
                    {[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n} Guest{n > 1 ? 's' : ''}</option>)}
                  </select>
                </div>
                <div>
                  <label className="mb-1.5 text-xs font-medium text-slate-500">Room Type</label>
                  <select value={roomTypeId} onChange={(e) => setRoomTypeId(e.target.value)} className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm">
                    {hotel.roomTypes.map((room) => (
                      <option key={room.id} value={room.id}>{room.name} — {room.bedType}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm">
              <h2 className="mb-4 font-semibold text-slate-800">Guest Information</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 flex items-center gap-1 text-xs font-medium text-slate-500"><User className="h-3.5 w-3.5" /> Name</label>
                  <input type="text" value={name} onChange={(e) => setName(e.target.value)} className={`w-full rounded-xl border px-4 py-3 text-sm ${errors.name ? 'border-red-400' : 'border-slate-200'}`} />
                  {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
                </div>
                <div>
                  <label className="mb-1.5 flex items-center gap-1 text-xs font-medium text-slate-500"><Mail className="h-3.5 w-3.5" /> Email</label>
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={`w-full rounded-xl border px-4 py-3 text-sm ${errors.email ? 'border-red-400' : 'border-slate-200'}`} />
                  {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
                </div>
                <div>
                  <label className="mb-1.5 flex items-center gap-1 text-xs font-medium text-slate-500"><Phone className="h-3.5 w-3.5" /> Phone</label>
                  <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} className={`w-full rounded-xl border px-4 py-3 text-sm ${errors.phone ? 'border-red-400' : 'border-slate-200'}`} />
                  {errors.phone && <p className="mt-1 text-xs text-red-500">{errors.phone}</p>}
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1.5 flex items-center gap-1 text-xs font-medium text-slate-500"><MessageSquare className="h-3.5 w-3.5" /> Special Requests</label>
                  <textarea value={specialRequests} onChange={(e) => setSpecialRequests(e.target.value)} rows={3} className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm" />
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="sticky top-24 overflow-hidden rounded-2xl bg-white shadow-sm">
              <SafeImage src={hotel.image} alt={hotel.name} className="h-40 w-full object-cover" />
              <div className="p-5">
                <h3 className="font-semibold text-slate-800">{hotel.name}</h3>
                <p className="text-sm text-slate-500">{selectedRoom.name} · {nights} night{nights > 1 ? 's' : ''}</p>
                <div className="mt-4">
                  <PriceBreakdownCard basePricePerNight={hotel.basePricePerNight} nights={nights} priceMultiplier={selectedRoom.priceMultiplier} breakdown={breakdown} />
                </div>
                <button type="submit" className="mt-4 w-full rounded-xl bg-brand-600 py-3.5 text-sm font-semibold text-white hover:bg-brand-700">
                  Confirm Booking
                </button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
