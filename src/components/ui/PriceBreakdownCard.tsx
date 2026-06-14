import { calculatePriceBreakdown, formatCurrency, formatGSTRate } from '../../utils/pricing'
import type { PriceBreakdown } from '../../types'

interface PriceBreakdownCardProps {
  basePricePerNight: number
  nights?: number
  priceMultiplier?: number
  breakdown?: PriceBreakdown
  compact?: boolean
}

export default function PriceBreakdownCard({
  basePricePerNight,
  nights = 1,
  priceMultiplier = 1,
  breakdown: providedBreakdown,
  compact = false,
}: PriceBreakdownCardProps) {
  const breakdown = providedBreakdown ?? calculatePriceBreakdown(basePricePerNight, nights, priceMultiplier)

  if (compact) {
    return (
      <div className="space-y-1">
        <div className="flex items-baseline gap-1">
          <span className="text-2xl font-bold text-brand-700">{formatCurrency(breakdown.basePrice)}</span>
          <span className="text-sm text-slate-500">/ night</span>
        </div>
        <p className="text-xs text-slate-500">
          + {formatGSTRate(breakdown.gstRate)} GST + 5% service charge
        </p>
        <p className="text-sm font-medium text-slate-700">
          Total: {formatCurrency(breakdown.basePrice + Math.round(breakdown.basePrice * breakdown.gstRate) + Math.round(breakdown.basePrice * 0.05))}/night
        </p>
      </div>
    )
  }

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
      <h4 className="mb-4 font-semibold text-slate-800">Price Breakdown (with GST)</h4>
      <div className="space-y-2.5 text-sm">
        <div className="flex justify-between">
          <span className="text-slate-600">Room rate ({breakdown.nights} night{breakdown.nights > 1 ? 's' : ''})</span>
          <span className="font-medium">{formatCurrency(breakdown.subtotal)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-600">GST @ {formatGSTRate(breakdown.gstRate)}</span>
          <span className="font-medium">{formatCurrency(breakdown.gstAmount)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-slate-600">Service charge (5%)</span>
          <span className="font-medium">{formatCurrency(breakdown.serviceCharge)}</span>
        </div>
        <div className="border-t border-slate-200 pt-2.5">
          <div className="flex justify-between text-base">
            <span className="font-semibold text-slate-800">Grand Total</span>
            <span className="font-bold text-brand-700">{formatCurrency(breakdown.total)}</span>
          </div>
        </div>
      </div>
      <p className="mt-3 text-xs text-slate-500">
        * GST as per Govt. of India: 12% for rooms ₹1,000–₹7,500/night, 18% above ₹7,500/night
      </p>
    </div>
  )
}
