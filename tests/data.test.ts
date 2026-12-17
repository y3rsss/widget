import test from 'node:test'
import assert from 'node:assert/strict'
import { doctors, services } from '../src/data/clinic.ts'
import { getDays, getSlots } from '../src/data/schedule.ts'

test('every service has at least one matching doctor', () => {
  for (const service of services)
    assert.ok(doctors.some((doctor) => doctor.services.includes(service.id)))
})
test('calendar has seven distinct chronological dates', () => {
  const days = getDays()
  assert.equal(days.length, 7)
  assert.equal(new Set(days.map((day) => day.id)).size, 7)
  assert.deepEqual(
    days.map((day) => day.id),
    days.map((day) => day.id).sort(),
  )
})
test('future dates have valid ordered unique slots for every doctor', () => {
  const day = getDays()[1]
  for (const doctor of doctors) {
    const service = services.find((s) => doctor.services.includes(s.id))!
    const slots = getSlots(doctor, day, service.minutes)
    const all = [...slots.morning, ...slots.afternoon]
    assert.ok(all.length > 0)
    assert.equal(new Set(all).size, all.length)
    assert.deepEqual(all, [...all].sort())
    assert.ok(all.every((s) => /^\d{2}:\d{2}$/.test(s)))
  }
})
test('today only offers slots at least an hour from now', () => {
  const today = getDays()[0]
  // 14:10 in almaty
  const now = new Date('2026-12-17T09:10:00Z')
  for (const doctor of doctors) {
    const slots = getSlots(doctor, today, 30, now)
    const all = [...slots.morning, ...slots.afternoon]
    assert.ok(all.length > 0)
    assert.ok(all.every((s) => s >= '15:10'))
  }
})
