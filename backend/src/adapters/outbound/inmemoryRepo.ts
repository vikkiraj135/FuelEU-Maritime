import { RoutesRepository } from "../../ports/repository";
import { Route } from "../../core/domain/route";

export class InMemoryRoutesRepo implements RoutesRepository {
  private data: Route[] = [];

  async seed(routes: Route[]) {
    this.data = routes.map((r) => ({ ...r }));
  }

  async list(filter?: any) {
    let res = this.data.slice();
    if (filter?.vesselType) res = res.filter((r) => r.vesselType === filter.vesselType);
    if (filter?.fuelType) res = res.filter((r) => r.fuelType === filter.fuelType);
    if (filter?.year) res = res.filter((r) => r.year === filter.year);
    return res;
  }

  async getById(id: string) {
    return this.data.find((r) => r.id === id || r.routeId === id);
  }

  async setBaseline(id: string) {
    const found = this.data.find((r) => r.id === id || r.routeId === id);
    if (!found) return undefined;
    this.data.forEach((r) => (r.isBaseline = false));
    found.isBaseline = true;
    return found;
  }
}
