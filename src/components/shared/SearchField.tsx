import { useId } from 'react'
import { Search } from 'lucide-react'

type SearchFieldProps = {
  label: string
  placeholder: string
  className?: string
  value?: string
  onChange?: (value: string) => void
}

export default function SearchField({
  label,
  placeholder,
  className = '',
  value,
  onChange,
}: SearchFieldProps) {
  const id = useId()

  return (
    <div className={className}>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <div className="relative">
        <Search
          size={16}
          aria-hidden="true"
          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-text-secondary"
        />
        <input
          id={id}
          value={value}
          onChange={onChange ? (e) => onChange(e.target.value) : undefined}
          type="search"
          placeholder={placeholder}
          className="w-full rounded-lg border border-border bg-surface py-3 pl-10 pr-4 text-sm text-text-primary transition-colors duration-150 placeholder:text-text-secondary hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        />
      </div>
    </div>
  )
}
