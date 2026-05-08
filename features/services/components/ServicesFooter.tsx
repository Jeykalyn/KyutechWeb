import Link from 'next/link'
import { SITE } from '@/constants/site'

export default function ServicesFooter() {
  return (
    <footer className="services-footer animate-fade-up-delay">
      <Link href="/pricing" className="services-footer-link">
        HOW WE ENGAGE
      </Link>
      <Link href="/" className="services-footer-logo" aria-label="Go to home page">
        {SITE.name}
      </Link>
      <Link href="/portfolio" className="services-footer-link services-footer-link--right">
        CONTACTS
      </Link>
    </footer>
  )
}
