import type { ReactNode } from 'react'
import './ChoiceCard.css'

type Props = {
  selected: boolean
  onSelect: () => void
  children: ReactNode
}

export function ChoiceCard({ selected, onSelect, children }: Props) {
  return (
    <button
      type="button"
      className={`choice option ${selected ? 'selected' : ''}`}
      aria-pressed={selected}
      onClick={onSelect}
    >
      {children}
      <span className="radio-mark" aria-hidden="true" />
    </button>
  )
}
