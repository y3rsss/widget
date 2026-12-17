import type { Day, Slots } from '../data/schedule'
import './TimeStep.css'

const groups = [
  { key: 'morning', title: 'Утро', label: 'Утреннее время' },
  { key: 'afternoon', title: 'После обеда', label: 'Время после обеда' },
] as const

type Props = {
  days: Day[]
  day: Day | null
  slots: Slots | null
  time: string | null
  onDaySelect: (day: Day) => void
  onTimeSelect: (time: string) => void
}

export function TimeStep({
  days,
  day,
  slots,
  time,
  onDaySelect,
  onTimeSelect,
}: Props) {
  return (
    <div className="schedule">
      <h3>Дата приёма</h3>
      <div className="day-grid" role="group" aria-label="Дата приёма">
        {days.map((d) => (
          <button
            key={d.id}
            type="button"
            aria-pressed={day?.id === d.id}
            className={`day option ${day?.id === d.id ? 'selected' : ''}`}
            onClick={() => onDaySelect(d)}
          >
            <span>{d.weekday}</span>
            <strong>{d.date}</strong>
          </button>
        ))}
      </div>
      {slots &&
        groups.map(
          ({ key, title, label }) =>
            slots[key].length > 0 && (
              <div key={key} className="slot-group">
                <h3>{title}</h3>
                <div className="slot-grid" role="group" aria-label={label}>
                  {slots[key].map((t) => (
                    <button
                      key={t}
                      type="button"
                      aria-pressed={time === t}
                      className={`slot option ${time === t ? 'selected' : ''}`}
                      onClick={() => onTimeSelect(t)}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>
            ),
        )}
      {slots && !slots.morning.length && !slots.afternoon.length && (
        <p className="empty">
          На эту дату свободных мест нет. Выберите другой день.
        </p>
      )}
    </div>
  )
}
