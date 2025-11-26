import React, { useState } from 'react'
import { PoolResult } from '../../core/domain/compliance'
import { Route } from '../../core/domain/route'

interface PoolingTabProps {
  routes: Route[]
  onCreatePool: (memberIds: string[]) => void
  result: PoolResult | null
  error?: string | null
  loading?: boolean
}

export function PoolingTab({ routes, onCreatePool, result, error, loading }: PoolingTabProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>([])

  const toggleSelect = (id: string) => {
    setSelectedIds((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))
  }

  const isValid = selectedIds.length >= 2

  return (
    <div>
      <h2 className="text-lg font-bold mb-4">Pooling (Article 21)</h2>
      {error && <div className="text-red-600 mb-4">{error}</div>}

      <div className="mb-6 p-4 border bg-gray-50">
        <h3 className="font-semibold mb-3">Select Pool Members</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          {routes.map((r) => (
            <label key={r.routeId} className="flex items-center gap-2 border p-2 cursor-pointer hover:bg-gray-100">
              <input
                type="checkbox"
                checked={selectedIds.includes(r.routeId)}
                onChange={() => toggleSelect(r.routeId)}
              />
              <div className="text-sm">
                <div className="font-medium">{r.routeId}</div>
                <div className="text-gray-600">{r.vesselType} • {r.fuelType}</div>
              </div>
            </label>
          ))}
        </div>
        <button
          onClick={() => onCreatePool(selectedIds)}
          disabled={loading || !isValid}
          className={`mt-4 px-4 py-2 text-white ${isValid ? 'bg-green-600' : 'bg-gray-400'} disabled:bg-gray-400`}
        >
          {loading ? 'Creating Pool...' : 'Create Pool'}
        </button>
        {!isValid && selectedIds.length > 0 && (
          <p className="text-sm text-yellow-600 mt-2">Select at least 2 members</p>
        )}
      </div>

      {result && (
        <div className="p-4 border bg-blue-50">
          <h3 className="font-semibold mb-2">Pool Created</h3>
          <div className={`mb-3 text-lg font-bold ${result.sum >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            Pool Sum: {result.sum.toFixed(3)} tCO₂e
          </div>
          <ul className="text-sm">
            {result.members.map((m) => (
              <li key={m.routeId} className="mb-1">
                {m.routeId}: {m.cb_before.toFixed(3)} → {m.cb_after.toFixed(3)}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
