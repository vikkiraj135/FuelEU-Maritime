import { BankRecord, PoolMember, PoolResult } from '../domain/compliance'

export interface CompliancePort {
  getCB(shipId: string, year: number): Promise<{ cb_before: number; cb_g: number }>
  getAdjustedCB(year: number): Promise<{ year: number; items: Array<{ routeId: string; cb: number }> }>
}

export interface BankingPort {
  bank(shipId: string): Promise<{ shipId: string; banked: number }>
  apply(fromShipId: string, toShipId: string, amount: number): Promise<{ from: number; to: number; applied: number }>
  getRecords(): Promise<Record<string, number>>
}

export interface PoolingPort {
  createPool(year: number, members: Array<{ routeId: string }>): Promise<PoolResult>
}
