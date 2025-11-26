export type Route = {
  id?: string
  routeId: string
  vesselType: string
  fuelType: string
  year: number
  ghgIntensity: number
  fuelConsumption: number
  distance: number
  totalEmissions: number
  isBaseline?: boolean
}

export type ComparisonItem = {
  routeId: string
  ghgIntensity: number
  percentDiff: number
  compliant: boolean
}

export type ComparisonResult = {
  target: number
  baseline: Route
  comparison: ComparisonItem[]
}
