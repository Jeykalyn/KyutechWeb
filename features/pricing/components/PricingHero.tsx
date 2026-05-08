import Link from 'next/link'

export default function PricingHero() {
  return (
    <section className="pricing-hero" aria-labelledby="pricing-title">
      <div className="page-orb pricing-orb pricing-orb--left animate-drift-slow" />
      <div className="page-orb pricing-orb pricing-orb--top animate-drift" />
      <div className="page-orb pricing-orb pricing-orb--right animate-drift-reverse" />

      <div className="pricing-hero-shell animate-fade-up">

        <div className="pricing-hero-grid">
          <div className="pricing-hero-copy">
            <h1 id="pricing-title" className="pricing-title">
              <span className="pricing-title-grad">pricing </span>
            </h1>
            <p className="pricing-lead">
              Pay only for the phases you need. Mix, match, or take the full build — your call.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}