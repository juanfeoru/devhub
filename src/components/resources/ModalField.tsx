import type { ReactNode } from 'react'
import { TriangleAlert } from 'lucide-react'

type ModalFieldProps = {
  id: string
  label: string
  hint?: string
  optional?: boolean
  children: ReactNode
  error?: string
}

export default function ModalField({
  id,
  label,
  hint,
  optional = false,
  children,
  error,
}: ModalFieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-medium text-text-primary"
      >
        {label}
        {optional && (
          <span className="font-normal text-text-secondary"> (opcional)</span>
        )}
      </label>
      <div className="mt-1.5">{children}</div>
      {hint && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs text-text-secondary">
          {hint}
        </p>
      )}
      {error && (
        <p
          id={`${id}-error`}
          className="mt-1.5 flex items-start gap-1.5 text-xs text-error"
        >
          <TriangleAlert
            size={14}
            aria-hidden="true"
            className="mt-px shrink-0"
          />
          <span>{error}</span>
        </p>
      )}
    </div>
  )
}
