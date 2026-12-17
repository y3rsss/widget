import type { Doctor, Service } from '../data/clinic'
import type { Day } from '../data/schedule'
import type { Step } from '../useBooking'
import { formatPrice } from '../format'
import './ReviewStep.css'

type Props = {
  service: Service | null
  doctor: Doctor | null
  day: Day | null
  time: string | null
  address: string
  confirmed: boolean
  onEdit: (step: Step) => void
}

export function ReviewStep({
  service,
  doctor,
  day,
  time,
  address,
  confirmed,
  onEdit,
}: Props) {
  return (
    <div className="review">
      <dl>
        <div>
          <dt>Услуга</dt>
          <dd>{service?.name}</dd>
          {!confirmed && (
            <button aria-label="Изменить услугу" onClick={() => onEdit(0)}>
              Изменить
            </button>
          )}
        </div>
        <div>
          <dt>Врач</dt>
          <dd>{doctor?.name}</dd>
          {!confirmed && (
            <button aria-label="Изменить врача" onClick={() => onEdit(1)}>
              Изменить
            </button>
          )}
        </div>
        <div>
          <dt>Дата и время</dt>
          <dd>
            {day?.full}, {time}
          </dd>
          {!confirmed && (
            <button
              aria-label="Изменить дату и время"
              onClick={() => onEdit(2)}
            >
              Изменить
            </button>
          )}
        </div>
        <div>
          <dt>Адрес</dt>
          <dd>{address}</dd>
        </div>
        <div>
          <dt>Стоимость</dt>
          <dd>{service && formatPrice(service.price)}</dd>
          <dd className="review-note">Оплата в клинике</dd>
        </div>
      </dl>
    </div>
  )
}
