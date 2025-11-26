import { useState, useEffect } from 'react'
import { RoutesPort } from '../ports/routes'
import { Route } from '../domain/route'

export function useRoutes(routesPort: RoutesPort) {
  const [routes, setRoutes] = useState<Route[]>([])
  const [filter, setFilter] = useState({ vesselType: '', fuelType: '', year: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchRoutes = async () => {
    setLoading(true)
    setError(null)
    try {
      const params: any = {}
      if (filter.vesselType) params.vesselType = filter.vesselType
      if (filter.fuelType) params.fuelType = filter.fuelType
      if (filter.year) params.year = Number(filter.year)
      const data = await routesPort.getAll(params)
      setRoutes(data)
    } catch (e: any) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }

  const setBaseline = async (routeId: string) => {
    try {
      await routesPort.setBaseline(routeId)
      await fetchRoutes()
    } catch (e: any) {
      setError(e.message)
    }
  }

  useEffect(() => {
    fetchRoutes()
  }, [])

  return { routes, filter, setFilter, fetchRoutes, setBaseline, loading, error }
}
