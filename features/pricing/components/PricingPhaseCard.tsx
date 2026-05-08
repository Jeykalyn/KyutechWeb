// src/features/pricing/components/PricingPhaseCard.tsx
import { cn } from '@/lib/utils'
import type { PricingPhase } from '@/types/pricing'

type PricingPhaseCardProps = {
  phase: PricingPhase
  index: number
}

export default function PricingPhaseCard({ phase, index }: PricingPhaseCardProps) {
  return (
    <article
      className={cn('pricing-phase-card animate-fade-up', `pricing-phase-card--${phase.tone}`)}
      style={{ animationDelay: `${index * 90}ms` }}
    >
      {/* Large diffused color blob — the visual hero of the card */}
      <div className="pricing-phase-blob" aria-hidden="true" />
      {/* Subtle ellipse line under the title, like the inspiration */}
      <div className="pricing-phase-orbit" aria-hidden="true" />

      <header className="pricing-phase-header">
        <p className="pricing-phase-eyebrow">{phase.phase}</p>

        <div className="pricing-phase-titlerow">
          <h2 className="pricing-phase-title">{phase.title}</h2>
          {phase.totalPrice ? (
            <span className="pricing-phase-pricechip" aria-label={`${phase.totalLabel ?? ''} ${phase.totalPrice}`}>
              <small>{phase.totalLabel ?? 'From'}</small>
              <strong>{phase.totalPrice}</strong>
            </span>
          ) : null}
        </div>
      </header>

      <p className="pricing-phase-description">{phase.description}</p>

      <ol className="pricing-phase-items">
        {phase.items.map((item, itemIndex) => (
          <li className="pricing-phase-item" key={`${phase.id}-${item.service}`}>
            <span className="pricing-phase-item-num" aria-hidden="true">
              {String(itemIndex + 1).padStart(2, '0')}.
            </span>

            <div className="pricing-phase-item-body">
              <h3 className="pricing-phase-item-name">{item.service}</h3>
              {item.note ?? item.includes ?? item.description ? (
                <p className="pricing-phase-item-note">
                  {item.note ?? item.includes ?? item.description}
                </p>
              ) : null}
            </div>

            <strong className="pricing-phase-item-price">{item.price}</strong>
          </li>
        ))}
      </ol>
    </article>
  )
}
