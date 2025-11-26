import { Route } from "../domain/route";

export function percentDiff(baseline: number, comparison: number) {
  return ((comparison / baseline) - 1) * 100;
}

export function compareRoutes(baseline: Route, others: Route[]) {
  return others.map((r) => {
    const pd = percentDiff(baseline.ghgIntensity, r.ghgIntensity);
    const compliant = r.ghgIntensity <= baseline.ghgIntensity; // baseline threshold
    return {
      routeId: r.routeId,
      ghgIntensity: r.ghgIntensity,
      percentDiff: pd,
      compliant,
    };
  });
}
