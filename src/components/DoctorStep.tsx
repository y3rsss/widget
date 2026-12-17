import type { Doctor } from '../data/clinic'
import type { Day } from '../data/schedule'
import { ChoiceCard } from './ChoiceCard'
import './DoctorStep.css'

type Props = {
  doctors: Doctor[]
  selected: Doctor | null
  firstAvailableDay: (doctor: Doctor) => Day
  onSelect: (doctor: Doctor) => void
}

export function DoctorStep({
  doctors,
  selected,
  firstAvailableDay,
  onSelect,
}: Props) {
  return (
    <div className="choices" role="group" aria-label="Врачи">
      {doctors.map((d) => (
        <ChoiceCard
          key={d.id}
          selected={selected?.id === d.id}
          onSelect={() => onSelect(d)}
        >
          <span className="avatar" aria-hidden="true">
            {d.initials}
          </span>
          <span className="choice-title">
            <strong>{d.name}</strong>
            <span className="choice-desc">
              {d.specialty}, {d.experience}
            </span>
            <span className="doctor-availability">
              Ближайшая дата: {firstAvailableDay(d).date}
            </span>
          </span>
        </ChoiceCard>
      ))}
    </div>
  )
}
