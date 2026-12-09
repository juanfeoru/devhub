import { useRef } from 'react'
import { TriangleAlert } from 'lucide-react'
import { useFocusTrap } from '../../hooks/useFocusTrap.ts'

type ConfirmDialogProps = {
  isOpen: boolean
  title: string
  description: string
  confirmLabel: string
  onConfirm: () => void
  onCancel: () => void
}

export default function ConfirmDialog({
  isOpen,
  title,
  description,
  confirmLabel,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const cancelButtonRef = useRef<HTMLButtonElement>(null)

  useFocusTrap({
    dialogRef,
    initialFocusRef: cancelButtonRef,
    onEscape: onCancel,
    active: isOpen,
  })

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div
        aria-hidden="true"
        className="fixed inset-0 bg-black/60"
        onClick={onCancel}
      />
      <div className="relative flex min-h-full items-center justify-center p-4 sm:p-6">
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="dialogo-confirmacion-titulo"
          aria-describedby="dialogo-confirmacion-descripcion"
          className="w-full max-w-md rounded-lg border border-border bg-surface p-6 shadow-2xl"
        >
          <span
            aria-hidden="true"
            className="flex h-11 w-11 items-center justify-center rounded-full bg-error/10 text-error"
          >
            <TriangleAlert size={20} />
          </span>

          <h2
            id="dialogo-confirmacion-titulo"
            className="mt-4 text-lg font-semibold text-text-primary"
          >
            {title}
          </h2>

          <p
            id="dialogo-confirmacion-descripcion"
            className="mt-2 text-sm leading-relaxed text-text-secondary"
          >
            {description}
          </p>

          <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
            <button
              ref={cancelButtonRef}
              type="button"
              onClick={onCancel}
              className="rounded-md border border-border px-4 py-2.5 text-sm font-medium text-text-primary transition-colors duration-150 hover:border-primary/40 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            >
              Cancelar
            </button>
            <button
              type="button"
              onClick={onConfirm}
              className="rounded-md bg-error px-4 py-2.5 text-sm font-medium text-background transition-colors duration-150 hover:bg-error/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-error"
            >
              {confirmLabel}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
