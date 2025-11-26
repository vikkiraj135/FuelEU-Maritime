import axios from 'axios'
import { CompliancePort, BankingPort, PoolingPort } from '../../core/ports/compliance'
import { PoolResult } from '../../core/domain/compliance'

const API_BASE = '/api'

export class ComplianceHttpAdapter implements CompliancePort {
  async getCB(shipId: string, year: number) {
    const { data } = await axios.get(`${API_BASE}/compliance/cb`, { params: { shipId, year } })
    return data
  }

  async getAdjustedCB(year: number) {
    const { data } = await axios.get(`${API_BASE}/compliance/adjusted-cb`, { params: { year } })
    return data
  }
}

export class BankingHttpAdapter implements BankingPort {
  async bank(shipId: string) {
    const { data } = await axios.post(`${API_BASE}/banking/bank`, { shipId })
    return data
  }

  async apply(fromShipId: string, toShipId: string, amount: number) {
    const { data } = await axios.post(`${API_BASE}/banking/apply`, { fromShipId, toShipId, amount })
    return data
  }

  async getRecords() {
    const { data } = await axios.get(`${API_BASE}/banking/records`)
    return data
  }
}

export class PoolingHttpAdapter implements PoolingPort {
  async createPool(year: number, members: Array<{ routeId: string }>): Promise<PoolResult> {
    const { data } = await axios.post(`${API_BASE}/pools`, { year, members })
    return data
  }
}
