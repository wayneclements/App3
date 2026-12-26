import { useEffect, useState } from 'react'
import './App.css'

type DatabaseStatus = 'checking' | 'connected' | 'disconnected'

function App() {
  const [databaseStatus, setDatabaseStatus] =
    useState<DatabaseStatus>('checking')

  useEffect(() => {
    const controller = new AbortController()

    async function checkDatabase() {
      try {
        const response = await fetch('/api/health', {
          signal: controller.signal,
        })

        if (!response.ok) {
          throw new Error(`Health check failed with status ${response.status}`)
        }

        const result: { database: string } = await response.json()
        setDatabaseStatus(
          result.database === 'connected' ? 'connected' : 'disconnected',
        )
      } catch (error) {
        if (controller.signal.aborted) return
        console.error('Unable to check the App3 API and database.', error)
        setDatabaseStatus('disconnected')
      }
    }

    void checkDatabase()
    return () => controller.abort()
  }, [])

  const statusLabel = {
    checking: 'Checking connection',
    connected: 'Database connected',
    disconnected: 'Database unavailable',
  }[databaseStatus]

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="App3 home">
          <span className="brand-mark">3</span>
          <span>App3</span>
        </a>
        <span className={`connection-status ${databaseStatus}`}>
          <span className="status-dot" />
          {statusLabel}
        </span>
      </header>

      <section className="welcome">
        <p className="eyebrow">YOUR NEW WORKSPACE</p>
        <h1>Welcome to App3<span>.</span></h1>
        <p className="intro">
          Your application is ready. This React and TypeScript frontend is
          connected to a PostgreSQL-backed API.
        </p>
        <div className="stack">
          <span>React</span>
          <span>TypeScript</span>
          <span>PostgreSQL</span>
        </div>
      </section>

      <section className="connection-card" aria-live="polite">
        <div className="card-icon" aria-hidden="true">↗</div>
        <div>
          <h2>Application status</h2>
          <p>
            {databaseStatus === 'checking' &&
              'Checking that the API can reach PostgreSQL…'}
            {databaseStatus === 'connected' &&
              'The API is running and PostgreSQL is responding.'}
            {databaseStatus === 'disconnected' &&
              'The API or database is not reachable. Start PostgreSQL and the API, then refresh.'}
          </p>
        </div>
        <span className={`status-label ${databaseStatus}`}>{statusLabel}</span>
      </section>

      <footer>App3 <span>·</span> Built for what comes next</footer>
    </main>
  )
}

export default App
