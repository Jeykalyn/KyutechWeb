import TabletPair from '@/components/ui/TabletPair'
import Image from 'next/image'

export default function PortfolioPageContent() {
  return (
    <main className="page portfolio-page">

      {/* ---- Hero — full viewport like pricing ------------ */}
      <section className="port-hero" aria-labelledby="portfolio-title">
        <div className="port-hero-orb port-orb--tl" />
        <div className="port-hero-orb port-orb--tr" />
        <div className="port-hero-orb port-orb--br" />
        <div className="port-hero-orb port-orb--bl" />
        <div className="port-hero-orb port-orb--mid" />

        <div className="port-hero-inner">
          <div className="port-hero-left">
            <p className="port-eyebrow">selected works · 2026</p>
            <h1 id="portfolio-title" className="port-word animate-fade-up">portfolio</h1>
            <p className="port-hero-sub animate-fade-up">
              Four systems built for real clients — each one custom, each one shipped.
            </p>
          </div>

        </div>
      </section>

      {/* ---- Bento grid section --------------------------- */}
      <section className="port-grid-section" aria-label="Portfolio systems">
        <div className="port-section-shell">

          <div className="port-section-heading animate-fade-up">
            <p>The Work</p>
            <h2><span className="port-section-grad">Built systems, real clients.</span></h2>
            <span>Each project is a standalone system — designed, developed, and delivered.</span>
          </div>

          <div className="port-bento">

            {/* Custom Booking — hero tall card */}
            <article className="port-card port-card--booking animate-fade-up">
              <div className="port-card-blob port-card-blob--1" />
              <div className="port-card-blob port-card-blob--2" />
              <span className="port-card-tag port-card-tag--teal">Custom Booking</span>
              <span className="port-card-num">02</span>
              <h3 className="port-card-title">Full Booking<br />System</h3>
              <p className="port-card-desc">Admin dashboard, client scheduling, and status management — all in one.</p>
              <div className="port-card-preview port-card-preview--booking">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/custom-booking.png"
                  alt="Custom Booking admin dashboard"
                  className="port-booking-img"
                />
              </div>
            </article>

            {/* CMS */}
            <article className="port-card port-card--cms animate-fade-up">
              <div className="port-card-blob port-card-blob--cms" />
              <span className="port-card-tag port-card-tag--violet">CMS</span>
              <span className="port-card-num">01</span>
              <h3 className="port-card-title port-card-title--sm">Content Management System</h3>
              <p className="port-card-desc">Update your site content without touching code.</p>
              <div className="port-card-preview">
                <img
                  src="/images/cms1.png"
                  alt="Content Management System dashboard"
                  className="port-cms-img"
                />
              </div>
            </article>

            {/* Chatbot AI */}
            <article className="port-card port-card--chatbot animate-fade-up">
              <div className="port-card-blob port-card-blob--chatbot" />
              <span className="port-card-tag port-card-tag--blue">Chatbot AI</span>
              <span className="port-card-num">03</span>
              <h3 className="port-card-title port-card-title--sm">Chatbot AI</h3>
              <p className="port-card-desc">Smart assistant trained on your business.</p>
              <div className="port-card-preview port-card-preview--chatbot">
                <Image
                  src="/images/chatbot-robot.png"
                  alt="Chatbot AI robot"
                  width={160}
                  height={160}
                  className="port-robot-img"
                  priority
                />
              </div>
            </article>

            {/* Scheduler — wide bottom */}
            <article className="port-card port-card--scheduler animate-fade-up">
              <div className="port-card-blob port-card-blob--scheduler" />
              <div className="port-sched-left">
                <span className="port-card-tag port-card-tag--mint">Scheduler</span>
                <span className="port-card-num">04</span>
                <h3 className="port-card-title port-card-title--sm">Scheduler Integration</h3>
                <p className="port-card-desc">Connect Calendly or any booking tool seamlessly.</p>
              </div>
              <div className="port-sched-right">
                <TabletPair className="port-tablet-pair" />
              </div>
            </article>

          </div>
        </div>
      </section>

    </main>
  )
}