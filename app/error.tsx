'use client'

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="page app-state-page">
      <div className="app-state-card">
        <span className="app-state-kicker">Error</span>
        <h1>Something went wrong</h1>
        <p>Please try again. If the problem continues, check the console and deployment logs.</p>
        <button type="button" className="app-state-link" onClick={reset}>
          Try again
        </button>
      </div>
    </main>
  )
}
