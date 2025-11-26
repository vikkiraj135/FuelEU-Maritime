import { Route, ComparisonResult } from '../domain/route'

export interface RoutesPort {
  getAll(filter?: { vesselType?: string; fuelType?: string; year?: number }): Promise<Route[]>
  setBaseline(routeId: string): Promise<Route>
  getComparison(): Promise<ComparisonResult>
}
