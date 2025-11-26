import { useState, useEffect } from 'react'
import { RoutesPort } from '../ports/routes'
import { ComparisonResult } from '../domain/route'

export function useComparison(routesPort: RoutesPort) {
  const [data, setData] = useState<ComparisonResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchComparison = async () => {
    setLoading(true)
    setError(null)
    try {
      const result = await routesPort.getComparison()
      setData(result)
    } catch (e: any) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchComparison()
  }, [])

  return { data, loading, error, refetch: fetchComparison }
}
