import type { Doctor } from './clinic'

export type Day = {
  id: string
  weekday: string
  date: string
  full: string
  index: number
}
export type Slots = { morning: string[]; afternoon: string[] }

const zone = 'Asia/Almaty'
const leadMinutes = 60
const fmt = (options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('ru-KZ', { ...options, timeZone: zone })
export function getDays(count = 7): Day[] {
  const start = Date.now()
  return Array.from({ length: count }, (_, index) => {
    const day = new Date(start + index * 86400000)
    return {
      id: new Intl.DateTimeFormat('sv-SE', { timeZone: zone }).format(day),
      weekday:
        index === 0
          ? 'Сегодня'
          : index === 1
            ? 'Завтра'
            : fmt({ weekday: 'short' }).format(day).replace('.', ''),
      date: fmt({ day: 'numeric', month: 'short' })
        .format(day)
        .replace('.', ''),
      full: fmt({ weekday: 'long', day: 'numeric', month: 'long' }).format(day),
      index,
    }
  })
}
const morning = ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30']
const afternoon = [
  '13:00',
  '13:30',
  '14:00',
  '14:30',
  '15:00',
  '15:30',
  '16:00',
  '16:30',
]
const toMinutes = (time: string) =>
  Number(time.slice(0, 2)) * 60 + Number(time.slice(3))
export function getSlots(
  doctor: Doctor,
  day: Day,
  minutes: number,
  now = new Date(),
): Slots {
  const seed = doctor.id.charCodeAt(0) + day.index
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: zone,
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(now)
  const clock = parts
    .filter((p) => p.type === 'hour' || p.type === 'minute')
    .map((p) => p.value)
    .join(':')
  const earliest = toMinutes(clock) + leadMinutes
  const available = (slot: string, i: number) =>
    (seed + i) % 4 !== 0 &&
    (day.index !== 0 || toMinutes(slot) >= earliest) &&
    (minutes !== 45 || i % 2 === 0)
  return {
    morning: morning.filter(available),
    afternoon: afternoon.filter(available),
  }
}
