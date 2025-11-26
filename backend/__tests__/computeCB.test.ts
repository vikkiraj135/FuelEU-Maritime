import { computeCB } from "../src/core/application/computeCB";

test('computeCB positive surplus', () => {
  const route: any = { ghgIntensity: 88, fuelConsumption: 4800 };
  const res = computeCB(undefined, route);
  expect(res.cb_t).toBeGreaterThan(0);
});

test('computeCB negative deficit', () => {
  const route: any = { ghgIntensity: 95, fuelConsumption: 5000 };
  const res = computeCB(undefined, route);
  expect(res.cb_t).toBeLessThan(0);
});
