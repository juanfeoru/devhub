import { useId } from 'react'
import { ChevronDown, LayoutGrid, List } from 'lucide-react'
import SearchField from '../shared/SearchField.tsx'

export type ViewMode = 'grid' | 'list'

type ResourceToolbarProps = {
  view: ViewMode
  onViewChange: (view: ViewMode) => void
  value: string
  onChange: (value: string) => void
  sortValue: string
  onSortChange: (value: string) => void
}

type SortSelectProps = {
  sortValue: string
  onSortChange: (value: string) => void
}

const sortOptions = [
  { value: 'recentes', label: 'Más recientes' },
  { value: 'antiguos', label: 'Más antiguos' },
  { value: 'nombre-asc', label: 'Nombre (A-Z)' },
  { value: 'nombre-desc', label: 'Nombre (Z-A)' },
]

function SortSelect({ sortValue, onSortChange }: SortSelectProps) {
  const id = useId()

  return (
    <div className="relative flex-1 lg:flex-none">
      <label htmlFor={id} className="sr-only">
        Ordenar recursos
      </label>
      <select
        id={id}
        value={sortValue}
        onChange={(e) => onSortChange(e.target.value)}
        className="w-full appearance-none rounded-md border border-border bg-surface py-2.5 pl-3 pr-9 text-sm text-text-primary transition-colors duration-150 cursor-pointer hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        {sortOptions.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown
        size={14}
        aria-hidden="true"
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-text-secondary"
      />
    </div>
  )
}

function ViewToggle({
  view,
  onViewChange,
}: {
  view: ViewMode
  onViewChange: (view: ViewMode) => void
}) {
  return (
    <div
      role="group"
      aria-label="Tipo de vista"
      className="flex shrink-0 items-center rounded-md border border-border bg-surface p-1"
    >
      <button
        type="button"
        aria-pressed={view === 'grid'}
        onClick={() => onViewChange('grid')}
        className={`rounded p-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
          view === 'grid'
            ? 'bg-surface-hover text-primary'
            : 'text-text-secondary hover:text-text-primary'
        }`}
      >
        <LayoutGrid size={16} aria-hidden="true" />
        <span className="sr-only">Vista de cuadrícula</span>
      </button>
      <button
        type="button"
        aria-pressed={view === 'list'}
        onClick={() => onViewChange('list')}
        className={`rounded p-2 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
          view === 'list'
            ? 'bg-surface-hover text-primary'
            : 'text-text-secondary hover:text-text-primary'
        }`}
      >
        <List size={16} aria-hidden="true" />
        <span className="sr-only">Vista de lista</span>
      </button>
    </div>
  )
}

export default function ResourceToolbar({
  view,
  onViewChange,
  value,
  onChange,
  sortValue,
  onSortChange,
}: ResourceToolbarProps) {
  return (
    <div className="mt-8 flex flex-col gap-3 lg:flex-row lg:items-center">
      <SearchField
        label="Buscar recursos"
        placeholder="Busca recursos, herramientas, componentes..."
        className="lg:flex-1"
        value={value}
        onChange={onChange}
      />
      <div className="flex items-center gap-3">
        <SortSelect sortValue={sortValue} onSortChange={onSortChange} />
        <ViewToggle view={view} onViewChange={onViewChange} />
      </div>
    </div>
  )
}
