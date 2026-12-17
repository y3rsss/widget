import { useState } from 'react'
import { doctors, type Doctor, type Service } from './data/clinic'
import { getDays, getSlots, type Day } from './data/schedule'

export type Step = 0 | 1 | 2 | 3

export function useBooking() {
  const [days] = useState(getDays)
  const [step, setStep] = useState<Step>(0)
  const [service, setService] = useState<Service | null>(null)
  const [doctor, setDoctor] = useState<Doctor | null>(null)
  const [day, setDay] = useState<Day | null>(null)
  const [time, setTime] = useState<string | null>(null)
  const [confirmed, setConfirmed] = useState(false)

  const eligibleDoctors = doctors.filter(
    (d) => service && d.services.includes(service.id),
  )
  const slots =
    doctor && day && service ? getSlots(doctor, day, service.minutes) : null
  const canContinue = [
    !!service,
    !!doctor,
    !!day && !!time,
    !!service && !!doctor && !!day && !!time,
  ][step]
  const firstAvailableDay = (d: Doctor) =>
    days.find((date) => {
      const s = getSlots(d, date, service?.minutes ?? 30)
      return s.morning.length + s.afternoon.length > 0
    }) ?? days[0]

  function chooseService(value: Service) {
    if (service?.id === value.id) return
    setService(value)
    setDoctor(null)
    setDay(null)
    setTime(null)
    setConfirmed(false)
  }
  function chooseDoctor(value: Doctor) {
    if (doctor?.id === value.id) return
    setDoctor(value)
    setDay(firstAvailableDay(value))
    setTime(null)
    setConfirmed(false)
  }
  function chooseDay(value: Day) {
    if (day?.id !== value.id) {
      setDay(value)
      setTime(null)
    }
  }
  function back() {
    setStep((step - 1) as Step)
  }
  function next() {
    if (!canContinue) return
    if (step === 3) setConfirmed(true)
    else setStep((step + 1) as Step)
  }
  function reset() {
    setConfirmed(false)
    setService(null)
    setDoctor(null)
    setDay(null)
    setTime(null)
    setStep(0)
  }

  return {
    days,
    step,
    service,
    doctor,
    day,
    time,
    confirmed,
    eligibleDoctors,
    slots,
    canContinue,
    firstAvailableDay,
    chooseService,
    chooseDoctor,
    chooseDay,
    chooseTime: setTime,
    goToStep: setStep,
    back,
    next,
    reset,
  }
}
