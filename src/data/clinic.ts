export type Service = {
  id: string
  name: string
  description: string
  minutes: number
  price: number
}
export type Doctor = {
  id: string
  name: string
  specialty: string
  experience: string
  initials: string
  services: string[]
}

export const clinicAddress = 'Алматы, ул. Жандосова, 58'

export const services: Service[] = [
  {
    id: 'therapy',
    name: 'Приём терапевта',
    description: 'Первичная консультация и оценка состояния',
    minutes: 30,
    price: 12000,
  },
  {
    id: 'dentistry',
    name: 'Консультация стоматолога',
    description: 'Осмотр и план дальнейшего лечения',
    minutes: 30,
    price: 10000,
  },
  {
    id: 'ultrasound',
    name: 'УЗИ брюшной полости',
    description: 'Диагностика с заключением специалиста',
    minutes: 30,
    price: 15000,
  },
  {
    id: 'cardio',
    name: 'Приём кардиолога',
    description: 'Консультация по здоровью сердца',
    minutes: 45,
    price: 16000,
  },
]
export const doctors: Doctor[] = [
  {
    id: 'a',
    name: 'Алия Нурланова',
    specialty: 'Врач-терапевт',
    experience: 'опыт 8 лет',
    initials: 'АН',
    services: ['therapy'],
  },
  {
    id: 'b',
    name: 'Тимур Алимов',
    specialty: 'Врач-терапевт',
    experience: 'опыт 12 лет',
    initials: 'ТА',
    services: ['therapy'],
  },
  {
    id: 'c',
    name: 'Дана Садыкова',
    specialty: 'Стоматолог',
    experience: 'опыт 7 лет',
    initials: 'ДС',
    services: ['dentistry'],
  },
  {
    id: 'd',
    name: 'Арман Ибраев',
    specialty: 'Стоматолог',
    experience: 'опыт 10 лет',
    initials: 'АИ',
    services: ['dentistry'],
  },
  {
    id: 'e',
    name: 'Мадина Омарова',
    specialty: 'Врач УЗИ',
    experience: 'опыт 9 лет',
    initials: 'МО',
    services: ['ultrasound'],
  },
  {
    id: 'f',
    name: 'Ерлан Сейтов',
    specialty: 'Кардиолог',
    experience: 'опыт 11 лет',
    initials: 'ЕС',
    services: ['cardio'],
  },
]
