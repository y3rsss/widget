import type { Step } from '../useBooking'
import { Icon } from './Icon'
import './Stepper.css'

const labels = ['Услуга', 'Врач', 'Время', 'Подтверждение']

type Props = {
  step: Step
  confirmed: boolean
  onSelect: (step: Step) => void
}

export function Stepper({ step, confirmed, onSelect }: Props) {
  return (
    <nav className="stepper" aria-label="Этапы записи">
      {labels.map((label, i) => {
        const current = i === step && !confirmed
        const done = i < step || confirmed
        return (
          <button
            key={label}
            type="button"
            className={`step ${current ? 'current' : ''} ${done ? 'complete' : ''}`}
            aria-current={current ? 'step' : undefined}
            disabled={i >= step || confirmed}
            onClick={() => onSelect(i as Step)}
          >
            <span className="step-number">
              {done ? <Icon name="check" size={15} /> : i + 1}
            </span>
            {label}
          </button>
        )
      })}
    </nav>
  )
}
