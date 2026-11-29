import { ErrorBoundary } from '@/components'
import { GachaMachine } from '@/features/gacha'
import { vi } from '@/i18n'

export default function App() {
  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">
          <span aria-hidden="true">🥢 </span>
          {vi.app.title}
        </h1>
        <p className="app__tagline">{vi.app.tagline}</p>
      </header>
      <main>
        <ErrorBoundary title={vi.error.title} retryLabel={vi.error.retry}>
          <GachaMachine />
        </ErrorBoundary>
      </main>
      <footer className="app__footer">{vi.app.footer}</footer>
    </div>
  )
}
