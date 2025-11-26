import { useState } from 'react'
import { CompliancePort, BankingPort, PoolingPort } from '../ports/compliance'
import { PoolResult } from '../domain/compliance'
import { ComplianceHttpAdapter, BankingHttpAdapter, PoolingHttpAdapter } from '../../adapters/infrastructure/complianceAdapter'

const complianceAdapter = new ComplianceHttpAdapter()
const bankingAdapter = new BankingHttpAdapter()
const poolingAdapter = new PoolingHttpAdapter()

export function useBanking() {
  const [cb_before, setCB] = useState(0)
  const [banked, setBanked] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const bank = async (shipId: string) => {
    setLoading(true)
    setError(null)
    try {
      const res = await bankingAdapter.bank(shipId)
      setBanked(res.banked)
    } catch (e: any) {
      setError(e.response?.data?.error || e.message)
    } finally {
      setLoading(false)
    }
  }

  const apply = async (fromShipId: string, toShipId: string, amount: number) => {
    setLoading(true)
    setError(null)
    try {
      await bankingAdapter.apply(fromShipId, toShipId, amount)
      // refresh records
    } catch (e: any) {
      setError(e.response?.data?.error || e.message)
    } finally {
      setLoading(false)
    }
  }

  return { cb_before, banked, error, loading, bank, apply }
}

export function usePooling() {
  const [result, setResult] = useState<PoolResult | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const createPool = async (year: number, memberIds: string[]) => {
    setLoading(true)
    setError(null)
    try {
      const res = await poolingAdapter.createPool(year, memberIds.map(id => ({ routeId: id })))
      setResult(res)
    } catch (e: any) {
      setError(e.response?.data?.error || e.message)
    } finally {
      setLoading(false)
    }
  }

  return { result, error, loading, createPool }
}
