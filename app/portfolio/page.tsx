import type { Metadata } from 'next'
import { SITE } from '@/constants/site'
import PortfolioPageContent from '@/features/portfolio/PortfolioPage'

export const metadata: Metadata = {
  title: `Portfolio — ${SITE.name}`,
  description: 'Kyutech portfolio concepts including CMS, booking systems, chatbot AI, and scheduler integrations.',
}

export default function PortfolioPage() {
  return <PortfolioPageContent />
}
