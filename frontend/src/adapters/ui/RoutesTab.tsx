import React from 'react'
import { Route } from '../../core/domain/route'

interface RoutesTabProps {
  routes: Route[]
  filter: { vesselType: string; fuelType: string; year: string }
  onFilterChange: (f: any) => void
  onFetchClick: () => void
  onSetBaseline: (routeId: string) => void
  loading?: boolean
}

export function RoutesTab({ routes, filter, onFilterChange, onFetchClick, onSetBaseline, loading }: RoutesTabProps) {
  return (
    <div>
      <h2 className="text-lg font-bold mb-4">Routes</h2>
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Vessel Type"
          value={filter.vesselType}
          onChange={(e) => onFilterChange({ ...filter, vesselType: e.target.value })}
          className="border px-2 py-1"
        />
        <input
          type="text"
          placeholder="Fuel Type"
          value={filter.fuelType}
          onChange={(e) => onFilterChange({ ...filter, fuelType: e.target.value })}
          className="border px-2 py-1"
        />
        <input
          type="text"
          placeholder="Year"
          value={filter.year}
          onChange={(e) => onFilterChange({ ...filter, year: e.target.value })}
          className="border px-2 py-1 w-20"
        />
        <button onClick={onFetchClick} className="px-3 py-1 bg-blue-500 text-white">Filter</button>
        <button onClick={() => onFilterChange({ vesselType: '', fuelType: '', year: '' })} className="px-3 py-1 border">Clear</button>
      </div>

      {loading && <p>Loading...</p>}

      <div className="overflow-x-auto">
        <table className="w-full border-collapse border">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-2 py-2">Route ID</th>
              <th className="border px-2 py-2">Vessel Type</th>
              <th className="border px-2 py-2">Fuel Type</th>
              <th className="border px-2 py-2">Year</th>
              <th className="border px-2 py-2">GHG Intensity</th>
              <th className="border px-2 py-2">Fuel (t)</th>
              <th className="border px-2 py-2">Distance (km)</th>
              <th className="border px-2 py-2">Emissions (t)</th>
              <th className="border px-2 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {routes.map((r) => (
              <tr key={r.routeId} className={r.isBaseline ? 'bg-yellow-50' : ''}>
                <td className="border px-2 py-2">{r.routeId}</td>
                <td className="border px-2 py-2">{r.vesselType}</td>
                <td className="border px-2 py-2">{r.fuelType}</td>
                <td className="border px-2 py-2">{r.year}</td>
                <td className="border px-2 py-2">{r.ghgIntensity}</td>
                <td className="border px-2 py-2">{r.fuelConsumption}</td>
                <td className="border px-2 py-2">{r.distance}</td>
                <td className="border px-2 py-2">{r.totalEmissions}</td>
                <td className="border px-2 py-2">
                  <button
                    onClick={() => onSetBaseline(r.routeId)}
                    className="px-2 py-1 bg-green-500 text-white text-sm"
                    disabled={r.isBaseline}
                  >
                    {r.isBaseline ? 'Baseline' : 'Set Baseline'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
