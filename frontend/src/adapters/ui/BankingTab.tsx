import React, { useState } from 'react'

interface BankingTabProps {
  onBank: (shipId: string) => void
  onApply: (fromShipId: string, toShipId: string, amount: number) => void
  error?: string | null
  loading?: boolean
}

export function BankingTab({ onBank, onApply, error, loading }: BankingTabProps) {
  const [shipId, setShipId] = useState('')
  const [fromShipId, setFromShipId] = useState('')
  const [toShipId, setToShipId] = useState('')
  const [amount, setAmount] = useState(0)

  return (
    <div>
      <h2 className="text-lg font-bold mb-4">Banking (Article 20)</h2>
      {error && <div className="text-red-600 mb-4">{error}</div>}

      <div className="mb-6 p-4 border">
        <h3 className="font-semibold mb-2">Bank Positive CB</h3>
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Ship ID / Route ID"
            value={shipId}
            onChange={(e) => setShipId(e.target.value)}
            className="border px-2 py-1"
          />
          <button
            onClick={() => onBank(shipId)}
            disabled={loading || !shipId}
            className="px-3 py-1 bg-green-600 text-white disabled:bg-gray-400"
          >
            Bank
          </button>
        </div>
      </div>

      <div className="mb-6 p-4 border">
        <h3 className="font-semibold mb-2">Apply Banked Surplus</h3>
        <div className="flex gap-2 flex-wrap">
          <input
            type="text"
            placeholder="From Ship ID"
            value={fromShipId}
            onChange={(e) => setFromShipId(e.target.value)}
            className="border px-2 py-1"
          />
          <input
            type="text"
            placeholder="To Ship ID"
            value={toShipId}
            onChange={(e) => setToShipId(e.target.value)}
            className="border px-2 py-1"
          />
          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            className="border px-2 py-1 w-24"
          />
          <button
            onClick={() => onApply(fromShipId, toShipId, amount)}
            disabled={loading || !fromShipId || !toShipId || amount <= 0}
            className="px-3 py-1 bg-blue-600 text-white disabled:bg-gray-400"
          >
            Apply
          </button>
        </div>
      </div>

      <p className="text-sm text-gray-600">
        Banking allows ships to carry positive compliance balances to future years. Deficits can be covered by applying banked surpluses.
      </p>
    </div>
  )
}
