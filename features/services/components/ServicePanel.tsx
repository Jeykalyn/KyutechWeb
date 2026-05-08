'use client'

import { useCallback, useRef } from 'react'
import type { PointerEvent } from 'react'
import type { Service } from '@/types/service'
import { cn } from '@/lib/utils'

type ServicePanelProps = {
  service: Service
  isHovered: boolean
  onOpen: (service: Service) => void
  onHoverChange: (serviceId: string | null) => void
}

type PointerStart = {
  x: number
  y: number
  id: number
}

const TAP_TOLERANCE_PX = 12

export default function ServicePanel({
  service,
  isHovered,
  onOpen,
  onHoverChange,
}: ServicePanelProps) {
  const isRightAligned = service.align === 'right'
  const pointerStartRef = useRef<PointerStart | null>(null)
  const openedFromPointerRef = useRef(false)

  const openPanel = useCallback(() => {
    onOpen(service)
  }, [onOpen, service])

  const handlePointerDown = useCallback((event: PointerEvent<HTMLButtonElement>) => {
    pointerStartRef.current = {
      x: event.clientX,
      y: event.clientY,
      id: event.pointerId,
    }

    openedFromPointerRef.current = false
  }, [])

  const handlePointerUp = useCallback(
    (event: PointerEvent<HTMLButtonElement>) => {
      const start = pointerStartRef.current

      if (!start || start.id !== event.pointerId) return

      const movedX = Math.abs(event.clientX - start.x)
      const movedY = Math.abs(event.clientY - start.y)

      pointerStartRef.current = null

      if (movedX > TAP_TOLERANCE_PX || movedY > TAP_TOLERANCE_PX) return

      openedFromPointerRef.current = true
      openPanel()
    },
    [openPanel],
  )

  const handleClick = useCallback(() => {
    if (openedFromPointerRef.current) {
      openedFromPointerRef.current = false
      return
    }

    openPanel()
  }, [openPanel])

  return (
    <button
      type="button"
      className={cn(
        'services-panel animate-fade-up',
        service.panelClass,
        isRightAligned ? 'services-panel--align-right' : 'services-panel--align-left',
      )}
      aria-label={`Open ${service.title} details`}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      onClick={handleClick}
      onPointerEnter={() => onHoverChange(service.id)}
      onPointerLeave={() => onHoverChange(null)}
      onFocus={() => onHoverChange(service.id)}
      onBlur={() => onHoverChange(null)}
    >
      <span className="services-panel-number">{service.number}</span>

      <h2 className={cn('services-panel-title', isRightAligned && 'is-right')}>
        {service.title}
      </h2>

      <p className={cn('services-panel-tagline', isHovered && 'is-visible')}>
        {service.tagline}
      </p>

      <span className="svc-panel-open-hint" aria-hidden="true">
        <span className="svc-panel-open-label">Explore</span>
        <span className="svc-panel-open-arrow">→</span>
      </span>
    </button>
  )
}