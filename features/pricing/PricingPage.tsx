

import { RECOMMENDED_PACKAGES } from '@/data/pricing'
import PricingBundleCard from './components/PricingBundleCard'
import PricingHero from './components/PricingHero'
import PricingNotice from './components/PricingNotice'
import PricingPhaseCarousel from './components/PricingPhaseCarousel'

export default function PricingPageContent() {
  return (
    <main className="page pricing-page">
      <PricingHero />

      <section className="pricing-catalogue-section" aria-labelledby="pricing-phases-title">
        <div className="pricing-section-shell">
          <div className="pricing-section-heading animate-fade-up">
            <p>The Phases</p>
            <h2 id="pricing-phases-title">
              <span className="pricing-section-grad">Pick what you need.</span>
            </h2>
            <span>Each phase stands on its own. Combine them into a complete project, or start small.</span>
          </div>
        </div>

        <PricingPhaseCarousel />
      </section>

      <section className="pricing-bundles-section" aria-labelledby="pricing-bundles-title">
        <div className="pricing-section-shell">
          <div className="pricing-section-heading pricing-section-heading--center animate-fade-up">
            <p>Bundles</p>
            <h2 id="pricing-bundles-title">
              <span className="pricing-section-grad">Save with a package.</span>
            </h2>
            <span>Curated combos for the most common project types.</span>
          </div>

          <div className="pricing-bundle-grid">
            {RECOMMENDED_PACKAGES.map((bundle, index) => (
              <PricingBundleCard key={bundle.name} bundle={bundle} index={index} />
            ))}
          </div>

          <PricingNotice />
        </div>
      </section>
    </main>
  )
}
