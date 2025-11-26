import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import { InMemoryRoutesRepo } from "./adapters/outbound/inmemoryRepo";
let prismaAvailable = false
let PrismaRoutesRepo: any = undefined
try {
  // optional import of Prisma adapter
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  PrismaRoutesRepo = require('./adapters/outbound/prismaRepo').PrismaRoutesRepo
  prismaAvailable = true
} catch (e) {
  prismaAvailable = false
}
import { createRoutesRouter } from "./adapters/inbound/http/routes";
import { seedRoutes } from "./data/seed";

async function main() {
  const app = express();
  app.use(cors({
    origin: 'http://localhost:5173' // Default port for Vite frontend
  }));
  app.use(bodyParser.json());

  let repo: any
  if (process.env.USE_PRISMA === 'true' && prismaAvailable) {
    repo = new PrismaRoutesRepo()
    // seed via prisma if desired
    try {
      await repo.seed(seedRoutes as any)
    } catch (e) {
      // ignore seeding errors
      console.warn('Prisma seed warning', e)
    }
  } else {
    repo = new InMemoryRoutesRepo();
    await repo.seed(seedRoutes as any);
  }

  app.use("/api", createRoutesRouter(repo));

  const port = process.env.PORT || 4010;
  app.listen(port, () => console.log(`Backend listening on http://localhost:${port}/api`));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
