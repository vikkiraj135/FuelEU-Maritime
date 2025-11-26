import { bankAmount, applyBank, canBank } from '../src/core/application/banking'

test('canBank true for positive cb', () => {
  expect(canBank(10)).toBeTruthy()
  expect(canBank(0)).toBeFalsy()
  expect(canBank(-1)).toBeFalsy()
})

test('bankAmount increases store', () => {
  const store: Record<string, number> = {}
  const v = bankAmount(store, 'R001', 5)
  expect(v).toBe(5)
  const v2 = bankAmount(store, 'R001', 3)
  expect(v2).toBe(8)
})

test('applyBank moves amounts and validates', () => {
  const store: Record<string, number> = { R001: 10 }
  const res = applyBank(store, 'R001', 'R002', 4)
  expect(res.from).toBe(6)
  expect(res.to).toBe(4)
  expect(() => applyBank(store, 'R001', 'R002', 100)).toThrow()
})
