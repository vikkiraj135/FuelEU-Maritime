# Backend — Fuel EU Maritime

This backend can run in two modes:

- In-memory demo (default) — no external DB required.
- Prisma + Postgres persistence — enable via `USE_PRISMA=true` and a running Postgres.

Quick setup (using Docker for Postgres)

1. From the `backend` folder, bring up Postgres with Docker Compose:

```pwsh
cd backend
npm run compose:up
```

2. Set the `DATABASE_URL` environment variable for your shell (PowerShell example):

```pwsh
setx DATABASE_URL "postgresql://fuel:fuelpass@localhost:5432/fueleu?schema=public"
```

You may need to re-open the shell for `setx` to take effect in new terminals.

3. Install dependencies (if not already):

```pwsh
npm install
```

4. Generate the Prisma client, run migrations, and seed the DB:

```pwsh
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
```

5. Start the backend using Prisma mode:

```pwsh
setx USE_PRISMA "true"
npm run dev:prisma
```

Or use the convenience script:

```pwsh
npm run start:prisma
```

Notes

- If you don't set `USE_PRISMA=true`, the server runs in-memory (demo data seeded in `src/data/seed.ts`).
- The default `docker-compose.yml` exposes Postgres on `localhost:5432` with credentials `fuel` / `fuelpass` and DB `fueleu` — you can change these values in the compose file.
- The `DATABASE_URL` should point to the Postgres instance. Example:
  `postgresql://fuel:fuelpass@localhost:5432/fueleu?schema=public`

Helpful commands

- Stop and remove compose services: `npm run compose:down`
- Run tests (still works in-memory): `npm test`

If you'd like, I can:
- add a `backend` service to `docker-compose.yml` to run the server inside the compose network, or
- run these steps and verify migrations locally (if you want me to run them here).
