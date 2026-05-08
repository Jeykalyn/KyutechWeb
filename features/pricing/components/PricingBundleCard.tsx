// src/features/pricing/components/PricingBundleCard.tsx
import { cn } from '@/lib/utils'
import type { PricingBundle } from '@/types/pricing'

type PricingBundleCardProps = {
  bundle: PricingBundle
  index: number
}

export default function PricingBundleCard({ bundle, index }: PricingBundleCardProps) {
  return (
    <article
      className={cn('pricing-bundle-card animate-fade-up', bundle.highlighted && 'is-highlighted')}
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {bundle.highlighted ? (
        <span className="pricing-bundle-badge" aria-label="Recommended package">
          ★ Most popular
        </span>
      ) : null}

      <div className="pricing-bundle-blob" aria-hidden="true" />

      <p className="pricing-bundle-tag">{bundle.tag}</p>
      <h3 className="pricing-bundle-name">{bundle.name}</h3>
      <p className="pricing-bundle-includes">{bundle.includes}</p>

      <div className="pricing-bundle-foot">
        <span className="pricing-bundle-fromlabel">From</span>
        <strong className="pricing-bundle-price">{bundle.price}</strong>
      </div>
    </article>
  )
}
