import axios from 'axios'
import { RoutesPort } from '../../core/ports/routes'
import { Route, ComparisonResult } from '../../core/domain/route'

const API_BASE = '/api'

export class RoutesHttpAdapter implements RoutesPort {
  async getAll(filter?: { vesselType?: string; fuelType?: string; year?: number }): Promise<Route[]> {
    const params = new URLSearchParams()
    if (filter?.vesselType) params.append('vesselType', filter.vesselType)
    if (filter?.fuelType) params.append('fuelType', filter.fuelType)
    if (filter?.year) params.append('year', String(filter.year))
    const { data } = await axios.get(`${API_BASE}/routes`, { params })
    return data
  }

  async setBaseline(routeId: string): Promise<Route> {
    const { data } = await axios.post(`${API_BASE}/routes/${routeId}/baseline`)
    return data
  }

  async getComparison(): Promise<ComparisonResult> {
    const { data } = await axios.get(`${API_BASE}/routes/comparison`)
    return data
  }
}
