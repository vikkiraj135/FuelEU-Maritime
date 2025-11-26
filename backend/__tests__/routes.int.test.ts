import request from 'supertest'
import express from 'express'
import bodyParser from 'body-parser'
import { InMemoryRoutesRepo } from '../src/adapters/outbound/inmemoryRepo'
import { createRoutesRouter } from '../src/adapters/inbound/http/routes'
import { seedRoutes } from '../src/data/seed'

function makeApp() {
  const app = express()
  app.use(bodyParser.json())
  const repo = new InMemoryRoutesRepo()
  repo.seed(seedRoutes as any)
  app.use('/api', createRoutesRouter(repo))
  return app
}

describe('Routes API (integration)', () => {
  const app = makeApp()

  test('GET /api/routes returns seeded routes', async () => {
    const res = await request(app).get('/api/routes')
    expect(res.status).toBe(200)
    expect(Array.isArray(res.body)).toBeTruthy()
    expect(res.body.length).toBeGreaterThanOrEqual(5)
  })

  test('POST /api/routes/:id/baseline sets baseline', async () => {
    const res = await request(app).post('/api/routes/R002/baseline')
    expect(res.status).toBe(200)
    expect(res.body.isBaseline).toBeTruthy()
  })

  test('GET /api/routes/comparison returns comparison payload', async () => {
    const res = await request(app).get('/api/routes/comparison')
    expect(res.status).toBe(200)
    expect(res.body.baseline).toBeDefined()
    expect(Array.isArray(res.body.comparison)).toBeTruthy()
  })
})
