import Link from 'next/link'

export default function HomePage() {
  return (
    <main className="page landing-page">
      <div className="page-orb orb-landing-left animate-drift-slow" />
      <div className="page-orb orb-landing-center animate-drift" />
      <div className="page-orb orb-landing-right animate-drift-reverse" />

      <section className="landing-hero" aria-labelledby="home-title">
        <p className="landing-tagline">Web Design &amp; Development Studio</p>

        <h1 id="home-title" className="landing-brand animate-fade-up">
          <span>kyu</span>
          <span>tech</span>
        </h1>

        <Link href="/services" className="landing-cta">
          Explore our work
          <span className="landing-cta-arrow" aria-hidden="true">
            →
          </span>
        </Link>

        <div className="landing-scroll-hint animate-fade-up-delay-3" aria-hidden="true">
          <span className="landing-scroll-dot" />
        </div>
      </section>
    </main>
  )
}
