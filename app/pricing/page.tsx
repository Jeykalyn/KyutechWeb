import type { Metadata } from 'next'
import { SITE } from '@/constants/site'
import PricingPageContent from '@/features/pricing/PricingPage'

export const metadata: Metadata = {
  title: `Pricing Catalogue 2026 — ${SITE.name}`,
  description:
    'Kyutech phase-by-phase pricing for web design, web development, website features, hosting, SEO, and maintenance.',
}

export default function PricingPage() {
  return <PricingPageContent />
}
