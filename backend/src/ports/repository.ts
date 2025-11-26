import { Route } from "../core/domain/route";

export type RoutesFilter = { vesselType?: string; fuelType?: string; year?: number };

export interface RoutesRepository {
  list(filter?: RoutesFilter): Promise<Route[]>;
  getById(id: string): Promise<Route | undefined>;
  setBaseline(id: string): Promise<Route | undefined>;
  seed(routes: Route[]): Promise<void>;
}
