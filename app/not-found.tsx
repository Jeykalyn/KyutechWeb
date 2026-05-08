import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="page app-state-page">
      <div className="app-state-card">
        <span className="app-state-kicker">404</span>
        <h1>Page not found</h1>
        <p>The page you are looking for does not exist or has been moved.</p>
        <Link href="/" className="app-state-link">
          Back to home
        </Link>
      </div>
    </main>
  )
}
