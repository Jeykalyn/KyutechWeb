import type { Metadata } from 'next'
import { SITE } from '@/constants/site'
import ServicesPageClient from '@/features/services/ServicesPageClient'

export const metadata: Metadata = {
  title: `Services — ${SITE.name}`,
  description: 'Explore Kyutech consultation, web design, web development, website features, and add-on services.',
}

export default function ServicesPage() {
  return <ServicesPageClient />
}
