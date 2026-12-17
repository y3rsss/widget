import type { Doctor, Service } from '../data/clinic'
import type { Day } from '../data/schedule'
import { formatPrice } from '../format'
import { Icon } from './Icon'
import './Summary.css'

type Props = {
  service: Service | null
  doctor: Doctor | null
  day: Day | null
  time: string | null
  startingPrice: number
}

export function Summary({ service, doctor, day, time, startingPrice }: Props) {
  return (
    <aside className="summary card" aria-label="Детали записи">
      <div className="summary-heading">
        <Icon name="calendar" size={22} />
        <h2>Ваша запись</h2>
      </div>
      <div className="summary-items" aria-live="polite">
        <div className="summary-field">
          <span>Услуга</span>
          <strong className={!service ? 'pending' : ''}>
            {service?.name || 'Не выбрана'}
          </strong>
        </div>
        <div className="summary-field">
          <span>Врач</span>
          <strong className={!doctor ? 'pending' : ''}>
            {doctor?.name || 'Не выбран'}
          </strong>
        </div>
        <div className="summary-field">
          <span>Дата и время</span>
          <strong className={!day || !time ? 'pending' : ''}>
            {day && time ? `${day.date}, ${time}` : 'Не выбраны'}
          </strong>
        </div>
        {service && (
          <div className="duration">
            <Icon name="clock" size={17} /> {service.minutes} мин
          </div>
        )}
      </div>
      <div className="summary-total">
        <span>Стоимость приёма</span>
        <strong>
          {service
            ? formatPrice(service.price)
            : `от ${formatPrice(startingPrice)}`}
        </strong>
      </div>
      <div className="summary-note">
        <Icon name="check" size={17} />
        <span>Оплата в клинике</span>
      </div>
    </aside>
  )
}
