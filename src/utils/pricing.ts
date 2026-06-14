import type { PriceBreakdown } from '../types'

const GST_SLAB_LOW = 0.12
const GST_SLAB_HIGH = 0.18
const GST_THRESHOLD = 7500
const SERVICE_CHARGE_RATE = 0.05

export function calculateGST(basePricePerNight: number): number {
  return basePricePerNight <= GST_THRESHOLD ? GST_SLAB_LOW : GST_SLAB_HIGH
}

export function calculatePriceBreakdown(
  basePricePerNight: number,
  nights: number,
  priceMultiplier = 1
): PriceBreakdown {
  const basePrice = Math.round(basePricePerNight * priceMultiplier)
  const subtotal = basePrice * nights
  const gstRate = calculateGST(basePrice)
  const gstAmount = Math.round(subtotal * gstRate)
  const serviceCharge = Math.round(subtotal * SERVICE_CHARGE_RATE)
  const total = subtotal + gstAmount + serviceCharge

  return {
    basePrice,
    nights,
    subtotal,
    gstRate,
    gstAmount,
    serviceCharge,
    total,
  }
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

export function formatGSTRate(rate: number): string {
  return `${Math.round(rate * 100)}%`
}

export function calculateNights(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 1
  const start = new Date(checkIn)
  const end = new Date(checkOut)
  const diff = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24))
  return diff > 0 ? diff : 1
}

export function generateBookingId(): string {
  const prefix = 'BY'
  const timestamp = Date.now().toString(36).toUpperCase()
  const random = Math.random().toString(36).substring(2, 6).toUpperCase()
  return `${prefix}-${timestamp}-${random}`
}

export function getMinCheckOutDate(checkIn: string): string {
  if (!checkIn) return ''
  const date = new Date(checkIn)
  date.setDate(date.getDate() + 1)
  return date.toISOString().split('T')[0]
}

export function getTodayDate(): string {
  return new Date().toISOString().split('T')[0]
}
