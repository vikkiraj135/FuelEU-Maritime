import express, { Request, Response } from "express";
import { InMemoryRoutesRepo } from "../../outbound/inmemoryRepo";
import { computeCB, TARGET_INTENSITY } from "../../../core/application/computeCB";
import { compareRoutes } from "../../../core/application/comparison";
import { Route } from "../../../core/domain/route";
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()
const usePrisma = process.env.USE_PRISMA === 'true'

export function createRoutesRouter(repo: InMemoryRoutesRepo) {
  const router = express.Router();

  router.get("/routes", async (req: Request, res: Response) => {
    const filter: any = {};
    if (req.query.vesselType) filter.vesselType = String(req.query.vesselType);
    if (req.query.fuelType) filter.fuelType = String(req.query.fuelType);
    if (req.query.year) filter.year = Number(req.query.year);
    const list = await repo.list(filter);
    // compute totalEmissions for display
    const enriched = list.map((r) => ({ ...r, totalEmissions: r.totalEmissions ?? 0 }));
    res.json(enriched);
  });

  router.post("/routes/:id/baseline", async (req: Request, res: Response) => {
    const id = req.params.id;
    const updated = await repo.setBaseline(id);
    if (!updated) return res.status(404).json({ error: "Route not found" });
    res.json(updated);
  });

  router.get("/routes/comparison", async (req: Request, res: Response) => {
    const all = await repo.list();
    const baseline = all.find((r) => r.isBaseline) || all[0];
    if (!baseline) return res.status(404).json({ error: "No routes" });
    const others = all.filter((r) => r.routeId !== baseline.routeId);
    const comp = compareRoutes(baseline as Route, others as Route[]);
    res.json({ target: TARGET_INTENSITY, baseline: baseline, comparison: comp });
  });

  // compliance CB snapshot
  router.get("/compliance/cb", async (req: Request, res: Response) => {
    const shipId = String(req.query.shipId || "");
    const year = Number(req.query.year || 2024);
    // find route by routeId or shipId
    const route = await repo.getById(shipId) || (await repo.list({ year })).find(() => true);
    if (!route) return res.status(404).json({ error: "Route not found" });
    const cb = computeCB(undefined, route as Route);
    // store snapshot when using Prisma
    if (usePrisma) {
      try {
        await prisma.shipCompliance.create({ data: { shipId: route.routeId, year, cb_gco2eq: cb.cb_g } })
      } catch (e) {
        // ignore errors on create
      }
    }
    res.json({ shipId: route.routeId, year, cb_before: cb.cb_t, cb_g: cb.cb_g });
  });

  // adjusted-cb: CB after bank applications for a ship
  router.get("/compliance/adjusted-cb", async (req: Request, res: Response) => {
    const shipId = String(req.query.shipId || "");
    const year = Number(req.query.year || 2024);
    const route = await repo.getById(shipId);
    if (!route) return res.status(404).json({ error: "Route not found" });
    let cb = computeCB(undefined, route).cb_t;
    let applied = 0;
    if (usePrisma) {
      const rows = await prisma.bankEntry.findMany({ where: { routeId: shipId, year } });
      applied = rows.reduce((s: number, r: any) => s + r.amount, 0) / 1000;
    } else {
      applied = bankStore[shipId] || 0;
    }
    const cb_after = cb + applied;
    res.json({ shipId, year, cb_before: cb, applied, cb_after });
  });

  // banking endpoints (minimal)
  let bankStore: Record<string, number> = {};

  router.get("/banking/records", async (req: Request, res: Response) => {
    const shipId = String(req.query.shipId || "all");
    const year = Number(req.query.year || new Date().getFullYear());
    if (usePrisma) {
      if (shipId === "all") {
        // return aggregate per ship
        const rows = await prisma.bankEntry.findMany()
        const agg: Record<string, number> = {}
        rows.forEach((r: any) => { agg[r.routeId] = (agg[r.routeId] || 0) + r.amount })
        return res.json(agg)
      }
      const rows = await prisma.bankEntry.findMany({ where: { routeId: shipId, year } })
      const sum = rows.reduce((s: number, r: any) => s + r.amount, 0)
      return res.json({ shipId, amount: sum })
    }
    if (shipId === "all") return res.json(bankStore);
    res.json({ shipId, amount: bankStore[shipId] ?? 0 });
  });

  router.post("/banking/bank", express.json(), async (req: Request, res: Response) => {
    const { shipId } = req.body;
    if (!shipId) return res.status(400).json({ error: "shipId required" });
    const route = await repo.getById(shipId);
    if (!route) return res.status(404).json({ error: "Route not found" });
    const cb = computeCB(undefined, route).cb_t; // tonnes
    if (cb <= 0) return res.status(400).json({ error: "No positive CB to bank" });
    if (usePrisma) {
      // store amount in grams for precision
      const amount_g = computeCB(undefined, route).cb_g
      const year = route.year
      await prisma.bankEntry.create({ data: { routeId: route.routeId, year, amount: amount_g } })
      // return banked sum in tonnes
      const rows = await prisma.bankEntry.findMany({ where: { routeId: route.routeId } })
      const total_g = rows.reduce((s: number, r: any) => s + r.amount, 0)
      return res.json({ shipId: route.routeId, banked: total_g / 1000 })
    }
    bankStore[route.routeId] = (bankStore[route.routeId] || 0) + cb;
    res.json({ shipId: route.routeId, banked: bankStore[route.routeId] });
  });

  router.post("/banking/apply", express.json(), async (req: Request, res: Response) => {
    const { fromShipId, toShipId, amount } = req.body;
    if (!fromShipId || !toShipId || typeof amount !== "number")
      return res.status(400).json({ error: "fromShipId,toShipId,amount required" });
    if (usePrisma) {
      // amount expected in tonnes => convert to grams
      const amount_g = amount * 1000
      const year = Number(req.body.year || new Date().getFullYear())
      const rows = await prisma.bankEntry.findMany({ where: { routeId: fromShipId } })
      const available_g = rows.reduce((s: number, r: any) => s + r.amount, 0)
      if (amount_g > available_g) return res.status(400).json({ error: "Insufficient banked funds" })
      // create negative entry for fromShipId and positive for toShipId to reflect transfer
      await prisma.bankEntry.create({ data: { routeId: fromShipId, year, amount: -amount_g } })
      await prisma.bankEntry.create({ data: { routeId: toShipId, year, amount: amount_g } })
      return res.json({ from: fromShipId, to: toShipId, applied: amount })
    }
    const available = bankStore[fromShipId] || 0;
    if (amount > available) return res.status(400).json({ error: "Insufficient banked funds" });
    bankStore[fromShipId] = available - amount;
    bankStore[toShipId] = (bankStore[toShipId] || 0) + amount;
    res.json({ from: fromShipId, to: toShipId, applied: amount });
  });

  // pools: enforce rules and greedy allocation
  router.post("/pools", express.json(), async (req: Request, res: Response) => {
    const { year, members } = req.body;
    if (!Array.isArray(members)) return res.status(400).json({ error: "members[] required" });
    // members: [{routeId}]
    const list: Route[] = [];
    for (const m of members) {
      const r = await repo.getById(m.routeId);
      if (!r) return res.status(400).json({ error: `Unknown route ${m.routeId}` });
      list.push(r);
    }
    // compute CBs
    const cbs = list.map((r) => ({ routeId: r.routeId, cb_before: computeCB(undefined, r).cb_t }));

    // Pool rule: sum CB must be >= 0
    const sum_before = cbs.reduce((a, b) => a + b.cb_before, 0);
    if (sum_before < 0) return res.status(400).json({ error: "Pool CB sum must be >= 0" });

    // Greedy allocation: sort surplus desc, deficit asc
    const surplus = cbs.filter((c) => c.cb_before > 0).sort((a, b) => b.cb_before - a.cb_before);
    const deficit = cbs.filter((c) => c.cb_before < 0).sort((a, b) => a.cb_before - b.cb_before);

    // Track after values
    const after: Record<string, number> = {};
    cbs.forEach((c) => (after[c.routeId] = c.cb_before));

    // Greedy transfer: surplus to deficits
    for (const s of surplus) {
      let available = after[s.routeId];
      for (const d of deficit) {
        if (available <= 0) break;
        const need = Math.abs(after[d.routeId]);
        const transfer = Math.min(available, need);
        if (transfer > 0) {
          after[s.routeId] -= transfer;
          after[d.routeId] += transfer;
          available -= transfer;
        }
      }
    }

    // Enforce: deficit ship cannot exit worse, surplus ship cannot exit negative
    for (const d of deficit) {
      if (after[d.routeId] < d.cb_before) return res.status(400).json({ error: `Deficit ship ${d.routeId} exits worse` });
    }
    for (const s of surplus) {
      if (after[s.routeId] < 0) return res.status(400).json({ error: `Surplus ship ${s.routeId} exits negative` });
    }

    const membersOut = cbs.map((c) => ({ routeId: c.routeId, cb_before: c.cb_before, cb_after: after[c.routeId] }));
    const sum_after = Object.values(after).reduce((a, b) => a + b, 0);
    res.json({ year, members: membersOut, sum_before, sum_after });
  });

  return router;
}
