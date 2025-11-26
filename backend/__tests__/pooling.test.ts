import { validatePool, greedyAllocate } from '../src/core/application/pooling'

test('validatePool rejects negative sum', () => {
  const members = [{ routeId: 'A', cb: -5 }, { routeId: 'B', cb: -3 }]
  const res = validatePool(members as any)
  expect(res.ok).toBeFalsy()
})

test('greedyAllocate balances deficits using surplus', () => {
  const members = [{ routeId: 'S', cb: 10 }, { routeId: 'D1', cb: -6 }, { routeId: 'D2', cb: -4 }]
  const after = greedyAllocate(members as any)
  const sum = Object.values(after).reduce((a, b) => a + b, 0)
  expect(Math.abs(sum) < 1e-6).toBeTruthy()
  expect(after['S']).toBeCloseTo(0)
})
