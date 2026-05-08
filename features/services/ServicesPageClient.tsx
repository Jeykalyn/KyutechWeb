'use client'
import { useCallback, useMemo, useState } from 'react'
import { SERVICE_SCREENS, SERVICES } from '@/data/services'
import type { Service } from '@/types/service'
import EngagementSection from './components/EngagementSection'
import ServiceDrawer from './components/ServiceDrawer'
import ServicePanel from './components/ServicePanel'
import ServicesFooter from './components/ServicesFooter'

const SERVICE_LOOKUP = new Map<string, Service>(SERVICES.map((service) => [service.id, service]))

function getServicesByIds(ids: readonly string[]) {
  return ids.flatMap((id) => {
    const service = SERVICE_LOOKUP.get(id)
    return service ? [service] : []
  })
}

export default function ServicesPageClient() {
  const [activeService, setActiveService] = useState<Service | null>(null)
  const [hoveredId, setHoveredId] = useState<string | null>(null)

  const serviceScreenGroups = useMemo(
    () =>
      SERVICE_SCREENS.map((screen) => ({
        ...screen,
        services: getServicesByIds(screen.serviceIds),
      })),
    [],
  )

  const openService = useCallback((service: Service) => setActiveService(service), [])
  const closeService = useCallback(() => setActiveService(null), [])

  return (
    <>
      <main className="page services-page">

        {/* ---- Hero — matches pricing & portfolio -------- */}
        <section className="services-hero" aria-labelledby="services-title">
          <div className="page-orb services-hero-orb services-hero-orb--tl animate-drift-slow" />
          <div className="page-orb services-hero-orb services-hero-orb--tr animate-drift" />
          <div className="page-orb services-hero-orb services-hero-orb--br animate-drift-reverse" />
          <div className="page-orb services-hero-orb services-hero-orb--bl animate-drift-slow" />

          <div className="services-hero-shell animate-fade-up">
            
            <div className="services-hero-grid">
              <div className="services-hero-copy">
                <h1 id="services-title" className="services-hero-title">
                  <span className="services-hero-grad">services</span>
                </h1>
                <p className="services-hero-lead">
                  Everything you need to design, build, and grow your web presence — scoped per phase, no fluff.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ---- Service screens --------------------------- */}
        {serviceScreenGroups.map((screen, index) => {
          const isLastScreen = index === serviceScreenGroups.length - 1
          return (
            <section key={screen.className} className={`services-screen ${screen.className}`}>
              {screen.orbClassNames.map((orbClassName) => (
                <div key={orbClassName} className={`page-orb services-orb ${orbClassName}`} />
              ))}
              <div className={`services-layout${isLastScreen ? ' services-layout--footer' : ''}`}>
                {screen.services.map((service) => (
                  <ServicePanel
                    key={service.id}
                    service={service}
                    isHovered={hoveredId === service.id}
                    onOpen={openService}
                    onHoverChange={setHoveredId}
                  />
                ))}
                {isLastScreen ? (
                  <>
                    <EngagementSection />
                    <ServicesFooter />
                  </>
                ) : null}
              </div>
            </section>
          )
        })}
      </main>

      <ServiceDrawer service={activeService} onClose={closeService} />
    </>
  )
}