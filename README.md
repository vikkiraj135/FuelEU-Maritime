# Fuel EU Maritime — Compliance Demo

Overview
- Minimal full-stack demo implementing Fuel EU compliance endpoints and a React dashboard. The backend is a TypeScript Express app with a hexagonal layout (core/adapters). The frontend is a Vite + React + TypeScript app styled with Tailwind.

Architecture
- `backend/src/core` contains domain entities and use-cases (compute CB, comparison).
- `backend/src/adapters` contains inbound HTTP adapters and an in-memory outbound repository (swappable for Postgres).
- `frontend/src` contains UI adapters (React components) calling backend APIs.

Quick start
- Backend:
  - Open a terminal in `backend` and run:

```powershell
npm install
npm run dev
```

- Frontend:
  - Open a terminal in `frontend` and run:

```powershell
npm install
npm run dev
```

APIs
- `GET /api/routes` — list routes
- `POST /api/routes/:id/baseline` — set baseline route
- `GET /api/routes/comparison` — baseline vs others
- `GET /api/compliance/cb?shipId&year` — compute CB snapshot
- `GET /api/compliance/adjusted-cb?year` — adjusted CB list
- `GET /api/banking/records` — bank records
- `POST /api/banking/bank` — bank positive CB
- `POST /api/banking/apply` — apply banked surplus
- `POST /api/pools` — create a pool with simple greedy allocation

Notes
- This demo uses an in-memory repository for simplicity. To use PostgreSQL replace `InMemoryRoutesRepo` with a Postgres adapter implementing the same port interface (`backend/src/ports/repository.ts`).
