export type BankRecord = { routeId: string; year: number; amount: number }

export function canBank(cb_t: number) {
  return cb_t > 0
}

export function bankAmount(bankStore: Record<string, number>, routeId: string, amount: number) {
  const available = bankStore[routeId] || 0
  if (amount <= 0) throw new Error('amount must be positive')
  bankStore[routeId] = available + amount
  return bankStore[routeId]
}

export function applyBank(bankStore: Record<string, number>, from: string, to: string, amount: number) {
  const available = bankStore[from] || 0
  if (amount <= 0) throw new Error('amount must be positive')
  if (amount > available) throw new Error('insufficient banked amount')
  bankStore[from] = available - amount
  bankStore[to] = (bankStore[to] || 0) + amount
  return { from: bankStore[from], to: bankStore[to] }
}
