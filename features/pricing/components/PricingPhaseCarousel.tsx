'use client'

import { useEffect, useRef } from 'react'
import { PRICING_PHASES } from '@/data/pricing'
import PricingPhaseCard from './PricingPhaseCard'

const CARDS = [...PRICING_PHASES, ...PRICING_PHASES, ...PRICING_PHASES]

export default function PricingPhaseCarousel() {
  const rafRef = useRef<number>(0)
  const containerRef = useRef<HTMLDivElement>(null)

  // Physics state
  const offsetRef = useRef(0)        // current scroll position
  const velocityRef = useRef(0.6)    // current velocity (px/frame)
  const targetVelRef = useRef(0.6)   // target velocity (auto-scroll speed)
  const isDraggingRef = useRef(false)
  const dragStartXRef = useRef(0)
  const dragStartOffsetRef = useRef(0)
  const lastDragXRef = useRef(0)
  const dragVelRef = useRef(0)       // velocity from drag momentum

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const items = Array.from(container.querySelectorAll<HTMLElement>('.arc-item'))
    const total = items.length
    const CARD_W = 280
    const GAP = 16
    const STEP = CARD_W + GAP
    const SET_W = STEP * PRICING_PHASES.length
    const ARC_HEIGHT = 110
    const ARC_SPREAD = 850

    function updateCards() {
      items.forEach((item, i) => {
        const rawX = i * STEP - offsetRef.current - (total / 2) * STEP + STEP / 2
        const dist = rawX / ARC_SPREAD
        const distClamped = Math.min(Math.abs(dist), 1)
        const y = dist * dist * ARC_HEIGHT
        const scale = 1 - distClamped * 0.42
        const opacity = Math.max(0.38, 1 - distClamped * 0.62)
        const zIndex = Math.round((1 - distClamped) * 20)
        const visible = Math.abs(rawX) < ARC_SPREAD * 1.5
        const wasHidden = item.style.display === 'none'

        if (!visible) {
          item.style.display = 'none'
        } else {
          if (wasHidden) {
            // Reset ALL copies of this card index when any copy becomes visible
            const cardIndex = i % PRICING_PHASES.length
            items.forEach((otherItem, j) => {
              if (j % PRICING_PHASES.length === cardIndex) {
                const card = otherItem.querySelector<HTMLElement>('.pricing-phase-card')
                if (card) card.scrollTop = 0
              }
            })
          }
          item.style.display = 'block'
        }

        item.style.transform = `translateX(${Math.round(rawX)}px) translateY(${Math.round(y)}px) scale(${scale.toFixed(3)})`
        item.style.opacity = opacity.toFixed(3)
        item.style.zIndex = String(zIndex)
      })
    }

    function tick() {
      if (!isDraggingRef.current) {
        // Smoothly interpolate velocity toward auto-scroll speed
        velocityRef.current += (targetVelRef.current - velocityRef.current) * 0.04
        // Apply drag momentum decay
        dragVelRef.current *= 0.94
        offsetRef.current += velocityRef.current + dragVelRef.current
      }

      // Seamless loop
      offsetRef.current = ((offsetRef.current % SET_W) + SET_W) % SET_W

      updateCards()
      rafRef.current = requestAnimationFrame(tick)
    }

    rafRef.current = requestAnimationFrame(tick)

    // ---- Drag / pointer events --------------------------
    function onPointerDown(e: PointerEvent) {
      const card = (e.target as HTMLElement).closest('.pricing-phase-card')
      if (card) return  // let card handle its own scroll
      isDraggingRef.current = true
      dragStartXRef.current = e.clientX
      dragStartOffsetRef.current = offsetRef.current
      lastDragXRef.current = e.clientX
      dragVelRef.current = 0
      velocityRef.current = 0
      container!.setPointerCapture(e.pointerId)
      container!.style.cursor = 'grabbing'
    }

    function onPointerMove(e: PointerEvent) {
      if (!isDraggingRef.current) return
      const dx = lastDragXRef.current - e.clientX  // drag left = positive offset
      dragVelRef.current = dx * 0.6               // track drag velocity
      offsetRef.current += dx
      lastDragXRef.current = e.clientX
    }

    function onPointerUp(e: PointerEvent) {
      if (!isDraggingRef.current) return
      isDraggingRef.current = false
      container!.style.cursor = 'grab'
      // Hand off drag velocity to momentum, restore auto-scroll gradually
      dragVelRef.current *= 3.5   // amplify for natural feel
      velocityRef.current = 0
      targetVelRef.current = 0.6  // resume auto-scroll
    }

    container.addEventListener('pointerdown', onPointerDown)
    container.addEventListener('pointermove', onPointerMove)
    container.addEventListener('pointerup', onPointerUp)
    container.addEventListener('pointercancel', onPointerUp)

    return () => {
      cancelAnimationFrame(rafRef.current)
      container.removeEventListener('pointerdown', onPointerDown)
      container.removeEventListener('pointermove', onPointerMove)
      container.removeEventListener('pointerup', onPointerUp)
      container.removeEventListener('pointercancel', onPointerUp)
    }
  }, [])

  return (
    <>
      <div className="arc-carousel">
        <div className="arc-scene" ref={containerRef}>
          {CARDS.map((phase, index) => (
            <div key={`${phase.id}-${index}`} className="arc-item">
              <article className={`pricing-phase-card pricing-phase-card--${phase.tone}`}>
                <div className="pricing-phase-blob" aria-hidden="true" />
                <div className="pricing-phase-orbit" aria-hidden="true" />
                <header className="pricing-phase-header">
                  <p className="pricing-phase-eyebrow">{phase.phase}</p>
                  <div className="pricing-phase-titlerow">
                    <h2 className="pricing-phase-title">{phase.title}</h2>
                    {phase.totalPrice ? (
                      <span className="pricing-phase-pricechip">
                        <small>{phase.totalLabel ?? 'From'}</small>
                        <strong>{phase.totalPrice}</strong>
                      </span>
                    ) : null}
                  </div>
                </header>
                <p className="pricing-phase-description">{phase.description}</p>
                <ol className="pricing-phase-items">
                  {phase.items.map((item, itemIndex) => (
                    <li className="pricing-phase-item" key={`${phase.id}-${item.service}-${index}`}>
                      <span className="pricing-phase-item-num" aria-hidden="true">
                        {String(itemIndex + 1).padStart(2, '0')}.
                      </span>
                      <div className="pricing-phase-item-body">
                        <h3 className="pricing-phase-item-name">{item.service}</h3>
                        {item.note ?? item.includes ?? item.description ? (
                          <p className="pricing-phase-item-note">
                            {item.note ?? item.includes ?? item.description}
                          </p>
                        ) : null}
                      </div>
                      <strong className="pricing-phase-item-price">{item.price}</strong>
                    </li>
                  ))}
                </ol>
              </article>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile: stacked fallback */}
      <div className="pricing-section-shell pricing-phases-fallback">
        <div className="pricing-phases-grid">
          {PRICING_PHASES.map((phase, index) => (
            <PricingPhaseCard key={`fallback-${phase.id}`} phase={phase} index={index} />
          ))}
        </div>
      </div>
    </>
  )
}