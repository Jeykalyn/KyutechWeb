'use client'

import { useEffect } from 'react'

const REVEAL_SELECTOR = '.reveal'

export default function ScrollReveal() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll(REVEAL_SELECTOR).forEach((element) => {
        element.classList.add('is-visible')
      })
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return

          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.12 },
    )

    document.querySelectorAll(REVEAL_SELECTOR).forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [])

  return null
}
