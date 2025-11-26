type MemberCB = { routeId: string; cb: number }

export function validatePool(members: MemberCB[]) {
  const sum = members.reduce((s, m) => s + m.cb, 0)
  // rule: sum(cb) must be >= 0
  if (sum < 0) return { ok: false, reason: 'Pool sum negative' }
  // additional checks could go here
  return { ok: true }
}

export function greedyAllocate(members: MemberCB[]) {
  // copy
  const after: Record<string, number> = {}
  members.forEach((m) => (after[m.routeId] = m.cb))

  const surplus = members.filter((m) => m.cb > 0).sort((a, b) => b.cb - a.cb)
  const deficit = members.filter((m) => m.cb < 0).sort((a, b) => a.cb - b.cb)

  for (const s of surplus) {
    let available = after[s.routeId]
    for (const d of deficit) {
      if (available <= 0) break
      const currentDeficit = Math.abs(after[d.routeId])
      const need = currentDeficit > 0 ? currentDeficit : 0
      const transfer = Math.min(available, need)
      if (transfer > 0) {
        after[s.routeId] -= transfer
        after[d.routeId] += transfer
        available -= transfer
      }
    }
  }

  return after
}
