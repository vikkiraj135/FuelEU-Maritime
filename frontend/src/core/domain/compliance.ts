export type BankRecord = {
  shipId: string
  year: number
  cb_before: number
  applied: number
  cb_after: number
}

export type PoolMember = {
  routeId: string
  cb_before: number
  cb_after: number
}

export type PoolResult = {
  year: number
  members: PoolMember[]
  sum: number
}
