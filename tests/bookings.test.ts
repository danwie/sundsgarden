// MEDIUM · Bookings API · Tasks M1, M2, M3
import { beforeEach, describe, expect, it } from 'vitest'
import request from 'supertest'
import { createApp } from '../src/app'
import { BookingSchema } from '../src/bookings'

let app: ReturnType<typeof createApp>
beforeEach(() => {
  app = createApp()
})

const booking = { guestName: 'Berg', partySize: 3, date: '2026-12-24', time: '21:00', tableId: 3 }

describe('M1 · POST /api/bookings', () => {
  it('creates a CONFIRMED booking with id 4', async () => {
    const res = await request(app).post('/api/bookings').send(booking)

    expect(res.status).toBe(201)
    expect(res.body).toEqual({ id: 4, ...booking, status: 'CONFIRMED' })
    expect(() => BookingSchema.parse(res.body)).not.toThrow()
  })

  // Boundary values for partySize: the rule is 1 to 8
  it.each([1, 8])('accepts partySize %i with 201', async (partySize) => {
    const res = await request(app).post('/api/bookings').send({ ...booking, partySize })

    expect(res.status).toBe(201)
    expect(res.body.partySize).toBe(partySize)
  })

  it.each([0, 9])('rejects partySize %i with 400', async (partySize) => {
    const res = await request(app).post('/api/bookings').send({ ...booking, partySize })

    expect(res.status).toBe(400)
    expect(Object.keys(res.body.issues)).toEqual(['partySize'])
  })

  // Boundary values for tableId: the rule is 1 to 5
  it.each([1, 5])('accepts tableId %i with 201', async (tableId) => {
    const res = await request(app).post('/api/bookings').send({ ...booking, tableId })

    expect(res.status).toBe(201)
    expect(res.body.tableId).toBe(tableId)
  })

  it.each([0, 6])('rejects tableId %i with 400', async (tableId) => {
    const res = await request(app).post('/api/bookings').send({ ...booking, tableId })

    expect(res.status).toBe(400)
    expect(Object.keys(res.body.issues)).toEqual(['tableId'])
  })

  it.each([
    ['an impossible date', { date: '2026-13-40' }, 'date'],
    ['a wrong date format', { date: '24/12/2026' }, 'date'],
    ['a time that is not a seating', { time: '18:00' }, 'time'],
  ])('rejects %s with 400', async (_label, change, field) => {
    const res = await request(app).post('/api/bookings').send({ ...booking, ...change })

    expect(res.status).toBe(400)
    expect(res.body.error).toBe('Validation failed')
    expect(Object.keys(res.body.issues)).toEqual([field])
  })

  it('lists only the bookings on the given date', async () => {
    const res = await request(app).get('/api/bookings').query({ date: '2026-12-24' })

    expect(res.status).toBe(200)
    expect(res.body.map((b: { id: number }) => b.id)).toEqual([1, 2])
  })
})

describe('M2 · double bookings and cancelling', () => {
  // Andersson: table 2, 2026-12-24, 19:00 (CONFIRMED)
  const andersson = { guestName: 'Ek', partySize: 2, date: '2026-12-24', time: '19:00', tableId: 2 }

  it('rejects a double booking with 409', async () => {
    const res = await request(app).post('/api/bookings').send(andersson)

    expect(res.status).toBe(409)
    expect(res.body).toEqual({ error: 'That table is already booked at that time' })
  })

  it('allows the same table at a different time', async () => {
    const res = await request(app).post('/api/bookings').send({ ...andersson, time: '21:00' })

    expect(res.status).toBe(201)
    expect(res.body).toMatchObject({ tableId: 2, time: '21:00', status: 'CONFIRMED' })
  })

  it('allows booking a slot whose booking was cancelled (Nilsson)', async () => {
    // Nilsson: table 5, 2026-12-31, 21:00 (CANCELLED)
    const res = await request(app)
      .post('/api/bookings')
      .send({ guestName: 'Ek', partySize: 2, date: '2026-12-31', time: '21:00', tableId: 5 })

    expect(res.status).toBe(201)
    expect(res.body).toMatchObject({ id: 4, status: 'CONFIRMED' })
  })

  it('journey: cancel Andersson, then book the free slot', async () => {
    const cancel = await request(app).post('/api/bookings/1/cancel')
    expect(cancel.status).toBe(200)
    expect(cancel.body).toMatchObject({ id: 1, status: 'CANCELLED' })

    const res = await request(app).post('/api/bookings').send(andersson)

    expect(res.status).toBe(201)
    expect(res.body).toMatchObject({ id: 4, tableId: 2, status: 'CONFIRMED' })
  })

  it('rejects cancelling twice with 409', async () => {
    await request(app).post('/api/bookings/1/cancel').expect(200)

    const res = await request(app).post('/api/bookings/1/cancel')

    expect(res.status).toBe(409)
    expect(res.body).toEqual({ error: 'Booking is already cancelled' })
  })

  it('returns 404 when cancelling an unknown id', async () => {
    const res = await request(app).post('/api/bookings/99/cancel')

    expect(res.status).toBe(404)
    expect(res.body).toEqual({ error: 'Booking not found' })
  })
})

describe('M3 · PATCH /api/bookings/:id', () => {
  it.todo('changes only the fields that were sent')
})
