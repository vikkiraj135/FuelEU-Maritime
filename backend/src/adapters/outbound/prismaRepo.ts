import { RoutesRepository } from '../../ports/repository'
import { PrismaClient } from '@prisma/client'
import { Route } from '../../core/domain/route'

const prisma = new PrismaClient()

export class PrismaRoutesRepo implements RoutesRepository {
  async seed(routes: Route[]) {
    for (const r of routes) {
      await prisma.route.upsert({ where: { routeId: r.routeId }, update: r as any, create: r as any })
    }
  }

  async list(filter?: any) {
    const where: any = {}
    if (filter?.vesselType) where.vesselType = filter.vesselType
    if (filter?.fuelType) where.fuelType = filter.fuelType
    if (filter?.year) where.year = filter.year
    return (await prisma.route.findMany({ where })) as unknown as Route[]
  }

  async getById(id: string) {
    return (await prisma.route.findUnique({ where: { routeId: id } })) as unknown as Route | undefined
  }

  async setBaseline(id: string) {
    const r = await prisma.route.findUnique({ where: { routeId: id } })
    if (!r) return undefined
    await prisma.route.updateMany({ where: {}, data: { isBaseline: false } })
    const updated = await prisma.route.update({ where: { routeId: id }, data: { isBaseline: true } })
    return updated as unknown as Route
  }
}
