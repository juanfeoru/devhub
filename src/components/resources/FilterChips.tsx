import { useId } from 'react'

type Chip = {
  id: string
  label: string
}

type FilterChipsProps = {
  label: string
  chips: Chip[]
  selectedId: string | null
  onSelect: (id: string) => void
}

export default function FilterChips({
  label,
  chips,
  selectedId,
  onSelect,
}: FilterChipsProps) {
  const labelId = useId()

  return (
    <div role="group" aria-labelledby={labelId} className="mt-6">
      <p id={labelId} className="text-sm font-medium text-text-primary">
        {label}
      </p>
      <div className="mt-2.5 flex flex-wrap gap-2">
        {chips.map((chip) => {
          const isActive = chip.id === selectedId

          return (
            <button
              key={chip.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => onSelect?.(chip.id)}
              className={[
                'rounded-full border px-3 py-1.5 text-sm transition-colors duration-150',
                'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
                isActive
                  ? 'border-primary/50 bg-primary/10 font-medium text-primary'
                  : 'border-border bg-surface text-text-secondary hover:bg-surface-hover hover:text-text-primary',
              ].join(' ')}
            >
              {chip.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
