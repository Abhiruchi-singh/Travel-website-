export interface Destination {
  id: string
  name: string
  state: string
  tagline: string
  description: string
  image: string
  gallery: string[]
  bestTime: string
  duration: string
  highlights: string[]
  category: 'heritage' | 'beach' | 'hill-station' | 'wildlife' | 'spiritual' | 'adventure'
  rating: number
  reviewCount: number
}

export interface Hotel {
  id: string
  name: string
  destinationId: string
  destinationName: string
  city: string
  state: string
  stars: 3 | 4 | 5
  image: string
  gallery: string[]
  description: string
  basePricePerNight: number
  amenities: string[]
  benefits: string[]
  checkIn: string
  checkOut: string
  rating: number
  reviewCount: number
  roomTypes: RoomType[]
  cancellationPolicy: string
}

export interface RoomType {
  id: string
  name: string
  capacity: number
  bedType: string
  priceMultiplier: number
}

export interface PriceBreakdown {
  basePrice: number
  nights: number
  subtotal: number
  gstRate: number
  gstAmount: number
  serviceCharge: number
  total: number
}

export interface BookingFormData {
  hotelId: string
  hotelName: string
  destinationName: string
  roomTypeId: string
  roomTypeName: string
  checkIn: string
  checkOut: string
  guests: number
  name: string
  email: string
  phone: string
  specialRequests: string
}

export interface BookingConfirmation extends BookingFormData {
  bookingId: string
  priceBreakdown: PriceBreakdown
  bookedAt: string
}
