import { Route } from "../domain/route";

export const TARGET_INTENSITY = 89.3368; // gCO2e/MJ
export const MJ_PER_TONNE = 41000; // MJ/t

export function energyInScope(fuelTonnes: number): number {
  return fuelTonnes * MJ_PER_TONNE;
}

export function computeCB(target = TARGET_INTENSITY, route: Route) {
  const energy = energyInScope(route.fuelConsumption);
  // CB in gCO2e
  const cb_g = (target - route.ghgIntensity) * energy;
  // convert to tonnes CO2e
  const cb_t = cb_g / 1000;
  return { cb_g, cb_t };
}
