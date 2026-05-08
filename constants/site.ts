import type { NavLink } from '@/types/navigation'

export const SITE = {
  name: 'kyütech',
  legalName: 'Kyutech',
  description: 'A web design and development studio for clean, modern, client-ready websites and digital features.',
  email: 'kyutech@gmail.com',
  url: 'https://kyutech.vercel.app',
} as const

export const NAV_LINKS: readonly NavLink[] = [
  { href: '/services', label: 'Services' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/portfolio', label: 'Portfolio' },
]
