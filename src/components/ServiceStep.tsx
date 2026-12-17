import type { Service } from '../data/clinic'
import { formatPrice } from '../format'
import { ChoiceCard } from './ChoiceCard'
import './ServiceStep.css'

type Props = {
  services: Service[]
  selected: Service | null
  onSelect: (service: Service) => void
}

export function ServiceStep({ services, selected, onSelect }: Props) {
  return (
    <div className="choices" role="group" aria-label="Услуги">
      {services.map((s) => (
        <ChoiceCard
          key={s.id}
          selected={selected?.id === s.id}
          onSelect={() => onSelect(s)}
        >
          <span className="choice-title">
            <strong>{s.name}</strong>
            <span className="choice-desc">{s.description}</span>
          </span>
          <span className="choice-meta">
            <strong>{formatPrice(s.price)}</strong>
            <span>{s.minutes} мин</span>
          </span>
        </ChoiceCard>
      ))}
    </div>
  )
}
