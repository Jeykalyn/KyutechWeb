'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { NAV_LINKS, SITE } from '@/constants/site'
import { cn } from '@/lib/utils'

export default function Nav() {
  const pathname = usePathname()
  const isHome = pathname === '/'
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={cn('top-nav', isHome && 'top-nav--home', scrolled && 'top-nav--scrolled')}>
      {isHome ? (
        <div className="nav-logo-placeholder" aria-hidden="true" />
      ) : (
        <Link href="/" className="nav-logo" aria-label="Go to home page">
          {SITE.name}
        </Link>
      )}

      <nav className="nav-links" aria-label="Primary navigation">
        {NAV_LINKS.map(({ href, label }) => (
          <Link key={href} href={href} className={cn('nav-link', pathname === href && 'is-active')}>
            {label}
          </Link>
        ))}
      </nav>
    </header>
  )
}
