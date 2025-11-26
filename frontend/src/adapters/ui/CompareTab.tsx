import React from 'react'
import { ComparisonResult } from '../../core/domain/route'
import { Bar } from 'react-chartjs-2'
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

interface CompareTabProps {
  data: ComparisonResult | null
  loading?: boolean
}

export function CompareTab({ data, loading }: CompareTabProps) {
  if (loading) return <p>Loading comparison data...</p>
  if (!data) return <p>No comparison data available</p>

  const chartData = {
    labels: data.comparison.map((c) => c.routeId),
    datasets: [
      {
        label: 'GHG Intensity (gCO2e/MJ)',
        data: data.comparison.map((c) => c.ghgIntensity),
        backgroundColor: data.comparison.map((c) => (c.compliant ? 'rgba(34, 197, 94, 0.6)' : 'rgba(239, 68, 68, 0.6)')),
      },
    ],
  }

  return (
    <div>
      <h2 className="text-lg font-bold mb-4">Compare</h2>
      <p className="mb-2">
        <strong>Target:</strong> {data.target} gCO₂e/MJ | <strong>Baseline:</strong> {data.baseline.routeId} ({data.baseline.ghgIntensity})
      </p>

      <div className="mb-6">
        <h3 className="font-semibold mb-2">GHG Intensity Chart</h3>
        <div className="w-full max-w-2xl">
          <Bar data={chartData} options={{ responsive: true, maintainAspectRatio: true }} />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse border">
          <thead>
            <tr className="bg-gray-100">
              <th className="border px-2 py-2">Route ID</th>
              <th className="border px-2 py-2">GHG Intensity</th>
              <th className="border px-2 py-2">% Difference</th>
              <th className="border px-2 py-2">Compliant</th>
            </tr>
          </thead>
          <tbody>
            {data.comparison.map((c) => (
              <tr key={c.routeId}>
                <td className="border px-2 py-2">{c.routeId}</td>
                <td className="border px-2 py-2">{c.ghgIntensity}</td>
                <td className="border px-2 py-2">{c.percentDiff.toFixed(2)}%</td>
                <td className="border px-2 py-2">{c.compliant ? '✅' : '❌'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
