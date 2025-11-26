import React, { useState } from 'react'
import { RoutesHttpAdapter } from './adapters/infrastructure/routesAdapter'
import { RoutesTab } from './adapters/ui/RoutesTab'
import { CompareTab } from './adapters/ui/CompareTab'
import { BankingTab } from './adapters/ui/BankingTab'
import { PoolingTab } from './adapters/ui/PoolingTab'
import { BackendDocs } from './adapters/ui/BackendDocs'
import { useRoutes } from './core/application/useRoutes'
import { useComparison } from './core/application/useComparison'
import { useBanking, usePooling } from './core/application/useCompliance'
import './styles.css'

const routesAdapter = new RoutesHttpAdapter()

export default function App() {
  const [tab, setTab] = useState<'routes' | 'compare' | 'banking' | 'pooling' | 'docs'>('routes')
  const routes = useRoutes(routesAdapter)
  const comparison = useComparison(routesAdapter)
  const banking = useBanking()
  const pooling = usePooling()

  return (
    <div className="dark-container">
      <div className="max-w-7xl mx-auto">
        <header className="mb-6">
          <h1 className="text-3xl font-bold mb-2">Fuel EU Compliance Dashboard</h1>
          <p className="muted">Monitor vessel emissions compliance and manage banking/pooling</p>
        </header>

        <nav className="flex gap-2 mb-6 border-b">
          {(['routes', 'compare', 'banking', 'pooling', 'docs'] as const).map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-2 font-medium capitalize ${
                tab === t ? 'border-b-2 border-yellow-400 text-yellow-300' : 'muted hover:text-white'
              }`}
            >
              {t}
            </button>
          ))}
        </nav>

        <main>
          {tab === 'routes' && (
            <RoutesTab
              routes={routes.routes}
              filter={routes.filter}
              onFilterChange={routes.setFilter}
              onFetchClick={routes.fetchRoutes}
              onSetBaseline={routes.setBaseline}
              loading={routes.loading}
            />
          )}

          {tab === 'compare' && (
            <CompareTab data={comparison.data} loading={comparison.loading} />
          )}

          {tab === 'banking' && (
            <BankingTab
              onBank={banking.bank}
              onApply={banking.apply}
              error={banking.error}
              loading={banking.loading}
            />
          )}

          {tab === 'pooling' && (
            <PoolingTab
              routes={routes.routes}
              onCreatePool={pooling.createPool}
              result={pooling.result}
              error={pooling.error}
              loading={pooling.loading}
            />
          )}

          {tab === 'docs' && (
            <BackendDocs />
          )}
        </main>
      </div>
    </div>
  )
}
