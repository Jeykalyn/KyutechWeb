// components/ui/AutoCarousel.tsx
//
// Generic infinite-scroll rail with hover-to-pause. Server component — the
// loop is a CSS keyframe animation, so no hooks or client JS are needed.
//
// Why duplicate children? The keyframe translates the track by exactly -50%.
// Two copies side-by-side means the second copy lands on the first copy's
// starting position at the moment the loop restarts — no visible jump.
//
// Reusable for any horizontally-running list (testimonials, logos, cards).

import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

type AutoCarouselProps = {
  /** The items to scroll. They will be rendered twice for a seamless loop. */
  children: ReactNode
  /**
   * Accessible name for the carousel region. Required because we use
   * role="region" — screen readers announce the landmark.
   */
  ariaLabel: string
  /** Extra class on the outer container, for page-specific tweaks. */
  className?: string
}

export default function AutoCarousel({ children, ariaLabel, className }: AutoCarouselProps) {
  return (
    <div
      className={cn('auto-carousel', className)}
      role="region"
      aria-label={ariaLabel}
      aria-roledescription="carousel"
    >
      <div className="auto-carousel-track">
        {/* First copy — visible to assistive tech */}
        <div className="auto-carousel-set">{children}</div>
        {/* Second copy — purely visual, hidden from screen readers */}
        <div className="auto-carousel-set" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  )
}
