import { PRICING_DISCLAIMER, PRICING_INTRO } from '@/data/pricing'

export default function PricingNotice() {
  return (
    <aside className="pricing-notice animate-fade-up" aria-label="Pricing disclaimer">
      <span>{PRICING_INTRO.currencyNote}</span>
      <p>{PRICING_DISCLAIMER}</p>
    </aside>
  )
}
