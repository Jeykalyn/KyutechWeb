'use client'

import type { CSSProperties } from 'react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Link from 'next/link'
import { SITE } from '@/constants/site'
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock'
import { useEscapeKey } from '@/hooks/useEscapeKey'
import { cn } from '@/lib/utils'
import type { Service } from '@/types/service'

type ServiceDrawerProps = {
  service: Service | null
  onClose: () => void
}

type ServiceDrawerContentProps = {
  service: Service
  onClose: () => void
}

type DrawerStyle = CSSProperties & {
  '--service-accent'?: string
}

const drawerRootVariants = {
  closed: { opacity: 0 },
  open: { opacity: 1 },
}

const backdropVariants = {
  closed: { opacity: 0, backdropFilter: 'blur(0px)' },
  open: { opacity: 1, backdropFilter: 'blur(6px)' },
}

const panelVariants = {
  closed: { x: '105%' },
  open: { x: 0 },
}

export default function ServiceDrawer({ service, onClose }: ServiceDrawerProps) {
  const isOpen = Boolean(service)

  useBodyScrollLock(isOpen)
  useEscapeKey(isOpen, onClose)

  return (
    <AnimatePresence mode="wait">
      {service ? <ServiceDrawerContent key={service.id} service={service} onClose={onClose} /> : null}
    </AnimatePresence>
  )
}

function ServiceDrawerContent({ service, onClose }: ServiceDrawerContentProps) {
  const [activeTier, setActiveTier] = useState(0)
  const closeButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    closeButtonRef.current?.focus()
  }, [])

  const activeServiceTier = useMemo(
    () => service.tiers[activeTier] ?? service.tiers[0],
    [service.tiers, activeTier],
  )

  const handleBackdropClick = useCallback(() => {
    onClose()
  }, [onClose])

  const drawerStyle: DrawerStyle = {
    '--service-accent': service.accentHex,
  }

  return (
    <motion.div
      className="svc-drawer-root is-open"
      style={drawerStyle}
      initial="closed"
      animate="open"
      exit="closed"
      variants={drawerRootVariants}
      transition={{ duration: 0.18 }}
    >
      <motion.button
        type="button"
        className="svc-drawer-backdrop"
        aria-label="Close service details"
        onClick={handleBackdropClick}
        variants={backdropVariants}
        transition={{ duration: 0.3 }}
      />

      <motion.aside
        className="svc-drawer-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="service-drawer-title"
        variants={panelVariants}
        transition={{ duration: 0.36, ease: [0.18, 0.86, 0.22, 1] }}
      >
        <div className="svc-drawer-topbar">
          <div className="svc-drawer-brand">
            <span className="svc-drawer-brand-dot" aria-hidden="true" />
            <span>{SITE.name}</span>
          </div>

          <button ref={closeButtonRef} type="button" className="svc-drawer-close" onClick={onClose}>
            <span aria-hidden="true">×</span>
            <span className="sr-only">Close service details</span>
          </button>
        </div>

        <div className="svc-drawer-hero">
          <span className="svc-drawer-number">{service.number}</span>
          <h2 id="service-drawer-title" className="svc-drawer-title">
            {service.title}
          </h2>
          <p className="svc-drawer-summary">{service.summary}</p>
        </div>

        <div className="svc-drawer-content">
          <div className="svc-drawer-tabs" role="tablist" aria-label={`${service.title} packages`}>
            {service.tiers.map((tier, index) => (
              <button
                key={tier.name}
                type="button"
                role="tab"
                aria-selected={activeTier === index}
                className={cn('svc-tier-tab', activeTier === index && 'is-active')}
                onClick={() => setActiveTier(index)}
              >
                <span>{tier.name}</span>
                <small>{tier.meta}</small>
              </button>
            ))}
          </div>

          <section className="svc-tier-detail" aria-live="polite">
            <p className="svc-tier-meta">{activeServiceTier.meta}</p>
            <h3 className="svc-tier-title">{activeServiceTier.name}</h3>
            <p className="svc-tier-desc">{activeServiceTier.desc}</p>

            <ul className="svc-tier-list">
              {activeServiceTier.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        </div>

        <div className="svc-drawer-footer">
          <p>Need help choosing? Start with a consultation and we will scope the correct package.</p>
          <Link href="/portfolio" className="svc-drawer-cta" onClick={onClose}>
            View related work
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </motion.aside>
    </motion.div>
  )
}
