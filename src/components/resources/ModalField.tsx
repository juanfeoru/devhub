import type { ReactNode } from 'react'

type ModalFieldProps = {
  id: string
  label: string
  hint?: string
  optional?: boolean
  children: ReactNode
}

export default function ModalField({
  id,
  label,
  hint,
  optional = false,
  children,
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
    </div>
  )
}
